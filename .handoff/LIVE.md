# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = f1808f2 (PRs #1-#11 merged). Branch claude/owner-outreach, PR #12 (draft, docs only) -> main, subscribed. Awaiting CI + user ok to merge.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Content exists as hidden drafts; next is owner confirmation + publishing.

## Next steps
1. PR #12 (docs/owner-outreach.md: copy-ready messages A/B/C + reply workflow): asked "merge PR #12 once CI is green?" (no answer yet). Do NOT merge without explicit yes ("Merge when green" = yes). Procedure: POST pulls/12/ccr/ready_for_review, PUT pulls/12/merge (merge_method=merge, pin head sha), unsubscribe.
2. User sends messages (Mwakete sellers first), then fills drafts in https://discover-kiribati-site.pages.dev/admin/ and publishes only after owner says yes (needs verificationStatus = information-supplied-by-business + lastReviewed date; remove the "DRAFT ... NOT been confirmed" sentence).
3. Flag to user: Message A says MainKT "also runs Mwakete": from the brief, unverified. No Gilbertese version (can't guarantee accuracy): a fluent speaker should translate/check.
4. Still unreported by user: iPhone check of hero film (Safari scrubbing NOT verified by me); hero photo credit line (user said they have permission; heroFootage.cleared=true, credit null).
5. Owner-side: real domain (NEXT_PUBLIC_SITE_URL + OAuth callback), CMS /admin/ login retest (real sign-in + save never verified), remove unused CF token secret, delete Netlify preview, business form provider+Turnstile (mailto for now), Gilbertese i18n, real photos with credit+licence. Launch blockers: domain, NEXT_PUBLIC_LAUNCH_MODE, demo businesses/sample content. Don't start unasked.
6. Known: old sample article URL /journal/planning-a-first-trip-to-kiribati/ still served from Cloudflare edge cache (s-maxage 7 days); site itself 404s. Clears by itself.

## State
- LIVE https://discover-kiribati-site.pages.dev. Public: 6 destinations, 5 experiences, hero = user's photo slideshow, official email admin@mwakete.com, video range support.
- HIDDEN (data layer filters draft/unpublished): 13 business drafts (8 web-researched: 3 Kiritimati lodges + 5 Tarawa stays, unverified, no contacts/prices; 5 Mwakete sellers: Nei Recharge, Betio General Store, Tenana Car Rentals, Burabonita, Tekataake Restaurant, no phones copied) + 5 articles (unpublished). 8 original demo businesses still public (labelled demo).
- Docs: docs/content-research.md, docs/owner-outreach.md (PR #12), ADMIN_GUIDE.md. CLAUDE.md: ALWAYS numbered steps + exact links; never ask for secrets in chat.
- Mwakete: static GitHub Pages site; data via Google Apps Script public read actions (listStores etc.); skipped Tiritobwa Store and "Takoronga Police".
- Env: personal env "DiscoverKiribati" (env_01FLXSad9u5PU8DSru9SPrh1), allowlist incl. reference sites, mwakete.com, script.google.com. visitkiribati.* allowed but domain redirects to an unrelated Spanish site (unused).

## Decisions + why
- No invented/copied contact details or prices; seller phones not copied (consent was for Mwakete only).
- Messages promise "nothing is published unless you say yes" because the listing policy and honesty rules require owner consent.
- Merges only on explicit user ask; merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero and .../sources) + git commit -F. Run Bash from repo root. Stop hook wants LIVE.md committed alone.
- Wikipedia API rate limit ~1 req/25 s. ruff lints scratchpad .py files. gh porcelain blocked; use gh api. New container: npm ci; ffmpeg via apt.

## Open questions
- Merge PR #12? Hero iPhone result? Credit line? Real domain? Next task?
