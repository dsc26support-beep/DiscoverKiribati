# LIVE handoff: Discover Kiribati
Updated 2026-12-26. main = d0056bd (PRs #1-#13 merged). No PR open. Branch claude/a11y-and-cls is merged/stale: start new work from a fresh branch off origin/main.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Content exists as hidden drafts awaiting owner confirmation.

## Next steps
1. WAITING on user: "What should I work on next?" (no task set). Don't start owner-side items unasked.
2. User checks https://discover-kiribati-site.pages.dev/explore/ on phone for no jump. Flag outstanding: brand teal changed #167d82 -> #11686c site-wide; user may want it restored (then darken only text uses).
3. User sends owner messages (docs/owner-outreach.md), fills drafts in https://discover-kiribati-site.pages.dev/admin/, publishes only after owner says yes (verificationStatus = information-supplied-by-business + lastReviewed; remove "DRAFT ... NOT been confirmed" sentence).
4. Still unreported by user: iPhone check of hero film (Safari scrubbing NOT verified by me); hero photo credit line (heroFootage.cleared=true, credit null).
5. Owner-side: real domain (NEXT_PUBLIC_SITE_URL + OAuth callback), CMS /admin/ login retest (real sign-in + save never verified), remove unused CF token secret, delete Netlify preview, business form provider+Turnstile, Gilbertese i18n (needs fluent reviewer), real photos with credit+licence. Launch blockers: domain, NEXT_PUBLIC_LAUNCH_MODE=production, demo businesses/sample content.
6. Known: old sample article URL /journal/planning-a-first-trip-to-kiribati/ still cached at Cloudflare edge (7 days); site itself 404s.
7. Not re-run on live: Lighthouse (numbers below are from a fresh local build of the merged code).

## State
- LIVE. Public: 6 destinations, 5 experiences, hero = user's photo slideshow, email admin@mwakete.com. 8 demo businesses still public (labelled).
- HIDDEN drafts: 13 business drafts (8 researched + 5 Mwakete sellers, no phones copied) + 5 articles. Verified live: fema-lodge, nei-recharge = 404.
- PR #13 merged + verified live: Explore HTML now has controls + h2 + listings (no "Loading directory"); new colour tokens in live CSS. Lighthouse (local): Home a11y 96->100; Explore a11y 94->100, CLS 0.386->0, perf 80->92; destination a11y 96->100. SEO 63 on demo business page is intentional (noindex).
- Docs: docs/content-research.md, docs/owner-outreach.md, ADMIN_GUIDE.md. CLAUDE.md: ALWAYS numbered steps + exact links; never ask for secrets in chat.
- Env: personal env "DiscoverKiribati" (env_01FLXSad9u5PU8DSru9SPrh1), allowlist incl. reference sites, mwakete.com, script.google.com.

## Decisions + why
- Static export + useSearchParams = CSR bailout, so Suspense fallback must equal the default view (ExploreDirectoryFallback) or the footer jumps.
- Deeper coral (coral-deep) only for text; plain coral fails 2.5:1 on light. Contrast guarded by tests/contrast.test.ts.
- No invented contact details/prices; merges only on explicit user ask; merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero, .../sources) + git commit -F. Run Bash from repo root. Formatter reflows edited files: re-Read before multi-line Edits. Stop hook wants LIVE.md committed alone.
- Lighthouse scripts: hero/lh-analyse.sh, hero/cls-live.sh <paths>, hero/a11y-checks.sh, hero/live-a11y.sh. tsc has noUncheckedIndexedAccess.
- gh porcelain blocked; use gh api. New container: npm ci; ffmpeg via apt.

## Open questions
- Next task? Keep new teal or restore old? Hero iPhone result? Credit line? Real domain?
