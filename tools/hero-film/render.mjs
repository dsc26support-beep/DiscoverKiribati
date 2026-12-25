// Renders the hero film frame by frame, then encodes it with ffmpeg.
//
//   node tools/hero-film/render.mjs            (needs ffmpeg and Playwright)
//
// Output goes to public/media/: a landscape film (desktop) and a portrait
// film (phones), each with start and mid-film stills. Set PW_CHROMIUM_PATH to
// use an installed Chromium. The scene is generated artwork (see scene.js),
// not a photograph.
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const out = join(root, "public", "media");
const framesRoot = process.env.HERO_FRAMES_DIR ?? join(root, ".hero-frames");

const FPS = 24;
const SECONDS = 15;
const COUNT = FPS * SECONDS;

// Each format: canvas size in pixels, and the drawing space the scene uses.
// The portrait film draws in a 1280-wide, taller space and scales it down so
// the sun, island and palms keep their proportions.
const formats = [
  {
    name: "landscape",
    file: "hero-1280.mp4",
    stills: "hero",
    width: 1280,
    height: 720,
  },
  {
    name: "portrait",
    file: "hero-portrait.mp4",
    stills: "hero",
    suffix: "-portrait",
    width: 540,
    height: 960,
  },
];

// Videos live in their own folder so functions/media/video/[[path]].ts can
// add byte-range support (iPhone Safari needs it). Stills stay in public/media/.
const videoOut = join(out, "video");
mkdirSync(videoOut, { recursive: true });
rmSync(framesRoot, { recursive: true, force: true });

const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM_PATH || undefined,
  args: ["--no-sandbox"],
});
const scene = readFileSync(join(here, "scene.js"), "utf8");

// Every frame is a keyframe (-g 1) so the browser can jump to any frame
// instantly while the visitor scrolls.
const encode = [
  "-an",
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-g",
  "1",
  "-movflags",
  "+faststart",
  "-crf",
  "27",
];

for (const format of formats) {
  const frames = join(framesRoot, format.name);
  mkdirSync(frames, { recursive: true });
  const page = await browser.newPage({
    viewport: { width: format.width, height: format.height },
  });
  await page.setContent(
    `<canvas id="c" width="${format.width}" height="${format.height}"></canvas><script>${scene}</script>`,
  );

  const frame = async (t) => {
    const data = await page.evaluate(
      ({ time, width, height }) => {
        const canvas = document.getElementById("c");
        const ctx = canvas.getContext("2d");
        const scale = width / 1280;
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        window.HeroFilm.render(ctx, time, { w: 1280, h: height / scale });
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        return canvas.toDataURL("image/jpeg", 0.93).split(",")[1];
      },
      { time: t, width: format.width, height: format.height },
    );
    return Buffer.from(data, "base64");
  };

  for (let i = 0; i < COUNT; i++) {
    const buf = await frame(i / (COUNT - 1));
    writeFileSync(join(frames, `f${String(i).padStart(4, "0")}.jpg`), buf);
  }
  const suffix = format.suffix ?? "";
  writeFileSync(join(out, `hero-start${suffix}.jpg`), await frame(0));
  writeFileSync(join(out, `hero-still${suffix}.jpg`), await frame(0.5));
  await page.close();

  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-framerate",
      String(FPS),
      "-i",
      join(frames, "f%04d.jpg"),
      ...encode,
      join(videoOut, format.file),
    ],
    { stdio: "inherit" },
  );
}

await browser.close();
rmSync(framesRoot, { recursive: true, force: true });
console.log(
  "Done: public/media/video/ (hero-1280.mp4, hero-portrait.mp4) and public/media/ stills",
);
