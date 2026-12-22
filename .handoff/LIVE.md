# LIVE handoff: Discover Kiribati
Updated 2026-12-22. Branch claude/optimistic-franklin-g1xbdy, PR #1 (draft) -> main.

## Goal
Take uploaded Next.js 16 static site (tourism magazine + business directory, MainKT Enterprise, Cloudflare Pages) from demo to launchable. User asked for review, then Phases 1-3 of roadmap; "best choices for the product".

## Next steps
1. Live preview: Netlify project `discover-kiribati-preview` (site id 80dfd154-77d1-41b7-b578-cc045cb416f2) exists, EMPTY. Sandbox still 403s api.netlify.com, netlify-mcp.netlify.app, *.netlify.app. User must allow netlify.com + *.netlify.app in env Network access (then fetch fresh deploy command via Netlify deploy-site tool; token not stored) OR link GitHub repo in Netlify UI (prod branch = PR branch).
2. Offered, awaiting answer: `npm audit fix` for dev-only findings (9: cross-spawn critical = Windows-only, dev tooling).
3. Phase 4 (not started): JSON-LD, sitemap lastModified, OG image, URL-synced explore filters, image pipeline, Gilbertese i18n, a11y (menu Esc/focus), Vitest+Playwright, Lighthouse CI.
4. Business form endpoint (replace mailto): Pages Function + Turnstile. BLOCKED on owner: recipient, email provider, Turnstile key.
5. PR #1 body stale: omits netlify.toml commit and Next upgrade.

## State
- Pushed: 3a5ed38 baseline, 1011dbf launch safety, 6ec7a56 content system+CMS, 733d6cd netlify.toml, 1ea3329 handoff, 5be9b58 Next 16.4.2 -> 16.5.3 (+eslint-config-next).
- After upgrade: lint, typecheck, build (37 pages) pass; `npm audit --omit=dev` = 0 vulns. CI on 5be9b58 not yet seen.
- main = empty root commit 1583459.
- User asked "show me the website": delivered 5 local screenshots (home, explore, South Tarawa, business, mobile home) from `out/` served locally; demo content/placeholder gradients. Nothing published.

## Decisions + why
- Static export kept; Pages Functions can host form endpoint.
- Content = content/<collection>/<slug>.json + Zod validator (prebuild) so non-coders edit via Decap CMS (/admin, editorial_workflow = PRs).
- Launch guard enforces only when LAUNCH_CHECK=1 so previews still build.
- Upgraded within ^16 only (latest stable 16.5.3); no code changes needed.
- Left dev-audit findings alone to keep upgrade commit minimal.

## Gotchas
- Placeholder domain/emails in lib/config.ts; `LAUNCH_CHECK=1 npm run check-launch` lists 7 blockers.
- CMS OAuth needs GitHub OAuth App + Cloudflare secrets GITHUB_CLIENT_ID/SECRET; untested with real GitHub.
- public/_headers `! Content-Security-Policy` is Cloudflare-only; Netlify may ignore.
- Dev notices show unless NEXT_PUBLIC_LAUNCH_MODE=production.
- PreToolUse hook: max 10 chained statements / 500 chars per Bash cmd; no inline node/python scripts. Use scratchpad files (commit msg via git commit -F).
- Never `pkill -f` a pattern in own command line; kill by PID.
- Stop hook wants this file committed alone.

## Open questions
- Hosting: Cloudflare Pages vs Netlify? Real domain?
- Who receives submissions; email provider?
- Merge PR #1 now or after owner review? main as default branch?
- Native Gilbertese reviewer?
