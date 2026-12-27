# Portfolio development instructions

The current portfolio is the primary source of truth. Read the root [README](../README.md), [CHANGELOG](../CHANGELOG.md), [content guide](../docs/content-management.md), [asset guide](../docs/asset-management.md), and the current section of [ROADMAP](../ROADMAP.md) before changing content or presentation. Historical audits describe earlier snapshots and do not supersede current code or Ayo's explicit decisions.

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

Project media galleries default to a **justified photo grid** (Adobe Portfolio style), not bento: every image in a row renders at the same height, widths follow each image's real aspect ratio, nothing is cropped by default, and manual image order is preserved. Bento remains available as an opt-in editorial layout (`layout: "bento"` on a gallery block) for a project an editor deliberately wants to curate as a mixed-size composition — it is never the default. Supported gallery modes: `justified` (default), `full-width`, `split`, `uniform`, `bento` (opt-in only). See `docs/portfolio-decisions.md` for the full reasoning and rollout status; the justified layout has since been rolled out across the portfolio; editorial alternatives are used deliberately.

**Bento is a deterministic CSS grid, not a measured one (2026-10).** `BentoGallery` (`src/App.jsx`) never measures rendered content — no `ResizeObserver`, `getBoundingClientRect`, `requestAnimationFrame`, image-load listener, or dynamically assigned `gridRowEnd`/`gridColumnEnd`. Each tile's size comes entirely from a fixed `size` → shape → CSS rule chain: `size` is one of five shapes (`square`, `landscape`, `portrait`, `feature`, `wide`), mapped via `bentoShapeFor()` in `src/bento.js` (old `small`/`medium`/`large`/`wide`/`auto` values from existing content still work, aliased to the new shapes — see that file). The CSS lives in `.gallery.layout-bento` in `src/styles.css`/`public/preview.css`: a 12-column grid with constant `grid-row: span N` per shape, no `grid-auto-flow: dense` (tiles always render in DOM/source order; a sparse grid can leave a small gap rather than visually reorder). `.bento-tile` sets `align-self: stretch` explicitly — don't remove it, it's load-order-sensitive: without it, a tile is sized by its flex content instead of its grid-row span, and collapses to 0px until its (often lazy-loaded, often below-the-fold) image has actually loaded. Each image optionally sets `fit` (`contain`, default — never crops; or `cover`, only when deliberately chosen per image) and `position` (anchor point when `cover` crops). On phone widths (≤560px) the grid becomes a single natural-ratio column and `fit`/`position` are force-overridden back to `contain`/`center` regardless of the per-image setting, since a one-column stack has no "composition" left to preserve. `uniform` galleries render via a separate, simpler `UniformGallery` component (same-size CSS-grid tiles, no shape logic) — they used to silently fall through to `BentoGallery`, which no longer applies since bento is shape-specific now. See `docs/portfolio-decisions.md` for the full before/after and the per-project layout audit.

## Standing portfolio rules (2026-12-10)

- Preserve the dark editorial visual direction, existing typography, restrained pointer-responsive hero and predictable navigation unless Ayo explicitly requests a redesign.
- Case studies must work as a continuous scrolling presentation during interviews. Reuse guideline, comparison, campaign, editorial and presentation components. Never hide essential creative behind mandatory clicks; expanded presentation view must expose content in narrative order.
- Use verified career facts, source artwork and Ayo's corrections. Distinguish creative ownership, collaborative contributions, concepts, proposals and shipped work. No invented dates, roles, metrics or results. Keep Transcarent's portfolio role Creative Director, identify Pinwheel, and confirm publication permission separately.
- Keep client projects, company collections and experiments distinct. Use stable slugs, accurate primary capability categories and optional secondary capabilities. Preserve legacy URL compatibility. Mission Critical belongs within Giant Ideas, not a duplicate standalone case study.
- All published creative media must be locally hosted in this repository, with no runtime dependency on the retired Adobe Portfolio or work.akintilo.com. External links to actual independent tools are intentional exceptions, not portfolio hosting dependencies.
- Use original, permitted artwork; retain asset provenance, meaningful alt text and actual dimensions. Avoid duplicate images and unintentional crops. Do not commit confidential material, secrets, or private client data even as unpublished content.
- Project and experiment cards should have native, keyboard-accessible primary links; experiment detail takes priority over live tool and source. Secondary actions remain independent. Concepts without a destination are not fake links.
- For every user-visible change, fix or durable workflow update, update [CHANGELOG.md](../CHANGELOG.md) under Unreleased in the same PR. Record the scope, approval, checks, outstanding device QA and PR reference; after successful deployment record the dated release and Actions evidence using the changelog update protocol. Never report a build, merge or responsive emulation as a verified live device test.
- Work on a branch and PR; main deploys the production website at akintilo.com. preview.akintilo.com is a temporary compatibility redirect, not a staging deployment. PR builds are downloadable artifacts, not hosted previews. Do not merge, change DNS or retire legacy sites without explicit approval. Verify actual build/test results and distinguish browser QA from source review.
- Update the relevant content/asset guide for schema or workflow changes, ROADMAP for open work, and portfolio-decisions for durable decisions. Do not rewrite historical findings as if they were new.

- Presentation mode must have a clear top-of-page entry and persistent exit, preserve URL filters and anchors, and show slides in original order in continuous scroll.

- Keep one Explore work grid, with Capability and Company filter modes, Selected and All in each. No counts, reset, archive section, or reel promotion. Use readable capability display labels while preserving legacy category identifiers and paths. Retain motion reflow with reduced-motion fallback.

- Film & Animation (/reel/) remains unlisted, curated for direct sharing. Prioritize complementary formats and distinguish direction, collaborative concept work and hands-on production. Do not delete omitted source media or introduce a homepage link without approval.

- Contact: Ayo approved an original negative-space word puzzle based on rotating rectangles at fixed pivots. The surrounding colored field forms the letters; cutouts define negative space. Keep the contact form primary, provide an independent touch and keyboard-operable puzzle, and never require gameplay to contact Ayo.

## About experience (2026-12-12)

- Ayo approved the architectural spatial installation study: one interlocking composition with stone-like planes, dark metal, translucent glass, negative space and restrained motion. Avoid cartoon-like floating icons. The light installation contrasts with the existing dark editorial site.
- Use actual authorized portfolio imagery, keep the biography accessible outside the interaction, and retain the career timeline and footer exploration. Presentation controls and expanded view apply only to individual project routes, not the global shell or company indexes.
- Review desktop/mobile, WebGL fallback, reduced motion, keyboard controls and image provenance before merging.

- Ayo's 2026-12-12 live review supersedes the light-gallery direction: Mind in Motion leads About, uses a dark architectural environment, integrates his actual portrait and biography, and retains the timeline below. Bottom exploration cards use one minimal black SVG arrow, never a Unicode arrow glyph. Keep the complete biography available in the installation.

- 2026-12-17: Home and About share the three-card bottom exploration rail (Selected work, Experience, Experiments). Remove the Play / Just for fun card; visitors scroll horizontally using native touch or trackpad gestures, scrollbar, keyboard, or previous/next buttons. Do not tie horizontal movement to vertical page scrolling or reserve a sticky spacer.

- 2026-12-17: Ayo chose Flow for Experiments and Form & Fit for Work/home. Keep the original page copy and dark editorial identity; simulations belong in a separate bounded field, with optional play, touch and keyboard support and reduced-motion alternatives. Add restrained motion only to the illustrations in the three Keep Exploring cards; keep labels and arrows still.

- Ayo's review of the deployed games: the visual treatment is too boxy; make the fields feel like freeform artworks integrated with the editorial page, without visible enclosing panels or rigid grids. Preserve invisible canvas bounds and clearly separate text.

- Experience (/resume) adds a user-controlled year scrubber and duration tracks. Keep all published roles, titles and exact date labels visible below the interaction, distinguish overlapping roles, use year-level ranges rather than invented precise dates, and link only verified existing work destinations.

- 2026-12-17: Main Work grid must always remain visible, including mobile Safari and slow or unsupported observers. Never attach a scroll-reveal opacity gate to the whole work section.

- Contact Wordplay: Ayo prefers a strictly black-and-white puzzle palette, with black positive letterforms and white rotating cutouts. Keep active/focus states distinguishable without reintroducing color to the puzzle artwork. Black ink should retain subtle grayscale print grain on a white paper field for contrast against the dark portfolio; the white cutouts remain clean and the texture never moves with the rotations.

## Seasonal atmosphere (2026-12-26)
- Ayo approved the V6 backgrounds and explicitly requested production integration. Decorative seasonal effects live in a separate bounded, aria-hidden, pointer-transparent layer behind all important content. Mask headings, text, links, artwork, and existing interactive game areas; never overlay a card or change game behavior. Scope is Work and Experiments heroes plus Home/About Keep Exploring; no case studies or Contact.
- Store holiday date rules centrally in `src/seasonal/calendar.js`; use the visitor's local date, no location permission or external calendar requests. Review the movable dates annually; see [seasonal atmosphere](../docs/seasonal-atmosphere.md). Only one effect is active at a time. Motion is finite and reduced-motion visitors see a still treatment.
