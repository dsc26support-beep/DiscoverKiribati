# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = f9ae649 (PRs #1-#12 merged). Branch claude/a11y-and-cls, PR #13 (draft) -> main, subscribed. Awaiting CI + user ok to merge.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Content exists as hidden drafts awaiting owner confirmation. User said "its up to you" for next task, so I fixed the measurable Lighthouse problems.

## Next steps
1. PR #13: asked "merge PR #13 once CI is green?" (no answer yet). Do NOT merge without explicit yes ("Merge when green" = yes). Procedure: confirm head sha + CI via gh api, POST pulls/13/ccr/ready_for_review, PUT pulls/13/merge (merge_method=merge, pin head sha), unsubscribe, then check live /explore/ (view-source should list businesses).
2. After merge: user checks https://discover-kiribati-site.pages.dev/explore/ on phone for no jump. Flag: brand teal changed #167d82 -> #11686c site-wide (offer: restore old teal, darken only text uses).
3. User sends owner messages (docs/owner-outreach.md), fills drafts in /admin/, publishes only after owner says yes (verificationStatus = information-supplied-by-business + lastReviewed; remove "DRAFT ... NOT been confirmed" sentence).
4. Still unreported by user: iPhone check of hero film (Safari scrubbing NOT verified by me); hero photo credit line (heroFootage.cleared=true, credit null).
5. Owner-side, don't start unasked: real domain (NEXT_PUBLIC_SITE_URL + OAuth callback), CMS /admin/ login retest (real sign-in + save never verified), remove unused CF token secret, delete Netlify preview, business form provider+Turnstile, Gilbertese i18n (needs fluent reviewer), real photos with credit+licence. Launch blockers: domain, NEXT_PUBLIC_LAUNCH_MODE=production, demo businesses/sample content.
6. Known: old sample article URL /journal/planning-a-first-trip-to-kiribati/ still cached at Cloudflare edge (7 days); site itself 404s.

## State
- LIVE https://discover-kiribati-site.pages.dev. Public: 6 destinations, 5 experiences, hero = user's photo slideshow, email admin@mwakete.com.
- HIDDEN drafts (data layer filters): 13 business drafts (8 researched + 5 Mwakete sellers, no phones copied) + 5 articles. 8 demo businesses still public (labelled).
- PR #13 (this session): Lighthouse before->after: Home a11y 96->100; Explore a11y 94->100, CLS 0.386->0, perf 80->92; destination a11y 96->100. SEO 63 on demo business page is intentional (noindex).
- PR #13 changes: ExploreDirectory split into ExploreView + live container + ExploreDirectoryFallback (full unfiltered list as Suspense fallback so static HTML has it, no shift); sr-only h2 "Directory listings"; lagoon #11686c; new --color-coral-deep #9a462d for coral TEXT on light bg (coral kept for fills/dark areas); Button secondary text-ocean; unverified/pending chips text-charcoal. Tests: tests/contrast.test.ts (reads globals.css tokens, 4.5:1), tests/e2e/explore-static.spec.ts (JS off). 65 unit + 22 e2e pass.
- Docs: docs/content-research.md, docs/owner-outreach.md, ADMIN_GUIDE.md. CLAUDE.md: ALWAYS numbered steps + exact links; never ask for secrets in chat.
- Env: personal env "DiscoverKiribati" (env_01FLXSad9u5PU8DSru9SPrh1), allowlist incl. reference sites, mwakete.com, script.google.com.

## Decisions + why
- Static export + useSearchParams = CSR bailout, so fallback must equal default view to avoid CLS.
- Deeper coral only for text; plain coral fails 2.5:1 on light. Checked chips on both white and sand tints.
- No invented contact details/prices; merges only on explicit user ask; merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero, .../sources) + git commit -F. Run Bash from repo root. Formatter reflows edited files: re-Read before multi-line Edits. Stop hook wants LIVE.md committed alone.
- Lighthouse scripts: hero/lh-analyse.sh (builds + lhci + report), hero/cls-live.sh <paths> (shift culprits, throttled), hero/a11y-checks.sh (lint/type/unit/build/e2e). tsc has noUncheckedIndexedAccess.
- gh porcelain blocked; use gh api. New container: npm ci; ffmpeg via apt.

## Open questions
- Merge PR #13? Keep new teal or restore old? Hero iPhone result? Credit line? Real domain?
