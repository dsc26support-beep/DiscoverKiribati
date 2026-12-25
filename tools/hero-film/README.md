# Hero film

The Home page opens with a short film that plays as the visitor scrolls
(`components/ScrollHero.tsx`).

**What the page uses now:** the owner's footage (`kiribati-hero-draft.mp4`), a
slideshow of three photographs of real people, encoded by `encode-footage.sh`.
On 2026-12-25 the owner confirmed they have permission to use the photos, so
`heroFootage.cleared` is `true` in `lib/config.ts`. No credit line was given.
If a photographer or licence needs one, add it as described below.

Files the page uses:

| File | Used for |
| --- | --- |
| `public/media/video/hero-1280.mp4` | Desktop and tablet-landscape film (1280×720) |
| `public/media/video/hero-portrait.mp4` | Phones and portrait tablets (540×960) |
| `public/media/hero-start*.jpg` | First frame, shown while the film loads |
| `public/media/hero-still*.jpg` | Frame shown to visitors who prefer reduced motion |

## Encode footage

Needs `ffmpeg`.

```
bash tools/hero-film/encode-footage.sh path/to/kiribati-hero-draft.mp4
```

It trims the film to 11 seconds (so it ends on the third photograph rather than
dissolving back to the first) and cuts a phone version that follows the subject
in each photograph. The crop positions at the top of the script are specific to
that footage; edit `CROP_X` for other footage.

## Credits, and switching the warning back on

- To show a credit under the film, put the line in `heroFootage.credit` in
  `lib/config.ts` (it appears as "Hero photographs: …").
- Keep a record of who took each photograph, the licence or permission, and
  that the people shown (including the children) agreed.
- To use different footage that is not yet cleared, set `heroFootage.cleared`
  to `false`. The page then shows "Draft hero footage — photo credits and
  licences to be confirmed." and `npm run check-launch` fails until it is
  `true` again.

## Other footage

Any footage works if it follows these rules, so scrolling stays smooth:

- **Every frame is a keyframe**: encode with `ffmpeg ... -g 1`. Otherwise the
  browser cannot jump to a frame instantly while scrolling.
- H.264 video, no audio, `-movflags +faststart`.
- Any length; it is stretched across the scroll.
- Keep each file well under Cloudflare Pages' 25 MB limit. Aim for under 8 MB
  on desktop and 5 MB on phones.
- Give phones their own 9:16 version. Cropping the wide film blindly cuts the
  subject out.

## The earlier illustrated film

Before the owner's footage, the hero was a generated, illustrated lagoon film
drawn in code (`scene.js`, rendered by `render.mjs`). It is still here and can
be regenerated with `node tools/hero-film/render.mjs` (needs Playwright's
Chromium and `ffmpeg`). If you switch back to it, the page must say it is
generated artwork, not a photograph.
