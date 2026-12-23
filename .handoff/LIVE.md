# LIVE handoff: Discover Kiribati
Updated 2026-12-23. PR #1 and PR #2 MERGED into main (head ac696be). Work branch claude/optimistic-franklin-g1xbdy has no open PR.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise, Cloudflare Pages) from demo to launchable. Phase 4 part 1 merged; rest blocked on owner. User last asked "Give me the link to the website".

## Next steps
1. Awaiting user answer: make Netlify preview public or keep login-only? Site returns 401 -> app.netlify.com/edge-access (Netlify site protection). Do NOT change access without their yes. If public: it holds demo content, home page is indexable (only demo/sample detail pages are noindex).
2. Preview is a ONE-OFF upload of main. To keep it current: user links GitHub repo in Netlify UI, or redeploy via Netlify deploy-site tool.
3. Owner: switch GitHub default branch to `main` (Settings > Branches). Repo default is still the work branch; this session's proxy 403s repo settings writes (do not route around). CMS targets `main`.
4. Phase 4 left: Gilbertese i18n (/gil; needs native reviewer), image pipeline (sharp/srcset; needs real photos + credit/licence).
5. Business form endpoint (replace mailto): Pages Function + Turnstile. BLOCKED on owner: recipient, provider, Turnstile key.
6. Owner: real domain + contact emails, Cloudflare env vars (NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_LAUNCH_MODE, LAUNCH_CHECK), GitHub OAuth App for CMS.
7. New work: fast-forward branch to origin/main, draft PR, subscribe.

## State
- Netlify project discover-kiribati-preview (site id 80dfd154-77d1-41b7-b578-cc045cb416f2) deployed OK (deploy 6b2b384c...), URL http://discover-kiribati-preview.netlify.app. Not viewed by me (behind login).
- User approved env network allowlist add: api.netlify.com, netlify-mcp.netlify.app, discover-kiribati-preview.netlify.app (Default env, personal).
- On main: import, launch guards, content system + Decap CMS, netlify.toml, Next 16.5.3, 0 vulns, JSON-LD, sitemap lastmod, OG image, explore URL filters, menu Esc/focus, Vitest (20), Lighthouse CI, Playwright (9). CI green on merged head.

## Decisions + why
- Merge commits, merges only on explicit user ask.
- JSON-LD only emits held facts; demo/sample/unpublished get none.
- Lighthouse fails <0.9 a11y/best-practices; SEO/perf warn; upload target filesystem only.
- Deploy token is signed + short-lived: kept in a scratch script outside repo, deleted after use; never commit it.

## Gotchas
- Node fetch ignores proxy: run Node tools with NODE_USE_ENV_PROXY=1 (Node >=22.21) (fixed Netlify deploy "fetch failed"). Never disable TLS/unset HTTPS_PROXY.
- PreToolUse hook: max 10 chained statements, 500 chars/Bash cmd, no inline node/python. Use scratchpad files; commit msg via git commit -F.
- Formatter hook reflows edited files; re-Read before multi-line Edit.
- gh porcelain blocked; use gh api REST. Draft->ready: POST pulls/N/ccr/ready_for_review. Merge: PUT pulls/N/merge (pin sha).
- Mutation-check new tests. Never `pkill -f`; kill by PID.
- Placeholder domain/emails in lib/config.ts; `LAUNCH_CHECK=1 npm run check-launch` lists blockers.
- Stop hook wants this file committed alone.

## Open questions
- Public vs login-only preview? Hosting: Cloudflare Pages vs Netlify? Real domain?
- Who receives business submissions; email provider?
- Native Gilbertese reviewer?
