# LIVE handoff: Discover Kiribati
Updated 2026-12-25. main = 3ddc397 (PRs #1-#8 merged). Branch claude/hero-user-footage, PR #9 (draft) -> main, subscribed. Awaiting CI + user ok to merge.

## Goal
Take Next.js 16 static site (tourism magazine + directory, MainKT Enterprise) from demo to launchable. Site LIVE. Current: user's own hero footage (PR #9), then research+write content: businesses, destinations, experiences, journal articles.

## Next steps
1. PR #9: user answered "Yes, I have permission" for the 3 photos (their statement; I can't verify). I set heroFootage.cleared=true (credit null), draft notice only shows when cleared=false, PR body updated. Asked "merge PR #9 once CI is green?" (no answer yet). Do NOT merge without explicit yes ("Merge when green" = yes). Procedure: POST pulls/9/ccr/ready_for_review, PUT pulls/9/merge (merge_method=merge, pin head sha), unsubscribe; then check live site.
2. If user gives a credit line: set heroFootage.credit in lib/config.ts (shows "Hero photographs: ...").
3. User iPhone test of hero still not reported (range fix live; Safari NOT verified by me). Footage is 720p draft: soft on phones; higher-res original would fix.
4. Then content phase (confirm sources first): real verifiable facts only; unverified -> "needs verification"; never invent phones/prices/hours. Content: content/<collection>/<slug>.json (Zod, scripts/validate-content.ts). Network allowlisted: research may be limited, say so.
5. Open: CMS /admin/ retest by user (real login+save unverified); owner-side: domain, remove unused CF token secret, delete Netlify preview, business form provider+Turnstile, Gilbertese i18n. Don't start unasked.

## State
- LIVE https://discover-kiribati-site.pages.dev (CF Pages, prod main): still shows earlier generated illustrated film until PR #9 merges. Official email admin@mwakete.com live (PR #8). Video range support via functions/media/video/[[path]].ts live (PR #7).
- CLAUDE.md: ALWAYS numbered steps + exact links; never ask for secrets in chat.
- PR #9: tools/hero-film/encode-footage.sh (trim 11s, all-intra, phone crop x: fish 745, market 800, beach 330; landscape 8.0MB, phone 4.6MB); caption 2 "Life shaped by the ocean"; check-launch no longer blocks on hero. 46 unit + 14 e2e pass; scroll test ok desktop+phone.
- Source upload: /root/.claude/uploads/942ac17e-a87e-5470-9163-7d71570a4153/6f1b4cdd-kiribati-hero-draft.mp4 (1280x720, 30fps, 12s; not committed).
- Launch still blocked by: site domain, NEXT_PUBLIC_LAUNCH_MODE, demo businesses/sample experiences/articles.

## Decisions + why
- Footage = photos of real people incl. children, unknown source: asked rights first; held merge; added honest notice + launch guard. User confirmed permission, so cleared. Removed false "generated artwork" claim.
- Merges only on explicit user ask; merge commits pinned to head sha.

## Gotchas
- Node fetch ignores proxy: NODE_USE_ENV_PROXY=1. Never disable TLS/unset HTTPS_PROXY.
- Hooks: Bash <=10 separators/500 chars/no inline node: scratchpad scripts (/tmp/claude-0/s/410074894301/scratchpad/hero) + git commit -F. Stop hook wants LIVE.md committed alone.
- gh porcelain blocked; use gh api. New container: npm ci; ffmpeg via apt.
- Pre-existing, untouched: contrast on older Home labels; Explore CLS 0.386.

## Open questions
- Merge PR #9? Credit line wanted? Hero on user's iPhone? CMS login ok? Real domain?
