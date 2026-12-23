# LIVE handoff: Discover Kiribati
Updated 2026-12-22. Branch claude/optimistic-franklin-g1xbdy, PR #2 (draft) -> main. PR #1 MERGED (58b59cb).

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise, Cloudflare Pages) from demo to launchable. User said "start Phase 4"; best choices, no-decision items first.

## Next steps
1. PR #2: wait for CI on 29d5f76 (Playwright step new on GitHub runners: `playwright install --with-deps chromium`). Fix if red. Asked user: merge PR #2 once green? (needs their yes; never merge unasked).
2. Owner must switch GitHub default branch to `main` (Settings > Branches). Repo default is still the work branch; proxy 403s settings writes. CMS config targets `main`.
3. Live preview: Netlify project `discover-kiribati-preview` (site id 80dfd154-77d1-41b7-b578-cc045cb416f2) EMPTY. Sandbox 403s netlify hosts. User must allow netlify.com + *.netlify.app in env Network access, or link repo in Netlify UI.
4. Phase 4 left: Gilbertese i18n (/gil; needs native reviewer), image pipeline (sharp/srcset; needs real photos + credit/licence).
5. Business form endpoint (replace mailto): Pages Function + Turnstile. BLOCKED on owner: recipient, provider, Turnstile key.
6. Owner: real domain + contact emails, Cloudflare env vars, GitHub OAuth App for CMS.

## State
- Merged earlier: import, launch guards, content system + Decap CMS, netlify.toml, Next 16.5.3, dev audit fix (0 vulns).
- PR #2 commits: 83b3b34 JSON-LD/sitemap lastmod/OG image; 903ef8d explore filters in URL + menu Esc/focus; 5c3e9e2 Vitest (20 tests) + Lighthouse CI; 29d5f76 Playwright (9 specs). CI verify green on first three.
- Local: lint, typecheck, npm test, npm run test:e2e, build (37 pages) all pass. Lighthouse: a11y + best-practices >=0.9; warns: SEO 0.63 on demo business (noindex, expected), explore perf 0.79.

## Decisions + why
- JSON-LD only emits held facts (no placeholder email, no invented dates/ratings); demo/sample/unpublished get none.
- Sitemap lastModified only for legal pages + businesses with lastReviewed.
- Lighthouse: fail <0.9 a11y/best-practices; SEO/perf warn only; upload target = filesystem (not public storage).
- Menu open state derived from path it opened on (lint rule react-hooks/set-state-in-effect forbids setState in effect).
- e2e static server is own script (scripts/serve-out.mjs), no dep; PW_CHROMIUM_PATH env for local Chromium.

## Gotchas
- PreToolUse hook: max 10 chained statements, 500 chars per Bash cmd, no inline node/python. Use scratchpad files; commit msg via git commit -F.
- Formatter hook reflows edited files; re-Read before multi-line Edit.
- gh porcelain blocked; use gh api REST. Draft->ready: POST pulls/N/ccr/ready_for_review. Merge: PUT pulls/N/merge.
- Weak test lesson: Esc-focus test passed on broken code until focus was moved onto a menu link first. Mutation-check new tests.
- Never `pkill -f`; kill by PID. Placeholder domain/emails in lib/config.ts; `LAUNCH_CHECK=1 npm run check-launch` lists blockers.
- Stop hook wants this file committed alone.

## Open questions
- Hosting: Cloudflare Pages vs Netlify? Real domain?
- Who receives business submissions; email provider?
- Native Gilbertese reviewer?
