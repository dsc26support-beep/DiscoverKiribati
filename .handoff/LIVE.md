# LIVE handoff: Discover Kiribati
Updated 2026-12-23. PR #1 and PR #2 MERGED into main (head ac696be). Work branch claude/optimistic-franklin-g1xbdy has no open PR. Fuller detail: .handoff/20261223-0335-cloudflare-pages-deploy.md

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Current ask: a PUBLIC link. Netlify preview is login-walled, so moving to Cloudflare Pages (documented host).

## Next steps
1. Waiting on user: asked "connect repo in Cloudflare instead of token?" (buttons: Connect repo / Check token again). Do not assume.
2. Token route: user saved a CF token 2x (secret "Cloudflare Pages deploy token" for api.cloudflare.com, only one listed); both tests, incl. 2 min after save, give 6111 "Invalid format for Authorization header". Likely bad value (Bearer prefix/quotes/spaces, Global key, Account ID, truncated). Retest: curl https://api.cloudflare.com/client/v4/user/tokens/verify (no header of my own). If success:true -> deploy.
3. Deploy (scratch script, delete after): NODE_USE_ENV_PROXY=1, CLOUDFLARE_API_TOKEN=<40-char dummy>, CLOUDFLARE_ACCOUNT_ID=be47c64b6c7f8bd288614f7a0c3c626a, `npx -y wrangler@4 pages deploy out --project-name discover-kiribati --branch main --commit-dirty=true`. Build first if out/ missing (`npm run build`, 37 pages).
4. Git route (no token): user connects dsc26support-beep/DiscoverKiribati in CF Pages: prod branch main, build `npm run build`, output `out`, NODE_VERSION=22. May need a NEW Git project (direct-upload project can't switch to Git); then empty `discover-kiribati` can be deleted. Then verify pages 200 and report link.
5. Netlify: preview http://discover-kiribati-preview.netlify.app returns 401; API access-control update returns 422; user must disable protection in Netlify UI (Project config > Access & security) or ignore.
6. Owner-side still: GitHub default branch -> main; real domain/emails; CMS OAuth secrets (GitHub OAuth App + CF secrets); business-form endpoint; Gilbertese reviewer; real photos.

## State
- CF Pages project `discover-kiribati` exists, EMPTY (no deploy). Account be47c64b... also has unrelated fake-photo-checker: don't touch.
- Fresh build in out/ (5.7M), not committed (gitignored).
- Env allowlist (user-approved): api.netlify.com, netlify-mcp.netlify.app, discover-kiribati-preview.netlify.app. api.cloudflare.com reachable via the saved credential.

## Decisions + why
- wrangler for upload: MCP execute can't read local files; embedding 5.7M infeasible.
- Dummy token must be 40-char shape; proxy overwrites Authorization.
- Never bypass Netlify protection or guess at token; ask user. Merges only on explicit user ask; merge commits.
- Public site holds demo content; home page indexable (only demo/sample detail pages noindex): user chose public.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 statements/500 chars/no inline node; use scratchpad scripts. Stop hook wants LIVE.md committed alone.
- Never write tokens to files/commits. request_credential only.
- functions/ (CMS OAuth) not uploaded by `pages deploy out`; CMS login won't work yet.
- gh porcelain blocked; use gh api. Proxy 403s repo settings writes.

## Open questions
- Token re-save vs Git-connect in Cloudflare?
- Keep or delete the Netlify project?
- Hosting final: Cloudflare Pages vs Netlify? Real domain?
