# LIVE handoff: Discover Kiribati
Updated 2026-12-24. main = 25fe42b (PRs #1, #2, #3 all merged). No open PRs. Local branch claude/sitemap-trailing-slash is merged/stale: start new work from a fresh branch off origin/main.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site is LIVE and public. Current task: CMS login (Decap + GitHub OAuth).

## Next steps
1. WAITING on user for CMS login. User said "configure GITHUB_CLIENT_ID" but gave no value. Need from user: Client ID (not secret, ok to paste in chat). They create GitHub OAuth App at github.com/settings/developers: homepage https://discover-kiribati-site.pages.dev, callback https://discover-kiribati-site.pages.dev/api/callback (must match exactly).
2. When Client ID arrives: PATCH CF project discover-kiribati-site deployment_configs.production.env_vars GITHUB_CLIENT_ID (plain_text) via cloudflare MCP execute (account be47c64b6c7f8bd288614f7a0c3c626a), then POST .../deployments (new FormData()) to rebuild; wait ~2 min; check stages.
3. User MUST add GITHUB_CLIENT_SECRET themselves in CF dashboard (Settings > Variables and Secrets > Production, type Secret). NEVER ask them to paste it in chat; I do not set it.
4. Test after both set: curl -I https://discover-kiribati-site.pages.dev/api/auth -> expect 302 to github.com/login/oauth/authorize (currently 500 "GITHUB_CLIENT_ID is not configured"). Full login needs user's GitHub account; editors need write access to repo.
5. Owner-side: real domain (then change NEXT_PUBLIC_SITE_URL in CF + update OAuth callback URL); real contact emails in lib/config.ts (hello@/listings@ still *.example); remove unused CF token secret from env Network secrets + delete Netlify project discover-kiribati-preview.
6. Business form endpoint (replace mailto): Pages Function + Turnstile; needs recipient, provider, Turnstile key.
7. Phase 4 left: Gilbertese i18n (native reviewer), image pipeline (real photos + credit/licence).
8. Do not set LAUNCH_CHECK / NEXT_PUBLIC_LAUNCH_MODE=production until placeholders gone.

## State
- LIVE: https://discover-kiribati-site.pages.dev (CF Pages project discover-kiribati-site, Git-connected, prod branch main, `npm run build`, out `out`). Env now: NEXT_PUBLIC_SITE_URL, NODE_VERSION only.
- CMS pieces verified live: /admin/ 200 (CSP allows unpkg), /api/auth 500 until ID set, /api/callback 200. Code: functions/api/auth.ts + callback.ts, public/admin/cms-config.js (repo dsc26support-beep/DiscoverKiribati, branch main, editorial_workflow = edits become PRs).
- GitHub default branch = main. Old branch claude/optimistic-franklin-g1xbdy remains by user choice (delete blocked for me).
- CF account also has fake-photo-checker: never touch. Netlify preview unused/login-walled.

## Decisions + why
- Client ID set by me (public value); client secret by user only (secret must never pass through chat).
- OAuth scope is `repo` (functions/api/auth.ts:18): editors' tokens reach all their repos; flagged to user, keep editor list short.
- Merges only on explicit user ask; merge commits. Never route around denials (settings/branch-delete 403, Netlify 422).

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 statements/500 chars/no inline node; scratchpad scripts + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. New hosts need update_environment (user approves). Never write tokens to files.
- CF env var changes only apply to NEW deployments (trigger rebuild).

## Open questions
- Client ID value? Real domain? Who receives business submissions; native Gilbertese reviewer?
