/* Hero film scene: a stylised, generated lagoon journey from dawn to dusk.
 *
 * Pure canvas drawing, deterministic for a given time t (0..1), so the same
 * frames render every time. No people, no text. Loaded by index.html and
 * driven frame by frame by render.mjs. Artwork is illustrated, not a photo.
 */
(function () {
  // Drawing space. Landscape is 1280x720; a portrait film is drawn in a taller
  // space (still 1280 wide) and scaled down by the caller. See render().
  let W = 1280;
  let H = 720;

  // Seeded random so every render is identical.
  function rng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (a, b, v) => {
    const k = clamp((v - a) / (b - a), 0, 1);
    return k * k * (3 - 2 * k);
  };
  const frac = (v) => v - Math.floor(v);

  function hex(c) {
    return [
      parseInt(c.slice(1, 3), 16),
      parseInt(c.slice(3, 5), 16),
      parseInt(c.slice(5, 7), 16),
    ];
  }
  function mix(c1, c2, k) {
    const a = typeof c1 === "string" ? hex(c1) : c1;
    const b = typeof c2 === "string" ? hex(c2) : c2;
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  }
  const rgb = (c, a) =>
    `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a === undefined ? 1 : a})`;

  // Colour keyframes along the journey.
  const keys = [
    {
      t: 0.0,
      top: "#27386a",
      hor: "#f4ae88",
      sun: "#ffe3b4",
      far: "#3d6a88",
      near: "#0e5a70",
      amb: 0.62,
    },
    {
      t: 0.3,
      top: "#4a8fc6",
      hor: "#f8d9aa",
      sun: "#fff3d2",
      far: "#4ea3b9",
      near: "#12a3a7",
      amb: 0.95,
    },
    {
      t: 0.6,
      top: "#3a9bdc",
      hor: "#bfe7ef",
      sun: "#fffce8",
      far: "#42c0c5",
      near: "#24d0c1",
      amb: 1.0,
    },
    {
      t: 0.85,
      top: "#4a70b4",
      hor: "#ffc27c",
      sun: "#ffd89e",
      far: "#4c98a9",
      near: "#2cb4a9",
      amb: 0.82,
    },
    {
      t: 1.0,
      top: "#141a3e",
      hor: "#e07a88",
      sun: "#ff9b6c",
      far: "#2c4a73",
      near: "#1a5a74",
      amb: 0.42,
    },
  ];

  function palette(t) {
    let i = 0;
    while (i < keys.length - 2 && t > keys[i + 1].t) i++;
    const a = keys[i];
    const b = keys[i + 1];
    const k = smooth(0, 1, clamp((t - a.t) / (b.t - a.t), 0, 1));
    return {
      top: mix(a.top, b.top, k),
      hor: mix(a.hor, b.hor, k),
      sun: mix(a.sun, b.sun, k),
      far: mix(a.far, b.far, k),
      near: mix(a.near, b.near, k),
      amb: lerp(a.amb, b.amb, k),
    };
  }

  // Static scenery, generated once.
  const rs = rng(26);
  const stars = Array.from({ length: 170 }, () => ({
    xf: rs(),
    yf: rs(),
    r: 0.5 + rs() * 1.3,
    p: rs() * 6.28,
  }));
  const clouds = Array.from({ length: 8 }, () => ({
    xf: rs(),
    y: 0.06 + rs() * 0.3,
    s: 0.7 + rs() * 1.3,
    v: 0.25 + rs() * 0.5,
    puffs: Array.from({ length: 6 }, () => ({
      dx: (rs() - 0.5) * 220,
      dy: (rs() - 0.5) * 26,
      r: 40 + rs() * 55,
    })),
  }));
  const patches = Array.from({ length: 34 }, () => ({
    u: rs() * 2 - 1,
    ph: rs(),
    size: 0.6 + rs() * 0.9,
    kind: Math.floor(rs() * 3),
  }));
  const palms = Array.from({ length: 9 }, (_, i) => ({
    dx: (i - 4) * 56 + (rs() - 0.5) * 30,
    h: 70 + rs() * 70,
    lean: (rs() - 0.5) * 0.9,
    fronds: 7 + Math.floor(rs() * 3),
    seed: rs() * 10,
  }));
  const birds = [
    { x: 0.2, y: 0.16, s: 1.0, v: 0.55, ph: 0.0 },
    { x: 0.34, y: 0.22, s: 0.75, v: 0.5, ph: 1.7 },
    { x: 0.08, y: 0.27, s: 0.6, v: 0.6, ph: 3.1 },
  ];

  /**
   * Draws one frame. `size` is the drawing space ({ w, h }); leave it out for
   * the 1280x720 landscape film. For the portrait film pass { w: 1280, h: 2276 }
   * and scale the context down so everything keeps its proportions.
   */
  function render(ctx, t, size) {
    W = size ? size.w : 1280;
    H = size ? size.h : 720;
    const p = palette(t);
    const horizon =
      H * (0.5 - 0.075 * Math.sin(Math.PI * clamp(t * 1.05, 0, 1)));
    const sunX = W * (0.5 + 0.03 * Math.sin(t * 3.0));
    const sunAlt =
      lerp(0.03, 0.34, smooth(0, 0.55, t)) * (1 - smooth(0.62, 1, t)) +
      0.03 * smooth(0.62, 1, t);
    const sunY = horizon - H * sunAlt;
    const sunSet = smooth(0.8, 1.0, t);

    // Sky.
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, rgb(p.top));
    sky.addColorStop(0.62, rgb(mix(p.top, p.hor, 0.55)));
    sky.addColorStop(1, rgb(p.hor));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizon + 2);

    // Stars come out at dusk.
    const starA = smooth(0.86, 1.0, t);
    if (starA > 0) {
      for (const s of stars) {
        const sx = s.xf * W;
        const sy = s.yf * H * 0.42;
        const tw = 0.6 + 0.4 * Math.sin(t * 90 + s.p);
        const fade = clamp(1 - sy / (horizon * 0.95), 0, 1);
        ctx.fillStyle = `rgba(255,248,230,${(starA * tw * fade * 0.9).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, 6.283);
        ctx.fill();
      }
    }

    // Sun glow and disc.
    const glowR = lerp(420, 300, smooth(0.2, 0.6, t)) + 120 * sunSet;
    const glow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, glowR);
    glow.addColorStop(0, rgb(p.sun, 0.85));
    glow.addColorStop(0.25, rgb(mix(p.sun, p.hor, 0.5), 0.35));
    glow.addColorStop(1, rgb(p.hor, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, horizon + 2);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, horizon);
    ctx.clip();
    ctx.fillStyle = rgb(p.sun, 0.97);
    ctx.beginPath();
    ctx.arc(
      sunX,
      sunY,
      lerp(34, 26, smooth(0.2, 0.6, t)) + 10 * sunSet,
      0,
      6.283,
    );
    ctx.fill();
    ctx.restore();

    // Clouds, tinted by the horizon light.
    for (const c of clouds) {
      const cx = ((c.xf * (W + 500) - 250 + t * c.v * 380) % (W + 500)) - 250;
      const cy = c.y * horizon;
      const near = 1 - cy / horizon;
      const tint = mix([255, 255, 255], p.hor, 0.35 + 0.4 * (1 - near));
      for (const q of c.puffs) {
        const g = ctx.createRadialGradient(
          cx + q.dx * c.s,
          cy + q.dy,
          0,
          cx + q.dx * c.s,
          cy + q.dy,
          q.r * c.s,
        );
        g.addColorStop(0, rgb(tint, 0.34 * p.amb + 0.08));
        g.addColorStop(1, rgb(tint, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(
          cx + q.dx * c.s,
          cy + q.dy,
          q.r * c.s * 1.5,
          q.r * c.s * 0.55,
          0,
          0,
          6.283,
        );
        ctx.fill();
      }
    }

    // Frigatebirds gliding (Kiribati's national bird).
    const birdA = smooth(0.04, 0.16, t) * (1 - smooth(0.7, 0.86, t));
    if (birdA > 0) {
      ctx.strokeStyle = `rgba(20,28,40,${(0.7 * birdA).toFixed(3)})`;
      ctx.lineCap = "round";
      for (const b of birds) {
        const bx = (b.x + t * b.v * 0.55) * W;
        const by = b.y * H + 14 * Math.sin(t * 9 + b.ph);
        const flap = 0.6 + 0.4 * Math.sin(t * 60 + b.ph);
        const span = 46 * b.s;
        ctx.lineWidth = 2.2 * b.s;
        ctx.beginPath();
        ctx.moveTo(bx - span, by + 6 * flap);
        ctx.quadraticCurveTo(bx - span * 0.45, by - 12 * b.s * flap, bx, by);
        ctx.quadraticCurveTo(
          bx + span * 0.45,
          by - 12 * b.s * flap,
          bx + span,
          by + 6 * flap,
        );
        ctx.stroke();
      }
    }

    // Water.
    const water = ctx.createLinearGradient(0, horizon, 0, H);
    water.addColorStop(0, rgb(p.far));
    water.addColorStop(1, rgb(p.near));
    ctx.fillStyle = water;
    ctx.fillRect(0, horizon, W, H - horizon);

    // Sky reflection near the horizon.
    const refl = ctx.createLinearGradient(
      0,
      horizon,
      0,
      horizon + (H - horizon) * 0.35,
    );
    refl.addColorStop(0, rgb(p.hor, 0.55));
    refl.addColorStop(1, rgb(p.hor, 0));
    ctx.fillStyle = refl;
    ctx.fillRect(0, horizon, W, (H - horizon) * 0.35);

    // Shallows: sand, reef and bright aqua patches drifting toward the camera.
    const reveal = smooth(0.22, 0.5, t) * (1 - 0.45 * smooth(0.92, 1.0, t));
    if (reveal > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, horizon, W, H - horizon);
      ctx.clip();
      for (const q of patches) {
        const v = frac(q.ph + t * 1.6);
        const depth = Math.pow(v, 2.1);
        const y = horizon + (H - horizon) * depth;
        const x = W / 2 + q.u * W * (0.08 + depth * 1.05);
        const rx = (14 + depth * 260) * q.size;
        const ry = rx * 0.26;
        const colour = [
          mix("#e9ddb0", p.near, 0.25),
          mix("#14727c", p.near, 0.2),
          mix("#9bf0df", p.near, 0.15),
        ][q.kind];
        const a =
          reveal *
          (0.32 + 0.12 * q.kind) *
          smooth(0.02, 0.2, v) *
          (1 - smooth(0.9, 1, v));
        const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
        g.addColorStop(0, rgb(colour, a));
        g.addColorStop(1, rgb(colour, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, 6.283);
        ctx.fill();
      }
      ctx.restore();
    }

    // Ripples: perspective rows rolling toward the viewer.
    const rows = 70;
    for (let i = 0; i < rows; i++) {
      const v = frac(i / rows + t * 2.4);
      const depth = Math.pow(v, 2.3);
      const y = horizon + 2 + (H - horizon) * depth;
      const amp = 0.6 + depth * 6;
      const a = (0.05 + depth * 0.2) * p.amb;
      ctx.strokeStyle = rgb(mix(p.hor, [255, 255, 255], 0.35), a);
      ctx.lineWidth = 0.5 + depth * 2.4;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 32) {
        const yy = y + Math.sin(x * 0.012 + i * 1.7 + t * 30) * amp;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }

    // Sun glitter on the water.
    const glit =
      smooth(0.0, 0.12, t) *
      (1 - smooth(0.9, 1.0, t) * 0.4) *
      clamp(sunAlt * 6 + 0.35, 0, 1);
    const gr = rng(7);
    for (let i = 0; i < 190; i++) {
      const v = gr();
      const depth = Math.pow(v, 1.9);
      const y = horizon + 3 + (H - horizon) * depth;
      const spread = 24 + depth * 330;
      const x = sunX + (gr() - 0.5) * 2 * spread * (0.4 + gr() * 0.6);
      const tw = 0.5 + 0.5 * Math.sin(t * 120 + i * 2.3);
      const len = (6 + depth * 46) * (0.5 + gr());
      ctx.fillStyle = rgb(
        mix(p.sun, [255, 255, 255], 0.4),
        glit * tw * (0.2 + depth * 0.5),
      );
      ctx.fillRect(x - len / 2, y, len, 1 + depth * 2.2);
    }

    // Island: a low sandbar with palms that grows as we approach.
    const grow = smooth(0.22, 0.96, t);
    if (grow > 0.001) {
      const s = 0.05 + 1.0 * Math.pow(grow, 1.6);
      const baseY = horizon + 4 + 130 * Math.pow(grow, 1.9);
      const cx = W * 0.5;
      const shade = (hexc, k) =>
        mix(hexc, mix(p.top, "#06121c", 0.6), (1 - p.amb) * k);

      // Water reflection hint.
      const rg = ctx.createRadialGradient(
        cx,
        baseY + 16 * s,
        0,
        cx,
        baseY + 16 * s,
        330 * s,
      );
      rg.addColorStop(0, "rgba(6,18,28,0.30)");
      rg.addColorStop(1, "rgba(6,18,28,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 16 * s, 330 * s, 40 * s, 0, 0, 6.283);
      ctx.fill();

      // Shallow turquoise halo around the sand.
      const halo = ctx.createRadialGradient(
        cx,
        baseY + 6 * s,
        20 * s,
        cx,
        baseY + 6 * s,
        380 * s,
      );
      halo.addColorStop(0, rgb(mix("#9bf0df", p.near, 0.3), 0.55 * p.amb));
      halo.addColorStop(1, rgb(mix("#9bf0df", p.near, 0.3), 0));
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 6 * s, 380 * s, 46 * s, 0, 0, 6.283);
      ctx.fill();

      // Sand.
      ctx.fillStyle = rgb(shade("#eadfb6", 0.9));
      ctx.beginPath();
      ctx.ellipse(cx, baseY, 260 * s, 24 * s, 0, 0, 6.283);
      ctx.fill();

      // Foam line.
      ctx.strokeStyle = `rgba(255,255,255,${(0.45 * p.amb).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.6, 2.2 * s);
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 2 * s, 272 * s, 27 * s, 0, 0.12, Math.PI - 0.12);
      ctx.stroke();

      // Low scrub.
      ctx.fillStyle = rgb(shade("#2f7a4f", 1));
      ctx.beginPath();
      ctx.ellipse(cx, baseY - 8 * s, 190 * s, 15 * s, 0, 0, 6.283);
      ctx.fill();

      // Palms.
      const trunk = rgb(shade("#2c2a22", 1));
      const leaf = shade("#14573f", 1);
      for (const pm of palms) {
        const px = cx + pm.dx * s;
        const py = baseY - 8 * s;
        const hgt = pm.h * s;
        const topx = px + pm.lean * hgt * 0.7;
        const topy = py - hgt;
        ctx.strokeStyle = trunk;
        ctx.lineWidth = Math.max(0.8, 5 * s);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.quadraticCurveTo(
          px + pm.lean * hgt * 0.1,
          py - hgt * 0.55,
          topx,
          topy,
        );
        ctx.stroke();
        const sway = Math.sin(t * 22 + pm.seed) * 0.05;
        for (let f = 0; f < pm.fronds; f++) {
          const ang = (f / pm.fronds) * 6.283 + pm.seed + sway;
          const len = (46 + 18 * Math.sin(f * 1.9 + pm.seed)) * s;
          const droop = 0.55 + 0.25 * Math.cos(f * 2.1);
          const ex = topx + Math.cos(ang) * len;
          const ey = topy + Math.sin(ang) * len * 0.45 + len * droop * 0.55;
          const mx = topx + Math.cos(ang) * len * 0.55;
          const my = topy + Math.sin(ang) * len * 0.3 - len * 0.22;
          ctx.fillStyle = rgb(leaf, 0.96);
          ctx.beginPath();
          ctx.moveTo(topx, topy);
          ctx.quadraticCurveTo(mx, my - 5 * s, ex, ey);
          ctx.quadraticCurveTo(mx, my + 7 * s, topx, topy);
          ctx.fill();
        }
      }
    }

    // Warm bloom around the sun.
    ctx.globalCompositeOperation = "screen";
    const bloom = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 520);
    bloom.addColorStop(0, rgb(p.sun, 0.22 * (1 - 0.5 * sunSet)));
    bloom.addColorStop(1, rgb(p.sun, 0));
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";

    // Vignette.
    const vg = ctx.createRadialGradient(
      W / 2,
      H * 0.55,
      H * 0.35,
      W / 2,
      H * 0.55,
      H * 1.05,
    );
    vg.addColorStop(0, "rgba(4,14,24,0)");
    vg.addColorStop(
      1,
      `rgba(4,14,24,${(0.42 + 0.18 * (1 - p.amb)).toFixed(3)})`,
    );
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);

    // Fine film grain hides gradient banding.
    const gn = rng(Math.floor(t * 600) + 3);
    for (let i = 0; i < 1400; i++) {
      const v = gn() > 0.5 ? 255 : 0;
      ctx.fillStyle = `rgba(${v},${v},${v},0.035)`;
      ctx.fillRect(gn() * W, gn() * H, 1.4, 1.4);
    }
  }

  window.HeroFilm = { W, H, render };
})();
