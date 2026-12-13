# Roadmap

## About experience review (2026-12-12)

- Review branch introduces the approved Mind in Motion study, collection-based career timeline, home/About scroll navigation, and project-only presentation mode. Do not merge until build, browser and owner review are complete. Original typeface artwork is still to be sourced; the specimen is a placeholder. The current implementation uses Three.js directly within React, not React Three Fiber.


## Current priorities (2026-12-11)

This section supersedes the historical backlog below. Current code and owner decisions take precedence over old snapshots.

- Landed on main before this maintenance batch: Evernote and Modern Assurance project definitions, recommendation content, capability taxonomy, pointer-responsive hero, reusable presentation components, navigation improvements and legacy redirects. Prior consolidation logs report local replacements for Visa/Lyft and the Atlas animation. Verify current behavior before repeating old migration work.
- Maintenance batch merged in PR #71 after automated checks passed; owner reviewed the result.
- Next experiment: wait for Ayo's working URL, then follow docs/content-management.md. No speculative record or placeholder card.
- Before production: confirm publication rights (including Transcarent and testimonials), reconcile legacy paths, run full desktop/mobile/accessibility/media checks and approve final preview. See docs/launch-checklist.md and docs/production-migration.md. Main now targets akintilo.com. Owner configured DNS and Pages; verify production deployment, HTTPS, www and preview forwarding, including deep links. Do not change DNS without approval.
- Ongoing: improve content and collections incrementally, keep originals and provenance, maintain stable routes, and favor continuous-scroll interview presentation. Online CMS OAuth and any separate preview hosting remain optional future work.

## Historical milestones and backlog (retained for provenance)

Living roadmap for replacing Adobe Portfolio with `akintilo-portfolio`. Updated as work lands — see `docs/portfolio-decisions.md` for the reasoning behind specific calls, and `docs/content-and-asset-inventory.md` for the full project-by-project audit this roadmap is drawn from.

**Content accuracy policy:** never invent metrics, outcomes, dates, or attributions to make project pages look structurally consistent. A project without a verified quantified outcome stays qualitative — that's a content gap to flag, not something to paper over. See "no invented metrics" in `docs/portfolio-decisions.md`.

## 2026-10-28 — Project-led restructure: company collections, Events and Environments category, 7 new routes

Full plan, approved decisions, and directed-audit findings: `docs/portfolio-restructure-plan.md`. Implemented on `claude/portfolio-project-restructure`, pushed but not merged to `main`.

**New architecture.** A second navigation level sits above the existing 21+ project pages: 5 company collection pages (`/appomni`, `/secureframe`, `/mongodb`, `/docusign`, `/navan`) that introduce the company, link its projects as cards, and (for AppOmni/Secureframe) carry gallery sections of their own for work that doesn't warrant a standalone page. A new `site/content/collections/*.json` content type and `Collection()` component power this; see `docs/portfolio-restructure-plan.md`'s Phase 2 section for the full schema.

**New standalone projects** (category "Events and Environments," a new homepage filter category): `appomni-events.json`, `apollo-graphql.json`, `docusign-momentum.json`, `traverse-21.json`, `mongodb-events.json` — split out of the old `event-brand-experiential.json` (4 of them) and newly built from reclassified + newly-copied assets (AppOmni's). `event-brand-experiential.json` itself is now a compatibility index: its four sections are short links to the new pages, nothing deleted, category changed to Events and Environments, title marked "(index)".

**Corrections found during the directed audits** (see the plan doc for full detail — these overturned Phase 1 conclusions, not just extended them):
- AppOmni *does* have presentation content — 5 stage-photographed slides were misfiled in the "web" gallery, not missing as first reported.
- Performance Marketing Systems' first video is TripActions Liquid/Money 20/20 content, confirmed by frame inspection — not Visa's, reversing the Phase 1 finding. Retitled and regrouped with the page's other Liquid videos; the 3 "Let's go" brand ads are also now grouped together and correctly titled. `reel.json`'s matching entry corrected to match.
- Two Apollo images had swapped alt text from a previous session (`b6fcac202d28be5e.webp` is the "value of your API Platform" keynote slide, not "Exploring Apollo's new products"; `83bb729768cff7cf.webp` is a PlayStation customer-quote signage *mockup*, not a keynote photo) — fixed.
- Secureframe's brand-evolution split (purple = old identity, green/black = new) is now built from 10 directly-classified assets, not left generic.

**MongoDB Atlas animation restored.** The single static frame on "Launching Stitch and Atlas" (renamed from "Designing for a Developer Platform") is now the full interactive cluster-builder demo — re-encoded from the located `web-portfolio` GIF as a controls-based `<video>` (not autoplay, which satisfies the reduced-motion requirement without new motion-detection code).

**Creative Systems Toolkit** now has its own detail page (`/creative-systems-toolkit`) and a short homepage card summary, fixing a real bug in `ExperimentCard` (it rendered the long `overview` field on the card instead of `summary` — the other two experiments just happened not to notice because their `overview` was already short).

**CMS media-folder routing implemented**, not just proposed: confirmed via the installed `decap-cms-core` source that `{{fields.x}}` template tokens resolve against entry data, so `projects`/`collections`/`experiments` CMS collections now route new uploads to `media/{{fields.companyFolder}}/{{slug}}` automatically.

**Card spacing fixed**: `.project-card .card-eyebrow`/`.card-summary` now override the `.project-card p{margin:0}` reset that was silently zeroing the intended gap — 20px desktop, 14px mobile, both within the requested ranges.

**Selected Work: not yet changed.** A specific swap is proposed (see `docs/selected-work-recommendation.md`'s Phase 2 section) but waits on Ayo's sign-off per the approval gate — this does not block anything else above.

**Still open / unresolved, same as before this pass:** Visa and Lyft's Adobe Behance embeds (no verified local original found in either repo; Behance/Adobe Portfolio still unreachable from this session); AppOmni Presentations/Secureframe old-brand assets beyond what's confirmed are not assumed further; Navan rebrand/global-rollout and sales/presentation-systems sections dropped per instruction, not built.

## Launch blockers

Must resolve before Phase 4 (domain migration). Ordered by severity. (Reviewed 2026-09-20 with ChatGPT — several items previously listed here were downgraded; see "Launch risks" and "Launch improvements" below.)

1. **Site settings are placeholder/blank.** `siteUrl` and `resume` are still empty in `site/content/settings.json`. The prerender script intentionally suppresses indexing while `siteUrl` is blank — this is working as designed, but it means the site cannot go live as-is. (The Contact page itself is no longer blocked on this: it now has a working mailto-based form — see "Resolved this pass.") *(Historical. As of 2026-12, `siteUrl` is `https://preview.akintilo.com`; `resume` is still blank. Launch steps: `docs/production-migration.md`.)*
2. **Mobile layout has not been sitewide-verified in a real browser.** `site/design-qa.md` explicitly lists this as outstanding. Responsive CSS exists (breakpoints at 800px/560px) but hasn't been checked on physical devices. (The justified-grid prototype specifically has now been checked at 390×844 and 768×1024 via headless Chromium — see `docs/launch-checklist.md` — but that's one project, not the site.)

## Launch risks (not blockers — keep working, don't remove without approval)

- **2 videos still depend on Adobe's Behance embed player** (`www-ccv.adobe.io`) with no located local original (Visa, Lyft). These work today. Treat as a dependency risk to resolve opportunistically, not something to launch-gate on — and do not remove or replace a working embed without Ayodeji's approval, even after a local original is found. (Down from 4 — "Designing for a Developer Platform" and "Innovation Without Limits" were resolved 2026-10-22, see "Resolved this pass.") *(Resolved 2026-12: Visa plays a local MP4, and Lyft's embed was replaced by the local Rider Growth film. No Adobe media remains on the site.)*

## Deferred content (not blockers — may stay unpublished at launch)

- `linx-security.json` ("Brand Illustration System") and `mongodb-beliefs-storyboard.json` ("Company Values Launch Campaign") both contain literal `[CONFIRM: ...]` placeholder text and are marked `published: false`. Confirmed this pass: nothing in the app links to unpublished projects — `src/App.jsx`'s project list and `scripts/prerender.mjs`'s route list both filter on `p.published`, so these two are not reachable from the live site at all today. **They may remain unpublished indefinitely; finishing them is not required for launch.** Revisit only if/when Ayodeji wants to confirm client/scope/attribution and publish them.

## Launch improvements

Worth doing before or shortly after launch, not blocking.

- **"Event Brand and Experiential" gets labeled internal sections, not a split.** Decision (2026-09-20): keep this as one umbrella project for the initial launch — do not break it into 4 separate portfolio projects. Instead, add section headings (the same pattern already used in the AppOmni/Secureframe project) for: MongoDB events, Navan/TripActions events, DocuSign Momentum, and Apollo Summit. Each section should name the company, the event, Ayodeji's role, and the media available for it. **Write no new factual claims without verification** — if a section can only be labeled and illustrated (not narrated with specifics) until Ayodeji confirms details, that's fine; label it and leave the copy request open rather than inferring content from web-portfolio's page.
- **MongoDB Times Square IPO takeover** is verified in Ayodeji's career data and may be added as content (its own section within the MongoDB umbrella, or a short addition to an existing MongoDB project — Ayodeji's call, see decision item below). Use "Times Square IPO takeover" or equivalent verified language. **Do not use the 34% stock-increase, 30% drop-off-reduction, or 20% cycle-time-reduction figures** found in `web-portfolio` — those were not independently verified this session and must not be ported in without Ayodeji supplying and confirming them.
- Continue justified-grid rollout planning once Ayodeji reviews the prototype (`mongodb-the-next-generation-database`), which now includes the accessibility pass below. Second candidate to convert when approved: `event-brand-experiential`, once its labeled-sections pass above lands (it also has the site's only true mobile-portrait screenshots, a case the current prototype doesn't cover).
- Add a lightbox for gallery images generally, not just the justified-grid prototype — currently only the justified prototype has one. (Adapted from the working, dependency-free implementation in `web-portfolio/case-study-nav.js`; the prototype's version now has full keyboard/dialog accessibility — see `docs/portfolio-decisions.md`.)
- Fix `prefers-reduced-motion` handling for autoplaying looped videos (currently only CSS transitions respect it).

## New work requested (2026-10-09)

Three items Ayodeji asked to queue up next, after confirming the gallery-grid fix and Meta Connect both look correct:

1. **New images for Lyft and BetterUp.** Blocked on Ayodeji — the Lyft gallery currently has 1 image and BetterUp has 18 (both already "Ready" in the inventory doc on content grounds, so this is a refresh/addition he wants, not a gap I found). Need the actual image files and, for Lyft, where they should slot in relative to the existing single image.
2. **Replace Adobe-hosted videos with self-hosted (GitHub) or YouTube/Vimeo-hosted ones.** Two tiers, different blocking status:
   - *19 `work.akintilo.com` videos* — **done, 2026-10-09.** See "Resolved this pass" below.
   - *Adobe Behance iframe embeds* (originally 4: Visa, "Designing for a Developer Platform" / `mongodb-web`, "Innovation Without Limits" / `mongodb-for-giant-ideas-video`, Lyft). **2 of 4 resolved 2026-10-22** — Ayodeji had already supplied local files for the 2 MongoDB projects (used on the reel since 2026-10-20); this pass replaced each page's embed in place with its local file. **2 still blocked** (Visa, Lyft) — no original video file for either was found in either repo. Need Ayodeji to supply the original file, an existing YouTube/Vimeo link, or confirm these stay as Adobe embeds for now.
3. **Subtle scroll-triggered text and parallax animation**, to make the site feel more "playful and advanced." **Prototyped, 2026-10-09** — homepage only, minimal intensity (Ayodeji's choices). See `docs/portfolio-decisions.md`. Awaiting his review before deciding on wider rollout.

Also requested the same day, after reviewing the above: a minimal contact form (**done** — mailto-based, see "Resolved this pass" and `docs/portfolio-decisions.md`), and the AppOmni/Secureframe section fix below (**done**).

## New work requested (2026-10-10)

A four-part batch Ayodeji pasted directly, all **done** this pass — see `docs/portfolio-decisions.md` for the full reasoning on each:

1. **Rename "Resume" to "Experience" in the main nav** — done. Route stays `/resume` (no redirect needed; the page's own title/eyebrow already said "Experience").
2. **Curate the homepage "Selected work" grid to 8 named projects** — done, via the existing (previously unused) `featured` field. The rest of the published catalog stays reachable through the new expand control below.
3. **One signature interaction: an expandable work collection** — done. "View all work" / "Show selected work" toggle, `aria-expanded`, focus held on the control, View Transitions API preferred with a dependency-free FLIP fallback, both skipped under `prefers-reduced-motion`.
4. **Add an "Experiments" section** (not "Lab") — done. New `site/content/experiments/*.json` content type, its own CMS collection, placed after Selected Work and before the footer. Published two: Multistep Form Generator and Stephen King's Universe, sourced from `web-portfolio`'s existing "Lab" section (confirmed live, both already had verified copy and a working URL). ~~**Open gap:** neither has a real cover screenshot...~~ **Resolved 2026-10-11** — see below.

Not done, out of scope for this batch per explicit instruction: adding "Experiments" to the main nav, merging to `main`, or touching `akintilo.com` DNS/deployment.

## New work requested (2026-10-10, second batch) — bento grid rewrite

Ayodeji's instruction: stop patching `BentoGallery`'s runtime-measured layout (it kept causing desktop alignment problems) and replace it with a deterministic CSS grid. **Done** — see `docs/portfolio-decisions.md` for the full before/after, including a real 0-height-tile bug (`align-items:start` + flex content-sizing + lazy-loaded images) caught and fixed during validation, not before. Five fixed tile shapes (square/landscape/portrait/feature/wide), old `small`/`medium`/`large`/`wide`/`auto` values still work via an alias map, new per-image `fit`/`position` fields, a lightbox reusing the same accessible component the justified grid already has. No project's `layout` field was changed — see the audit table in `docs/portfolio-decisions.md` and "Items requiring Ayodeji's decision" below for what's recommended next.

## New work requested (2026-10-11) — real Experiment thumbnails

Both Experiment cards were rendering a text-only placeholder since neither live project is reachable from this session. **Done** — Multistep Form Generator's thumbnail comes from running its own (zero-build, zero-dependency) source locally, since `no1owns/ForgeHQ` is an accessible repo and that project's checked-in source is exactly what's deployed. Stephen King's Universe's thumbnail is the dark-universe project's own existing `og-image.png` social-preview art (its live-rendered portal turned out to be a weaker candidate — its game tiles are still emoji placeholders, not real art). Thumbnail aspect ratio changed from 2.4 to 16:9 per instruction; `coverPosition` field added to the experiment schema/CMS for future focal-point control; "Stephen King's Universe" now uses a typographic apostrophe consistently. See `docs/portfolio-decisions.md` for the full account, including why `og-image.png` beat the live-rendered portal.

## New work requested (2026-10-11, second batch) — justified-grid rollout begins

Ayodeji compared the MongoDB prototype's justified grid favorably against the (now-fixed but still visually plain) bento grid everywhere else and said to start converting. **Round 1 done** — the 8 unambiguous candidates from the bento audit table (Visa, Enterprise Integration Campaigns, Lufthansa, Designing for a Developer Platform, Loft, LILT eBook, MongoDB Internal, BetterUp — 80 images total) are now `layout: "justified"` with real per-image `width`/`height` read from the actual files. See `docs/portfolio-decisions.md` for the full account and verification. Next candidates for further rounds are listed in "Items requiring Ayodeji's decision" below.

## New work requested (2026-10-16) — shareable video reel page

Ayodeji asked for a page collecting product launch, explainer, ad/commercial, and other product-related videos pulled from across the existing case studies, so he can share a single link with a potential employer. Requirement: the page does not need to be in the main nav, but must be directly reachable by URL. **Done** — see "Resolved this pass" below and `docs/portfolio-decisions.md` for the scope decisions (what was included/excluded and why).

## New work requested (2026-10-21) — the rest of the site's galleries don't structure well

Ayodeji said the reel page looked good, but "the other pages on the site dont structure the images into grids well." **Done** — this was the last 8 published projects still on `BentoGallery`, which forces every image into a fixed-aspect-ratio box regardless of its real shape; all 8 converted to justified. See "Resolved this pass" below.

## New work requested (2026-10-22) — preview correction pass

Formal, fully-specified correction pass for `preview.akintilo.com`, scoped explicitly to the staging branch (no merge to `main`, no DNS change — see `docs/portfolio-decisions.md`'s 2026-10-22 entry for the full account). All 7 prioritized items plus a mid-pass addition (placing 6 reel-only videos into their case studies) are **done** — see "Resolved this pass" below. **Explicitly deferred, not a blocker:** item 6's remaining ~86 generic alt texts on Security Brand Experiences, each needing individual visual review to write real (non-invented) text.

## New work requested (2026-10-26) — dark editorial theme, typography, case-study schema, AI case study

Formal, fully-specified pass covering a sitewide dark theme, self-hosted typography, an optional product-design case-study schema (`projectBrief`/`caseSection`/responsibility block), a reusable image-loading component, a new featured "AI-Assisted Design Systems" case study, and a Lab expansion with AppOmni creative-tooling evidence.

**First pass (2026-10-26):** every one of the ~25 named uploaded assets was searched for across every upload directory in this sandboxed environment and found nowhere, so the case study and two Lab entries were deferred and everything else (dark theme, typography, schema, image-loading component, About line, Event Brand demotion, Form Studio summary) was built. See `docs/portfolio-decisions.md`'s 2026-10-26 (second pass) entry.

**Correction (2026-10-26, third pass):** Ayodeji confirmed the assets were already pushed to `main` in commit `cdd7ec6` ("lab and ai") — this branch's checkout simply hadn't fetched that commit. Fetched and merged `origin/main` (clean, additive-only merge, nothing discarded — confirmed `cdd7ec6` touched only the 17 media files, no code), then built everything that was blocked:
- `ai-assisted-design-systems.json`, the full case study (production problem, composition-to-component, expanding the system, motion as a system, the responsibility block, the "10 days to 3 days" outcome), featured, ordered to sit directly after Security Brand Experiences.
- The "How the system scaled" subsection + internal link on Security Brand Experiences.
- The `creative-systems-toolkit.json` Lab entry (3rd of 4 Lab cards).

See `docs/portfolio-decisions.md`'s 2026-10-26 (third pass) entry for the full account, including exactly which assets were used where.

**Still genuinely missing (confirmed against the real synced file list under `site/public/media/{flagship,lab,supporting}/`, not the original prompt text):**
- The 4 `product-ui-*.png` marketing-UI-reproduction assets — section 4 of the case study ("Marketing UI reproduction") was omitted entirely rather than written from description.
- The 2 `creative-brief-generator-*.png` screenshots — the Creative Brief Generator Lab entry is still unbuilt.

**Demo URLs — untested, not confirmed either way.** All 5 `eyometer.chatgpt.site` URLs failed DNS resolution from this session (confirmed as a sandbox-wide network restriction, not specific to these URLs — a control fetch to `example.com` failed identically). Treated the same as a gated demo per instruction: no public "View prototype" links were added anywhere. **Needs a real-browser check from Ayodeji or someone with unrestricted network access** — if any of the 5 work signed-out, they can be added as links in a follow-up.

Selected Work is back to its full 8 (the AI case study fills the slot Event Brand and Experiential vacated in the second pass).

## Resolved this pass

- ~~Category filter showed an empty page for categories with no featured projects~~ — fixed 2026-10-22. Selecting a category now always shows that category's full published list immediately; the expand/collapse toggle and empty-state hint are scoped to "All" only. Added URL sync (`pushState`/`popstate`, `/?category=<name>#work`) that didn't exist before — direct category URLs, refreshes, and browser back/forward all now restore the correct state. See `docs/portfolio-decisions.md`.
- ~~Justified-grid final-row rebalance only handled single-image trailing rows~~ — generalized 2026-10-22 to any sparse multi-image trailing row (tries every 2-row split, picks the most balanced one that stays in a sane height band, falls back to the original unstretched row if nothing qualifies). `src/justified.js` extracted as its own testable module; 10 new unit tests. See `docs/portfolio-decisions.md`.
- ~~No phone-width (≤560px) rules for the justified grid~~ — added 2026-10-22: 2-image row cap, full-width banner escape hatch, 112px minimum rendered-width backout. Verified sitewide at 390×844 — zero rows exceed 2 images.
- ~~1920×12516 Secureframe screenshot rendered as an unreadable sliver~~ — fixed 2026-10-22: segmented into 8 legible pieces in their own titled gallery block, each viewed directly before writing alt text. Added `scripts/audit-gallery-ratios.mjs` as the defensive check against this happening again; it also surfaced 2 pre-existing borderline-ratio images elsewhere (inspected, confirmed legitimate, left alone).
- ~~4 large blocking GIFs in justified galleries~~ — converted to animated WebP 2026-10-22, 19.5 MB → 9.3 MB (52% smaller) combined. See `docs/portfolio-decisions.md` for the per-file table.
- ~~8 generic "Security Brand Experiences video" titles~~ — corrected 2026-10-22 to their already-verified reel titles.
- ~~AppOmni resume end date stale ("Present")~~ — corrected 2026-10-22 to "Dec 2024–Oct 2026."
- ~~6 reel-only videos not reflected in any case study~~ — placed 2026-10-22 into Security Brand Experiences, Performance Marketing Systems (×3), and swapped in for the Adobe embeds on both MongoDB pages; Byron confirmed to stay reel-only (no case-study page exists for it). See `docs/portfolio-decisions.md` for exact placements and the Liquid-ad pacing decision.

- ~~The rest of the site's galleries don't structure images into grids well~~ — fixed 2026-10-21. All 8 remaining bento-layout published projects (Security Brand Experiences, Performance Marketing Systems, Event Brand and Experiential, Enterprise Brand Campaigns, Innovation Without Limits, Lyft, Dream Big, Frictionless Product Onboarding — 214 images across 36 gallery blocks) converted to `layout: "justified"` with real per-image dimensions. Every published project on the site is now justified; `BentoGallery` is no longer used by any live page. See `docs/portfolio-decisions.md`'s 2026-10-21 entry for the full diagnosis (forced-aspect-ratio boxes leaving huge empty whitespace around portrait/square images) and verification.
- ~~A few sections still have just one item in a row~~ — fixed 2026-10-21, same day, after Ayodeji reviewed the round-2 conversion. Two causes: trailing-row orphans in `computeJustifiedRows()` (fixed by folding a lone final image into the previous row and re-solving both together) and standalone single-image `gallery` blocks sandwiched between videos (converted to the existing `type: "image"` block instead, which doesn't row-pack). Re-scanned every justified gallery on the site afterward — zero single-image rows remain. See `docs/portfolio-decisions.md`.

- ~~AppOmni/Secureframe overview-vs-body ordering inconsistency~~ — fixed 2026-09-20. AppOmni is now presented first in both the section order and the overview/outcomes text (AppOmni is Ayodeji's current work and the stronger immediate hiring signal), followed by Secureframe. All outcome attributions were preserved exactly as before — only order changed, no numbers or copy were altered.
- ~~Contact page has no way to actually send a message~~ — fixed 2026-10-09. Added a name/email/message form that hands off to a `mailto:` link on submit — no backend, no third-party service. See `docs/portfolio-decisions.md` for why (a third-party form service was tried first and reverted) and the silent-delivery trade-off this implies.
- ~~`work.akintilo.com` video hosting~~ — migrated 2026-10-09. All 19 videos (`brand-systems-and-web-performance` ×9, `event-brand-experiential` ×4, `tripactions` ×4, `docusign-enterprise-campaign` ×1, `lufthansa` ×1) re-encoded from the originals confirmed in `web-portfolio/images/` (H.264, capped at 1920px width, audio stripped since every one of these blocks renders muted/looped — none set `playback: "controls"`), committed to `site/public/media/`, and each project's `file` field repointed from the `work.akintilo.com` URL to the local path. 132 MB of originals → 54 MB encoded. Verified via `ffmpeg -f null` decode pass (no errors, correct durations) and extracted-frame spot checks on 3 files — real-browser `<video>` playback could not be verified in this sandbox (its Chromium build has no H.264 decode support at all, confirmed via `canPlayType`, independent of these files), but H.264/MP4 is universally supported in real browsers and is the same codec the originals already used.
- ~~`brand-systems-and-web-performance` AppOmni/Secureframe image swap and section order~~ — fixed across three passes, 2026-10-09 to 2026-10-10, each driven by Ayodeji catching that the previous pass was incomplete (see `docs/portfolio-decisions.md` for all three entries). Pass 1 fixed the two main galleries being reversed. Pass 2 found 24 more AppOmni images still sitting under "Secureframe" in a tail block that had only been spot-checked, not fully verified. Pass 3 found one of the two remaining unbranded GIFs — classified by its first frame only — was actually Secureframe-branded ("Introducing Comply AI") once multiple frames were pulled with `ffmpeg`. Final state: Secureframe 42 images, AppOmni 46 — every one of the 88 images, including every frame of every animated GIF, has now been individually viewed and classified, not sampled. `company`, `role`, and the overview paragraph were reordered (Secureframe-first) to stay internally consistent, mirroring the 2026-09-20 AppOmni-first fix this reverses. Every image src and video file was checked programmatically before and after all three passes (exact-set match, nothing lost or duplicated).
- **Found and fixed a real bug while verifying the above**, unrelated to the content itself: `BentoGallery`'s row-height calculation (`src/App.jsx`) had a race condition. It used a `ResizeObserver` on every image to know when to recompute each figure's grid row span — but setting that figure's column span (to size it by aspect ratio) itself changes the image's rendered width, which re-triggers that same observer, which cancels the pending row-span calculation and starts over. With enough images in one gallery, this could get stuck indefinitely at `grid-row-end: auto`, collapsing those figures to an 8px sliver (`grid-auto-rows: 8px`) with their content clipped — intermittently, depending on image-load timing, so it wouldn't show up the same way twice. Confirmed non-deterministic before the fix (total page height on this project ranged from ~8,400px to ~32,000px across otherwise-identical repeated loads) and now deterministic after it (exact same height, 5/5 runs, on this page and spot-checked on `event-brand-experiential` and `tripactions` too). Fix: re-measure on each image's own `load`/`error` event (fires once, regardless of layout-driven resizes) instead of a `ResizeObserver` on the image. This is a pre-existing bug in a component used by most projects on the site, not something introduced this pass — it just took a page with this many images in one gallery to reliably surface it.

- ~~Shareable video reel page~~ — added 2026-10-16, revised across three passes after Ayodeji's feedback. New `/reel` page (`site/content/reel.json`, `Reel()` in `src/App.jsx`) carries 21 videos, grouped into Product Launch / Explainers / Ads & Commercials / Brand & Campaign Work, each reusing the existing `Video` component. Not linked from the main nav or footer; reachable only via direct URL. Prerendered like every other route (`scripts/prerender.mjs`) but forced `noindex,nofollow` regardless of `settings.siteUrl`, and deliberately excluded from `sitemap.xml`. **2026-10-20 revision:** every video now plays with controls instead of autoplaying (`playback:"controls"` on every entry); every entry carries a short, verified `role` field describing Ayodeji's actual contribution, rendered on the card; the last 3 Adobe embeds were replaced with self-hosted files he supplied (the reel is now 100% self-hosted); "Secure By Design" and the duplicate "Global Partnership Campaigns" (Visa) entries were removed, with `motion-secureframe-10.mp4` deleted from the site entirely, not just the reel (it's also gone from the `brand-systems-and-web-performance` project page); 2 category corrections and a title fix ("Coffee is for Closers") were applied; 2 title/layout CSS bugs (title-to-video spacing, embed-link left alignment) were fixed. See `docs/portfolio-decisions.md`'s 2026-10-20 entry for the full account, including every clarifying question asked and answered along the way.

## Post-launch improvements

- Add `schema.org` structured data to project pages (web-portfolio's case-study pages have this; akintilo-portfolio currently doesn't).
- Lighthouse/performance pass once real hosting and `siteUrl` are in place.
- Revisit whether any of the 9 "uniform-recommended" small/single-image galleries in the inventory doc would read better as `full-width` instead.

## CMS work (Phase 5 — do not let this delay the Adobe replacement)

- The Decap-based `/admin/` editor already exists and reads/writes the same `site/content/*.json` schema that will remain the system of record — no separate CMS data model is planned.
- Online (non-local) publishing needs a Decap-compatible GitHub OAuth service (`VITE_CMS_AUTH_URL`) that isn't configured yet. This is explicitly out of scope until after the public replacement is stable.

- ~~Dark editorial theme, self-hosted typography, case-study schema, image-loading component, Event Brand demotion, Form Studio summary, About line~~ — done 2026-10-26, see the "New work requested (2026-10-26)" entry above and `docs/portfolio-decisions.md`.
- ~~`ai-assisted-design-systems` case study, Security Brand Experiences link, Creative Systems Toolkit Lab entry~~ — done 2026-10-26 (third pass), once the uploaded assets were located on `origin/main` (commit `cdd7ec6`) and merged in. See the "New work requested (2026-10-26)" entry above and `docs/portfolio-decisions.md`.

## Items requiring Ayodeji's decision

- Where should the MongoDB Times Square IPO takeover content live — its own new section/project, or folded into an existing MongoDB project? What's the actual verified language beyond "Times Square IPO takeover" (dates, specifics) that's safe to publish?
- For the "Event Brand and Experiential" labeled sections: what are the real specifics (company, event, role, contribution) for each of the 4 sections beyond what's inferable from media alone?
- If/when `linx-security` and `mongodb-beliefs-storyboard` should be finished and published: confirm client/scope/attribution.
- Review and approve (or redirect) the justified-grid + accessibility prototype on `mongodb-the-next-generation-database` before it's rolled out to any other project.
- Supply real values for site settings before launch: `siteUrl` (final domain), résumé PDF.
- Supply the 4 `product-ui-*.png` marketing-UI-reproduction assets (for case-study section 4) and the 2 `creative-brief-generator-*.png` screenshots (for the Creative Brief Generator Lab entry) — see "New work requested (2026-10-26)" above. Everything else in that batch is done.
- Test the 5 `eyometer.chatgpt.site` demo URLs from a real, signed-out browser (this session's network access can't reach them) and report back which work without authentication — see "New work requested (2026-10-26)" above.
- New images for Lyft and BetterUp: supply the files, and for Lyft, where they should sit relative to the existing image.
- For the 4 Adobe Behance embeds (Visa, `mongodb-web`, `mongodb-for-giant-ideas-video`, Lyft): original file, existing YouTube/Vimeo link, or keep as Adobe embeds for now?
- If true silent server-side delivery is wanted for the contact form (vs. the current mailto hand-off, which needs the visitor's own email client): accept a third-party form-backend dependency (Formspree, FormSubmit, etc.) for it?
- Whether to add `sourceUrl` links for the two Experiments now that `no1owns/ForgeHQ` is a known, accessible source repo (`projects/multistep-form-generator/`, `projects/games/dark-universe/`) — not added this pass since it wasn't explicitly requested.
- Whether to add more Experiment records from `web-portfolio`'s "Lab" section (Scene Generator, Brand Content Flywheel, Event Deck Generator, EPS-Agent, and the "coming soon" cards) — all are in-development/coming-soon, not live, so they weren't published this pass. Confirm which should become `published: false` drafts now vs. wait.
- When to add "Experiments" to the main nav (currently reachable only via the homepage section itself, per this batch's explicit instruction not to add it yet).
- ~~Approve converting 8 bento projects...~~ **Done 2026-10-11** — converted to `layout: "justified"` (not `uniform`), per Ayodeji's direct "start converting" after comparing the two grids. See `docs/portfolio-decisions.md`.
- ~~2 more (Dream Big; Frictionless Product Onboarding) still need Ayodeji's pick...~~ **Done 2026-10-21** — confirmed justified for both.
- ~~Whether to extend the justified rollout further...~~ **Done 2026-10-21** — all 8 remaining bento projects converted after Ayodeji flagged that the site's other pages "dont structure the images into grids well." See `docs/portfolio-decisions.md`'s 2026-10-21 entry. **Every published project is now justified; `BentoGallery` is no longer used by any live page.**
