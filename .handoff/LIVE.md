# LIVE handoff: Discover Kiribati
Updated 2026-12-23. PR #1 and PR #2 both MERGED into main (main head ac696be). Work branch claude/optimistic-franklin-g1xbdy has no open PR.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise, Cloudflare Pages) from demo to launchable. Phase 4 part 1 done and merged; remaining items are blocked on the owner.

## Next steps
1. Owner: switch GitHub default branch to `main` (Settings > Branches). Repo default is still the work branch; this session's proxy 403s repo settings writes (do not try to route around). CMS config targets `main`.
2. Live preview: Netlify project `discover-kiribati-preview` (site id 80dfd154-77d1-41b7-b578-cc045cb416f2) EMPTY. Sandbox 403s netlify hosts. User must allow netlify.com + *.netlify.app in env Network access, or link repo in Netlify UI. Fresh deploy command via Netlify deploy-site tool (token not stored).
3. Phase 4 left: Gilbertese i18n (/gil; needs native reviewer), image pipeline (sharp/srcset; needs real photos + credit/licence).
4. Business form endpoint (replace mailto): Pages Function + Turnstile. BLOCKED on owner: recipient, provider, Turnstile key.
5. Owner: real domain + contact emails, Cloudflare env vars (NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_LAUNCH_MODE, LAUNCH_CHECK), GitHub OAuth App for CMS.
6. Any new work: new branch/PR from main (fast-forward branch to origin/main first), draft PR, then subscribe.

## State
- On main: import, launch guards, content system + Decap CMS, netlify.toml, Next 16.5.3, dev audit fix (0 vulns), JSON-LD, sitemap lastmod, OG image, explore filters in URL, menu Esc/focus fix, Vitest (20), Lighthouse CI, Playwright (9 specs).
- CI `verify` (lint, typecheck, unit, build, playwright, lhci) green on merged head. Local checks all pass.
- Lighthouse: a11y + best-practices >=0.9; warns: SEO 0.63 on demo business (noindex, expected), explore perf 0.79.

## Decisions + why
- Merge commits (not squash) so commits stay separately reviewable; merges only on explicit user ask.
- JSON-LD only emits held facts (no placeholder email, invented dates/ratings); demo/sample/unpublished get none.
- Lighthouse fails <0.9 a11y/best-practices; SEO/perf warn; upload target = filesystem (never public storage).
- Menu open state derived from path it opened on (lint forbids setState in effect).
- e2e static server is own script (scripts/serve-out.mjs); PW_CHROMIUM_PATH for local Chromium.

## Gotchas
- PreToolUse hook: max 10 chained statements, 500 chars/Bash cmd, no inline node/python. Use scratchpad files; commit msg via git commit -F.
- Formatter hook reflows edited files; re-Read before multi-line Edit.
- gh porcelain blocked; use gh api REST. Draft->ready: POST pulls/N/ccr/ready_for_review. Merge: PUT pulls/N/merge (pin sha).
- Mutation-check new tests (Esc-focus test passed on broken code until focus moved onto a menu link).
- Never `pkill -f`; kill by PID. Placeholder domain/emails in lib/config.ts; `LAUNCH_CHECK=1 npm run check-launch` lists blockers.
- Stop hook wants this file committed alone.

## Open questions
- Hosting: Cloudflare Pages vs Netlify? Real domain?
- Who receives business submissions; email provider?
- Native Gilbertese reviewer?
