# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = 3bf4377 (PRs #1-#6 merged; hero film LIVE). Branch claude/video-range-requests, PR #7 (draft) -> main, subscribed. Awaiting CI + user ok to merge.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Current work: finish scroll-hero (iPhone range-request fix), then research+write content in order: businesses, destinations, experiences, journal articles.

## Next steps
1. PR #7 (video byte-range fix): check CI. User asked "merge PR #7 once CI is green?" (no answer yet). Do NOT merge without explicit yes ("Merge when green" = yes). Procedure: POST pulls/7/ccr/ready_for_review, PUT pulls/7/merge (merge_method=merge, pin head sha), unsubscribe.
2. After merge: wait ~1 min, test LIVE range request: curl -s -D - -o /dev/null -H "Range: bytes=1000-1099" https://discover-kiribati-site.pages.dev/media/video/hero-1280.mp4 -> expect 206 + Content-Range. Tell user.
3. User checks live site on real iPhone (Safari scrubbing NOT verified by me) and says if it looks as pictured. Their word = done.
4. Then content phase (confirm sources first): real verifiable facts only; unverified -> "needs verification"; never invent phones/emails/prices/hours. Content: content/<collection>/<slug>.json (Zod, scripts/validate-content.ts). Network allowlisted: research may be limited, say so; may ask user to paste real reviews/facts.
5. Still open: user retest of /admin/ CMS login (real sign-in + save unverified); owner-side items (domain, contact emails lib/config.ts, remove unused CF token secret, delete Netlify preview, business form endpoint, Gilbertese i18n, image pipeline). Don't start unasked.

## State
- LIVE https://discover-kiribati-site.pages.dev (CF Pages project discover-kiribati-site, prod main, rebuild ~1-2 min). Hero files live; stills at /media/, videos currently at /media/hero-*.mp4 on main, move to /media/video/ in PR #7.
- CLAUDE.md in repo root: user's standing rule, ALWAYS numbered steps + exact links; never ask for secrets in chat.
- Brief approved ("Choose best for me"): Discover Kiribati only; keep Next.js; ocean blues+sand; one CTA "Explore the Islands"; imagery labelled generated; no contact form until real email+Turnstile key.
- Hero code: components/ScrollHero.tsx, lib/scrollHero.ts, tools/hero-film (scene.js drawn in code, render.mjs, README). Home Lighthouse perf 96 a11y 96 best 100 seo 100, CLS 0.063.
- PR #7: functions/media/video/[[path]].ts + lib/byteRange.ts (+7 tests); 43 unit + 14 e2e pass; verified under wrangler pages dev (206, byte-identical slice, 416, HEAD, 404).

## Decisions + why
- Why PR #7: live CF Pages ignores Range (returned 200 full, no Accept-Ranges). iPhone Safari needs 206 to play video; desktop fine. Fix in a Pages Function, videos moved to /media/video/ so function skips images.
- Everygen had 0 credits; no free text-to-video connector; user chose "Build it for me": stylised generated artwork, page says so.
- CLS 0.65 first version fixed by reserving 380vh, CSS-only reduced-motion/no-JS fallback, video loads after window load. Separate portrait film (cropping was blurry).
- Merges only on explicit user ask; merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero) + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. New container: npm ci; ffmpeg via apt.
- Pre-existing, untouched: contrast on older Home labels; Explore page CLS 0.386.

## Open questions
- Merge PR #7? Does hero play on user's iPhone? CMS login ok? Real domain?
