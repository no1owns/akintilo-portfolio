# Launch checklist

## Current release gate (2026-12-11)

Use this section as the current release checklist; older checks below are retained as historical evidence, not proof of the current build.

- [x] Maintenance PR #71 merged after successful build/tests; owner reported the result looks good. Detailed interaction and accessibility checks remain separate.
- [ ] Verify all current routes, project/collection links and local media with npm run build, npm run test:sites and npm run audit:media.
- [ ] Recheck actual rendered desktop/mobile/tablet layouts, reduced motion, lightbox, filters and continuous presentation mode.
- [ ] Confirm public display permission for proposed client work and testimonials.
- [ ] Reconcile all legacy URLs, verify self-contained media and no public links back to either legacy portfolio. Prior consolidation reported Adobe media removed; recheck rather than reimport.
- [x] Owner approved and configured akintilo.com as Pages custom domain and reported successful DNS check. Rollback values recorded in docs/production-migration.md.
- [ ] Verify deployed canonical URLs, sitemap, HTTPS, www redirect and preview 302 forwarding (including path and query preservation) across networks. Verify both Forge HQ tool destinations.
- [ ] After approved merge/cutover, verify Actions and actual deployed site. PR preview artifacts are not hosted previews.

## Historical QA record

This is the Phase 3 (Launch QA) checklist referenced by `ROADMAP.md`. Nothing below has been checked off yet unless noted — this document was created during the initial audit (2026-09-20), before the visual-refinement phase started. Update it in place as items are verified; don't create a second copy.

## Before any item below: real launch blockers must clear first

See `ROADMAP.md` → "Launch blockers" (as of the 2026-09-20 correction pass, just two: blank site settings, and sitewide mobile verification). The two draft projects, the outcomes-population gap, and the "Event Brand and Experiential" structure are **not** blockers — see `ROADMAP.md`'s "Deferred content" and "Launch improvements" sections — so QA does not need to wait on them.

## Build and content integrity

- [x] `npm ci` succeeds from `/site` on Node 22 (verified 2026-09-20)
- [x] `npm run build` succeeds from `/site` (verified 2026-09-20 — 25 routes + 404 prerendered)
- [x] `npm run test:sites` passes (4/4, verified 2026-09-20)
- [x] No tracked `.DS_Store` files anywhere in the repo (fixed 2026-09-20)
- [x] Content-reading scripts explicitly filter for `*.json` rather than reading every file in `content/projects/` (already true in `prerender.mjs`, `optimize-media.mjs`, and `App.jsx`'s `import.meta.glob`)
- [ ] `site/content/settings.json` has real values for `siteUrl`, `email` or `contactUrl`, and `resume` (all currently blank — see `ROADMAP.md`) *(2026-12: `siteUrl` is the preview domain until launch; see `docs/production-migration.md`.)*
- [x] All 19 project JSON files reviewed for `[CONFIRM: ...]` placeholder text — 2 found (`linx-security.json`, `mongodb-beliefs-storyboard.json`), both correctly unpublished and not linked anywhere in the app; not a launch blocker (see `ROADMAP.md`)

## Desktop rendering

- [x] Homepage "Selected work" curated grid (8 featured projects) and the "View all work" / "Show selected work" expand control render correctly at 1440px (verified 2026-10-10 via headless Chromium; see `docs/portfolio-decisions.md`)
- [ ] Homepage hero, filters, and project grid render correctly at 1920px, 1440px, and 1280px widths
- [ ] Every published project's hero image, overview, and outcomes (where present) render without layout breakage
- [x] Bento gallery blocks render deterministically, with fully aligned tile edges, at 1600px and 1440px (rewritten 2026-10-10 — no more runtime measurement; verified against a 12-tile mixed-shape fixture and five real projects up to 88 images, zero 0-height tiles, zero console errors; see `docs/portfolio-decisions.md`).
- [x] Justified-grid rollout, round 1 (2026-10-11): 8 more projects converted from bento to justified (Visa, Enterprise Integration Campaigns, Lufthansa, Designing for a Developer Platform, Loft, LILT eBook, MongoDB Internal, BetterUp — 80 images). Verified at 1440px: zero broken images, zero bento galleries remaining, zero console errors, lightbox keyboard behavior confirmed.
- [x] Justified-grid rollout, round 2 (2026-10-21): the remaining 8 published bento projects converted (Security Brand Experiences, Performance Marketing Systems, Event Brand and Experiential, Enterprise Brand Campaigns, Innovation Without Limits, Lyft, Dream Big, Frictionless Product Onboarding — 214 images). Prompted by Ayodeji flagging that these pages' images weren't structuring into grids well — root cause was `BentoGallery` forcing every image into a fixed-aspect-ratio box regardless of its real shape. Every published project is now justified; `BentoGallery` is no longer used by any live page (only the 2 unpublished drafts remain on it). Verified at 1440px: zero console errors, exact-set image match on all 8 files, zero broken images (confirmed via direct file checks after headless lazy-load timing gave false positives) — see `docs/portfolio-decisions.md` and `ROADMAP.md`.
- [x] Category filter / expand-collapse correction pass (2026-10-22): selecting a category now always shows its full list immediately (no empty-state regression); URL sync (`pushState`/`popstate`) added and verified — direct category URLs, refresh, and back/forward all restore correct state. Verified at 1440px with zero console errors. See `docs/portfolio-decisions.md`.
- [x] Justified-grid final-row rebalance generalized from 1-image to any sparse trailing row (2026-10-22) — verified against the task's own worked 6-square/1229px example (only valid split is 3+3, confirmed by exhaustive search in the new unit tests) and in a real-browser pass on Security Brand Experiences. See `docs/portfolio-decisions.md`.
- [x] Extreme-aspect-ratio screenshot fix (2026-10-22): the 1920×12516 Secureframe screenshot segmented into 8 legible pieces, each verified to load at its exact expected dimensions in a real-browser pass. `scripts/audit-gallery-ratios.mjs` added as an ongoing defensive check.
- [x] Video blocks show controls, respect poster images, and do not autoplay with sound (verified 2026-10-22 for the 6 newly-placed case-study videos specifically — `playback:"controls"`, poster set, `autoplay=false` confirmed via direct DOM attribute checks in a real-browser pass; pre-existing project video blocks' autoplay convention is unchanged, by design)
- [ ] Adobe-embedded videos (Visa, Lyft — 2 remaining, down from 4) load and play. `mongodb-web` and `mongodb-for-giant-ideas-video` resolved 2026-10-22 — both now use local video files, zero remaining Adobe iframes confirmed via a real-browser pass. *(Resolved 2026-12: both are local files now; no Adobe iframes remain.)*

## Tablet rendering

- [ ] Homepage and project pages checked at ~768–1024px (iPad portrait/landscape)
- [ ] `.project-grid` and `.gallery` column collapses (from `columns-3`/`columns-2` down) look intentional, not just "whatever CSS grid did"

## Mobile rendering

- [ ] Explicitly called out as outstanding in `site/design-qa.md` — has not been done yet as of this audit
- [ ] Nav menu toggle (`.menu-toggle`) opens/closes correctly and is reachable by keyboard
- [x] Justified-grid prototype checked at 390×844 via headless Chromium (2026-09-20) — rows stay compact, no blown-out row heights, no console errors. Still needs a real-device pass, not just headless.
- [x] Homepage curated grid + expand/collapse control checked at 390×844 and 768×1024 via headless Chromium (2026-10-10) — single-column collapse at 390px, no overlap, control remains reachable. Still needs a real-device pass.
- [x] Bento grid checked at 390×844, 768×1024, and 1024×768 (2026-10-10) — single natural-ratio column below 560px (desktop shapes ignored, no cropping even on a tile deliberately set to `cover`), stable 2-column layout in the 561–900px tablet range, no horizontal scroll. Still needs a real-device pass.
- [x] Justified-grid phone-width rules added and verified (2026-10-22): rows capped at 2 images, a full-width banner escape hatch, and a 112px-minimum-rendered-width backout — swept across 4 projects at 390×844 (62, 13, 13, and 26 rows checked), zero rows exceed 2 images, zero console errors. Still needs a real-device pass, not just headless.
- [ ] Video blocks and Adobe embeds checked on mobile Safari and Chrome (iframe embeds and native `<video>` behave differently across mobile browsers)

## Accessibility

- [ ] Skip-to-content link (`.skip`) works
- [ ] All images have meaningful `alt` text (currently editor-supplied per image; spot-check a sample of the 19 projects rather than assuming)
- [ ] Category filter buttons expose `aria-pressed` correctly (implemented in code — verify in a screen reader)
- [ ] Video "Load video" buttons for untrusted-host iframes are reachable and labeled (implemented in code — verify)
- [x] Bento tiles open the same accessible lightbox as the justified grid (2026-10-10) — same `Lightbox` component, same `imageAccessibleName` labeling, verified Enter-to-open moves focus to the close button and Escape returns focus to the exact tile that opened it. Reconfirmed 2026-10-22 on the new segmented-screenshot gallery specifically: click opens with focus on the close button, ArrowRight advances to the next segment in order, Escape closes and returns focus to the originating `.justified-trigger` button.
- [ ] `prefers-reduced-motion: reduce` is respected — currently only disables CSS transitions; autoplaying looped `<video>` elements (`autoPlay={loop} muted={loop}`) do **not** currently check for reduced-motion. Flagged as a gap, not yet fixed. (The 2026-10-10 expand/collapse interaction is a separate, JS-driven animation and does correctly check `prefers-reduced-motion` before running — verified 0 Web Animations fire under it, reconfirmed 2026-10-22 alongside the filter-behavior fix. This existing video gap is unchanged by that work.)
- [x] Selected-work expand/collapse control (2026-10-10): semantic `<button>`, accurate `aria-expanded`, keyboard focus stays on the control after toggling, reachable with Enter/Space as a native button — verified via headless Chromium
- [ ] Color contrast spot-checked against WCAG AA (body text is `#555`/`#666` on white in several places — verify against the 4.5:1 threshold at the sizes used)

## SEO and metadata

- [ ] `site/content/settings.json.siteUrl` set to the final domain before launch (prerender explicitly suppresses canonical links, sitemap, and indexing while it's blank — this is intentional, not a bug)
- [ ] Per-project `<title>`/`<meta description>`/OG tags spot-checked once `siteUrl` is set (logic already exists in `scripts/prerender.mjs`)
- [ ] `sitemap.xml` and `robots.txt` regenerate correctly once `siteUrl` is set
- [ ] Structured data (schema.org) — web-portfolio's case-study pages include `CreativeWork` JSON-LD; akintilo-portfolio currently does not. Decide whether to add before or after launch (post-launch improvement, not a blocker).

## Performance

- [ ] Lighthouse or equivalent pass once `siteUrl` is set and hosting is live
- [ ] Confirm lazy-loading (`loading="lazy"`) is working across gallery images in the browser network panel, not just present in markup
- [ ] Video file sizes reviewed before the ~130 MB of `work.akintilo.com`-hosted originals are copied in (see `content-and-asset-inventory.md`) — may need re-compression, not a straight copy

## Media

- [ ] Every changed image/video URL loads (re-check after any media migration batch)
- [x] Poster images present for the 6 reel videos newly placed into case studies (2026-10-22) — generated from representative, non-transitional frames, verified by direct viewing; set on both the project-page block and the matching reel.json entry. Still outstanding for any pre-existing video block without one.
- [ ] Adobe-hosted embeds (2 total, down from 4 — see "Desktop rendering") still resolve — flag immediately if `www-ccv.adobe.io` becomes unreachable, since there's no local fallback for Visa or Lyft yet *(Resolved 2026-12: none remain.)*

## Cross-browser

- [ ] Chrome, Safari, Firefox — desktop
- [ ] Mobile Safari (iOS) and Chrome (Android)
- [ ] External video links (YouTube/Vimeo trusted-host iframes) tested in each — called out as outstanding in `site/design-qa.md`

## GitHub Pages / deployment

- [ ] Review the GitHub Actions workflow run after every push to confirm it completed successfully — do not report a deploy as done from the push alone
- [ ] Verify the live preview reflects the pushed commit (check a visible content change, not just workflow "success")
- [ ] Confirm GitHub Pages is serving at the domain root (required, since routes/assets are absolute paths starting with `/` — the default `/akintilo-portfolio/` project path will not work, per `site/README.md`)
