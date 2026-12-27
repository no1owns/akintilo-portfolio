# Portfolio changelog

A concise release and handoff record for Ayo Akintilo's portfolio at [akintilo.com](https://akintilo.com/). Newest first. Dates use America/Los_Angeles. This initial backfill covers PRs #71–#91 (December 11–17, 2026); earlier work remains in Git history and the [decision log](docs/portfolio-decisions.md).

**How to use this file:** Read Unreleased and the latest deployed entry before starting a task. Use [site/AGENTS.md](site/AGENTS.md) for standing instructions, [ROADMAP.md](ROADMAP.md) for outstanding work, and [portfolio-decisions.md](docs/portfolio-decisions.md) for rationale. A merged PR is not automatically a verified live deployment. Deployment status below comes from GitHub Actions; browser/device verification is stated separately. The current source and the owner's later explicit decisions supersede historical entries.

## Unreleased

- **Seasonal atmosphere:** Owner approved V6 background-only treatment and requested build/deployment. Eleven calendar-selected motifs on Work, Experiments, and Keep Exploring (Home/About); no changes to case studies, Contact, imagery or games. Content-safe canvas, four-second motion with static/reduced-motion fallback, explicit date overrides for review and a versioned 2026–2027 movable calendar. Build, PR and physical device verification tracked with the release below.

- **Thumbnail edge lighting:** Original portfolio-colored gradient stroke travels around Work, collection, related-project and Experiment thumbnail images. One finite sweep on viewport entry, with hover/focus replay and reduced-motion fallback. Links, image crops, card dimensions, gallery assets and holiday system unchanged. Owner requested implementation; PR checks and visual/device review pending.
- **Mobile review outstanding:** Ayo reported a missing Work section on iPhone after the freeform hero release. The fix in #90 is deployed; confirmation on the affected device remains pending. Do not treat desktop or responsive emulation as iPhone confirmation.

## 2026-12-17

### Contact Wordplay monochrome refinement
**Deployed:** [PR #93](https://github.com/no1owns/akintilo-portfolio/pull/93) · [production workflow succeeded](https://github.com/no1owns/akintilo-portfolio/actions/runs/50219538649) · merge commit `44964a1b`.

- Black letterforms, white negative-space cutouts and subtle stationary grayscale ink texture; game mechanics and contact form unchanged. Live desktop visual QA passed; physical mobile touch review pending.

### Contact Wordplay and repository handoff
**Deployed:** [PR #91](https://github.com/no1owns/akintilo-portfolio/pull/91) · [production workflow succeeded](https://github.com/no1owns/akintilo-portfolio/actions/runs/50217478050) · merge commit `2e6b8c34`.

- Optional negative-space puzzle: anchored rectangles rotate by 45 degrees to reveal HI and HELLO; the contact form remains independent and primary.
- Combined build and tests passed. Live desktop keyboard play completed both words and the rendered letterforms were inspected; actual mobile touch QA remains pending.
- Incorporated the requested root changelog and README/agent update protocol from #92, which was closed as superseded by #91. This documentation has no site functionality changes.

### Mobile Work visibility hotfix
**Deployed:** [PR #90](https://github.com/no1owns/akintilo-portfolio/pull/90) · [production workflow succeeded](https://github.com/no1owns/akintilo-portfolio/actions/runs/50215228282) · merge commit `08f5a766`.

- Removed the whole Work section from scroll-reveal opacity gating; guarded the observer; ensured primary portfolio content remains visible.
- Added regression coverage. PR build and tests passed. Actual iPhone verification pending.
- No change to work filters, case-study routes, or the Contact page.

### Freeform heroes and Experience timeline
**Deployed:** [PR #89](https://github.com/no1owns/akintilo-portfolio/pull/89) · [production workflow succeeded](https://github.com/no1owns/akintilo-portfolio/actions/runs/50192518317) · merge commit `6ab8cd12`.

- Work: removed enclosing panel and grid around Form & Fit; asymmetric, organic shapes and minimal controls below the composition.
- Experiments: Flow uses curved particle paths; collision checks share the same curve. Art remains clipped to a separate field.
- Experience: interactive year scrubber and clickable company tracks, 2012–2026; simultaneous roles remain visible, exact existing date labels and full career list preserved.
- PR preview build and tests passed. Live desktop checks confirmed the borderless heroes and timeline navigation (2025 and 2015 selections). Full mobile touch/gameplay QA after this refinement remains pending.

### Playable heroes and Keep Exploring
**Deployed:** [PR #88](https://github.com/no1owns/akintilo-portfolio/pull/88) · [production workflow succeeded](https://github.com/no1owns/akintilo-portfolio/actions/runs/50190581148) · merge commit `05bd2c8a`.

- Original Form & Fit (Work) and Flow (Experiments) hero microgames; optional play, three arrangements each, reset, keyboard/touch controls and reduced-motion handling.
- Keep Exploring: removed Just for Fun from Home and About; native horizontal rail with previous/next controls, scrollbar and keyboard navigation. Added brief animated geometric illustrations.
- PR build/tests passed. Completed both first puzzles on live desktop; confirmed rail navigation and no overflow at desktop and 390px widths. Physical mobile touch QA remains pending. Hero framing superseded by #89.

### Experiment and breadcrumb updates
**Deployed:** [PR #87](https://github.com/no1owns/akintilo-portfolio/pull/87) · [production workflow succeeded](https://github.com/no1owns/akintilo-portfolio/actions/runs/50140884197).

- Added BrandKicks (formerly Colorway Studio): verified actual studio screenshot thumbnail, experiment detail, live/source destinations and Prototype status.
- [PR #86](https://github.com/no1owns/akintilo-portfolio/pull/86) fixed project breadcrumb and SVG arrow alignment on wider Safari viewports. Its individual deployment was cancelled when the subsequent main deployment (#87) succeeded; included in the subsequent main history. Existing breadcrumb spacing and mobile stacking retained.

## 2026-12-16

**Deployed:** [PR #85](https://github.com/no1owns/akintilo-portfolio/pull/85), [#84](https://github.com/no1owns/akintilo-portfolio/pull/84), [#83](https://github.com/no1owns/akintilo-portfolio/pull/83) · all respective production workflows succeeded.

- Replaced The Last Drop cover with Ayo's original artwork, ultimately the 960×540 globe-droplet image.
- New filename to avoid stale thumbnail caching; descriptive alt text and prior asset URLs retained for compatibility. The shared cover appears on both the card and detail page.

## 2026-12-15

**Deployed:** [PR #80](https://github.com/no1owns/akintilo-portfolio/pull/80), [#81](https://github.com/no1owns/akintilo-portfolio/pull/81), [#82](https://github.com/no1owns/akintilo-portfolio/pull/82) · all production workflows succeeded.

- Added an interim approved concept cover for The Last Drop (superseded by #83–#85).
- AppOmni Web Design case study: replaced a static hero image with an interactive demo of the staged investigation sequence; corrected world map silhouettes and Frankfurt label alignment. Includes reduced-motion and static fallback. PR #82 reports 103/103 tests and viewport screenshot checks.

## 2026-12-14

**Deployed:** [PR #79](https://github.com/no1owns/akintilo-portfolio/pull/79) · production workflow succeeded.

- Added The Last Drop prototype as an experiment with dedicated detail route and live/source links. Copy distinguishes scenarios from forecasts and conceptual pathways from measured water consumption.

## 2026-12-12

**Deployed:** [PR #73](https://github.com/no1owns/akintilo-portfolio/pull/73) through [#78](https://github.com/no1owns/akintilo-portfolio/pull/78) · all production workflows succeeded.

- #73: Presentation view entry/exit and persistent query/anchor behavior; preserved slide order and larger presentation visuals.
- #74–#76: Mind in Motion architectural About experience, career chapter timeline, shared navigation cards; dark gallery styling, integrated portrait and biography; simplified opening metadata. Presentation mode reserved for individual case studies.
- #77: Shared SVG arrows replace emoji-prone Unicode arrows, including iOS Safari.
- #78: Editorial recommendation/testimonial treatment, with source quote text and attribution preserved.

## 2026-12-11

**Deployed:** [PR #71](https://github.com/no1owns/akintilo-portfolio/pull/71), [#72](https://github.com/no1owns/akintilo-portfolio/pull/72) · both production workflows succeeded.

- Experiment cards use native primary links and independent secondary actions; destination validation and regression tests.
- Established living content and asset guides, updated agent instructions and release checklist.
- Canonical domain set to akintilo.com; updated confirmed Forge HQ experiment URLs; documented temporary preview forwarding and rollback. Independent forwarding/deep-link verification remains a separate QA task.

## Update protocol

1. Before work, read this file, applicable agent instructions, and current source. Confirm open PR and production status; do not duplicate work.
2. Add new user-visible changes, bug fixes and durable workflow changes under **Unreleased** in the same PR. Include scope/routes, PR or commit reference when available, owner approval, and test/visual QA status. Mark unknowns explicitly.
3. After a successful main deployment, move the entry to its dated release, include the production Actions reference and merge SHA, and distinguish actual browser/device QA from automated checks. If editing the log would trigger an unnecessary independent deployment, record deployment evidence on the PR and reconcile the entry in the next approved change.
4. Never claim a live deployment, device test or user approval without evidence. Keep unresolved feedback and pending releases visible; move superseded items into history rather than deleting their provenance.
