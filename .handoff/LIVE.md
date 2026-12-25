# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = b297dde (PRs #1-#4 merged). PR #4 merged + unsubscribed. Branch claude/cms-admin-fix is merged/stale: start new work from fresh branch off origin/main.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Current task: CMS login (Decap + GitHub OAuth) at /admin/.

## Next steps
1. WAITING on user: they retest https://discover-kiribati-site.pages.dev/admin/ (private window / Ctrl+Shift+R) > Login with GitHub. Fix is live (verified CMS_MANUAL_INIT in served HTML). Real sign-in + saving an entry NOT verified by me (needs their GitHub). If error: get exact text/screenshot.
2. Editors need write access to dsc26support-beep/DiscoverKiribati; edits become PRs (editorial workflow). OAuth scope is `repo` (functions/api/auth.ts:18), flagged to user.
3. Owner-side: real domain (change NEXT_PUBLIC_SITE_URL in CF + OAuth callback URL + redeploy), real contact emails in lib/config.ts, remove unused CF token secret (env Network secrets), delete Netlify project discover-kiribati-preview.
4. Business form endpoint (replace mailto): Pages Function + Turnstile; needs recipient, provider, Turnstile key.
5. Phase 4 left: Gilbertese i18n (native reviewer), image pipeline (real photos + credit/licence).
Do not start 3-5 without asking.

## State
- LIVE https://discover-kiribati-site.pages.dev (CF Pages project discover-kiribati-site, Git-connected, prod branch main, rebuilds on push ~1-2 min). Prod env: GITHUB_CLIENT_ID (plain), GITHUB_CLIENT_SECRET (secret, user-added), NEXT_PUBLIC_SITE_URL, NODE_VERSION=22. /api/auth 302 -> github OK.
- CF account be47c64b6c7f8bd288614f7a0c3c626a; fake-photo-checker project: never touch.
- GitHub default branch = main. Old branch claude/optimistic-franklin-g1xbdy left by user choice.

## Decisions + why
- CMS crash fixed in PR #4, two causes: (a) global window.CMS_CONFIG collides with Decap's own read (skips defaults -> allowNewEntries error): renamed KIRIBATI_CMS_CONFIG; (b) Decap auto-inits and index.html called CMS.init again (removeChild error): CMS_MANUAL_INIT=true before script. Either alone insufficient. tests/admin-cms.test.ts guards both (27 tests total).
- Found by repro with decap-cms@3.17.1 (npm) + test-repo backend + Playwright in scratchpad (not in repo).
- Merges only on explicit user ask; merge commits pinned to head sha. Client secret only ever entered by user, never via chat.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 statements/500 chars/no inline node; use scratchpad scripts + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. Proxy 403s repo settings writes + branch deletes.
- New container: npm ci before lint/test. CF env var changes need a new deployment.

## Open questions
- Does real login + saving work now?
- Real domain? Who receives business submissions? Native Gilbertese reviewer?
