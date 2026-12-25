# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = 3ddc397 (PRs #1-#8 merged). Branch claude/hero-user-footage, PR #9 (draft) -> main, subscribed. DO NOT MERGE until user confirms photo rights.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Current: user's own hero footage (PR #9), then research+write content: businesses, destinations, experiences, journal articles.

## Next steps
1. WAITING on user: do they have permission for the 3 photos in kiribati-hero-draft.mp4 (man holding giant trevally; fish market w/ vest workers + child; men weighing tuna on beach w/ child)? Need per photo: photographer, licence/permission, consent of people shown. Then set heroFootage.cleared=true + credit in lib/config.ts, push, CI green, and merge ONLY on user's explicit ask ("Merge when green" = yes). Procedure: POST pulls/9/ccr/ready_for_review, PUT pulls/9/merge (merge_method=merge, pin head sha), unsubscribe.
2. Until then live site still shows the earlier generated illustrated film (labelled generated artwork) - fine.
3. User iPhone test of live hero still not reported (video range fix live; Safari NOT verified by me).
4. Then content phase (confirm sources first): real verifiable facts only; unverified -> "needs verification"; never invent phones/prices/hours. Content: content/<collection>/<slug>.json (Zod, scripts/validate-content.ts). Network allowlisted: research may be limited, say so.
5. Open: CMS /admin/ retest by user (real login+save unverified); owner-side items (domain, remove unused CF token secret, delete Netlify preview, business form provider+Turnstile, Gilbertese i18n). Don't start unasked.

## State
- LIVE https://discover-kiribati-site.pages.dev (CF Pages, prod main). Official email admin@mwakete.com live (PR #8). Video served with byte-range via functions/media/video/[[path]].ts (PR #7, live 206 verified).
- CLAUDE.md: ALWAYS numbered steps + exact links; never ask for secrets in chat.
- PR #9: tools/hero-film/encode-footage.sh (trim 11s, all-intra, portrait crop follows subject; landscape 8.0MB, phone 4.6MB), ScrollHero notice "Draft hero footage - photo credits and licences to be confirmed." (showDevNotices) or credit line, siteConfig.heroFootage {cleared:false, credit:null}, check-launch blocks until cleared, caption 2 "Life shaped by the ocean". 46 unit + 14 e2e pass; scroll test ok desktop+phone.
- Source upload: /root/.claude/uploads/942ac17e-a87e-5470-9163-7d71570a4153/6f1b4cdd-kiribati-hero-draft.mp4 (1280x720, 30fps, 12s, 3 photos; not committed).

## Decisions + why
- Footage = real people incl. children, unknown source -> honesty-first: no false "generated" claim, draft notice, launch guard, PR gated on rights. User asked "use this as hero" so built it anyway but won't ship unconfirmed.
- Phone crop is separate (x: fish 745, market 800, beach 330). Source 720p -> soft on phones; higher-res original would fix.
- Merges only on explicit user ask; merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero) + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. New container: npm ci; ffmpeg via apt.
- Pre-existing, untouched: contrast on older Home labels; Explore CLS 0.386.

## Open questions
- Photo rights/credits? Does hero play on user's iPhone? CMS login ok? Real domain?
