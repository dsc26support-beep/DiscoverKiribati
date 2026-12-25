# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = be6cbbb (PRs #1-#9 merged; hero footage LIVE). Branch claude/content-research, PR #10 (draft) -> main, subscribed. Awaiting CI + user ok to merge.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Current: researched content (PR #10).

## Next steps
1. PR #10: asked "merge PR #10 once CI is green?" (no answer yet). Do NOT merge without explicit yes ("Merge when green" = yes). Procedure: POST pulls/10/ccr/ready_for_review, PUT pulls/10/merge (merge_method=merge, pin head sha), unsubscribe; then check live /destinations/ etc.
2. After merge, user reviews hidden drafts in https://discover-kiribati-site.pages.dev/admin/ and publishes only after checking (businesses need owner confirmation; respectful-travel article needs an I-Kiribati reviewer).
3. User iPhone test of hero still unreported (Safari scrubbing NOT verified by me). Footage is 720p draft, soft on phones. Credit line for hero photos not given (user said they have permission; heroFootage.cleared=true).
4. Still open: Mwakete sellers (real consenting businesses) would be the best source for business listings: ask user for an export (names, island, category, description, contact they want published); I added mwakete.com to the env allowlist but its data is in a private Firebase app: don't probe it.
5. Owner-side: domain (NEXT_PUBLIC_SITE_URL + OAuth callback), real contact emails done (admin@mwakete.com), CMS /admin/ login retest, remove unused CF token secret, delete Netlify preview, business form provider+Turnstile, Gilbertese i18n, photos with credit+licence. Don't start unasked.

## State
- PR #10: 6 destinations + 5 experiences live on merge; 8 business drafts (3 Kiritimati lodges, 5 Tarawa stays; unverified, no contacts/prices) and 5 articles (unpublished) hidden. Sources + checklist in docs/content-research.md. 53 unit + 19 e2e pass.
- Bugs fixed in PR #10: (a) drafts/unpublished were VISIBLE on the site despite CMS label "not public": now filtered in data/businesses.ts + data/articles.ts; (b) static export fails when a collection has no public items: lib/staticParams.ts placeholder (noindex). Journal empty state; home hides journal preview when empty; experiences/journal intros only mention "sample" when samples shown.
- Env: this session is on personal env "DiscoverKiribati" (env_01FLXSad9u5PU8DSru9SPrh1) allowing visitkiribati.* (useless: domain redirects to unrelated Spanish site), en.wikipedia.org, en.wikivoyage.org, www.cia.gov, whc.unesco.org, www.smartraveller.gov.au, www.safetravel.govt.nz, www.gov.uk, travel.state.gov, mwakete.com, discover-kiribati-site.pages.dev. Wikipedia API rate-limits hard: 1 request / 25s.
- Live: official email admin@mwakete.com; hero = user's photo slideshow; video range support live.
- CLAUDE.md: ALWAYS numbered steps + exact links; never ask for secrets in chat.

## Decisions + why
- Research used web search + gov travel advice (UK FCDO updated 2 Dec 2026; includes El Nino 2026-27 warning). No business phones/emails/prices invented or copied.
- Merges only on explicit user ask; merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero, .../sources) + git commit -F. Stop hook wants LIVE.md committed alone. Run Bash from repo root (a cwd inside content/ made a hook write a stray .handoff snapshot there; removed).
- ruff lints scratchpad .py files (use frozenset/ClassVar, with-open).
- gh porcelain blocked; use gh api. New container: npm ci; ffmpeg via apt.

## Open questions
- Merge PR #10? Mwakete export for real business listings? Hero on iPhone? Credit line? Real domain?
