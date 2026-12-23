# LIVE handoff: Discover Kiribati
Updated 2026-12-23. PR #1 and PR #2 MERGED into main (head ac696be). Work branch claude/optimistic-franklin-g1xbdy has no open PR.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise, Cloudflare Pages) from demo to launchable. Phase 4 part 1 merged; rest blocked on owner. User wants the website link viewable publicly ("Make it public").

## Next steps
1. Netlify preview http://discover-kiribati-preview.netlify.app still returns 401 (redirects to app.netlify.com/edge-access). Could NOT make it public: project reports no password/SSO, but update-visitor-access-controls returns 422 for both attempts (all-projects and non-production-projects). User asked to check Netlify dashboard: Project configuration > Access & security > Visitor access, and Team settings for a default protection. Asked: "I'll check Netlify" vs "Try another host" (no answer yet). After they change it, curl pages (expect 200) and report.
2. If user picks another host: Cloudflare Pages is the documented target (needs their account/credentials; no tool access verified).
3. Preview is a ONE-OFF upload of main. Keep current: link GitHub repo in Netlify UI, or redeploy via Netlify deploy-site tool.
4. Owner: switch GitHub default branch to `main` (Settings > Branches); this session's proxy 403s repo settings writes (do not route around). CMS targets `main`.
5. Phase 4 left: Gilbertese i18n (needs native reviewer), image pipeline (needs real photos + credit/licence).
6. Business form endpoint (replace mailto): Pages Function + Turnstile. BLOCKED on owner: recipient, provider, Turnstile key.
7. Owner: real domain + contact emails, Cloudflare env vars (NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_LAUNCH_MODE, LAUNCH_CHECK), GitHub OAuth App for CMS.
8. New work: fast-forward branch to origin/main, draft PR, subscribe.

## State
- Netlify project discover-kiribati-preview (site id 80dfd154-77d1-41b7-b578-cc045cb416f2), deploy 6b2b384c... ready. Never viewed by me (behind login). Plan nf_team_dev.
- Env network allowlist (user-approved) now includes api.netlify.com, netlify-mcp.netlify.app, discover-kiribati-preview.netlify.app.
- main has: launch guards, content system + Decap CMS, Next 16.5.3 (0 vulns), JSON-LD, sitemap lastmod, OG image, explore URL filters, menu Esc/focus, Vitest 20, Lighthouse CI, Playwright 9. CI green.

## Decisions + why
- Merge commits; merges only on explicit user ask.
- Did not bypass/guess around Netlify protection after 422; reported instead and gave manual steps.
- Making preview public exposes demo content; home page indexable (only demo/sample detail pages noindex): user knows and chose public.
- Deploy token signed + short-lived: scratch script outside repo, deleted after use; never commit.

## Gotchas
- Node fetch ignores proxy: use NODE_USE_ENV_PROXY=1 (Node >=22.21). Never disable TLS/unset HTTPS_PROXY.
- PreToolUse hook: max 10 chained statements, 500 chars/Bash cmd, no inline node/python. Use scratchpad files; commit msg via git commit -F.
- Formatter hook reflows edited files; re-Read before multi-line Edit.
- gh porcelain blocked; use gh api REST. Draft->ready: POST pulls/N/ccr/ready_for_review. Merge: PUT pulls/N/merge (pin sha).
- Mutation-check new tests. Never `pkill -f`; kill by PID.
- Placeholder domain/emails in lib/config.ts; `LAUNCH_CHECK=1 npm run check-launch` lists blockers.
- Stop hook wants this file committed alone.

## Open questions
- Why 401 despite no project-level protection (team default? plan limit?). 
- Hosting: Cloudflare Pages vs Netlify? Real domain?
- Who receives business submissions; email provider? Native Gilbertese reviewer?
