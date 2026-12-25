# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = 25fe42b (PRs #1-#3 merged). Branch claude/cms-admin-fix, PR #4 (draft) -> main, subscribed. Awaiting CI + user ok to merge.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Current task: CMS login (Decap + GitHub OAuth) at /admin/.

## Next steps
1. PR #4 (CMS crash fix): check CI (verify job). User was asked "merge PR #4 once CI is green?" (no answer yet). Do NOT merge without explicit yes. Procedure: POST pulls/4/ccr/ready_for_review, PUT pulls/4/merge (merge_method=merge, pin head sha), unsubscribe. CF rebuilds main ~2 min.
2. After merge, user retests: https://discover-kiribati-site.pages.dev/admin/ in private window / Ctrl+Shift+R (cache) > Login with GitHub. Real sign-in + saving an entry NOT verified by me (needs their GitHub). If new errors: ask for exact text/screenshot.
3. Editors need write access to dsc26support-beep/DiscoverKiribati. OAuth scope is `repo` (functions/api/auth.ts:18), flagged to user.
4. Owner-side: real domain (change NEXT_PUBLIC_SITE_URL in CF + OAuth callback URL), real contact emails in lib/config.ts, remove unused CF token secret (env Network secrets) + delete Netlify project discover-kiribati-preview.
5. Business form endpoint (replace mailto): Pages Function + Turnstile; needs recipient, provider, Turnstile key.
6. Phase 4 left: Gilbertese i18n (native reviewer), image pipeline (real photos + credit/licence).

## State
- LIVE https://discover-kiribati-site.pages.dev (CF Pages project discover-kiribati-site, Git-connected, prod branch main). Prod env: GITHUB_CLIENT_ID (plain), GITHUB_CLIENT_SECRET (secret, user-added), NEXT_PUBLIC_SITE_URL, NODE_VERSION=22. /api/auth 302 -> github OK; /api/callback sees both values.
- Cloudflare MCP needed re-auth after container move; works now (claude.ai connector settings). CF account be47c64b6c7f8bd288614f7a0c3c626a; fake-photo-checker: never touch.
- GitHub default branch = main. Old branch claude/optimistic-franklin-g1xbdy left by user choice.

## Decisions + why
- CMS crash = 2 causes, both fixed in PR #4: (a) config global window.CMS_CONFIG collides with Decap's own read of that name (skips defaults, collection type undefined -> allowNewEntries error): renamed window.KIRIBATI_CMS_CONFIG; (b) Decap auto-inits, index.html called CMS.init again -> removeChild error: set window.CMS_MANUAL_INIT=true before script. Either alone insufficient.
- Reproduced with decap-cms@3.17.1 from npm + test-repo backend + Playwright (scratch dir, not in repo). tests/admin-cms.test.ts guards both (fail on old files).
- Client ID set by me (public); client secret only by user, never via chat. Merges only on explicit user ask; merge commits.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 statements/500 chars/no inline node; scratchpad scripts + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. Proxy 403s repo settings writes + branch deletes. Never write tokens to files.
- New container: run `npm ci` before lint/test. CF env var changes need a new deployment (POST .../deployments with new FormData()).

## Open questions
- Merge PR #4? Does real login + saving work after fix?
- Real domain? Who receives business submissions; native Gilbertese reviewer?
