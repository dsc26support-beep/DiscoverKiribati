# handoff: cloudflare-pages-deploy
project: DiscoverKiribati
type: code
generated: 2026-12-23 03:35
goal: Get a public link for the Discover Kiribati static site. Netlify preview is login-walled; moving to Cloudflare Pages (documented host). Blocked on a valid Cloudflare API token.

## next-steps  <!-- resume here -->
1. User creates CF token: dash.cloudflare.com/profile/api-tokens > Create Custom Token > Account > Cloudflare Pages > Edit, account = Dsc26.support's Account. Saves it in env settings > Network secrets: host api.cloudflare.com, Bearer, token only (no "Bearer", no quotes), removing old entry first. User then says "saved". User asked for MORE DETAIL on these steps (last msg) - give screenshots-level detail if re-asked.
2. Wait ~60s, test: `curl https://api.cloudflare.com/client/v4/user/tokens/verify` (expect success:true). Both saves so far gave 6111 "Invalid format for Authorization header".
3. Deploy: scratch script w/ NODE_USE_ENV_PROXY=1, CLOUDFLARE_API_TOKEN=<40-char dummy>, CLOUDFLARE_ACCOUNT_ID=be47c64b6c7f8bd288614f7a0c3c626a, `npx -y wrangler@4 pages deploy out --project-name discover-kiribati --branch main --commit-dirty=true`. Rebuild first if out/ missing (`npm run build`, 37 pages, 5.7M). Delete script after. Verify pages 200, report https://discover-kiribati.pages.dev.
4. Fallback needing no token: user connects repo dsc26support-beep/DiscoverKiribati in CF Pages (build `npm run build`, output `out`, NODE_VERSION=22, prod branch main).
5. Still owner-side: default branch -> main; real domain/emails; CMS OAuth secrets; business-form endpoint; Gilbertese review; real photos.

## state
- done: PR #1, #2 merged to main (ac696be). Netlify preview deployed (login-walled, 401; API update-visitor-access-controls 422 -> user must disable protection in Netlify UI).
- done: CF Pages project `discover-kiribati` created via MCP (empty, no deployment). Account has unrelated project fake-photo-checker: do not touch.
- wip: upload blocked by bad token.

## decisions
- Merge commits; merge only on explicit user ask.
- CF upload via wrangler, not MCP execute: MCP can't read local files; embedding 5.7M in tool calls infeasible.
- Dummy token must look real (40 chars) since wrangler checks format; proxy swaps the header.
- Making site public is user-chosen; home page indexable while content is demo.

## verified
- works: fresh build exit 0, 37 static pages.
- broken: saved CF credential -> 6111 invalid Authorization format (x2). Likely wrong/truncated/wrong type value; unverified.
- unverified: Netlify live pages (behind login); any CF deploy.

## gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash max 10 statements/500 chars/no inline node; use scratchpad scripts. Stop hook wants .handoff/LIVE.md committed alone.
- Never put token in files/commits; request_credential only. Delete scratch scripts.
- gh porcelain blocked; use gh api. Proxy 403s repo settings writes.
- functions/ (CMS OAuth) not deployed by `pages deploy out`; CMS login won't work until secrets + functions deploy.

## git
- branch: claude/optimistic-franklin-g1xbdy
- uncommitted: .handoff files only
- recent: 63c84ce, 9741c40, 8a3238a (handoff updates)

## open-questions
- Re-save token, or connect repo in Cloudflare (no token)?
- Netlify project: keep, or delete the empty/login-walled one?
