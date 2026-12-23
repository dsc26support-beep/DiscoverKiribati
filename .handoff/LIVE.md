# LIVE handoff: Discover Kiribati
Updated 2026-12-23. PR #1 and PR #2 MERGED into main (head ac696be). Work branch claude/optimistic-franklin-g1xbdy has no open PR. Older detail: .handoff/20261223-0335-cloudflare-pages-deploy.md (now superseded: site is LIVE).

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Public link delivered; remaining work is owner-side.

## Next steps
1. User must set GitHub default branch to `main` (Settings > Branches > switch icon > main > Update). I retried PATCH once: proxy 403 "Repository settings writes are not permitted". Do NOT seek another route. When user says done, verify: `gh api repos/dsc26support-beep/DiscoverKiribati --jq .default_branch`. Then offer to delete old work branch (ask first).
2. Cleanup offers (ask first): delete empty CF project `discover-kiribati` (direct-upload, unused); remove saved CF token secret (invalid, unused); Netlify preview project (login-walled 401) keep/delete.
3. Real launch: domain + contact emails in lib/config.ts; CF env vars NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_LAUNCH_MODE, LAUNCH_CHECK (do NOT set LAUNCH_CHECK until placeholders gone, build fails); robots.txt/sitemap still point to https://discoverkiribati.example.
4. CMS login: GitHub OAuth App + CF secrets GITHUB_CLIENT_ID/GITHUB_CLIENT_SECRET (functions/ already compiled in CF build).
5. Business form endpoint (replace mailto): Pages Function + Turnstile; needs recipient, provider, Turnstile key from owner.
6. Phase 4 left: Gilbertese i18n (native reviewer), image pipeline (real photos + credit/licence).

## State
- LIVE: https://discover-kiribati-site.pages.dev (CF Pages, Git-connected to dsc26support-beep/DiscoverKiribati, prod branch main, build `npm run build`, output `out`, NODE_VERSION=22). Build passed, 161 files. Checked 200: /, /explore/, /destinations/south-tarawa/, /businesses/tabon-te-keekee-guesthouse/, /sitemap.xml, /robots.txt. Auto-rebuild on push to main.
- Demo content, indexable home; only demo/sample/unpublished detail pages noindex.
- CF account be47c64b6c7f8bd288614f7a0c3c626a; unrelated project fake-photo-checker: never touch.
- Env allowlist (user-approved): api.netlify.com, netlify-mcp.netlify.app, discover-kiribati-preview.netlify.app, discover-kiribati-site.pages.dev.

## Decisions + why
- Created Git-connected project via CF MCP (no token): token route failed 3x with 6111 (bad saved value); MCP could create project because CF GitHub app already had repo access. Direct-upload project can't convert to Git.
- Merges only on explicit user ask; merge commits. Never bypass denials (Netlify 422 protection, proxy settings 403).

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 statements/500 chars/no inline node; use scratchpad scripts. Stop hook wants LIVE.md committed alone.
- Never write tokens to files/commits.
- gh porcelain blocked; use gh api. New hosts need update_environment (user approves card).

## Open questions
- Real domain? Cloudflare Pages as final host (vs Netlify)?
- Delete leftovers (CF empty project, token secret, Netlify project)?
- Who receives business submissions; native Gilbertese reviewer?
