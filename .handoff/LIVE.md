# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = 05dc587 (PRs #1-#5 merged). Branch claude/memory-links-steps is merged/stale: start new work from fresh branch off origin/main.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. CMS login fix (PR #4) and CLAUDE.md memory (PR #5) merged.

## Next steps
1. WAITING on user: (a) retest https://discover-kiribati-site.pages.dev/admin/ (private window) > Login with GitHub; real sign-in + save NOT verified by me. (b) NEW REQUEST (below).
2. NEW REQUEST: "site is plain: use skill in C:\Users\moten\OneDrive\Desktop\10K Websites (user's Windows PC), but ask me for the Hero video; when done, research+create content in order: businesses, destinations, experiences, journal articles."
   - BLOCKER: skill is on user's PC. list_computer_folders returned empty (no folder shared). Offered: zip+upload to chat, or share via desktop app Settings > Claude Code > Remote Control (may not work for cloud). Waiting for choice.
   - Then: read skill, ask for hero video (give format/size advice), redesign with skill, then content.
3. Content rules: never invent phone/email/prices/hours/affiliate IDs; unverifiable facts -> "needs verification" (honesty-first: listingStatus, verificationStatus, DisclosureLabel; content in content/<collection>/<slug>.json, Zod-validated by scripts/validate-content.ts). Network is allowlisted, so research sources may be limited: say so.
4. Owner-side (don't start unasked): real domain (NEXT_PUBLIC_SITE_URL in CF + OAuth callback URL), real contact emails in lib/config.ts, remove unused CF token secret, delete Netlify project discover-kiribati-preview, business form endpoint (Pages Function+Turnstile), Gilbertese i18n, image pipeline.

## State
- LIVE https://discover-kiribati-site.pages.dev (CF Pages project discover-kiribati-site, Git-connected, prod main, rebuild ~1-2 min). Env: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET (user-added), NEXT_PUBLIC_SITE_URL, NODE_VERSION=22.
- CF account be47c64b6c7f8bd288614f7a0c3c626a; fake-photo-checker project: never touch.
- CLAUDE.md in repo root: ALWAYS give numbered steps + exact links (user standing rule); never ask for secrets in chat.

## Decisions + why
- CMS crash fix: renamed window.CMS_CONFIG -> KIRIBATI_CMS_CONFIG + CMS_MANUAL_INIT=true (see tests/admin-cms.test.ts).
- Merges only on explicit user ask ("Merge when green" = yes after CI green); merge commits pinned to head sha; unsubscribe after.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 statements/500 chars/no inline node; scratchpad scripts + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. Proxy 403s repo settings writes + branch deletes.
- New container: npm ci before lint/test. Handoff offer hook at ~200k ctx: user already chose Keep going.

## Open questions
- How will user share the 10K Websites skill? Hero video: what, format?
- Does real CMS login + save work? Real domain?
