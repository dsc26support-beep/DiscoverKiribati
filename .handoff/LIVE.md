# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = f1808f2 (PRs #1-#11 merged). No PR open. Branch claude/mwakete-listings is merged/stale: start new work from a fresh branch off origin/main.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Content phase done as hidden drafts; next is owner review + publishing.

## Next steps
1. WAITING on user: "What should I work on next?" Offered: draft friendly owner-contact messages (English + Gilbertese draft for a native speaker to check) for the 13 business drafts. Do not start unasked.
2. User reviews hidden drafts in https://discover-kiribati-site.pages.dev/admin/ and publishes after owner confirmation (needs verificationStatus != unverified + lastReviewed date for published). Respectful-travel article needs an I-Kiribati reviewer.
3. Still unreported by user: iPhone check of hero film (Safari scrubbing NOT verified by me); hero photo credit line (user said they have permission; heroFootage.cleared=true, credit null).
4. Owner-side: real domain (NEXT_PUBLIC_SITE_URL + OAuth callback), CMS /admin/ login retest (real sign-in + save never verified), remove unused CF token secret, delete Netlify preview, business form provider+Turnstile (mailto for now), Gilbertese i18n, real photos with credit+licence, launch blockers: domain, NEXT_PUBLIC_LAUNCH_MODE, demo businesses/sample content.
5. Known: old sample article URL /journal/planning-a-first-trip-to-kiribati/ still served from Cloudflare edge cache (s-maxage 7 days); site itself 404s. Clears by itself.

## State
- LIVE https://discover-kiribati-site.pages.dev. Public: 6 destinations (incl. Phoenix Islands), 5 experiences, hero = user's photo slideshow, official email admin@mwakete.com, video range support.
- HIDDEN (data layer filters draft/unpublished): 13 business drafts (3 Kiritimati lodges + 5 Tarawa stays from web research, all unverified, no contacts/prices; 5 Mwakete sellers: Nei Recharge, Betio General Store, Tenana Car Rentals, Burabonita, Tekataake Restaurant, mwaketeSeller, details-pending-confirmation, link to mwakete.com/store.html?store=<slug>, NO phones copied) + 5 articles (unpublished). 8 original demo businesses still public (labelled demo).
- Docs: docs/content-research.md (sources + what to check), ADMIN_GUIDE.md (drafts hidden). CLAUDE.md: ALWAYS numbered steps + exact links; never ask for secrets in chat.
- Mwakete: static site on GitHub Pages; data from a Google Apps Script web app (read-only public actions listStores, getStorePublicInfo, listProducts, listTopStores); 7 stores total; skipped Tiritobwa Store (no data) and "Takoronga Police" (not a business). Fetch scripts in scratchpad/sources.
- Env: personal env "DiscoverKiribati" (env_01FLXSad9u5PU8DSru9SPrh1), allowlist includes reference sites, mwakete.com, script.google.com, script.googleusercontent.com. visitkiribati.* allowed but domain redirects to an unrelated Spanish site (not used).

## Decisions + why
- No invented/copied contact details or prices; seller phones not copied (consent was for Mwakete only).
- Drafts were visible on the site before PR #10 despite CMS label "not public": fixed; empty collections need lib/staticParams.ts placeholder for static export.
- Merges only on explicit user ask (user merged #11 themselves); merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero and .../sources) + git commit -F. Run Bash from repo root (cwd inside content/ once wrote a stray .handoff file). Stop hook wants LIVE.md committed alone.
- Wikipedia API rate limit: ~1 request/25 s. ruff lints scratchpad .py files. gh porcelain blocked; use gh api. New container: npm ci; ffmpeg via apt.

## Open questions
- Next task? Owner-contact messages wanted? Hero credit line? iPhone result? Real domain?
