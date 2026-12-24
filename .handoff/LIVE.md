# LIVE handoff: Discover Kiribati
Updated 2026-12-24. main = 25fe42b (PRs #1, #2, #3 all merged). No open PRs. Local branch claude/sitemap-trailing-slash is merged/stale: start new work from a fresh branch off origin/main.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site is LIVE and public; remaining work is owner-side or needs owner material.

## Next steps
1. Ask user what next (last question: "What should I take on next?", no answer yet).
2. Owner-side: real domain (then change NEXT_PUBLIC_SITE_URL in CF project discover-kiribati-site > Settings > Variables and redeploy); real contact emails in lib/config.ts (hello@/listings@ still *.example); remove unused CF token secret (env Network secrets) + delete Netlify project discover-kiribati-preview (user cleanup, I cannot).
3. CMS login: GitHub OAuth App + CF secrets GITHUB_CLIENT_ID/GITHUB_CLIENT_SECRET (functions/ already compiled in CF build).
4. Business form endpoint (replace mailto): Pages Function + Turnstile; needs recipient, provider, Turnstile key from owner.
5. Phase 4 left: Gilbertese i18n (native reviewer), image pipeline (real photos + credit/licence).
6. Do not set LAUNCH_CHECK / NEXT_PUBLIC_LAUNCH_MODE=production until placeholders are gone (build fails / hides demo notices).

## State
- LIVE: https://discover-kiribati-site.pages.dev (CF Pages project discover-kiribati-site, Git-connected to dsc26support-beep/DiscoverKiribati, prod branch main, `npm run build`, output `out`, env NODE_VERSION=22 + NEXT_PUBLIC_SITE_URL=pages.dev URL). Auto-rebuilds on push to main.
- Verified live after PR #3: all 19 sitemap URLs end in "/" and return 200 directly; robots.txt points at real sitemap.
- GitHub default branch = main (user switched, verified). Old branch claude/optimistic-franklin-g1xbdy still on GitHub by user choice (delete blocked for me; user could not delete).
- CF account be47c64b6c7f8bd288614f7a0c3c626a also has fake-photo-checker: never touch. Empty direct-upload project discover-kiribati was deleted.
- Netlify preview discover-kiribati-preview: login-walled (401), unused.

## Decisions + why
- Site URL set via CF env var (URL is env-driven), not code.
- absoluteUrl() adds trailing slash to page paths, not files: site uses trailingSlash:true, slashless = 308 redirect.
- Merges only on explicit user ask; merge commits (keeps commits separate). Never route around denials (settings/branch-delete 403, Netlify 422).
- CF Git project created via MCP (no token): saved CF token never validated (6111).

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 statements/500 chars/no inline node; use scratchpad scripts + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. New hosts need update_environment (user approves card). Never write tokens to files.
- Pushing handoff to a merged branch is harmless but never reaches main.

## Open questions
- Real domain? Cloudflare Pages as final host (vs Netlify)?
- Who receives business submissions; native Gilbertese reviewer?
