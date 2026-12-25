# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = 05dc587 (PRs #1-#5 merged). Branch claude/scroll-hero, PR #6 (draft) -> main, subscribed. Awaiting CI + user ok to merge.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Current work: apply user's "10K Websites" cinematic scroll-hero style, then research+write content (businesses, destinations, experiences, journal articles) in that order.

## Next steps
1. PR #6 (scroll hero): check CI. User was asked "merge PR #6 once CI is green?" (no answer yet). Do NOT merge without explicit yes ("Merge when green" = yes). Procedure: POST pulls/6/ccr/ready_for_review, PUT pulls/6/merge (merge_method=merge, pin head sha), unsubscribe.
2. After merge user checks https://discover-kiribati-site.pages.dev/ on a real phone (iPhone Safari scrubbing NOT verified by me) and says if it looks as pictured. Their word = done.
3. Then content phase (needs user ok on sources): research real, verifiable facts only; unverified -> "needs verification"; never invent phones/emails/prices/hours. Content in content/<collection>/<slug>.json (Zod-validated, scripts/validate-content.ts). Network allowlisted: web research may be limited, say so; may ask user to paste real reviews/facts.
4. Still open from before: user retest of /admin/ CMS login (real sign-in + save unverified); owner-side items (domain, contact emails in lib/config.ts, remove unused CF token secret, delete Netlify preview project, business form endpoint, Gilbertese i18n, image pipeline). Don't start unasked.

## State
- LIVE https://discover-kiribati-site.pages.dev (CF Pages project discover-kiribati-site, prod branch main, rebuild ~1-2 min).
- CLAUDE.md in repo root: user's standing rule, ALWAYS give numbered steps + exact links; never ask for secrets in chat.
- Brief approved by user via "Choose best for me": Discover Kiribati only (not MainKT corp site; its MASTER_PROMPT was for MainKT, uploaded earlier); keep Next.js; ocean blues + sand; one CTA "Explore the Islands"; AI-generated imagery labelled; no contact form until real email+Turnstile key.
- Hero: components/ScrollHero.tsx, lib/scrollHero.ts, public/media (hero-1280.mp4 4.9MB, hero-portrait.mp4 2.6MB, stills), tools/hero-film (scene.js drawn in code + render.mjs + README). Measured: Lighthouse home perf 96 a11y 96 best 100 seo 100, CLS 0.063; 36 unit + 14 e2e pass.
- ffmpeg installed in container (apt).

## Decisions + why
- Everygen (connected video app) had 0 credits/no plan ($24/mo Starter, ~29-62 credits per 15s clip); no free text-to-video connector found. User chose "Build it for me": film is stylised generated artwork, not photo; page says so.
- First version had CLS 0.65 (hero grew after video loaded): fixed by reserving 380vh from first paint, CSS-only reduced-motion/no-JS fallback, video loads after window load.
- Portrait film separate (cropping wide film was blurry on phones).
- Anchor id is after-hero (home-search id already belongs to the search input).
- Merges only on explicit user ask; merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: use scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero has render/test/lighthouse scripts) + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. New container: npm ci; ffmpeg may need reinstall.
- Remaining known (pre-existing): colour contrast on older Home labels; Explore page CLS 0.386.

## Open questions
- Merge PR #6? Does hero look right on user's phone?
- Does CMS login work? Real domain? Hero real footage later (README in tools/hero-film explains swap).
