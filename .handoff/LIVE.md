# LIVE handoff: Discover Kiribati
Updated 2026-12-23. main = ac696be (PR #1, #2 merged). Branch claude/sitemap-trailing-slash, PR #3 (draft) -> main, CI verify GREEN on a6ce334, mergeable/clean. Subscribed to PR #3.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site is LIVE and public; remaining work is mostly owner-side.

## Next steps
1. WAITING on user: asked "merge PR #3?" Do NOT merge without their explicit yes. Procedure: POST repos/dsc26support-beep/DiscoverKiribati/pulls/3/ccr/ready_for_review, then PUT .../pulls/3/merge (merge_method=merge, pin head sha). Then unsubscribe PR #3. Cloudflare rebuilds main automatically; after ~2 min verify live sitemap URLs end in "/" (https://discover-kiribati-site.pages.dev/sitemap.xml).
2. Owner-side: real domain (then change NEXT_PUBLIC_SITE_URL in CF project discover-kiribati-site > Settings > Variables, redeploy); real contact emails in lib/config.ts (hello@/listings@ still *.example); remove unused CF token secret + Netlify project (user cleanup); old branch claude/optimistic-franklin-g1xbdy left on purpose (user could not delete; proxy blocks deletes).
3. CMS login: GitHub OAuth App + CF secrets GITHUB_CLIENT_ID/GITHUB_CLIENT_SECRET (functions/ already compiled in CF build).
4. Business form endpoint (replace mailto): Pages Function + Turnstile; needs recipient, provider, Turnstile key from owner.
5. Phase 4 left: Gilbertese i18n (native reviewer), image pipeline (real photos + credit/licence).
6. Do not set LAUNCH_CHECK/NEXT_PUBLIC_LAUNCH_MODE=production until placeholders gone (build fails / hides demo notices).

## State
- LIVE: https://discover-kiribati-site.pages.dev (CF Pages project discover-kiribati-site, Git-connected to dsc26support-beep/DiscoverKiribati, prod branch main, build `npm run build`, out dir `out`, env NODE_VERSION=22, NEXT_PUBLIC_SITE_URL=pages.dev URL). Verified 200s; robots/sitemap/OG now use real address.
- GitHub default branch = main (user switched, verified).
- Leftover: Netlify preview discover-kiribati-preview (login-walled 401), unused. CF account be47c64b6c7f8bd288614f7a0c3c626a also has fake-photo-checker: never touch.
- PR #3: absoluteUrl() in lib/config.ts adds trailing slash to page paths (not files); tests/absolute-url.test.ts (4 tests, 2 fail on old code). Sitemap was 18/19 slashless (308 redirects). 24 unit + 9 e2e pass.

## Decisions + why
- Set site URL via CF env var, not code: URL is env-driven, no PR needed.
- Merges only on explicit user ask; merge commits. Never route around denials (settings/branch-delete 403, Netlify 422).
- Created CF Git project via MCP (no token): saved CF token never worked (6111).

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 statements/500 chars/no inline node; use scratchpad scripts + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. New hosts need update_environment (user approves card). Never write tokens to files.
- Handoff commits to PR branch re-run CI (harmless, handoff-only).

## Open questions
- Merge PR #3? Real domain? Cloudflare Pages as final host (vs Netlify)?
- Who receives business submissions; native Gilbertese reviewer?
