# LIVE handoff: Discover Kiribati
Updated 2026-12-30. main = f1808f2 (PRs #1-#11 merged). Branch claude/project-thread-youzmu, PR #14 (draft) -> main, subscribed. Awaiting user "merge PR 14" + CI green.

## Goal
Next.js static tourism magazine + directory (MainKT) from demo to launch. Live: https://discover-kiribati-site.pages.dev

## Next steps
1. PR 14: publishes 2 articles (planning-a-first-trip, south-tarawa guide). Merge ONLY on explicit user yes + green CI; then check /journal/ live.
2. Respectful-travel article: user (Mote, says they are I-Kiribati) must read /mnt/project-files/review/respectful-travel-for-review.md and give edits (P1-P7). Then publish.
3. Betio article: needs specialist history source. Fly fishing: lodge details unconfirmed (outfitter marketing).
4. 5 Mwakete drafts (PR 11, merged, hidden) + 8 earlier drafts: need owner-confirmed details before publishing. Text still says DRAFT.
5. User iPhone hero test still unreported. Owner tasks (domain, forms, Gilbertese): don't start unasked.

## State
- Live 200: /, /explore/, /destinations/, /experiences/, /journal/. /businesses/ is 404 by design (no index route; directory = /explore/, listings at /businesses/<slug>/).
- PR 14 self review: entry/tax/health/safety claims checked vs UK FCDO advice (updated 2 Dec 2026); Wikipedia geography not checked. Build passes.

## Decisions + why
- User said "publish them after a self review": published only what verifies; held unconfirmed businesses (project rule: only real verifiable facts) and unreviewed cultural article.
- Merge only on explicit user yes (project instruction); "continue"/"publish" alone not treated as merge.
- User approved env host www.gov.uk (Default env).

## Gotchas
- Hooks: Bash <=10 separators (grep regex | counts), no inline python: use Write + script/pattern files. gh porcelain blocked; use gh api. Review request on own PR fails (422): fine.
- npm ci needed in fresh container. CLAUDE.md: numbered steps + exact links, never ask for secrets.

## Open questions
- Merge PR 14? Respectful-travel edits? South Tarawa local review? Mwakete owner-confirmed details?
