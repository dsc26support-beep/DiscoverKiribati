# Hero film

The Home page opens with a short film that plays as the visitor scrolls
(`components/ScrollHero.tsx`). The film is **generated artwork**, drawn in code
(`scene.js`), not a photograph, and the page says so.

Files it produces:

| File | Used for |
| --- | --- |
| `public/media/video/hero-1280.mp4` | Desktop and tablet-landscape film (1280×720, 15 s) |
| `public/media/video/hero-portrait.mp4` | Phones and portrait tablets (540×960, 15 s) |
| `hero-start*.jpg` | First frame, shown while the film loads |
| `hero-still*.jpg` | Brighter frame, shown to visitors who prefer reduced motion |

## Regenerate

Needs `ffmpeg` and Playwright's Chromium.

```
node tools/hero-film/render.mjs
```

Set `PW_CHROMIUM_PATH` to use an already-installed Chromium.

## Swap in a real film

Replace the two `.mp4` files and the four `.jpg` stills with your own, keeping
the same names and these rules, so scrolling stays smooth:

- **Every frame is a keyframe**: encode with `ffmpeg ... -g 1`. Otherwise the
  browser cannot jump to a frame instantly while scrolling.
- H.264 video, no audio, `-movflags +faststart`.
- About 15 seconds (any length works; it is stretched across the scroll).
- Keep each file well under Cloudflare Pages' 25 MB limit. Aim for under 8 MB
  on desktop and 4 MB on phones.
- Make the portrait film its own shot at 9:16. Cropping the wide film makes
  phones blurry.

When the film becomes real footage, remove the "generated artwork" line in
`components/ScrollHero.tsx` and the matching test in `tests/e2e/hero.spec.ts`.
