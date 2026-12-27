# Portfolio decisions log

## 2026-12-26: Seasonal atmosphere

Ayo approved the V6 background-only holiday effects and requested production deployment. The calendar and canvas are independent of games, copy and project artwork. Keep text and interaction areas clear, use the visitor’s local date, and select only one theme during overlaps. See [seasonal atmosphere](seasonal-atmosphere.md) for dates, preview controls, and annual maintenance.

## 2026-12-17: Contact negative-space word puzzle

Ayo chose Contact for an original rotating-rectangle type puzzle: the colored field itself becomes the letters, while cutouts rotate in place to define their negative space. Start with HI and HELLO; retain the form as the primary action, with independent controls and responsive layout.

## 2026-12-17: Interactive Experience timeline

The Experience page keeps the complete existing role list, preceded by a year-level career map. The visitor can scrub or step between years and choose company duration tracks to jump to their documented ranges. Concurrent roles stay separate; all original period labels and verified portfolio destinations remain available. The map does not infer missing months.

## 2026-12-17: Freeform hero refinement

Initial live review found the playable heroes too boxy. Remove visual panel framing and rigid dot grids while maintaining the responsive, clipped simulation region; use organically curved Flow paths and asymmetric Form & Fit arrangements, with the controls placed below the artwork.

## 2026-12-17: Playable editorial heroes and exploration rail

Ayo selected Flow for Experiments and Form & Fit for the home Work page. Each original microgame occupies a bounded, responsive field separate from text, with optional play, reset, accessible alternatives, and reduced-motion support. Keep project navigation and case studies independent of gameplay. The shared Keep Exploring rail has three cards, native horizontal scroll controls, and short, viewport-triggered geometric illustration animation; no Play card or vertical scroll lock.

## 2026-12-12: About interaction direction

Ayo approved an architectural spatial installation instead of floating illustrated icons, an interactive career timeline, and a Jose Ocando-inspired bottom scroll interaction. Use the existing editorial site identity and light installation contrast, actual permitted work, and accessible non-WebGL controls. Keep presentation mode limited to individual work pages. These are review-branch changes; deployment and browser QA remain pending.


Running log of durable creative/technical decisions for the akintilo-portfolio launch. Newest first. Each entry: what was decided, why, who decided it.

## 2026-12-10 — Maintenance and experiment navigation

Owner approved completing the maintenance batch on a separate branch. Current instructions live in site/AGENTS.md, docs/content-management.md and docs/asset-management.md; historical logs remain intact. Experiment cards use a native stretched primary link: internal detail first, then live project, then source; a distinct external action remains independently accessible. Concepts without destinations are non-clickable. The new experiment will be added only when its URL and artwork are available. No changes to project selection, DNS or deployment configuration are intended. Regression checks added; PR build and visual QA must be verified separately.

## 2026-12-10 (sixth pass) — Consolidation batch 4: self-contained site, navigation, launch prep

- **External dependencies.** Content and source reference only GTM, the three public experiment tools (Creative Brief Generator, Form Studio, the game portal) and `siteUrl`. A Playwright sweep of every route found no requests to akintilo.com, work.akintilo.com, myportfolio or Adobe. Stale ROADMAP and launch-checklist lines are annotated as historical rather than deleted.
- **Atlas cluster builder.** The local MP4 plays; nothing was re-imported.
- **Experiments.** New `status` field (Live tool / Prototype / Concept), shown on cards and detail pages; all three current entries are live tools. The legacy lab's other entries are "in development" or "coming soon" with no working tool or artwork (Scene Generator, Brand Content Flywheel, Event Deck Generator, EPS-Agent, the design-tool and prompt ideas), so none were migrated.
- **Navigation.**
  - Every case study now opens with "← Selected work".
  - "Next project" stays in the same company collection, then the same category, then overall order, and labels itself accordingly (e.g. "Next in DocuSign"). Logic is in `src/navigation.js`, tested.
  - The DocuSign projects all relate to each other: Brand System, Enterprise, Microsoft, Evernote, Momentum.
  - The nav's `aria-current` now works on prerendered (trailing-slash) pages.
- **SEO.** `404.html` is now noindex. Canonicals and sitemap entries end in a slash to match GitHub Pages' folder URLs.
- **Collection covers** can cap at their native width (`coverWidth`/`coverHeight`). The Secureframe collection cover no longer upscales past 913px.
- **Production migration** is documented in `docs/production-migration.md`: `siteUrl` effects, legacy paths, launch order, HTTPS, Search Console and rollback. Nothing was executed.

## 2026-12-10 (fifth pass) — Consolidation batch 3: case-study components

All of these are new or extended block types in `App.jsx`, with CMS types and previews in `admin/editor.js`. Layout maths is in `src/presentation.js` and tested. Every component keeps its content in normal page flow; interactive parts are additions, never the only way in.

- **Guide viewer** (DocuSign Brand System).
  - "Show all N pages" lays every guideline page out in page flow with its label; "Show one page at a time" returns to the tabbed view.
  - The sheet is now a real button, so it is keyboard-focusable.
  - Presentation view opens the guide expanded.
- **Image viewer focus fix.** The Lightbox effect now runs once per opening. Before, inline callbacks re-ran it on every navigation and bounced focus to the trigger. Verified: focus stays in the dialog while stepping and returns on Escape.
- **Comparison** (`comparison`). First use: Transcarent's human-first and product-first heroes.
  - Two labelled versions sit side by side at one height and stack on a phone; each opens full size.
  - Optional `slider` overlays them when both share a shape. It works with the keyboard, side by side is the default, and presentation view always shows side by side.
  - Not used on Secureframe: its "earlier identity" section holds two before-refresh ads with no like-for-like after version, so a comparison there would mislead.
- **Campaign ecosystem** (`ecosystem`). An optional lead composition plus labelled channel rows at natural ratios. First use: Transcarent's Email, Email details and Mobile rows.
- **Presentation sequence** (`presentation`). First use: Meta Connect's seven-slide gallery.
  - Featured slides show large in page flow; by default that is the first three, or a chosen `featured` list.
  - The rest appear with "Show all N slides" in a two-up sequence.
  - Any slide opens the full-screen viewer; the arrow keys step through the whole deck.
  - Decks of four or fewer show everything.
- **Editorial composition.** Existing justified options already cover full-width, paired, natural-ratio and detail crops (`fullImage`). Added `featureSide: "right"` for asymmetric feature stacks.
- **Presentation view.** `?view=present` turns it on and `?view=normal` turns it off; the choice is remembered in this browser.
  - It hides the main nav and hero animation and shows an "Exit presentation view" link.
  - Guides and slide decks open expanded. Content and order are unchanged.
  - The footer has a "Presentation view" link.
- **Media audit.** `audit:media` now also checks image dimensions inside comparison, ecosystem and presentation blocks.

## 2026-12-10 (fourth pass) — Consolidation batch 2: homepage experience

- **Hero line field.** Ported from the legacy portfolio's canvas hero (`web-portfolio/portfolio.js`). The pure maths is in `src/heroLineField.js` (tested); the `HeroLineField` component is in `App.jsx`.
  - Ivory strokes at low opacity warm toward the accent near the pointer. A CSS mask keeps them faintest behind the headline.
  - It animates only while the pointer moves or lines are settling, then stops: 0 frames idle, about 7 seconds to settle after the pointer leaves.
  - It pauses off screen and in hidden tabs.
  - Reduced motion, touch-sized screens and widths of 560px or less get one static, sparser frame with no listeners.
  - It is DPR-scaled with `pointer-events:none`, so text selection and links are unaffected.
  - None of the legacy GSAP, typewriter or scroll choreography came over.
- **Positioning.** `settings.intro`: "I work across brand, creative direction and digital design, helping teams communicate complex ideas and create experiences that connect with people." The headline and hero actions are unchanged.
- **Recommendations.** The `Recommendations` component renders `content/recommendations.json`.
  - The homepage shows Beverly, Greg and Mel after Selected Work; About shows all five.
  - Editorial serif quotes with name and relationship. No cards, carousel, ratings, photos or quote-mark ornaments.
  - Labelled as LinkedIn excerpts, with no LinkedIn request.
- **Capability taxonomy** (`src/taxonomy.js`, tested).
  - Six primary categories: Brand Systems, Campaigns and Partnerships, Web and Digital Experiences, Presentations and Storytelling, Events and Environments, Creative Tools and AI.
  - Optional `capabilities` tags put a project under extra filters while its card keeps one label.
  - Old `?category=` values map forward: Partnerships → Campaigns and Partnerships; Technical Storytelling and Communications → Presentations and Storytelling. The five legacy category paths still prerender.
  - Mapping:
    - Brand Systems: Secureframe, MongoDB, TripActions, DocuSign, AppOmni, Gong.
    - Campaigns and Partnerships: DocuSign Enterprise, Microsoft, Evernote, Visa, Lufthansa, MongoDB IPO, Lyft, Transcarent.
    - Web and Digital Experiences: MongoDB Web, Secureframe Web, AppOmni Web, TripActions onboarding, Modern Assurance.
    - Presentations and Storytelling: Meta Connect, BetterUp, Giant Ideas film, Loft, LILT, MongoDB values and posters.
    - Events and Environments: Apollo, AppOmni events, TRAVERSE, MongoDB events, Momentum, Dream Big, event overview.
    - Creative Tools and AI: AI-Assisted Design Workflows, Linx.
- **Selected Work.** Still 12 cards; Brand Systems drops from 8 to 4.
  - Added: TripActions x Visa.
  - Moved to All Work: Gong.
  - Transcarent stays out until publishing permission is confirmed.
  - Mix: 4 Brand Systems, 2 Campaigns, 2 Presentations, 2 Creative Tools and AI, 1 Web, 1 Events. A test keeps it balanced.

## 2026-12-10 (third pass) — Consolidation batch 1: content corrections and additions

- **DocuSign for Evernote** (`/docusign-for-evernote`, Partnerships, DocuSign collection). The six Figma assets (file DAYrHae4PADZuAd8PWutxH, nodes 36:19–36:14) were exported from their full-resolution sources into `media/docusign/evernote/`. A perceptual-hash check found no existing copies. The App Center listing, blog spotlight and DocuSign Ink screens are captioned as platform research; the six square concepts are the original creative. The concept strip's source is only 1,400px wide, so it shows at native size.
- **Modern Assurance** (`/modern-assurance`, title "Establishing Presence Online"). Done during Ayodeji's time as Principal Designer at Secureframe, so it sits in the Secureframe collection. Curated from Figma file DRkPtbj9Yox0P24AtBBhmD: brand guide (wordmark, symbol, palette), social images, LinkedIn banner, four full desktop pages, focused crops and three mobile views. Published with the lorem ipsum and stock photography as designed, per Ayodeji; the overview says so. No dates or outcomes are claimed.
- **Transcarent.** Removed the "Closing" eyebrow (the section is titled "Across channels"). Removed the Healthcare Handled and Lower Cost hero crops, which repeated the human-first and product-first direction heroes with different headlines. Kept the benefits and cost-comparison crops, the only readable view of those modules. The photo-first crop was checked against Figma node 167:1453 and is complete.
- **Legacy URLs.** Redirects moved from `prerender.mjs` into `content/redirects.json`, built by `scripts/redirects.mjs` and tested. Added `/mongodb-brand-campaign-mission-critical` → `/dream-big#for-giant-ideas` and `/mongodb-ipo-launch` → `/mongodb-ipo-nasdaq-debut`. Blocks take an optional `anchor`. See `docs/legacy-url-map.md`.
- **Recommendations.** Five LinkedIn recommendations stored verbatim in `content/recommendations.json` (published, per Ayodeji). Rendering comes in batch 2.
- **Lyft.** The Adobe-hosted internal communications embed is replaced by the local film Ayodeji added (`Lyft - Rider Growth.m4v`, kept as the source), remuxed to `lyft-rider-growth.mp4` with a poster. It is silent and 9 seconds long, so it loops like the site's other short motion pieces. This was the last website dependency on Adobe.
## 2026-12-10 (second pass) — AI tools asset handoff applied (for review, not merged)

Applied the "AI Tools Portfolio" handoff package to `ai-assisted-design-systems.json` on branch `claude/ai-tools-assets`, prepared for review without publishing, as the handoff instructs.

- **Replaced with fresh browser captures (1,694px wide, lossless WebP, none upscaled):** component workflow, variants, properties inspector, variant set, Button System Lab, dot-pattern tool, SVG placement, WebP export and motion editor. Captions now follow the handoff manifest, which separates browser recreations, observed public CSS and proposed values.
- **Revision panels:** the 3,360 x 1,760 PNG exports from native Figma artwork replace my 2x WebP exports. SVG versions stay in the package, not on the site.
- **Token image:** the readable 2,400px excerpt rendered from the tool's actual JSON replaces the old token screenshot. The optional token-interface capture sits beside the Button System Lab.
- **Impossible-travel composition:** the handoff identifies it as unrelated to the button tool, so it moved from the Encode step to the Explain step. Its caption no longer claims it applies the button system.
- **Readable sizes:** the build capture and the inspector each get their own row (up to 847px and 1,100px); the dot tool sits alone at up to 800px; the two asset utilities pair up instead of a row of three; the motion editor shows at up to 1,000px. The tall variants capture still sits beside the variant set, so its detail needs the image viewer.
- **Creative Brief Generator experiment:** two captures of the live tool with a new demonstration brief ("Portfolio workflow example", client "Demonstration only") were added to its gallery, captioned as a demonstration, not client work.
- **Removed** the replaced originals and the unused `motion-system-presentation.jpg`. `docs/media-asset-ledger.csv` and `docs/asset-migration-ledger.md` are historical snapshots and still list the old filenames.
- **Not used:** the SVG and JSON exports and reference slides. They aren't linked from the site, and the live-tool URLs stay out of public calls to action.

## 2026-12-10 — AI-Assisted Design Workflows as a walkthrough; videos in a row

**Page (`ai-assisted-design-systems.json`).** Rebuilt from the "AI Workflow Design · Version 2" Figma deck as a step-by-step walkthrough of how I use AI: process, then Define, Revise, Build, Extend, Encode, Automate, Explain and Motion, followed by what I tested and corrected, the responsibility split, the outcome and a closing takeaway. Only the AppOmni slides are used; the personal projects in the deck (Brief Generator, Form Studio, a fan game) and the earlier Navan/MongoDB slide are left out by Ayodeji's choice. Title unchanged. Every recreated-demonstration disclaimer is kept; the reconstructed brief is written in first person.

**Low-resolution imagery.** The source screenshots are 1,100 to 1,500px wide, so no image renders wider than its native pixels at desktop. Images sit in rows of two or three (`perRow`, `singleRow`) or alone with `maxWidth` at or under native width. New files from Figma: the AskOmni opener, the Event Search reference, the initial/revised panels (exported at 2x from vector frames), the impossible-travel composition and four storyboard UIs. Where Figma's original was smaller than an existing repo file (logo placement, WebP export), the repo file was kept.

**Motion System Studio.** The two near-identical crops (editor and presentation view) became one image, the full editor at its native 936px, up from about 590px. `motion-system-presentation.jpg` is no longer on the page. The Marlin AI film now plays at its native 512x640 instead of in a letterboxed 16:9 box.

**`videoRow` block.** The `video` block is full-width by design, and `videoPair` takes exactly two. `videoRow` takes 2 to 6 items with the same fields as `videoPair` and `columns` 2 or 3. Rows of three show two per row at 1100px and below; all rows stack on a phone. Applied to TripActions ("Liquid in motion", 2-up), the one published page where films stacked one per row. Single films that each open their own section stay full-width. Looping/controls behavior of each film is unchanged.

**Follow-up.** MongoDB Web uses `videoRow` in its two film sections: the Atlas cluster builder walkthrough beside the pricing calculator, and the Stitch film beside the code builder module, each still moved from the gallery in its own section. The AI-Assisted Design Workflows card uses the AskOmni image (`cardImage`); the page cover is unchanged.

## 2026-12-09 — Transcarent case study (branch only, not merged)

**Decision:** A standalone `/transcarent/` case study, "Making Healthcare Benefits More Human", built on branch `claude/transcarent-case-study` for review. It uses the existing Communications filter, since the site has no Campaign Art Direction, Digital Design or Creative Systems filters, and adding them would change the homepage filters for every project. It is not featured, so Selected Work is unchanged.
- **Sequence:** cover, six AI-assisted concept explorations, human-first versus product-first heroes (with the first-round photo-first hero cropped to keep the family and clinician whole), three campaign emails with detail crops and real mobile source layouts, surgery direct mail, component boards, and a closing cross-channel composition.
- **Labels:** explorations are captioned as explorations and the direct mail as proposed. No results or launch claims.
- **Inventory:** `docs/transcarent-asset-inventory.md` lists every source node, status and exclusion.

**Update (same day):** Ayodeji confirmed the role as Creative Director and that Todd and Transcarent have not cleared the work, so the page is a draft (`published: false`) with no route, card or sitemap entry, and it opens with an "About this work" note saying the designs are in progress and not approved by Transcarent. The note does not replace permission.

**Update (later):** at Ayodeji's request the page is published with the note in place, still not featured.

**Needs clearance before merge:** every item on the Figma evidence page is unresolved (agency and client permission, AI-assisted images, collaborator credits, official title), plus the "Bart" member quote, institution logos and a lorem ipsum line on the postcard back.

**Decided by:** Ayodeji (brief); implemented by Claude Code.

## 2026-12-08 (fourth pass) — TripActions Brand System

**Decision:** `/tripactions/` keeps its slug, order, featured flag and collection but is rebuilt as the TripActions Brand System, in two chapters (TripActions, then TripActions Liquid) joined by one product chooser screen. The old performance marketing gallery and stack of films are replaced; their files stay in the media folder.
- **Hero:** the Hello Travel film plays muted in the hero (paused for reduced motion) with a square poster cut from the frame where the full headline is visible. A new opt-in `coverMaxWidth` keeps the square in view; no other project sets it.
- **New artwork:** brand architecture map and naming routes, shape progression (split at a frame boundary so it stacks on phones), color and icon study, product chooser, Liquid lockup and card, EMEA and US receipts, billboard mockup, three display ads, the shopping character and the Spend billboard exploration, all in `media/navan/tripactions/`.
- **Films:** six on the page (Hello Travel, Bring It On, Future of Work, Inside the Card, the Money20/20 launch film and Goodbye Expenses). The silent Money20/20 duplicate and Hello, Liquid stay in the reel only. Only the hero autoplays; the launch film's sound starts when the viewer presses play.
- **Renderer, opt-in only:** section headings can carry a link (`linkLabel`, `linkHref`); file videos can take a `maxWidth`; the hero film uses the cover's ratio.
- **Removed:** the project brief panel, since the new opening copy covers it. Traverse ’21 is linked in the body instead of Related work, so its stage photo doesn't appear twice.

**Needs clearance before release:** the Money20/20 film soundtrack and any speech (no captions yet), the Coinbase reference in that film, the Lufthansa Group and Reed & Mackay marks in the brand map, the “Yuval” name on the product chooser, and the LinkedIn post screenshots in the Canada and England pair.

**Decided by:** Ayodeji (brief); implemented by Claude Code.

## 2026-12-08 (third pass) — Security Brand and Web Systems sunset

**Decision:** `/brand-systems-and-web-performance/` is unpublished now that its content lives on four company pages: Secureframe Brand System, Secureframe Web Design, AppOmni Brand System and AppOmni Web Design. The old URL is a static redirect to the homepage's Brand Systems filter, which lists all four, marked noindex and left out of the sitemap.

- **Files kept:** the project JSON (with `published: false`) and its media stay in place, because both collection pages and several projects still use those files.
- **Links moved:** Related work on Linx and Gong now points to AppOmni Brand System, AI-Assisted Design Workflows to AppOmni Web Design, and Secureframe Brand System drops the old link. Reel items name their company's brand page as the source.
- **Selected work:** the shared project was featured, so Selected now shows nine projects instead of ten.
- **Redirect:** written by `scripts/prerender.mjs` (`redirects` map). The build fails if a redirect also matches a published page.

**Decided by:** Ayodeji; implemented by Claude Code.

## 2026-12-08 (second pass) — AppOmni Brand System added as its own project

**Decision:** `/appomni-brand-system/` is a standalone page in the AppOmni collection, not featured. Sections: product illustration and motion (the eye animation beside the Navy, Blue and Teal palette, then the website type scale), Walk. Run. Fly., Sales kickoff 2026, event graphics, the six-part social series, and the Marlin AI launch film with a Salesforce walkthrough.

- **Cover and card:** the eye illustration, not repeated below.
- **Outcome:** kept to the verified scope, that launch diagrams were reused in sales materials and internal training. No claim of authorship of AppOmni's original identity.
- **Layout additions:** galleries can set `perRow` (fixed images per row) and `pairBelow` (two per row below a width), used for Walk. Run. Fly. (four across, two by two on tablets, stacked on phones) and the social series (three per row, pairs on phones). Videos with set width and height now keep their shape inside the viewport height.
- **Left out:** the SKO preview HTML and ZIP were not provided, so the sequence follows the brief's written order. The older purple Secureframe AI frame is not relevant here.

**Also:** on MongoDB Brand System, the Atlas ad formats left a wide empty gap between the portrait ad and the 320x50 strip that read like a missing image. The wide banner now sits above the two smaller ads, which sit side by side (`packRows`).

**Decided by:** Ayodeji (brief); implemented by Claude Code.

## 2026-12-08 — AppOmni Web Design added as its own project

**Decision:** AppOmni's website work now has its own page at `/appomni-web/`, listed under Brand Systems (there is no Web Design category) and in the AppOmni collection. It is not featured, so Selected work is unchanged. There is no `/appomni-brand-system/` page yet, so it links only to other AppOmni projects.

- **Sections:** homepage (desktop and phone heroes with matching headlines, plus one tablet scene from the device studies), the Product and AI menus at the same scale, platform opening and diagram (desktop and phone), the AI security solution section (desktop and phone, using the selected V3), critical apps (Salesforce opening and ServiceNow feature rows), resource hub, the thank-you page as a separate conversion example. The homepage also shows the updated hero and the “Introducing AppOmni” four-step section from the curated layout. The announcement banner and asset promo were removed at Ayodeji’s request.
- **Outcome:** the 96% increase in average engagement time is attached only to the Salesforce Security page.
- **Left out:** the demo request frame (it renders at reduced opacity in Figma) the customer carousel (placeholder body copy) and, after review, the customer video story, which Ayodeji judged a weak example. Presentations, event scenes and launch films stay with the shared project and the future AppOmni brand page.
- **Reciprocal links:** Secureframe Brand System now lists Secureframe Web Design in Related work. The AppOmni pair waits on `/appomni-brand-system/`.
- **Shared route:** `/brand-systems-and-web-performance/` is unchanged and still featured. Remaining references are listed in the report for a separate migration review.

**Decided by:** Ayodeji (brief); implemented by Claude Code. Customer names, a staff photo and placeholder thumbnails are flagged for review before release.

## 2026-12-07 (fourth pass) — Secureframe Web Design added as its own project

**Decision:** Secureframe's website work now has its own page at `/secureframe-web/`, listed under Brand Systems (there is no Web Design category) and in the Secureframe collection. It is not featured, so the Selected work lineup is unchanged. It links to the Secureframe Brand System page through Related work.

- **Cover:** the existing desk mockup (brand-hero), captioned as a mockup of the frameworks page, which is what it shows.
- **Sections:** homepage (phone hero), comparing plans (matched desktop and phone table excerpt), finding integrations (directory, filter states, phone filter, featured card), risk management (page opening plus the register and score illustrations from the shared project) and requesting a demo (desktop and phone form).
- **Outcome:** one result, the 30% landing-page conversion increase in three months, kept in the project brief and outcomes. It is not attached to any single page or design.
- **Left out:** the desktop homepage frame uses the "Automate compliance" headline, which is an alternate direction rather than the desktop version of the phone hero, so no desktop pair is shown. The pricing opening, the compliance-journey cards and the help center sheet use placeholder copy and were not placed.

**Decided by:** Ayodeji (brief); implemented by Claude Code. Sample names and placeholder field values in the demo form are flagged for review before release.

## 2026-12-07 (third pass) — Secureframe Brand System rebuilt around the brief

**Decision:** the Secureframe Brand System page now follows the brief's order: cover, the earlier identity, how the mark works, beyond the logo, a template in use, and publications and print. The URL, featured status, card image, credits, collection and the 40% outcome are unchanged.

- **Cover and card:** the cover is the dark "Total compliance" artwork (brand-08), the card stays brand-02, and neither repeats lower on the page. The hero artwork stays reserved for a future Secureframe Web project; no `/secureframe-web/` link was added because that project does not exist yet.
- **Earlier identity:** two pre-refresh assets reused from the shared Secureframe and AppOmni project, shown small and labeled "Before the refresh".
- **Guide sheets:** type spacing, icons and product illustration were exported from the brand guide at full resolution with the margins trimmed and the guide's own labels kept. Three guide covers (ISO 27001, HIPAA, PCI DSS) are captioned as covers from the brand guide, without claiming they were published.
- **Template in use:** the static ad sits beside its motion version. The video plays only on request and keeps its square proportions. To support this, a video pair can now hold a still image, and a video can set its own width and height (optional fields, also in the editor).
- **Mockups:** poster, bus shelter and merchandise images are captioned as mockups.
- **Removed from the page, files kept:** brand-03, 10, 11 and 19 to 23.

**Decided by:** Ayodeji (brief); implemented by Claude Code. Guide pages and covers are flagged for clearance before release.

## 2026-12-07 (second pass) — The "All" filter shows all work

**Decision:** the "All" chip on the homepage now shows every published project (30), headed "All work". Before, "All" was the default state but only showed the featured Selected work grid. Clicking it again did nothing, and returning to it from a category snapped back to the 10 featured cards, so it read as filtering other projects out.

- **Landing:** the homepage still opens on the curated Selected work grid (featured projects, same order), now as its own state with no chip pressed.
- **Toggle:** "View all work" and "Show selected work" switch between the two in place, with the same transition as before.
- **URLs:** "All" is linkable at `/?category=All`, and the toggle and chips update the address so back and forward restore each view.
- **Unchanged:** the category filters and their URLs, including `/brand-storytelling`-style aliases.

**Decided by:** Ayodeji; implemented by Claude Code.

## 2026-12-07 — One meta description per page

**Decision:** prerendered pages no longer carry two `<meta name="description">` tags. The template's site-wide tag stayed in every page's head and the page-specific one was added after it, so search engines tended to read the generic text. `scripts/prerender.mjs` now removes the template tag and writes exactly one per page, and the build fails if any page ends up with a different count.

- **36 pages with their own text:** projects, collections, experiments and the reel now use their own summary, scope or intro.
- **11 pages without their own text:** the homepage, About, Experience, Contact, Experiments, 404 and the category landings keep the template's description. That is what search engines saw before.
- **Unchanged:** Open Graph and Twitter tags on every page.

**Decided by:** Ayodeji; implemented by Claude Code.

## 2026-12-06 (seventh pass) — DocuSign Brand System case study

**Decision:** a new project, `docusign-brand-system` (DocuSign Brand System, Brand Systems), is first in the DocuSign collection. It appears in All and the Brand Systems filter at `order: 11.5`, between MongoDB Events and DocuSign Enterprise Campaigns, so no other project is renumbered.

- **Unchanged:** Selected Work stays at its 10 featured cards, and Enterprise Campaigns, Microsoft and Momentum keep their categories and order.
- **Header:** role Director of Creative Services, period 2012–2015. A new optional `period` field shows beside Company and Role only where it is set.
- **Status:** local branch for review, not pushed or merged.

- **Story:** public copy is the brief's headings and paragraphs, with one change. "The signing tab" says "signing on a tablet", not "on a phone": the photo (36:7) shows a tablet, under the line "a business contract while riding the tube".
- **Opening:**
  - **Hero:** the guide cover (2:4) beside the primary brand marks page (2:13) at 58/42, using a new `pages` scene. Both pages are straight originals on light gray #e7e9ec with a soft paper shadow, and they stack full width on phones.
  - **Card:** a separate composition at the card's 1.32 ratio, with the marks page stepped forward over the cover's empty lower right. It sits below the cover text, inside margins wide enough for the card's parallax overscan.
  - **Share image:** 1200×630, the 58/42 pairing.
- **The signing tab:** the train photo (36:7) beside the "DocuSigned locally" billboard concept (1:21), at equal heights. The train photo's only source is 425×285, so it is capped at 570px (about 1.3×).
- **Inside the guide:**
  - **Viewer:** a new `guide` block shows one 2000×1294 sheet at a time, chosen from a named tab list (arrow keys, Home/End, visible focus, current sheet marked). "View full size" opens the shared viewer.
  - **Sheets, in order:** digital placement (2:16, shown first), print placement (2:17), logo with tagline (2:7), typography (2:21), primary palette (2:26) and secondary palette (2:27). Then one sheet from each family: customer imagery (2:30, its photos carry the yellow "DocuSign Tag"), product imagery (2:31) and content icons (2:34).
  - **Not used:** 2:29, 2:32 and 2:33, plus dividers such as 2:25 and the contact sheet.
  - **Text:** no contact details or download labels are transcribed.
- **One campaign, three messages:** the three credit union squares (36:27, 36:28, 36:29) at equal widths, captioned Trust, Integration and Accuracy. They stack on phones. 36:30 is left out.
- **From the ad to the demo:** the Nest ad (36:13, shown at its native 600×315) at left, vertically centered beside the PowerForm (36:22, about 700px). They stack below 900px with the ad first. 36:12 is left out, and the form is artwork only.
- **Out in the world:** the transit photo (36:2, confirmed in-car placement) beside the "most trusted signature" billboard (1:20), captioned "Billboard concept". The construction banner (1:22) repeats that headline and is left out.
- **Media:**
  - **New files:** the guide sheets and new applications are exported from their native Figma image fills, at 2000×1294 for the sheets.
  - **Reused:** the credit union ads and both billboards are reused from `docusign-enterprise-campaign`, where the same artwork already sits at the same resolution.
  - **Sizing:** the site has no responsive-image pipeline, so each file ships once at native size, with explicit dimensions and lazy loading.

New opt-in options. Each changes nothing on a page that doesn't use it, and all are in the CMS editor:

- **`guide` block:** a guide viewer with sheets, labels and a default sheet.
- **`scene` variant `pages`:** two printed pages, each with a `share` width.
- **`viewerZoom` on viewer images:** adds a "Zoom to full size" control that shows the image at its pixel size and scrolls it, and arrow keys scroll rather than navigate. The guide viewer sets it.
- **`alignCenter` on justified galleries:** a capped image sits at the row's vertical middle.
- **`period` on projects.**

**Known issue (site-wide, not changed here):** every prerendered page keeps the template's default `<meta name="description">` before its own, so search engines may read the default. The page-specific description and `og:description` are present.

**Decided by:** Ayodeji (brief); implemented by Claude Code.

## 2026-12-06 (sixth pass) — Selected Work: Secureframe and MongoDB Brand Systems moved up

**Decision:** on the homepage, Meta Connect stays first, followed by Secureframe Brand System and then MongoDB Brand System. Everything else keeps its relative order.

- **Order values:** `secureframe-brand-system` is set to `order: 0.1` and `mongodb-the-next-generation-database` to `order: 0.2`. As with the earlier `order: 0.5` precedent, fractional values place them without renumbering every project.
- **Featured:** MongoDB Brand System is now `featured`, so Selected Work shows 10 cards, five even rows in the two-column grid. Secureframe was already featured but sorted last.
- **Side effects:** "All work", the Brand Systems filter and the "Next project" links follow the same order. Meta now leads to Secureframe, Secureframe to MongoDB Brand System, MongoDB Brand System to Security Brand and Web Systems, and Lyft to Gong. The first two Selected Work cards load eagerly, Meta's and now Secureframe's.
- **Copy confirmation:** Ayodeji confirmed that the MongoDB Brand System training line ("I trained teams on the design system…") is accurate. It stays.

**Decided by:** Ayodeji; implemented by Claude Code.

## 2026-12-06 (fifth pass) — MongoDB Brand System follow-up: decisions on color, scale, tone and format

**Decision:** `mongodb-the-next-generation-database` keeps its route, ID, title, category, credits, related work, navigation and card image (the leaf detail). The page now shows how decisions were made, not just the range of work. All 21 existing examples that were on the page stay, except the three-row icon crop, which a tighter two-row crop replaces. 13 new files come from the Figma originals. Status: local branch for review, not pushed or merged.

- **Opening:**
  - **Hero:** the horizontal street-wall mockup (2031:15201), exported from the 1920px source photo with a light top trim. The headline, leaf, people and street edge all stay in frame, and the caption calls it a mockup. The share image follows the new cover.
  - **Phones:** the vertical billboard (2031:15156) was tried for narrow screens and not used. Its headline reads smaller than the street wall's.
  - **Files:** the previous homepage hero file is kept, and the old local copies of both photos match the Figma sources.
- **"The work":** the brief's suggested two paragraphs, covering the team review, Ayodeji's own icon work, documentation, training and the brand asset platform. No site copy or career notes mention training, so that sentence comes from the brief alone.
- **Identity:**
  - **Marks:** the full wordmark (0:4987, white margins added on its own white ground) sits beside the leaf light/dark study.
  - **Type:** the desktop and phone type specimens are a pair.
  - **Color:** color combination studies (0:558) sit beside the same colors applied in icons and illustrations (0:672). Both are cropped to content and captioned as studies, not approved standards.
- **Drawing a database:**
  - **Construction:** construction and small-size examples, unchanged.
  - **Icon families:** two rows (20 icons) instead of three, still opening the full Web Icons sheet in the viewer.
  - **Icon scaling:** the brief's protected scaling evidence, shown full width at the same scale as the family rows. The 16–256px and stroke labels are readable.
  - **Color themes:** a smaller crop showing all four treatments.
- **Illustrating technical ideas:**
  - **Storefronts:** the light storefront (2034:24505) and the green one (2034:24507) at equal scale. Both come from 4096px sources resized identically, so the shop sits in the same place, with the brief's caption.
  - **Scenes:** the wide connected scene and the driving/gaming pair, unchanged.
  - **Sketches:** the two transaction sketches (2034:24872, 2034:24871) sit last, at one shared scale, as a separate study captioned "Two ways to illustrate transactions."
- **Developers:**
  - **Syntax palettes:** Base16 and the deuteranomaly simulation sit side by side in one row, with the same swatch order. They are about 650px shorter than the two full-width panels they replace.
  - **Code and recruiting:** the annotated code example stays the larger piece. The "We're Hiring!" graphic (2034:24873) sits beside it, captioned as recruiting.
  - **Copy:** the verified WCAG and outcome sentences are unchanged.
- **Atlas:**
  - **Caption:** corrected to the brief's copy; the banner sentence was checked against the ad.
  - **Lockup:** the stacked lockup (2027:13728) was not added. It is a 192×110 logo that repeats the wordmark already in every ad.
- **Values:**
  - **Order:** the tone exploration (2034:24405) leads at full width, with its axis labels legible at 1440 and named again in the caption. The five color panels (2034:24449) follow in order. Then come the two photo posters, then the hanging posters beside the brace cards (2032:15211), and the T-shirt front and back last as a smaller detail.
  - **Section text:** uses the brief's caption.
  - **Panel resolution:** the color panels come from a 926px source, so they are slightly soft at full width.
- **Phones:** pairs stack below 600px wide. The icon scaling board, tone exploration and color panels pan sideways in the viewer.

Shared fix: in a `singleRow` gallery where every image has a `maxWidth` and the caps don't fit side by side (e.g. the type pair on a tablet), the row now shrinks to fill the column instead of overflowing. The test is in `tests/justified.test.mjs`. The only other all-capped rows are two single images on MongoDB Web Design, and they render the same as before.

**Decided by:** Ayodeji (brief); implemented by Claude Code.

## 2026-12-06 (fourth pass) — MongoDB Events: booth sketch restored to AWS re:Invent

**Decision:** Ayodeji's notebook booth sketch (`526ddbba3ae29231.webp`, an earlier upload, not in Figma) goes back on `mongodb-events`. It opens the AWS re:Invent row, so the row reads sketch, render, built booth. This reverses the 2026-12-05 third-pass call to leave it out as a third re:Invent image. The sketch matches the built booth (logo tower and ring, front desk, code stations, storage), and its notebook date, 9/20, comes before the render's 10/02/17. It appears once; the hero and cover are unchanged.

**Decided by:** Ayodeji; implemented by Claude Code.

## 2026-12-06 (third pass) — MongoDB Web Design: homepage concepts and device scenes

**Decision:** `mongodb-web` now leads with a desktop monitor holding the homepage design. A new "Homepage concepts" section follows "The work". The 19 existing stills and both films are kept, and 11 new crops are added. The route, title, role, company, category, order, collection, card image, related work and project navigation are unchanged. Status: ready for review, not merged or published.

- **Lead:**
  - **Monitor:** a CSS-drawn 16:9 monitor (graphite bezel, small stand, soft contact shadow) on pale mint #e4f2eb, sampled from the artwork. It holds the top 1440×810 of the homepage design (80701), at about 78% of the canvas width on desktop.
  - **Viewer:** opens the flat screen, not the mockup. The editorial homepage crop stays in "Across the site".
  - **Card and share image:** still the walkthrough poster, so the card doesn't repeat the Brand System card's homepage illustration.
- **Atlas walkthrough:** moved out of the hero into "Choosing and configuring Atlas", shown once with controls at two-thirds width. Its 600×338 source shouldn't be upscaled.
- **Homepage concepts:**
  - **Copy:** the brief's two-sentence introduction.
  - **Windows:** concept A (37257) and concept B (40611) as two minimal browser windows on cool neutral #e8edf2, at the same scale. A sits higher-left and B lower-right. They sit side by side rather than overlapping, so neither covers the other's headline, buttons or code. Each opens separately in the viewer.
  - **Captions:** describe each direction and don't rank them or imply a test or order.
  - **Triptych:** the three hero treatments (42808, 45041, 47273) sit directly beneath, with the same crop, scale and baseline, and stack on phones.
- **Across the site:** a larger homepage tile beside announcements and Charts stacked, using the new `featureStack` option. Careers is centered below.
- **Finding a product:** the Atlas feature navigation with the performance panel (109892) and live import (114225) laptops as small stacked illustrations beside it. On tablets they are capped at 360px.
- **Choosing and configuring Atlas:** the walkthrough, then the Atlas product hero (Atlas hero A, 107772) with the mobile modules ("Atlas copy"), then the map, pricing and sign-up. Atlas hero B/C (107579/107386) only change the headline and were not added.
- **Explaining Stitch:** the green product page (hero crop on phones) beside the Stitch B hero exploration (6605) and the code builder (11476), then the film with its credit. Stitch C (6858) repeats B and was not added.
- **Web components:** unchanged.
- **Mobile homepage gap:** the mobile homepage exports in v1/v2/v3 (76117, 77781, 78752) have no rendered text, including the community and news sections. No complete mobile section matches a desktop module, so the homepage editorial tile was not upgraded to a browser-and-phone composition. No phone mockup was built, and no desktop screen was shrunk into one.

New opt-in options. They change no page that doesn't use them:

- **`featureStack` on a justified gallery:** the first image beside the rest stacked in a narrower column, both columns ending level. It falls back to normal rows when the gallery is one column.
- **`scene` block and project `heroScene`:** real screen exports inside CSS device chrome. Variants: `monitor` (one screen) and `browsers` (two staggered windows). Below 900px the stagger is removed; on phones the stand and browser bars are hidden.
- **Video `width: "two-thirds"`:** a centered, narrower video.

**Decided by:** Ayodeji (brief); implemented by Claude Code. The CMS editor exposes all three options.

## 2026-12-06 (second pass) — MongoDB Web Design expanded to five groups

**Decision:** `mongodb-web` keeps its route, title, category, order, collection, credits, related work, the cluster builder hero film and the Stitch film. The six-selection limit is lifted. The page now has 19 stills in five groups, which shows navigation, editorial content, recruiting, responsive layouts, pricing and form behavior right after the opening film. The intro and "The work" use the brief's new copy, and the Stitch partnership sentence moves to the Stitch section.

- **Across the site:**
  - **Pairs:** homepage editorial stories (80701) with MongoDB World 2018 product announcements (115950), then MongoDB Charts (21107) with careers photos (120069). Each pair is wide and narrow, with the second reversed.
  - **Careers:** the page's text does not render in Figma, so per the brief it uses a clean photo sequence from the same frame. The job-page fallback (120926) was not needed.
  - **Announcements:** the cards are staggered, so the crop ends at the first complete pair, leaving the empty top edge of the next card in view.
- **Finding a product:**
  - **Products and Services:** the existing wireframe and high-fidelity pair is unchanged.
  - **Navigation:** site navigation (0:1314, primary plus the first secondary bar) and the Atlas feature selector (114289, padding trimmed) each take a full-width row. Side by side, their labels would be too small.
- **Choosing and configuring Atlas:**
  - **Region map:** the dark Azure map with its region lists (16788), shown centered at about two-thirds width on desktop and full width when stacked.
  - **Pricing and sign-up:** one pricing calculator example (0:2185) beside sign-up and FAQs (106630), which gets the wider slot.
- **Explaining Stitch:**
  - **Pairing:** the Stitch desktop page sits beside two stacked mobile modules from the frame named "stitch-product-page-mobile" (5765). Its wording is Atlas, so the caption says "Mobile layout exploration · Atlas copy".
  - **Film:** "Designing for a Developer Platform" stays here with its credit.
- **Web components in context:**
  - **Download pair:** the Download Center with the download confirmation dialog (0:1500).
  - **Compact rows:** the comparison table (0:1590, highlighted Atlas column) and the RBS customer story (80395) take the wider column. Form feedback (0:1355) and the code example (0:1464, trimmed) share the narrow column.
- **Sizing:**
  - Desktop rows stay within 66% of a 1440×900 viewport. Everything stacks in reading order below 900px.
  - The Stitch page shows its hero crop when stacked. Wide, text-heavy crops pan sideways in the viewer on phones.
  - On tablets the homepage, pricing calculator and mobile modules are capped so they don't balloon.
- **Files:** all original files are kept. The previous pass's padded Atlas and code derivatives were replaced by trimmed crops.

New opt-in option. It changes no page that doesn't use it:

- **`centerRows` on a justified gallery** centers a row narrower than the column, e.g. one image held back by its `maxWidth`.

**Decided by:** Ayodeji (brief); implemented by Claude Code. The CMS editor exposes the option.

## 2026-12-06 — MongoDB Web Design: cluster builder lead and a six-piece grid

**Decision:** `mongodb-web` keeps its route, Technical Storytelling category, order, MongoDB collection, company, role, credits, featured flag and related work. It is retitled "MongoDB Web Design", because the page now covers more than the two launches. The summary and "The work" keep the first-person account of the Stitch launch and the Atlas builder. The provider and Download Center comparisons, with their copy, are gone, along with the "Building a cluster" heading, whose Azure detail repeated the builder. "Explaining Stitch" stays as the context for its film.

- **Lead.** The cluster builder recording is the hero, once, labelled "Atlas cluster builder walkthrough". Its configuration frame is the poster, card and share image.
- **Grid.** Three rows of selected sections from the MongoDB Figma file, each a one-row justified gallery at the shared content width with standard captions and the shared viewer:
  - **6 + 6.** The Products and Services wireframe and high-fidelity layout. They are cut from the same x-range at the same scale, with titles 98px below each crop top. The high-fidelity crop stops above the next heading and is padded by mirroring its own background.
  - **7 + 5.** The Stitch product page covers the green hero through the first feature row, stopping above the example cards. The Atlas feature navigation shows the visible "Queryable backups" selection with the laptop. It is padded to the 7:5 ratio by mirror-tiling its own quiet margins.
  - **5 + 7.** The short code sample with its Copy snippet button sits on its white page, padded to the 5:7 ratio. The Download Center crop runs from the server choice to the Download action, without the global header or the body copy.
- **Row heights.** At 1440×900 the rows are 55%, 56% and 44% of the viewport height. Below 900px every row stacks in reading order. Stitch then shows a tighter crop of its hero, and Atlas and the code sample show their sections without padding. The viewer opens the selected section only, never a full page.
- **Duplicates.** A contact sheet grouped every candidate, existing image and video poster by purpose:
  - **Alternate versions and states:** the earlier Stitch hero and mockup, the provider page variants and the Azure detail, the second Download Center version, the "Copy" state of the code sample, and the earlier builder poster.
  - **Not on the page:** the homepage mockups, collage, Atlas feature modules and T-shirt.
  - **Brand System overlap:** Brand System's "What is MongoDB?" section shares copy with the high-fidelity module but uses a code illustration, not the server. The high-fidelity crop stays because it is half of the one intentional comparison.
  - All original files are kept. The previous pass's provider, Azure, Stitch and Download Center derivatives were removed.

New opt-in options. Neither changes pages that don't use them:

- **`mobileImage` on a justified gallery image** (with `mobileWidth`, `mobileHeight` and `mobileAlt`) is shown instead when the gallery is one column, e.g. a tighter crop that stays readable on a phone. The viewer still opens `fullImage` or the image.
- **`caption` on a video block** adds a visible caption, used for the film's existing credit.

The `sameScale` and `viewerScroll` options from the earlier pass were removed before merging, since nothing uses them and the brief rules out scrolling full pages in the viewer.

**Decided by:** Ayodeji (brief); implemented by Claude Code. The CMS editor exposes each option.

## 2026-12-05 (third pass) — MongoDB Events centered on World 2017

**Decision:** `mongodb-events` keeps its route, title, Events and Environments category, order, MongoDB collection, company, role and summary. The project brief is replaced with the brief's narrative, and the page is centered on MongoDB World 2017.

- **No World stage photograph exists in the repo**, so per the brief the Chicago opener film is the hero. A verified frame of the film (Cloud Gate with the World '17 mark and #MDBW17) is its poster, card image and share image. Because the opener is the hero, it isn't repeated in the films section.
- **World 2017 guide.** Eight boards were exported from the Figma Events page: logo, primary and secondary colors, patterns, notebook, lanyards, desktop site and mobile site. Their source is the guide named `mongodb-world-2017-guide`. The secondary palette is included because the red Press badge comes from it. The email-style board was not needed.
- **Films.** "Cube Reveal" and "For Giant Ideas" are a click-to-play pair with distinct posters taken from each film. None of the three films has an audio track.
- **Speakers.** No clearly attributed speaker image exists, so the speakers copy sits as text before the film pair, and that heading is omitted.
- **World 2018.** The six World '18 brand manual pages are a different year, so they are kept under their own "MongoDB World 2018" label.
- **AWS re:Invent.** The section uses the booth render (© 2017 T3 Expo, dated 10/02/17) and the built-booth photo. The same booth appears in CRN's "15 Sights and Scenes From AWS re:Invent 2017".
- **Not on the page.** The CRN screenshot stays as evidence only. The touchscreen-wall photo has no identifiable event, and the booth sketch would be a third re:Invent image, so neither is shown. The duplicated sketch (formerly the hero and the first gallery image) is gone. All files are kept.

New opt-in options. None changes pages that don't use them:

- **`coverVideo` on a project** plays a film in the hero, with the cover image as its poster. It autoplays muted and looping unless the visitor prefers reduced motion, and its controls always show.
- **`caption` on a justified gallery** adds a visible caption under the whole gallery.
- **The `videoPair` block** shows two videos side by side, stacked below 900px.

**Decided by:** Ayodeji (brief); implemented by Claude Code. The CMS editor exposes each option.

## 2026-12-05 (second pass) — Dream Big rebuild; more opt-in gallery options

**Decision:** `dream-big` keeps its route, title, category, order, collection, company, role and summary. The five-part project brief is replaced with the brief's short narrative in two sections: "A portrait made of smaller pieces" and "A different take on the same idea".

- **Media.** All six Figma selections are pixel-identical to files already in `site/public/media/mongodb/dream-big/`, so none were re-exported. The Campaigns page names each frame after its local file. The only new file is `dream-big-portrait-linework-detail.webp`, an 840×1120 crop of the 1920px profile portrait (`c8aa966d61b9b1e9`).
- **No launch documentation.** None of the four remaining images shows the San Francisco launch: two are campaign portraits, one is a 400px copy of the Einstein artwork, and one is a tall street mockup of the billboard. Per the brief, the launch sentence moved into the intro and the launch heading was dropped. The woman's portrait (`00baddead56745b6`) sits directly under the cast strip, where her face is the third portrait. `06e24ed91089e549`, `72d52c2ee3a05a1b` and the full `c8aa966d61b9b1e9` are no longer shown. All original files are kept.
- **Billboard caption.** The hero billboard is captioned as a presentation mockup, because nothing in the source confirms it was ever placed.
- **Placeholder copy.** The 1000px "Dream Big, Build Tomorrow" layout (`5b707012ec55ead5`) carries placeholder Latin body text in the source file. It is shown as-is and is flagged for Ayodeji.

New opt-in options. None changes pages that don't use them:

- **`maxWidth` on a justified image** (CSS px) caps how wide it renders. In a `singleRow` gallery it sits smaller and bottom-aligned beside the others; when the cap would make it taller than the shared row, it joins the row instead. A lone capped image never exceeds its cap.
- **`stackOnPhone` on a justified gallery** gives each image its own full-width row on phones.
- **`viewerPan` on a gallery image** makes the viewer on phones show the image at up to 60vh tall, panned sideways, instead of shrinking it to the screen width. It is used for the four-portrait strip.
- **`coverCaption` on a project** adds a visible caption under the hero.
- **`stackBelow` on a justified gallery** (viewport px) gives each image its own full-width row below that width. It is used at 900px for the photo series.

**Revision 2 (same day).** Ayodeji confirmed that the "For Giant Ideas" team and individual photography belongs on this page. That overrides the first pass's exclusion of photographic banners. A third section now follows the two portrait sections, and the intro uses the revised quote. The nine photographs are not in the repo anywhere else. They are exported from the Campaigns page, verified by eye and saved as `for-giant-ideas-<original filename>.webp`. That naming tells apart the three treatments of the team photo:

- `e0fb2079322085…` opens the section, with the team scene blending into a commuter portrait.
- `9f21f279322085…` is the brighter 2880px version. Its source PNG is partly transparent, so the file uses Figma's own opaque render; it matches the source composited over a light backdrop, with no extra darkening.
- `ae7b2379322085…` is the darker version.

The opening image spans the column. The other eight pack two per row from 900px up, and every image keeps its 12:5 ratio. Below 900px the series is one column, and each image pans sideways in the viewer on phones. The Twitter and Facebook profile mockups on that page are excluded.

**Decided by:** Ayodeji (brief); implemented by Claude Code. Tests are in `tests/justified.test.mjs`, and the CMS editor exposes each option.

## 2026-12-05 — MongoDB Brand System rebuild; opt-in gallery options

**Decision:** `mongodb-the-next-generation-database` (route and ID unchanged) is now "MongoDB Brand System", rebuilt as seven short sections from the Figma originals. The old cover, gallery order and unused web/UX references are recorded in `mongodb-brand-system-handoff.md`. All four new options are opt-in, so pages that don't use them render as before.

- **`singleRow: true` on a justified gallery** keeps every image in one row stretched to the full width at desktop and tablet sizes. Without it, a pair whose combined width at target height falls short of the container renders left-aligned and unstretched. On a 1313px column, two 16:9 images come out 1221px wide. Phone widths keep their existing pairing rules. Tests are in `tests/justified.test.mjs`. The same change turns it on for Secureframe Brand System's standalone pair, three-up and strip galleries, and for every justified gallery on Gong Brand System, so their rows now fill the column at 1280–1920px. Gong's single Citrix guide mockup also moves to two-thirds width, so at full width it doesn't render taller than the viewport.
- **`fullImage` / `fullImageAlt` on a gallery image** make the viewer open a different file than the page shows. This is used so a crop of three icon rows opens the complete Web Icons sheet.
- **`layout: "formats"`** shows a set of ad formats at one shared scale on a neutral field. The first image is the lead format at left, and the rest sit in rows (`row: 1, 2, …`) to its right. Below 1100px it wraps at native size (`pixelRatio`), pairing tall formats only when both fit and giving each wide format its own row.
- **`coverWidth` / `coverHeight` on a project** give the hero `width`/`height` attributes so its space is reserved before it loads.

**Decided by:** Ayodeji (brief); implemented by Claude Code. The CMS editor exposes all four options.

## 2026-10-26 (fifth pass) — Atlas cluster builder animation frame added to Designing for a Developer Platform

Ayodeji pasted a single image (a white-card-to-dark-card UI transition, 600×338) and asked for it to be added to `mongodb-web.json`. The image alone didn't show enough to confidently caption on sight -- no MongoDB branding or recognizable product UI was visible, just an abstract card reveal -- so rather than guess, asked what it was. Ayodeji confirmed: "its the animation of the atlas cluster builder for mongodb," which also lines up with the project's existing overview text ("I also pitched and built an interactive cluster builder for the Atlas announcement"). Added as a new full-width (`narrow`) `image` block at the end of the page's blocks, with alt text describing only what's actually visible and a caption carrying the attribution Ayodeji gave. Saved as `mongodb-atlas-cluster-builder-animation.webp`. Native resolution is low (600×338, a chat-pasted image rather than a full export) -- displayed at `narrow` width specifically to limit upscaling; flagged here rather than silently using it at full width.

Verified: `npm run build` (30 routes, clean), `npm run test:sites` (23/23), `audit:media` (no new flags), Playwright screenshot confirms correct placement and rendering, zero console errors.

**Decided by:** Ayodeji, via a direct clarifying question before anything was written.

## 2026-10-26 (fourth pass) — Lyft launch-marketing assets

Ayodeji uploaded `lyft.zip` (8 PNGs, plus macOS `__MACOSX` junk entries which were discarded). Every real file was viewed directly before use. Two were skipped as redundant, not fabricated-around: `email_lyft_01.png` is a composite screenshot combining the other two emails side by side (no new information once both are shown individually), and `email_lyft_04.png`/`email_lyft_05.png` are the same mobile email screenshot at two different capture sizes — used the better-resolution one (`_05`) and skipped the other, consistent with this project's standing "don't present near-identical renders as separate examples" rule from the original Lyft pass.

The remaining 5 were converted to WebP and added to `lyft.json`'s existing "Launch marketing" and "Internal communications" sections (structure untouched, just filled in with the now-supplied assets):
- **Launch marketing:** a 2-up gallery of the webinar thank-you landing page in its two color treatments (`lyft-landing-thankyou-sand.webp`, `lyft-landing-thankyou-purple.webp` — this is the exact "webinar thank-you landing page" flagged missing in the original pass), then two full-width `image` blocks for the two distinct email designs: the "Great things start with a reliable ride" event-invite email (`lyft-email-reliable-ride.webp`, native 358×2516 — rendered as a `narrow`-width block rather than a justified-gallery entry, since its ratio (0.14) is well outside the justified grid's 0.3–3.5 safe band and would row-pack as a sliver) and the "Two-line is an ideal headline" AAAE-conference email (`lyft-email-aaae-conference.webp`).
- **Internal communications:** `slide_lyft_02.png` (`lyft-slide-fleet-motion.webp`) is a genuinely different frame from the existing "Projected Total Rides, 1 Billion" animation already in this project — a white-rideshare-fleet moving-toward-camera shot, not the pink-pedestal stat graphic already used as cover/body image — confirmed by direct pixel comparison before adding it, so this is new content, not a near-duplicate of what's already there.

No section overview/summary copy was changed — the existing text already described exactly this content ("demand-generation landing pages and email templates... a dedicated webinar thank-you landing page") from the earlier pass, written in anticipation of these assets eventually being supplied.

**Verification.** `npm run build` (30 routes, clean), `npm run test:sites` (23/23), `audit:media` (same 2 pre-existing, already-confirmed-legitimate flags only, nothing new). Playwright screenshots at 1440px and 390px confirm correct rendering, white-background email/landing-page imagery un-inverted inside the dark frame, zero console errors.

**Decided by:** task instruction. Pushed to `claude/akintilo-portfolio-audit-j7gue1` only this time — not merged to `main` — since the earlier merge was a one-off explicit request tied to that moment, not a standing instruction to merge on every push.

## 2026-10-26 (third pass) — AI-Assisted Design Systems case study, Security Brand Experiences link, Creative Systems Toolkit Lab entry

**Correction, not a re-request.** The previous pass (below) reported the ~25 named AI-workflow assets as missing because every upload directory in this sandboxed environment was empty and a filesystem search found nothing. Ayodeji confirmed they were already pushed to `no1owns/akintilo-portfolio` on `main` in commit `cdd7ec6` ("lab and ai"), under `site/public/media/{flagship,lab,supporting}/` — this branch's checkout simply hadn't fetched that commit yet (its last sync from `main` predated `cdd7ec6`). Fetched `origin/main`, confirmed `cdd7ec6` and all 17 files with `git diff --name-only 6cdc0bb..origin/main` (the merge-base), confirmed that commit touched **only** those 17 media files — no content or code — so `git merge origin/main` was a clean, conflict-free, purely additive merge (3c5ba2c). Nothing from either side was discarded.

**Still genuinely missing, confirmed against the actual synced file list, not the prompt's original filenames:** the 4 `product-ui-*.png` marketing-UI-reproduction assets (task section 4) and the 2 `creative-brief-generator-*.png` screenshots. Treated as blocked, not fabricated. Section 4 ("Marketing UI reproduction") was omitted entirely from the new case study rather than written from description — the narrative goes straight from "Expanding the system" to "Motion as a system." The Creative Brief Generator Lab entry stays unbuilt. Both are tracked in `ROADMAP.md` as the only remaining blocked items.

**Every one of the 17 synced assets was opened and read directly before writing anything** — none of the copy below was inferred from filenames. Useful finding from actually viewing them: every recreated-interface screenshot already carries its own "PORTFOLIO RECREATION" / "Recreated demonstration" badge and footer text baked into the image itself (e.g. "Recreated demonstration by Ayodeji Akintilo. Motion values and sample UI are illustrative, not recovered AppOmni specifications or live product data."), and the Marlin AI frames image is explicitly captioned "Original animation by Ayodeji Akintilo · selected frames" — the source material itself already draws the same original-vs-recreated line the task requires, which made it straightforward to carry that framing into the written copy without guessing.

**`ai-assisted-design-systems.json`, new, `featured: true`, `order: 0.5`** (a deliberate non-integer, chosen so the new project sits immediately after Security Brand Experiences — `order: 0` — without renumbering any other project's `order` field; sort is purely numeric so this is zero-risk). Builds sections 1 (production problem), 2 (composition to component, using `component-workflow-build.jpg` + `component-properties-inspector.jpg`), 3 (expanding the system, using `component-workflow-variants.jpg` + `component-variant-set.jpg`), 5 (motion as a system, using the original `marlin-ai-motion.mp4` + a generated poster frame, then the recreated `motion-system-editor.jpg`/`motion-system-presentation.jpg` pair in a titled justified gallery), 6 (the "Ayo defined and reviewed" / "AI assisted with" two-column `responsibility` block, exact item lists from the task), and 7 (the verified `outcomes` stat "10 days to 3 days" plus a closing `caseSection` explicitly stating the reduction isn't attributed to AI alone). `motion-reference-presentation.jpg` was deliberately **not** used alongside `motion-system-presentation.jpg` — both are the same screen/same facts, and using both would repeat the earlier Lyft "near-identical images as separate examples" mistake this project already corrected once. `projectBrief` carries a short context/challenge/contribution/approach/outcome summary distinct from (shorter than) the full section bodies, per the schema's own "concise, not a dashboard" intent.

**`caseSection` schema extended with optional `linkLabel`/`linkHref`.** Needed a way to put a real internal link inside a case-section body for the Security Brand Experiences subsection below; rather than inventing a new block type, added two optional fields to the existing `caseSection` block (`src/App.jsx`, `admin/editor.js` schema + preview) — renders a `.text-link` anchor only when both fields are set, so every existing `caseSection` usage (the new case study's own 5 sections) is unaffected.

**Security Brand Experiences (`brand-systems-and-web-performance.json`).** Appended one `caseSection` block, "How the system scaled," as the very last block in the file (immediately after "Introducing Marlin AI," the existing close of the AppOmni section) — using the task's exact suggested copy, linking to `/ai-assisted-design-systems`. Deliberately concise and placed at the end rather than woven through the existing AppOmni content, so the already-long page doesn't duplicate the new case study's narrative. Verified by clicking the rendered link in a real page load — it lands on `/ai-assisted-design-systems`.

**`creative-systems-toolkit.json`, new Lab entry (3rd of 4; Creative Brief Generator stays blocked).** One grouped entry, not four small cards, per instruction. `overview` explicitly distinguishes: observed AppOmni button styles (each state in the exported JSON is tagged `"provenance": "Observed CSS"` or `"Observed focus rule"` in the asset itself) vs. the proposed "off-white" active state vs. small custom edits made while building the demo; a per-state color-contrast ratio check vs. full accessibility testing (the asset itself only claims the former); the dot-pattern section pairs the actual live AppOmni pattern (`creative-systems-dot-pattern-original.jpg`, a real screenshot of appomni.com's Press Releases page) beside the recreated generative tool, not instead of it; the logo-placement tool is captioned as searching "a small, supplied library" of 4 sample SVGs (Google/Accenture/Cisco/PwC, confirmed directly in the asset's own "Four SVGs from AppOmni's public logo library" caption), not the open web; the WebP export is written up as the one measured result shown in the asset (547.6 KB → 60.3 KB, 89%), explicitly not a historical AppOmni metric or a general compression rate.

**Demo URLs — tested, inconclusive, not treated as evidence either way.** Attempted all 5 `*.eyometer.chatgpt.site` URLs via a signed-out server-side fetch. Every one failed DNS resolution (`ENOTFOUND`) — including a control fetch of `https://example.com`, which failed identically, confirming this sandboxed session's network egress doesn't resolve arbitrary external hosts at all (it's allow-listed to GitHub/npm-class registries only). This is **not** evidence the demos are broken, gated, or don't exist — it's an environment limitation on this session's side. Per the task's own rule ("if a demo is gated, use the uploaded screenshots and do not add a broken or private public CTA"), treated the untestable case the same as the gated case: no public "View prototype" links were added for any of the 5; the case study and Lab entry rely entirely on the verified screenshots instead. Flagged in `ROADMAP.md` as needing a real-browser check from Ayodeji's side, not as a confirmed finding.

**Verification.** `npm run build` — 30 routes (up from 29), clean. `npm run test:sites` — 23/23. Playwright: featured grid confirmed at exactly 8 cards in the order `brand-systems-and-web-performance → ai-assisted-design-systems → meta-connect → ...` (the new case study lands second, directly after Security Brand Experiences, as requested); Lab section shows exactly 3 cards (Form Studio, Stephen King's Universe, Creative Systems Toolkit — Creative Brief Generator correctly absent); the "Explore the AI-assisted design workflow" link was clicked in a real page load and correctly lands on `/ai-assisted-design-systems`; zero console/page errors on both new/changed pages. One screenshot-only false alarm during this pass, worth recording so it isn't re-investigated: a full-page capture of the new case study initially showed the two-image "Motion System Studio" gallery as solid black boxes — a `requestfailed`/stuck-image check showed zero actual failures and both images at `naturalWidth` complete, and a slower re-capture rendered them correctly; this was the same screenshot-timing artifact (full-page resize outrunning network+decode for the last images on a long page) documented in the previous pass's `Img` verification, not a regression.

**Decided by:** task instruction and Ayodeji's correction about asset location. No content in this entry was invented — every claim traces to either the task's own supplied copy or something directly viewed in the 17 synced asset files.

## 2026-10-26 (second pass) — Dark editorial theme, self-hosted typography, case-study schema, image-loading component

**Scope and blocker, stated up front.** This was requested as one large pass: a sitewide dark theme, a new featured "AI-Assisted Design Systems" case study, Lab expansion with AppOmni creative-tooling evidence, a product-design case-study schema, and an image-loading component. Before editing, the environment was inventoried for the ~25 named uploaded assets (`component-workflow-build.jpg`, `marlin-ai-motion.mp4`, `product-ui-reference-screen.png`, the Creative Brief Generator/Creative Systems Toolkit screenshots, etc.) — every upload directory (`/mnt/user-data/uploads`, `/mnt/user-data/outputs`, `/mnt/attach`) was empty and a full filesystem search found none of the named files anywhere. Per the standing "never invent, never fabricate" policy, none of that content was created from description. Ayodeji was asked and chose to proceed with everything **not** dependent on those assets now. **Explicitly deferred, not done:** the `ai-assisted-design-systems` case study and its 7-section narrative, the "How the system scaled" subsection/link on Security Brand Experiences, the Creative Brief Generator and Creative Systems Toolkit Lab entries, and testing the 5 `eyometer.chatgpt.site` demo URLs. All of this is still fully specified and ready to build the moment the files exist.

**Dark theme, CSS custom properties (`src/styles.css`).** Added a `:root` token block — `--bg:#0B0B0A`, `--surface:#141412`, `--surface-elevated:#1B1B18`, `--text:#F2EFE8`, `--text-secondary:#ABA79E`, `--border:#302F2A`, `--accent:#E7B55A`, `--error:#C97066` (reserved — no error UI exists yet; the contact form has no client-side validation), `--focus:#FFDE7A` (distinct from `--accent` so focus rings never read as the brand accent) — and replaced every hardcoded hex color in the file with a `var()` reference; zero literal colors remain outside the token block. `color-scheme: dark` is set at `:root`. Hand-verified contrast: `--text-secondary` on `--bg` ≈ 8.9:1, `--text` on `--bg` ≈ 18:1+, `--accent` on `--bg` ≈ 11.2:1, `--error` on `--bg` ≈ 5.6:1 — all comfortably clear of the 4.5:1 AA threshold for normal text. **No white flash:** `html`/`body` background set to `var(--bg)`/`#0B0B0A`, plus an inline `<style>` in `index.html`'s `<head>` setting the same color before any stylesheet loads, and `theme-color` updated to `#0B0B0A`. Explicitly avoided every item on the "AI-generated site" avoid-list — no gradient glows, no glassmorphism, no pill-shaped filters, no decorative grids; the one pre-existing pill shape (`.experiment-format` tag) was squared off to a 3px radius and the one decorative gradient (`.experiment-visual` placeholder) was flattened to a solid surface color. Project imagery itself was not touched — white-background work (e.g. the Linx illustration decks) stays white inside the dark frame, confirmed visually.

**Typography (self-hosted, no runtime Google Fonts).** Added `@fontsource-variable/newsreader`, `@fontsource-variable/ibm-plex-sans`, `@fontsource/ibm-plex-mono` (all `v5.3.0`, `OFL-1.1` licensed — confirmed safe for portfolio use). Loaded via `@import` at the top of `src/styles.css` itself (not a JS import in `main.jsx`) specifically so the font-face declarations flow into `public/preview.css` automatically when `scripts/prepare-admin.mjs` copies the file — the CMS preview gets the same fonts with no separate/divergent setup. All five imported files (`wght.css`/`wght-italic.css` for the two variable families, `400.css`/`500.css` for the static mono) already ship `font-display: swap` from Fontsource, so no extra rule was needed. Hierarchy: `--font-display` (Newsreader Variable) for the homepage headline (`clamp(64px,8vw,126px)`), project H1 (`clamp(58px,7vw,112px)`, line-height .98), major section headings (`clamp(38px,4.5vw,68px)`), and a few supporting editorial moments (card titles, outcome numbers, "Next project" title, reel role line in italic) to vary heading weight/style per the task's "don't use the same heading treatment everywhere" instruction; `--font-sans` (IBM Plex Sans Variable) for body copy and supporting headings; `--font-mono` (IBM Plex Mono) for every eyebrow, metadata label (`dt`, resume dates), outcome label, and the filter bar. Bundled font assets total ~500KB across all subsets (woff2, already per-unicode-range subsetted by Fontsource) — self-hosted via Vite's normal asset pipeline, confirmed in `npm run build` output, no `fonts.googleapis.com` reference anywhere.

**Homepage cards (`Card()` in `src/App.jsx`).** Added a category eyebrow, kept title/company, added the project's existing `summary` (2-line clamp via `-webkit-line-clamp`), and a persistent (not hover-only) "View case study" indicator with the shared arrow icon — satisfies "do not hide essential information until hover." Hover stays restrained (existing 1.015 cover scale, unchanged); the "View case study" line gets a small color shift and a 3px arrow nudge on hover, nothing more. No box/border was added around cards — separation comes from grid gap and typography alone, per the "avoid heavy boxed cards" instruction.

**Case-study schema (`projectBrief`, `caseSection`, `responsibility`).** Added an optional `projectBrief` object (`context`/`challenge`/`contribution`/`approach`/`outcome`, every field independently optional) to the project schema in both `src/App.jsx` (a new `ProjectBrief` component, rendered only when at least one field is set, right after the existing "The work" overview section) and `admin/editor.js` (schema + preview template). No heading renders for an absent field. Two new `Blocks()` block types: `caseSection` (eyebrow/title/body/optional single "visual emphasis" image) for named narrative sections, and `responsibility` (two titled columns of list items) for an "Ayo defined and reviewed" vs. "AI assisted with" comparison — both CMS-editable, both added to the live preview template. Verified backward compatibility directly: every existing project JSON lacks `projectBrief` and all render with zero `.project-brief` section present (checked programmatically on `linx-security`), and the existing `sectionHeading`/`text`/`image`/`gallery`/`split`/`video` block types are byte-for-byte unchanged.

**Image-loading component (`Img` in `src/App.jsx`).** A single reusable component used everywhere an `<img>` was previously rendered directly (homepage cards, project hero, bento/justified/uniform galleries, the `image`/`split`/`caseSection` block types, the lightbox, Lab/experiment cards and their thumbnail strips). Tracks `loading`/`loaded`/`error` via `useState`, with a mount-time `useEffect` checking `img.complete`/`naturalWidth` so an image the browser already finished loading before React attached its listeners (the common case for prerendered/cached pages) is marked loaded immediately rather than getting stuck on the placeholder forever. A genuinely loading image gets `background: var(--surface)` plus a low-contrast `img-pulse` keyframe animation (oscillating to `--surface-elevated`) until `onLoad` fires, then a 350ms opacity fade-in (within the requested 250–450ms range). A failed load (`onError`) swaps the `<img>` for a plain `<span role="img" aria-label="Image unavailable">` — never retried, never shows the browser's native broken-image icon. The pulse placeholder is pure CSS on the `<img>` element itself (no extra skeleton DOM node), so nothing decorative is ever announced to assistive technology; only the error-state span carries a label, since it's the one state with something to say. `prefers-reduced-motion` turns the pulse animation off and the fade-in instant (folded into the existing global reduced-motion query, which already kills all `transition`s). Eager/lazy loading is unchanged from before (first two homepage cards and the project hero stay eager; everything else stays lazy); `decoding="async"` was added to every image. **Verified via Playwright:** no image ever got stuck in the `loading` state and no `.img-fallback` ever rendered across a full scroll-and-settle pass on the homepage and a 94-image project page — the only thing that looked like a bug in an early full-page screenshot (several cards solid-black) turned out to be a screenshot-timing artifact (Playwright's full-page capture resizes before real network+decode time for every newly-lazy-triggered image has elapsed, and `--surface` is close in value to `--bg`), not an actual loading failure; re-confirmed with `requestfailed` listeners (zero) and a settle-and-rescan pass (zero stuck, zero errors). Per the task's own instruction, an intentionally-invalid local test path was used transiently to confirm the error/fallback path during development, then removed before this commit — it is not present in any committed file.

**About page.** Added exactly one new sentence to `settings.about` (`"I build AI-assisted workflows that translate design intent into reusable components, creative tools, motion systems, and production-ready prototypes."`), appended as its own paragraph after the existing two. No other bio text was touched.

**Event Brand and Experiential demoted from featured.** `featured` flipped `true → false` in `event-brand-experiential.json` per the task's instruction to make room near the top of Selected Work for the (currently blocked) AI case study. It stays `published: true` and fully reachable via "View all work" and its own category filters — confirmed via Playwright (`allCount` still 20, the project's own route still renders). **Selected Work currently shows 7 of its usual 8** until the AI case study exists to take the 8th slot; this is flagged here and in `ROADMAP.md`, not silently left inconsistent.

**Lab.** Only the one unblocked item from this batch: Form Studio's (`multistep-form-generator.json`) summary updated to `"An AI-assisted form builder developed through requirements, browser testing, and versioned refinement."`, with no claim that git history proves authorship of individual prompts/code. Stephen King's Universe is untouched, still not promoted to Selected Work. The Creative Brief Generator and Creative Systems Toolkit entries are blocked on the missing screenshots (see scope note above).

**CSS source-of-truth discipline, re-confirmed.** `public/preview.css` was not hand-edited at any point in this pass — `scripts/prepare-admin.mjs` regenerates it from `src/styles.css` on every build (confirmed by diffing the two after `npm run build`: identical up to the preview-only append at the end), which is exactly what makes the font `@import`s and every token/color change above show up automatically in the CMS preview too.

**Verification.** `npm run build` — 29 routes, clean (the same 2 pre-existing 3.57-ratio `mongodb-the-next-generation-database` images flagged by `audit:media`, already confirmed legitimate in the 2026-10-22 pass, unchanged). `npm run test:sites` — 23/23. Playwright pass at 1440×900, 768×1024, 390×844: dark background confirmed (`rgb(11,11,10)`), card eyebrow/summary/view-indicator all present, Newsreader applied to hero/project H1, zero console/page errors at any viewport, lightbox renders correctly over the dark overlay without inverting light-background artwork, `linx-security` (no `projectBrief`) renders with zero `.project-brief` elements confirming backward compatibility. `/admin/` loads with no new console errors beyond the pre-existing, unrelated "GitHub sign-in needs to be connected" state (no `VITE_CMS_AUTH_URL` configured in this environment — unchanged from before this pass).

**Decided by:** task instruction. The decision to proceed with the non-blocked work while deferring everything gated on the missing uploads was Ayodeji's explicit choice via an `AskUserQuestion` prompt (previous selection: "Proceed with the non-blocked work now").

## 2026-10-26 — Lyft, Linx, MongoDB Company Values, Event Brand updates; new reusable section component

**New reusable section component.** Extended the existing `sectionHeading` block type (already used for the AppOmni/Secureframe split in `brand-systems-and-web-performance.json`) with two new optional fields, `eyebrow` and `overview`, rather than inventing a new block type — it already had the right spacing/divider treatment (`.type-sectionHeading{margin:100px 0 32px;border-top:1px solid #ddd;padding-top:36px}`), so no hardcoded visual dividers were added. Updated `src/App.jsx`'s `Blocks()`, both CSS files (`src/styles.css`, `public/preview.css`), and the CMS schema/preview in `admin/editor.js`. Used by both Event Brand and Experiential (4 sections) and Lyft (2 sections) below.

**Lyft (`lyft.json`).** The page previously showed the same "Projected Total Rides, 1 Billion" graphic twice (as cover and again as a body image) and didn't distinguish the two actual workstreams. Retitled "Creative Communications for Lyft," restructured into two sections (Launch marketing; Internal communications) with the given summary/role. The one real local image now appears once in the body (not duplicated against the cover). Existing Adobe embed kept per instruction until a local video is supplied. **Missing, flagged for upload:** `lyft-business-webinar-thank-you-landing-page.png`, `lyft-internal-communications-motion.mp4`, optional `lyft-business-launch-email-01.png` / `-02.png` — confirmed via a repo-wide unreferenced-media scan that no such files currently exist locally.

**Event Brand and Experiential (`event-brand-experiential.json`).** `company` updated to `Apollo GraphQL / TripActions / MongoDB / DocuSign`. Restructured into 4 sections using the new section component, media order preserved exactly (verified programmatically: all 46 image/video references identical before and after). Section overviews use the task's supplied verified language per company, scoped to what the actual assets support — e.g., MongoDB's section only claims MongoDB World and the AWS re:Invent exhibit (both directly confirmed in the viewed assets, including a CRN.com screenshot of the booth), not "MongoDB Europe" or "MongoDB .local" from the original broader list, since neither appeared in any of the 11 viewed images. All 4 generic "Event Brand and Experiential video" titles replaced with accurate ones derived from viewing multi-frame contact sheets of each video (e.g., "MongoDB World '17: Chicago Opener" for the Cloud Gate/Bean glitch intro, "MongoDB World '17: Cube Reveal" for the abstract cube-formation segment).

**Linx (`linx-security.json`), published.** All `[CONFIRM: ...]` placeholders replaced with verified copy, framed explicitly as an exploratory engagement, not formal employment, per instruction — role set to "Exploratory engagement, Forge HQ." Does not use the "approximately 20 concepts" Adobe Portfolio claim and does not imply the system was fully deployed. All 16 images individually viewed: a homepage-audit collage, 4 deck title slides ("Level 1: Base elements" through "Level 4: Hero and scene illustrations"), and paired illustration examples confirming dandelion/poppy/tulip/dragonfly/pinwheel motifs and a gestural line-icon direction. Bento replaced with full-width `image` blocks for the solo deck slides and `justified` galleries for the paired icon sets, per the established "convert standalone single/double-image bento blocks" precedent from the 2026-10-21 pass. `category: "Brand Systems"`, `featured: false`.

**MongoDB Company Values Launch Campaign (`mongodb-beliefs-storyboard.json`), published.** `[CONFIRM: ...]` placeholder replaced with the confirmed attribution: storyboarding, presentation design, communications design, and original illustrations. All 16 storyboard frames individually viewed — a "Beliefs" wordmark reveal, illustrated leaf-shaped characters moving through narrative scenes, and value-pillar illustrations pairing MongoDB's actual stated values ("Build Together," "Own What You Do," "Be Intellectually Honest") with botanical iconography. One frame contains an in-story mockup statistic ("98.89% Optimal Impact Levels Reached") that is clearly a placeholder inside a storyboard concept slide, not a real metric — its alt text describes it as a storyboard mockup, and it is not reported anywhere as an actual outcome. Per instruction, the characters are described only as "illustrations," never "mascots" or "characters created by," since that specific wording wasn't confirmed. `category: "Communications"` (already correctly set, no new category created), `featured: false`.

**Counts after this pass:** published 18 → 20 (Linx + MongoDB Values); Brand Systems 7 → 8 (Linx); Communications 3 → 4 (MongoDB Values); featured stays at 8; routes 27 → 29. `npm run build` clean, `npm run test:sites` 23/23 pass, no `[CONFIRM]` text remains anywhere in `content/projects/*.json`.

**Decided by:** task instruction, directly — all section overviews, alt text, and attribution language were written only after viewing the actual assets (every one of the 16+16 Linx/MongoDB Values images, the 11 newly-attributed Event Brand and Experiential images, and 4-frame contact sheets of all 4 Event Brand videos), never invented.

## 2026-10-22 — Preview correction pass: filter/URL-sync fix, justified-grid rebalance, long-screenshot segmentation, phone rules, media/a11y fixes, reel videos placed into case studies

**Scope and constraint, stated explicitly in the task:** this pass is limited to `preview.akintilo.com` (the `claude/akintilo-portfolio-audit-j7gue1` branch). `akintilo.com` stays on Adobe Portfolio; no merge to `main`, no DNS change, no production framing. The goal was making the preview stable enough for a direct side-by-side comparison against Adobe Portfolio, not a redesign — the Meta case study, Experiments section, contact page, motion, reel, local media, and the justified-gallery rollout were all preserved exactly except where an item below required a change.

**1. Category filter wrongly coupled to the expand/collapse state.** Before this pass, selecting a non-"All" category still ran the featured-only filter underneath it, so any category with zero featured projects showed an empty grid until "View all work" was clicked — a real bug, not a styling issue. `Home()` in `src/App.jsx` now computes `visible` as: `isAll ? (expanded ? list : list.filter(p=>p.featured)) : list` — a selected category always shows its full published list immediately, ignoring `expanded` entirely. The expand/collapse toggle and the empty-state hint are now both gated behind `isAll &&`, so neither ever appears once a category is active. Heading is dynamic: `isAll ? (expanded?'All work':'Selected work') : filter`. Verified category totals: Brand Systems 7, Partnerships 3, Technical Storytelling 5, Communications 3 (18 published total, matching the required distribution exactly).

**URL sync, added new (didn't exist before):** `onFilterClick` calls `history.pushState` — `/` for All, `/?category=<name>#work` otherwise — then updates state. A new `categoryFromLocation()` helper (reused by both `App()`'s initial route match and a `popstate` listener added inside `Home()`) resolves alias paths first, then the `?category=` query param, defaulting to `All`. This is the first `popstate` handling anywhere in this codebase — there's no client router, so without it, browser back/forward did nothing after a filter click. Verified: direct navigation to `/?category=Technical%20Storytelling#work` lands pre-filtered with the native anchor scroll already correct (no extra scroll-handling code needed, since nothing intercepts navigation); back/forward after several filter clicks correctly restores both the category and the URL. `expanded` resets to `false` on every filter change (including back to All) so the toggle never shows a stale label. Category clicks deliberately never call `captureRects()`, so the signature FLIP/View-Transition animation stays scoped to the expand/collapse toggle only, exactly as specified — category switches render instantly with no transition, confirmed with zero stale cards or snapshot artifacts across rapid clicking.

**2. Justified-grid final-row rebalance generalized from 1-image to N-image trailing rows.** The existing fix (landed earlier this session) only folded a lone single-image trailing row into the previous row. It didn't help a sparse multi-image trailing row — the task's own example, Security Brand Experiences' final two square images occupying ~692px of a 1,229px container (~56%), was still true. `src/justified.js` (new file, pure packing math split out of `App.jsx` the same way `bento.js` already is, so Node's plain `--test` runner can import it directly) now tries every way to split the combined final-two-rows' images into two new rows, keeping both within 75–120% of the responsive target height, and picks whichever split minimizes the height difference between the two resulting rows (deviation-from-target as a deterministic tiebreaker). If no split satisfies the height band, it falls back to the original unstretched left-aligned row exactly as before — never forces a bad split. Hand-verified worked example (and now a permanent regression test): 6 square images in a 1229px container only has one split that keeps both rows in-band — 3+3 at height 401.67px each — confirming the algorithm doesn't just prefer balance, it's mathematically the only valid outcome at that width. 10 new tests in `tests/justified.test.mjs`, wired into `test:sites`.

**3. Phone-width justified rules, added new (didn't exist before).** Same `justified.js` rewrite: rows capped at 2 images at ≤560px; a single image whose own target-height width already fills the container becomes a full-width banner row by itself; a pairing that would push either image below ~112px rendered width backs out into two single-image rows instead. Verified via a sitewide sweep at 390×844 across 4 projects (Security Brand Experiences, Performance Marketing Systems, Meta Connect, Event Brand and Experiential) — zero rows exceed 2 images anywhere, zero console errors.

**4. The 1920×12516 Secureframe homepage screenshot (`3564c19109ee9aa0.webp`) was rendering as an unreadable ~38×250px sliver.** Segmented into 8 pieces, each viewed directly before writing alt text (never invented): 2×1566px + 6×1564px, summing exactly to 12516 with no rows lost or duplicated (the even-height split was deliberate — this source is `yuva420p`, a chroma-subsampled format that requires even crop dimensions; an odd-height first attempt silently got rounded down by libwebp, caught and corrected before use). The 8 segments live in a new, separately-**titled** gallery block ("Secureframe website") inserted between the original gallery's images 0–10 and 12–22 — `groupGalleries()` only merges consecutive *untitled* same-layout blocks, so giving this block a title is what keeps the 8 segments row-packing only against each other, never interleaved with the surrounding Secureframe photography. Verified: all 8 load with exact expected dimensions, render top-to-bottom in original order, non-overlapping, legible at 1440px. Also added `scripts/audit-gallery-ratios.mjs` (defensive rule per the task's own requirement) — a standalone script flagging any justified-gallery image outside a 0.3–3.5 aspect ratio before it can silently become a sliver in a future project; confirmed the target image is resolved. It also surfaced 2 pre-existing images in `mongodb-the-next-generation-database.json` at ratio 3.57 (1920×538) — inspected directly and confirmed to be legitimate wide UI screenshots just marginally outside the threshold, not broken content; left unchanged since the task named only the one specific image, noted here as a minor finding rather than silently dropped.

**5. Blocking GIFs in justified galleries converted to animated WebP.** Audited every GIF referenced inside a justified gallery sitewide (not just the task's named 3) and found a 4th in `mongodb-the-next-generation-database.json`. All 4 converted via `ffmpeg -loop 0 -lossless 0 -q:v 80 -compression_level 6 -an`, dimensions verified unchanged (`identify`), playback verified correct in an actual browser render (not just file-level checks — this ffmpeg build's own decoder can't play back animated WebP, so a real Chromium screenshot comparison across several timestamps was used instead to confirm each animation still advances and loops correctly):

| File | Before | After | Reduction |
|---|---|---|---|
| `440fd6e00a8b97ce.gif/webp` (Security Brand Experiences) | 2,736,658 B | 913,666 B | 67% |
| `59c122adbc83e0ba.gif/webp` (Security Brand Experiences) | 3,680,497 B | 1,633,436 B | 56% |
| `8aba420cd09b8f16.gif/webp` (Security Brand Experiences) | 9,856,339 B | 6,178,948 B | 37% |
| `7de98809a07add62.gif/webp` (Modern UX for a Leading Developer Platform) | 4,134,277 B | 1,076,064 B | 74% |
| **Total** | **20,407,771 B (19.5 MB)** | **9,802,114 B (9.3 MB)** | **52%** |

Originals moved to `../../original-portfolio-media/` (the existing sibling archive directory `optimize-media.mjs` already uses), not deleted. All 4 project JSON references repointed from `.gif` to `.webp`; recorded `width`/`height` unchanged since re-encoding doesn't resize. Explicit `width`/`height` HTML attributes were also added to every `JustifiedGallery` `<img>` (gap-closing improvement alongside this item — the parent figure/row already fully sizes the box before load via inline styles, so this is a decode/paint hint, not a layout-shift fix for a bug that existed).

**6. Video titles and accessibility labels (partial, as scoped).** 8 Security Brand Experiences video blocks shared the generic title "Security Brand Experiences video" — retitled each to its already-verified reel.json title (targeted by unique `file` value, e.g. `motion-secureframe-01.mp4` → "Comply AI for Remediation", `motion-appomni-04.mp4` → "Introducing Marlin AI"). Also wrote 2 bonus specific alt texts for the segmented screenshot's immediate neighbors while already viewing them for context. **Not done, explicitly deferred and reported rather than silently dropped:** the remaining ~86 generic "Security Brand Experiences project work" alt texts — each needs individual visual review to write real, non-invented text, which the task itself allows reporting separately as a materially-scope-expanding item.

**7. AppOmni's resume end date corrected** from "Dec 2024–Present" to "Dec 2024–Oct 2026" (en dash copied from elsewhere in the same tuple array, not retyped) — single-line change in `Resume()`, no other career dates/titles/employers touched.

**8. Six reel-only videos placed into their relevant case studies** (added mid-pass, after the original plan was submitted and the task added this requirement). Used only the titles/companies/roles/descriptions already verified in `reel.json` — no new attribution or outcomes invented:
- **Security Brand Experiences:** `motion-appomni-depth.mp4` ("Surface, Correlate, Prioritize, Remediate") inserted right after the 51-image AppOmni product-screenshot gallery and before the shorter brand videos — reinforces what the viewer just saw before the Marlin AI launch finale. Stays entirely within the AppOmni section, never touches Secureframe.
- **Performance Marketing Systems:** `motion-tripactions-inside-the-card.mp4` ("Inside the Card") placed right after the card/product gallery it explains. The two Liquid-card ads (`motion-tripactions-goodbye-expenses.mp4`, `motion-tripactions-hello-liquid.mp4`) were deliberately **not** placed adjacent to each other — they're variants of the same underlying concept, so back-to-back would read as repetitive — spaced apart among the 3 pre-existing ad videos instead (Goodbye Expenses between ad-1/ad-2, Hello Liquid after ad-3). Verified the resulting page (7 video-ish blocks total) still reads fine, not overloaded — the pacing is varied (explainer → ad → ad+explainer-ish → ad → ad → explainer), not four ads in a row.
- **Designing for a Developer Platform** (`mongodb-web`) and **Innovation Without Limits** (`mongodb-for-giant-ideas-video`): each page's Adobe Behance embed replaced in place (same block position, same spacing) with its already-supplied local MP4 — no embed kept alongside. Verified zero remaining `www-ccv.adobe.io` references on either page.
- **Byron** (`motion-byron-intro-scene.mp4`) stays reel-only — no case-study page exists for it and none was created, per the task's own instruction not to invent a placement.

All 6 new blocks get `"playback":"controls"` (native controls, no autoplay — the only data-level lever the existing `Video` component needs; confirmed no component code changes were required: `preload="metadata"`, `controls`, and `object-fit:contain` sizing were already in place) — **no pre-existing project video block's playback behavior was touched**, so the established autoplay/muted/looped convention for other project-page videos is unchanged. A WebP poster was generated for each of the 6 from a representative, non-transitional frame (sampled ~25% into each clip, then viewed directly and in two cases re-sampled at a better timestamp after the first pick looked too abstract/mid-transition) — set on both the new project-page block and the matching `reel.json` entry so the two pages stay visually consistent. `sourceSlug` added to the 4 reel entries that needed it (the 2 MongoDB entries already had it from the prior reel revision).

**Verified:** `npm run build` (27 routes, clean, only the 2 pre-existing out-of-scope ratio warnings) and `npm run test:sites` (23/23) pass. Full Playwright pass at 1440×900, 768×1024, 390×844: default/category/expand states all correct with the right counts and URLs; back/forward restores state; direct category-URL landing confirmed; all 8 screenshot segments load at exact dimensions; the new AppOmni video renders in place with its poster; tripactions' video order and pacing confirmed; both MongoDB pages show exactly one local video block each, zero Adobe iframes; Resume shows the corrected date; zero rows exceed 2 images at phone width across 4 sampled projects; zero console/page errors anywhere in the pass. Lightbox keyboard behavior reconfirmed on the new segmented gallery (click opens with focus on close button, ArrowRight advances to the next segment in order, Escape closes and returns focus to the originating `.justified-trigger` button). `prefers-reduced-motion` reconfirmed still fully disables the expand/collapse animation while leaving the toggle itself fully functional (8↔18, correct labels).

**Not done, out of scope for this pass, reported per the task's own instruction rather than silently dropped:** the ~86 remaining generic Security Brand Experiences alt texts (item 6); the 2 pre-existing 3.57-ratio images in `mongodb-the-next-generation-database.json`, confirmed legitimate content and left untouched; the 2 remaining Adobe Behance embeds (Visa, Lyft) — unaffected by this pass, same as before.

**This pass stays entirely on `claude/akintilo-portfolio-audit-j7gue1`.** No merge to `main`, no DNS change, no change to `akintilo.com`'s status as the production Adobe Portfolio site. This is not a production-readiness claim — see `ROADMAP.md`'s launch blockers (site settings still placeholder, sitewide real-device mobile verification still outstanding) for what's still open before any migration decision.

**Decided by:** task instruction, directly — all content choices (alt text, segment title, video placements, pacing) were made by viewing the actual media first, never invented, consistent with this project's standing policy.

## 2026-10-21 (second pass) — Fixed lone single-image rows in the justified grid

**What prompted this:** after the round-2 bento→justified conversion, Ayodeji said "The alignment is better but there are a few sections with just one item in a row... remove or place them in rows with other assets so they don't look out of place." Scanned every justified gallery on the site programmatically (not just the 8 just-converted ones) rather than guessing which pages had the problem.

**Two distinct causes found, two different fixes:**

1. **Trailing-row orphans.** `computeJustifiedRows()`'s greedy row-packing algorithm (`src/App.jsx`) leaves a final row `incomplete` (unstretched, rendered at natural size with empty space beside it) whenever the last few images don't add up to a full row width. When that trailing row had exactly 1 image, it sat alone at natural size next to otherwise-full-width rows above it — visually jarring. Found 8 instances across 6 projects (`brand-systems-and-web-performance` ×3, `tripactions`, `event-brand-experiential`, `dream-big`, `mongodb-web`, `mongodb-internal`, `betterup-product-presentations`). **Fix:** `computeJustifiedRows()` now folds a lone trailing image into the previous row and re-solves the combined row's height together, so it's justified like every other row instead of left at natural size. This is a pure layout fix — no images reordered, removed, or recropped; manual order is still preserved exactly as `site/AGENTS.md` requires.

2. **Standalone single-image gallery blocks.** Some projects interleave a single accent image between video blocks (e.g., an ISO 27001 dashboard screenshot sandwiched between two Secureframe video blocks) — these are genuinely isolated `gallery` blocks with 1 image each, not an orphan within a larger gallery, so there's no "other row" to fold them into. The row-packing fix above can't help here; `JustifiedGallery` would still render these at natural size with empty space beside them. **Fix:** converted these to the already-existing `type: "image"` block (`site/admin/editor.js`'s schema already supports it — full-bleed figure, no row-packing) instead of a 1-image `gallery` block. 4 found and converted: 3 in `brand-systems-and-web-performance` (2 landscape images set to `width: "full"`, spanning the same width as the surrounding video blocks; 1 near-square illustration set to `width: "narrow"` so it doesn't sprawl to a ~1300px-tall full-bleed square) and 1 in `tripactions` (landscape, `width: "full"`). Also converted Lyft's sole gallery image the same way, since its one-image "gallery" had the identical natural-size-with-dead-space rendering problem even though there's no surrounding gallery content to compare it against.

**Verified:** re-scanned every justified gallery on the site (18 published projects) programmatically after both fixes — zero single-image rows remain anywhere. `npm run build` (27 routes, clean) and `npm run test:sites` (13/13) pass. Playwright console-error check across all 18 justified pages: zero errors. Screenshotted the 3 converted `brand-systems-and-web-performance` sections directly: the two landscape images now span full width matching the video blocks above/below; the square illustration is cleanly centered and contained, not sprawling.

**Decided by:** Ayodeji, directly — flagged the remaining out-of-place single-item rows after reviewing the round-2 conversion.

## 2026-10-21 — Justified-grid rollout, round 2: every remaining bento gallery converted (all published projects now justified)

**What prompted this:** after the reel page landed, Ayodeji reviewed the rest of the site and said "the other pages on the site dont structure the images into grids well." Rather than guess at the fix, took screenshots of every published project still on `layout: "bento"` (8 of them) before proposing anything.

**Diagnosis:** `BentoGallery`'s fixed-shape grid (`src/bento.js`) sizes every tile to one of a handful of constant-aspect-ratio boxes regardless of the actual image. With `fit: "contain"` as the default (never crops), an image whose real aspect ratio doesn't match its assigned box just floats small and centered inside a large empty gray box. Every one of the 8 remaining bento projects mixes portrait social graphics, square posts, phone mockups, and landscape photos/screenshots in the same gallery — exactly the case `BentoGallery` handles worst. Screenshots of `docusign-enterprise-campaign` and `dream-big` made this most visible: vertical Hawaiian-Getaway and phone-mockup images shrunk to a sliver inside oversized landscape boxes, with large dead whitespace margins on every side.

**Confirmed with Ayodeji before converting:** (1) convert all 8, not a partial list; (2) for Dream Big and Frictionless Product Onboarding specifically — flagged in an earlier pass as needing his explicit pick between uniform and justified rather than a default — he confirmed justified for both, same as everything else.

**Converted (8 published projects, 36 gallery blocks, 214 images total):** Security Brand Experiences (`brand-systems-and-web-performance`, 94 images across 9 blocks), Performance Marketing Systems (`tripactions`, 18 images/3 blocks), Event Brand and Experiential (`event-brand-experiential`, 42 images/7 blocks), Enterprise Brand Campaigns (`docusign-enterprise-campaign`, 14 images/6 blocks), Global Rebrand Launch Experience (`dream-big`, 9 images/5 blocks), Frictionless Product Onboarding (`tripactions-visual-product-ux`, 16 images/4 blocks), Launch Marketing for Lyft Business (`lyft`, 1 image/1 block — visually unchanged, converted for consistency), Innovation Without Limits (`mongodb-for-giant-ideas-video`, 20 images/1 block — this project's own Adobe-embed hero video block is untouched by this pass; only its separate copy in the reel was swapped to local media in the 2026-10-20 revision).

**How:** every `gallery` block in these 8 files got `"layout": "justified"`; every image got real `width`/`height` read directly from the actual file via ImageMagick's `identify` (first frame only, for the handful of animated GIFs in the Security Brand Experiences gallery — same first-frame convention established in the original round-1 conversion). Old bento-only fields (`size`, `fit`, `position`) were dropped since justified doesn't use them. Every image `src` was diffed old vs. new per file and confirmed an exact-set match (same images, same count, nothing lost or duplicated) before any file was written — all 214 succeeded.

**Result: every published project on the site is now justified. `BentoGallery` is no longer used by any live page** — it remains available as an opt-in layout for a future project an editor deliberately wants to curate as a mixed-size composition, per `site/AGENTS.md`, just not the default anymore. The 2 unpublished drafts (`linx-security`, `mongodb-beliefs-storyboard`) are untouched since they're not reachable from the live site.

**Verified:** `npm run build` (27 routes, clean) and `npm run test:sites` (13/13) pass. Playwright across all 8 pages: zero console errors, zero broken-image responses (confirmed by direct `curl`/`identify` spot-checks after an initial automated `naturalWidth` check gave false positives from lazy-load timing in headless Chromium — not an actual content issue). Screenshotted every converted gallery before and after; all now show consistent row heights, real aspect ratios, and no forced-crop or oversized-whitespace artifacts.

**Decided by:** Ayodeji, directly — flagged the problem, confirmed full-scope conversion, and confirmed justified (not uniform) for the 2 previously-undecided projects.

## 2026-10-20 — Reel page revision pass: content fixes, autoplay off, role attribution on every entry

After the reel went live, Ayodeji reviewed it and sent back a full batch of corrections. All of the following landed in one pass, with every genuinely ambiguous call confirmed with him directly before writing content (per this project's standing "never invent, ask if unsure" policy):

**Autoplay removed sitewide on the reel.** He flagged that videos linking to Adobe-hosted content shouldn't autoplay, and more broadly that none of the 21 reel videos should play automatically. Added `"playback": "controls"` to every entry — reuses the existing `Video` component mechanism in `src/App.jsx` (no code change needed), so every reel video now shows standard controls instead of autoplaying muted/looped.

**`motion-secureframe-10.mp4` removed from the site entirely, not just the reel.** Flagged as "has mistakes." Confirmed with Ayodeji that this should be a full removal: the reel entry was deleted, the video block referencing it in `site/content/projects/brand-systems-and-web-performance.json` was removed (the only other place it was used — confirmed via a repo-wide grep), and the media file itself was deleted (`git rm`). That project's video count is now 8, down from 9.

**Visa story consolidated.** Ayodeji pointed out that "Introducing TripActions Liquid" and the separate "Global Partnership Campaigns" (Visa) Adobe-embed entry told the same story. Confirmed with him: removed the Adobe-embed duplicate, and renamed/recategorized the self-hosted entry to carry the Visa co-marketing copy — title and company now "TripActions × Visa," description "Co-marketing that connected the corporate card with a broader travel story," category moved from Product Launch to Ads & Commercials (confirmed via question).

**Two re-categorizations:** "SOC 2 Trust Service Criteria" moved Explainers → Ads & Commercials ("it's more of an ad," his words). "Comply AI for Remediation" moved Explainers → Product Launch.

**"Coffee with Customers" renamed to "Coffee is for Closers"** — he said the old title was simply wrong. Updated the title and the quoted campaign name inside the description to match.

**3 Adobe Behance embeds replaced with local files he supplied directly** (the last Adobe-hosted content anywhere in the reel — it's now 100% self-hosted):
- "Designing for a Developer Platform" (MongoDB) now uses `video-mongodb-stitch.mp4` (23.9 MB, has audio). Frame-verified (5-frame contact sheet via `ffmpeg`, same method used throughout this project): an abstract explainer connecting dev/collaboration icons, code, security, and multi-device access — still matches the existing title/description, so only the media source changed.
- "Innovation Without Limits" (MongoDB) now uses `movie-mongodb-event-opener.mp4` (23.6 MB, has audio). Frame-verified: a narrative arc (an idea, building it, a team celebrating, a packed live event crowd, recurring glowing-leaf motif) — confirmed with Ayodeji to keep the existing title but move category Explainers → Brand & Campaign Work, since it's event/story footage rather than a feature walkthrough.
- Both files were left un-re-encoded (already H.264, reasonable bitrate) rather than stripped of audio like the earlier muted/looped migration — now that autoplay is off sitewide, their audio has a legitimate use.

**2 new reel-only videos added**, both supplied by Ayodeji with context, both frame-verified before writing copy:
- An AppOmni "depth explainer" (`motion-appomni-depth.mp4`, 58.7s, portrait 1080×1350) — confirmed via frames as a 4-step Salesforce security-posture walkthrough (on-screen labels, verbatim: Surface → Correlate → Prioritize → Remediate, ending on an export/share UI). Titled "Surface, Correlate, Prioritize, Remediate" directly from that on-screen text. Filed under Explainers.
- An intro clip (`motion-byron-intro-scene.mp4`, 8s) for Byron, a client project in progress. On-screen headline, verbatim: "More time for the work that needs you." — used as the title. Filed under Product Launch, since Ayodeji described it as an intro clip for a product-launch video.

**Every one of the 21 entries now carries a `role` field** — a short note on what Ayodeji actually did on that piece, not a job title — per his direct request ("so someone viewing it knows what part I played," with an explicit "ask me if unsure"). Two things were confirmed with him before writing any of it, both because the obvious source (each project's existing `overview` field) didn't settle the question on its own:
- For the 9 Secureframe/AppOmni videos, that project's `overview` describes him leading the website overhaul/brand system (Secureframe) and building reusable page components (AppOmni) — not video production specifically. Confirmed directly: he directed/produced these videos himself, so the role text says so.
- For the TripActions videos, his first answer ("just what i was responsible for on the project") clarified the *format* he wanted (a responsibility sentence, not a "Title, Company" tag) but not the specific content for that group. He then specified directly: a mix of ideation and concept direction across the group, and for "Hello Travel" specifically, he also created the animation — so that one entry's role text is distinct from the other 5 TripActions entries.
- For Byron: his first answer to the role-format question ("Founder / Creative Director") turned out to be a miscommunication — he corrected it immediately after: Byron is a client, not his own venture, and his actual contribution was designing the intro animation sequence for their product launch. The role text was rewritten to match.
- Every other role line (Lufthansa, both MongoDB projects, DocuSign) is grounded directly in that project's own already-verified `overview` text — several of which explicitly mention "videos"/"video storytelling," giving solid grounding without needing to ask.

**Rendering/schema:** `Reel()` in `src/App.jsx` now renders `v.role` in italic between the company name and description (new `.reel-item-role` CSS rule). `site/admin/editor.js`'s `reelVideo` CMS fields gained `role` (text) and `playback` (select, default "controls") so both stay editable through Decap and the autoplay-off behavior survives future edits.

**Two CSS layout fixes**, root-caused by reading the existing rules rather than guessing: the `.reel-item .video-block h3` title had `0` bottom margin, so it touched the video/embed-link directly below it with no gap — fixed by giving it `14px` bottom margin. Separately, the base `.text-link` class (used for "View embedded project" links) had no horizontal margin, so on embed-link cards it sat flush at the card's left edge while the title and description above/below it sat at a 24px inset — fixed with a reel-scoped `.reel-item .video-block .text-link{margin:0 24px 18px}` override. Both fixes are scoped to `.reel-item` so they don't touch `.video-block`/`.text-link` rendering on project pages elsewhere on the site.

**Verified:** `npm run build` (27 routes, clean) and `npm run test:sites` (13/13) pass. Confirmed in the built output: zero `autoplay` attributes, zero `www-ccv.adobe.io` references, "Secure By Design" and "Global Partnership Campaigns" absent, all corrected titles and all 21 role sentences present, `motion-secureframe-10.mp4` gone from both the reel and the `brand-systems-and-web-performance` build output while its sibling Secureframe videos are untouched. Playwright at 1440px and 390px: 21 `.reel-item`s, 4 categories, all 21 videos paused on load (zero autoplaying), 21 `.reel-item-role` lines rendered, a confirmed 14px gap between each title and its video, zero console errors, `/reel` still absent from `#main-nav`.

**Decided by:** Ayodeji, directly — sent the full correction batch, then answered every clarifying question raised along the way (Visa duplicate removal and category, the MongoDB event-opener title/category, the role-field format, the Secureframe/AppOmni responsibility gap, the TripActions ideation/concept-direction split and Hello Travel's animation credit, and the Byron client correction).

## 2026-10-16 — New shareable `/reel` page: product launch, explainer, ad, and brand video work

**What was requested:** Ayodeji asked to collect every product launch film, explainer, ad/commercial, and other product-related video already published across the case studies into one page, so he can share a single link with a potential employer. Requirement: it does not need to be in the main nav, but must be directly reachable by URL.

**Content inventory:** audited every `blocks[].type === "video"` entry across all 19 published project JSON files — 23 total video blocks across 9 projects. Of those, 5 were excluded, 18 included:
- **Excluded, confirmed by Ayodeji directly (`AskUserQuestion`):** Lyft's Adobe embed ("It's not product related") and all 4 `event-brand-experiential` videos (event coverage, not product/launch/ad content — confirmed "Exclude").
- **Included:** all 9 self-hosted Secureframe/AppOmni motion pieces from `brand-systems-and-web-performance`, all 4 TripActions ads/hero videos, the Lufthansa/BusinessToGo launch video, the DocuSign video, and the 3 remaining Adobe embeds (Visa, `mongodb-web`, `mongodb-for-giant-ideas-video`) — these are product/brand work, unlike the excluded Lyft embed.

**Per-video titles and descriptions:** none of the existing project blocks had individual per-video titles (many share one generic block title, e.g. "Security Brand Experiences video," across multiple distinct videos in the same project) — reusing those would have been misleading on a dedicated reel page. Instead, extracted 5 evenly-spaced frames per self-hosted video via `ffmpeg`/`ffprobe` (at 8/28/50/72/92% of duration), combined into contact sheets, and wrote each title/description directly from what's visible on screen — consistent with this project's standing "never invent metrics, outcomes, dates, or attributions" policy. The 3 included Adobe embeds reuse their own project's already-verified `title`/`company`/`summary` fields rather than new text, since those can't be frame-inspected the same way.

**Implementation:** new `site/content/reel.json` (title/intro/videos array, one CMS "files" collection entry in `site/admin/editor.js` mirroring the `settings` pattern) feeding a new `Reel()` component in `src/App.jsx` at `/reel`, grouped into Product Launch / Explainers / Ads & Commercials / Brand & Campaign Work, reusing the existing `Video` component as-is (so self-hosted files autoplay muted/looped and the 3 untrusted Adobe-host embeds fall back to the same "View embedded project" external link used elsewhere). `scripts/prerender.mjs` prerenders `/reel` like every other route (so it's a real static page, reachable and crawlable by direct link) but treats it as an explicitly unlisted route: forced `noindex,nofollow` regardless of whether `settings.siteUrl` is set, and left out of `sitemap.xml` generation — the goal is "accessible by link," not "discoverable."

**Verified:** `npm run build` (27 routes, clean — up from 26) and `npm run test:sites` (13/13) pass. Confirmed in the built output: `/reel/index.html` exists, carries `<meta name="robots" content="noindex,nofollow">`, and is absent from the main-nav markup on every page. Playwright at 1440px and 390px: all 18 reel items render (4 category headings, zero missing videos), zero console errors, no `/reel` link anywhere in `#main-nav`.

**Decided by:** Ayodeji, directly — requested the page and its unlisted-but-linkable requirement; confirmed the Lyft exclusion, the event-video exclusion, and the `/reel` URL path via `AskUserQuestion` before content was written.

## 2026-10-16 (second pass) — Reel recategorization by content/duration, plus a 19th video added

**Recategorization:** Ayodeji flagged that some reel entries were "just animations or ads" mis-sorted into Product Launch/Explainers by title wording alone, and said duration should factor into the category call. Pulled exact durations via `ffprobe` for all 15 self-hosted videos and re-checked each against its already-reviewed frames:
- "Introducing Comply AI" (`motion-secureframe-06`, 2.6s) — Product Launch → Brand & Campaign Work. It's a title-card logo reveal, not a launch narrative like the two other Product Launch entries (31s, 84s).
- "Secure By Design" (`motion-secureframe-10`, 36.5s) — Brand & Campaign Work → Explainers. At 36.5s it explains a specific risk concept (unsecured laptop → flagged warnings) rather than functioning as ambient brand motion.
- Everything else checked out against the same logic (sub-10s AppOmni/DocuSign pieces are genuinely loops; 8–10s TripActions pieces are genuinely tone-only ads; 20–84s pieces are genuinely launch/explainer content) and was left as-is.

**New video added — "Inside the Card" (TripActions):** Ayodeji said he had more videos held back from the original site for file size. First attempt was a `gofile.me` link, which this session's network policy doesn't allow (egress proxy only permits a fixed allowlist — GitHub, npm, PyPI, etc.) — flagged to him rather than guessing a workaround. Second attempt was a Google Drive link; the file (`_TripActions-InsideTheCard_1_1920x1080.mp4`, 12.16 MB) exceeded the Drive connector's 10 MB download cap. Ayodeji then uploaded the file directly into the conversation. Confirmed by frame extraction (5 frames via `ffmpeg`, same method as the rest of this project): a TripActions corporate-card reveal that calls out two named features — "Powerful Spend Controls" and "Automated Reconciliation" — before closing on the card and TripActions' "Let's go" tagline. Categorized as Explainers (names specific product capabilities, unlike the existing TripActions Ads & Commercials entries, which are tone-only). Re-encoded the same way as the original 19-video `work.akintilo.com` migration — H.264, capped at 1920px width (already 1920×1080, so just re-muxed/compressed, not downscaled), audio stripped (renders muted/looped like every other reel video) — 12.16 MB → 2.33 MB, verified with an `ffmpeg -f null` decode pass (no errors, same duration). This video isn't part of any existing project's `blocks` — it's reel-only.

**Verified:** `npm run build` (27 routes, unchanged — the reel route itself doesn't add a route count) and `npm run test:sites` (13/13) pass after both the recategorization and the new video.

**Decided by:** Ayodeji, directly — flagged the miscategorization and asked for duration-based review; supplied the new video after the two blocked delivery paths; confirmed it's a TripActions video.

## 2026-10-16 (third pass) — 2 more TripActions Liquid ads added to the reel

Ayodeji uploaded 2 more videos directly (`TripActions-Concept2-BusinessTravelerPersona-A_1920x1080.mp4`, 9.5 MB; `1920x1080_BLACK_VERSION_2.mp4`, 10.7 MB), both confirmed as TripActions. Frame extraction (`ffmpeg`, same method used throughout this project) showed both are variants of the same "Hello, Liquid" TripActions Liquid-card campaign already represented in the reel by "Introducing TripActions Liquid": scrolling real-time expense line items (rental car, conference, coffee, lunch, taxi, gas) dissolving into tagline text, then the glowing Liquid card, closing on the same "TripActions / Let's go" lockup used across the other TripActions ads already in the reel.

- **"Goodbye Expenses, Hello Liquid"** (blue/"Concept2-BusinessTravelerPersona-A" version) — reads "Goodbye, Expenses." then "Hello, Liquid." before the card and lockup.
- **"Hello, Liquid"** (black-background/"Version 2") — a black-background variant leading with "Hello, Liquid." directly, plus a red bracket wipe transition.

Both are ~10s tagline-driven pieces, the same pattern as the existing Hello Travel / Bring It On / Future of Work entries, so both were filed under Ads & Commercials rather than Product Launch or Explainers — they don't name a specific feature (unlike "Inside the Card") or carry a launch narrative (unlike the 30–84s Product Launch entries). Re-encoded the same way as the rest of this project's video migrations: H.264, 1920×1080, audio stripped (muted/looped like every reel video) — 9.5 MB → 2.6 MB and 10.7 MB → 1.8 MB, both verified with an `ffmpeg -f null` decode pass (no errors, same durations). Neither is part of any existing project's `blocks` — both are reel-only, same as "Inside the Card" added in the prior pass.

**Verified:** `npm run build` (27 routes, unchanged) and `npm run test:sites` (13/13) pass; Playwright at 1440px and 390px shows 21 reel items rendering, zero console errors, `/reel` still absent from `#main-nav`.

**Decided by:** Ayodeji, directly — uploaded both files and confirmed they're TripActions videos.

## 2026-10-15 — 6 new AppOmni assets added: Cybersecurity Awareness Month AI-agent tips

**What was added:** 6 social graphics Ayodeji supplied directly (uploaded as images, not sourced from any repo) — a numbered "Cybersecurity Awareness Month" tip series about AI agent security (Tip 1: finding every connected AI agent/copilot; Tip 2: least-privilege access; Tip 3: human approval for sensitive agent actions; Tip 4: data retention/sharing visibility; Tip 5: watching for unusual agent behavior; Tip 6: reviewing/revoking OAuth connections). Saved as optimized WebP (1080×1080, 46–72 KB each) in `site/public/media/`.

**Placement — confirmed with Ayodeji before touching content, given this project's history of AppOmni/Secureframe attribution mistakes:** appended to the end of the existing AppOmni image gallery within `brand-systems-and-web-performance.json` (the 45-image block right after the "AppOmni" section heading) — no new sub-section, per his direct choice. Gallery is now 51 images; the file's total image count is 94 (was 88). Sequenced Tip 1 → Tip 6 in reading order (the order he sent them in was 5/6/4/3/2/1).

**Alt text:** transcribed verbatim from each slide's own "Tip N" label and headline — per his direct choice, nothing paraphrased or invented (e.g. "Tip 3: Require human approval for sensitive agent actions."), consistent with this project's standing no-invented-content policy.

**Verified:** every image `src` diffed old vs. new, exact-set match (same 88 plus the 6 new paths, nothing lost or duplicated) before writing. `npm run build` (26 routes, clean) and `npm run test:sites` (13/13) pass. Playwright: all 6 images confirmed loaded (`naturalWidth` > 0) once scrolled into view, correct alt text present, positioned immediately before the next video block as intended, zero console errors. This gallery is still on the (now-deterministic) bento grid, not yet converted to justified — the 6 new images render as plain landscape tiles like the rest of the uncurated gallery, consistent with its current state.

**Decided by:** Ayodeji, directly (supplied the assets; confirmed placement and alt-text approach via a clarifying question before any file was touched).

## 2026-10-11 — Justified-grid rollout, round 1: the 8 unambiguous "uniform" candidates converted to justified instead

**Context:** Ayodeji compared the justified grid on `mongodb-the-next-generation-database` against the (now-deterministic, but still flat-looking) bento grid everywhere else and asked to start converting. Of the two open recommendations from the 2026-10-10 bento audit table — convert to `uniform` or convert to `justified` — this round went with justified for all 8, since that's the layout he'd just confirmed he prefers, and justified's own standing documentation already frames `uniform` as the layout for images that merely "share a common aspect ratio," which undersells what these galleries actually have (mixed photography, device mockups, and slide exports with real ratio variety that justified handles better than either bento or uniform).

**Projects converted (all 8 of the unambiguous, zero-open-question "uniform" rows from the bento audit table):** Global Partnership Campaigns (`visa`, 9 images), Enterprise Integration Campaigns (`microsoft-docusign`, 16), Airline Partnership Experience Design (`lufthansa`, 6), Designing for a Developer Platform (`mongodb-web`, 13), Technical Concept Visualization (`loft`, 4), Translation Transformation eBook (`lilt-ebook`, 9), Culture and Internal Brand Storytelling (`mongodb-internal`, 4), Executive Presentation Systems (`betterup-product-presentations`, 19). 80 images total.

**How:** every gallery block in each file got `"layout": "justified"`; every image in those blocks got real `width`/`height` read directly from the actual WebP files via `ffprobe` (not assumed, not estimated — the same method used for the original `mongodb-the-next-generation-database` and `meta-connect` justified builds), inserted in the same field order those two already established (`image`, `width`, `height`, `alt`, `caption`). Done by script: every image `src` was diffed old vs. new per file and confirmed an exact-set match (same images, same count, nothing lost or duplicated) before any file was written, and all 80 `ffprobe` lookups succeeded — none fell back to an assumed ratio.

Block structure itself was left untouched (still the same number of small gallery blocks per file as before) — `groupGalleries()` in `src/App.jsx` already merges consecutive same-layout untitled blocks into one continuous grid at render time, so this was a pure data change, not a restructuring. Where a video block splits a project's galleries into two separate visual groups (`mongodb-web`), that split is preserved rather than forced together.

**Not touched by this round:**
- The 2 "uniform or justified" / "uniform or split" rows (Dream Big, Frictionless Product Onboarding) — still open, since the brief for those is genuinely either/or, not "justified is obviously right."
- The rows already queued specifically as justified-but-blocked (Security Brand Experiences, Performance Marketing Systems, Event Brand and Experiential, Enterprise Brand Campaigns) — those were held back in the bento-audit pass for independent reasons (content-structure work still pending, or too large/recently-content-corrected to bundle a layout change in without its own dedicated review), not reconsidered here.
- The 2 unpublished drafts and the 2 full-width-restructure candidates — unchanged, same reasoning as the bento audit.

**Verified:** `npm run build` (26 routes, clean) and `npm run test:sites` (13/13) both pass. Playwright, for all 8: zero broken images (`naturalWidth` checked post-scroll), zero `.gallery.layout-bento` remaining, zero console/page errors, correct row/image counts matching source JSON. Spot-checked lightbox keyboard behavior on `mongodb-internal` (focus moves to close button, Arrow-Right navigates, Escape returns focus to the exact tile that opened it — same accessible behavior documented for the original justified prototype) and mobile layout on `betterup-product-presentations` (390px: clean 2-column reflow, no overlap, no horizontal scroll).

**Decided by:** Ayodeji ("start converting," after confirming he prefers the justified grid's look). Which 8 to start with, and the choice of justified over uniform for this batch specifically, was Claude Code's call, staying within the already-vetted, zero-open-question subset of the bento audit table rather than touching anything still gated on content work or further review.

## 2026-10-11 — Real thumbnails for both Experiments, no fabricated artwork

**The gap:** both Experiment cards (added 2026-10-10) had empty `cover` fields and rendered a text-only format-pill placeholder, because neither live project (`no1owns.github.io/ForgeHQ/projects/multistep-form-generator/`, `games.theforgehq.com`) has ever been reachable from this session — both hosts are rejected by the environment's egress proxy (`CONNECT ... 403`, confirmed again this pass via `curl` and `WebFetch`, same restriction documented for `akintilo.com` throughout this engagement). Ayodeji's instruction: get real screenshots, not generic generated artwork or text placeholders, and if a live project can't be reached, search its repository for an existing screenshot/social-preview image before giving up.

**Multistep Form Generator — ran the real source locally.** `no1owns/ForgeHQ` was already an accessible repo (read access; shallow-cloned to inspect). `projects/multistep-form-generator/` is a zero-dependency, zero-build static site (`vercel.json`: `buildCommand: null, outputDirectory: "."`) — its `index.html`/`css/styles.css`/`js/app.js` **is** byte-for-byte what's deployed at the live URL. Served it locally (`python3 -m http.server`) and screenshotted it with Playwright at 1600×900/@2x: clicked the app's own "Job Application" template chip to populate a realistic 3-step form (Personal Info / Experience / Documents) rather than capturing the empty first-run state, showing the builder panel's step list alongside the live preview panel's actual rendered form with its step-dot progress indicator. This is the genuine working tool, not a mockup — running its real, unmodified source locally sidesteps the network block without fabricating anything. Resized to 1280×720 (already exactly 16:9, no crop needed) and encoded to WebP (quality 82, 23 KB).

**Stephen King's Universe — used the project's own existing social-preview image.** Found `projects/games/dark-universe/` in the same repo (title "The Dark Universe | Game Portal" — matches `web-portfolio`'s "The Dark Universe" Lab card from the earlier sourcing pass). This one also runs standalone with no external dependencies, so it was rendered locally too — but the live-rendered portal page turned out to be a weak thumbnail candidate: the "Featured Game" card and all 6 game tiles use plain emoji (🤡, 🏨, 🎄, 🔒) as placeholder art, not real imagery, since the games themselves are mostly "coming soon." The repo's `img/og-image.png` (1536×1024, already wired as the page's own `<meta property="og:image">` — i.e., already the project's hand-picked representative image for exactly this purpose) is a genuine, purpose-made key-art poster: Pennywise, an axe-wielding silhouette against a full moon, two haunted houses, a "Welcome to Derry" sign, a period car, a St. Bernard, and the title "KING'S NIGHTMARE" (an internal/alternate title for the same Stephen-King-multiverse concept). This is the strongest available real asset and squarely matches the brief's own fallback instruction ("search its repository for an existing screenshot or social-preview image") — nothing here was generated or composited by Claude Code. Cropped center-weighted from 1536×1024 to 1280×720: at `fit:cover` scale, only ~66px is lost off the top and bottom each (birds/sky, a sliver of the car's lower edge) — confirmed by rendering the crop before accepting it that every figure and the full title stay fully visible. No `coverPosition` override was needed; `center` was enough both times. Encoded to WebP (quality 78, 149 KB).

**Title correction applied while here:** "Stephen King's Universe" now uses a typographic apostrophe (’) consistently in `title` and the new `coverAlt`, per Ayodeji's direct note.

**Accessibility correction made alongside this:** the cover `<img>` previously rendered with `alt=""` inside an `aria-hidden="true"` wrapper — fine when the tile held no real image, wrong now that it holds actual informative artwork. The wrapper's `aria-hidden` now applies only to the decorative format-pill placeholder (the no-cover case); a real cover image gets its `coverAlt` (or `e.title` as a fallback) as genuine alt text, reachable by assistive tech. A `coverPosition` field (center/top/bottom/left/right) was added to the experiment schema and the CMS (`admin/editor.js`) for future focal-point control, matching the field the project pages already have — unused by either current experiment since the default center crop works for both.

**Thumbnail aspect ratio changed from 2.4 (very wide) to 16:9** per direct instruction, so real screenshots/key art compose naturally instead of being squeezed into an unusually wide banner shape. `object-fit: cover` is used for both, confirmed safe only after checking the actual crop math for each image.

**Verified:** `npm run build` (26 routes, clean) and `npm run test:sites` (13/13) both pass; Playwright confirms both images load (`naturalWidth` > 0, zero failed requests), both cards render at identical height (603px at 1440px width — CSS grid's default `align-items: stretch` handles this with no extra rule needed), correct alt text is present and distinct per image, both external "Visit live project" links are unchanged and intact, and the phone layout (390px) stacks both thumbnails full-width with no horizontal scroll.

**Decided by:** Ayodeji, directly, including the exact `cover`/`coverAlt` values to use, the 16:9 aspect-ratio change, and the typographic-apostrophe correction. The choice of which real asset to use for each (running the form generator's own source locally; using the dark-universe repo's existing og-image over its own live-rendered emoji-placeholder portal) was made by Claude Code, within the brief's explicit "search the repo for an existing screenshot" fallback and its "do not publish a fabricated thumbnail" constraint.

## 2026-10-10 — Bento rewritten as a deterministic CSS grid; replaced runtime measurement entirely

**What was wrong:** `BentoGallery` measured every figure's rendered pixel height (`getBoundingClientRect`), converted that to a `grid-row-end` span, re-ran on every image `load`/`error` event and container resize (`ResizeObserver`, `requestAnimationFrame`). This had already produced one real race-condition bug this engagement fixed on 2026-10-09 (non-deterministic page heights, figures stuck collapsed) — and kept causing desktop alignment problems afterward. Ayodeji's instruction: stop patching the measurement, replace it outright.

**What changed:** `BentoGallery` (`src/App.jsx`) now computes nothing at render time. Every tile's size comes from a `size` value mapped to one of five fixed shapes — `square`, `landscape`, `portrait`, `feature`, `wide` — each with a constant `grid-column`/`grid-row` span in `.gallery.layout-bento` (`src/styles.css`, mirrored in `public/preview.css`): a 12-column grid, `grid-auto-rows: 24px`, `gap: 24px`, and per-shape `grid-row: span N` chosen so `N*24 + (N-1)*24` lands on a clean target height (square 408px, landscape 360px, portrait/feature 552px, wide 264px, each verified via Playwright `getBoundingClientRect` at three desktop widths — exact and identical every run, no variance). No `ResizeObserver`, no `getBoundingClientRect`, no `requestAnimationFrame`, no image-load listener, no `naturalWidth`/`naturalHeight`, no dynamically assigned `gridRowEnd`/`gridColumnEnd` — confirmed by a source-scan unit test (`tests/bento.test.mjs`) that fails if any of those are reintroduced.

**Real bug found and fixed during validation, not before:** the first build still collapsed every tile below the initial viewport to **0px height** until its (lazy-loaded) image actually finished loading — a different but equally non-deterministic load-order dependency, caught by building a temporary multi-shape test fixture and checking computed tile heights before vs. after scrolling the page (0px above the fold on first paint for unscrolled galleries, correct heights everywhere once genuinely scrolled past). Root cause: the base `.gallery` rule sets `align-items: start` (needed by the other layouts), which left each bento grid item sized to its own flex content instead of stretched to fill its `grid-row` span — and that flex content (an `<img>` with `height:100%` inside a `flex:1` button) has no definite height until the image has loaded. Fixed with one explicit rule: `.bento-tile{align-self:stretch}`, which makes every tile fill its grid area unconditionally, independent of image load state. Documented inline in the CSS specifically so it isn't "simplified away" by a future pass — removing it reintroduces the exact class of bug this rewrite exists to eliminate.

**Backward compatibility:** every existing gallery image still uses the old `size` values (`small`/`medium`/`large`/`wide`/`auto` — confirmed by scanning all 18 bento-using project files: 100% of images use `auto`, none has ever had a deliberately-set size). `bentoShapeFor()` (`src/bento.js`, unit-tested) aliases `small→square`, `medium→landscape`, `large→feature`, `wide→wide`, `auto→landscape`, so no project JSON needed to change for the new grid to render correctly. New content authored through the CMS stores the new shape names directly (`admin/editor.js`'s "Bento tile shape" field now lists Square/Landscape/Portrait/Feature/Wide).

**New per-image fields:** `fit` (`contain`, default — never crops; `cover`, only when deliberately set per image) and `position` (anchor point for `cover`). On phone widths (≤560px), `fit`/`position` are force-reset to `contain`/`center` via `!important` regardless of the per-image setting — a one-column stack has no "composition" left to protect, and cropping there would just lose content with nothing gained. Captions render in a reserved flex area below the image, inside the tile's otherwise-fixed height (`.bento-tile{display:flex;flex-direction:column}`, caption `flex:0 0 auto`) — a caption can never change a tile's height, only how much of the tile's fixed height the image portion gets.

**Lightbox added to bento** (it had none before): same `Lightbox` component, same `imageAccessibleName` labeling, same focus-restore-on-close behavior already used by `JustifiedGallery` — not a parallel implementation. Verified via Playwright: Enter on a focused tile opens the lightbox with focus moving to its close button; Escape returns focus to the exact tile that opened it.

**Responsive behavior:** tablet (≤900px) simplifies to a stable 2-column grid — `feature`/`wide` take the full row, everything else is a half-width tile, with its own constant row-spans (not a scaled-down copy of the desktop numbers). Phone (≤560px) is `display:block`, single column, natural image ratio, no spans, no cropping. No `grid-auto-flow: dense` anywhere — tiles always render in DOM/source order; a sparse grid can leave a small gap in a row rather than visually reordering tiles out of source order, which is the deliberate trade-off the brief asked for. Verified at 1600×1000, 1440×900, 1024×768, 768×1024, and 390×844 with a temporary fixture covering mixed shapes, a real 1920×2796 "full landing-page screenshot" image, a real 1920×538 ultra-wide slide image, 3/4/5/10+-image galleries, present and absent captions, and a deliberate `cover` tile alongside `contain` ones — then re-verified against five real published projects (`loft`, `visa`, `betterup-product-presentations`, `event-brand-experiential`, and the 88-image `brand-systems-and-web-performance`) with zero 0-height tiles and zero console errors. The fixture itself was deleted before committing; it never touched the repo's real content.

**Content audit — did not convert any project's layout, on purpose:** every one of the 18 bento-using projects (see table below) has been bento by default/inertia, not deliberate per-tile curation (that `size: "auto"` finding above). Per the standing project policy (`site/AGENTS.md`, this log, `ROADMAP.md` — repeated: *"pending Ayodeji's review before wider rollout"*), a change to which layout a live, published project renders with is a visible design decision that gets surfaced for approval, not applied unilaterally alongside an unrelated engineering fix. So: the component fix benefits all 18 immediately, regardless of which layout they end up on, and no project's `layout` field was changed this pass. The recommendation table below is new content from this audit; 8 of the 18 (the "uniform" rows) have an unambiguous, stable recommendation with no open content question and are a one-line `layout` field change each whenever Ayodeji wants them applied.

| # | Project | Images | Current layout | Recommended | Reason |
|---|---|---|---|---|---|
| 1 | Security Brand Experiences (`brand-systems-and-web-performance`) | 88 | bento | justified | Already the standing justified-prototype target; too large and too recently content-corrected (three passes fixing AppOmni/Secureframe attribution) to bundle a layout change in here too |
| 2 | Performance Marketing Systems (`tripactions`) | 18 | bento | justified | Queued as "later batch" in the 2026-09-20 audit |
| 3 | Event Brand and Experiential (`event-brand-experiential`) | 42 | bento | justified | Blocked on the still-pending 4-section labeling content pass (separate `ROADMAP.md` item) — a layout change before that lands would need redoing |
| 4 | Enterprise Brand Campaigns (`docusign-enterprise-campaign`) | 14 | bento | justified | Queued as "later" in the 2026-09-20 audit |
| 5 | Global Rebrand Launch Experience (`dream-big`) | 9 | bento | uniform **or** justified | Prior audit left this genuinely open between the two — needs Ayodeji's pick, not a guess |
| 6 | Brand Illustration System (`linx-security`) | 16 | bento | TBD | Unpublished draft; `[CONFIRM: ...]` placeholders still in the content itself |
| 7 | Global Partnership Campaigns (`visa`) | 9 | bento | **uniform** | Images already share a common ratio; stable "Ready" recommendation, no open question |
| 8 | Enterprise Integration Campaigns (`microsoft-docusign`) | 16 | bento | **uniform** | Same as row 7 |
| 9 | Airline Partnership Experience Design (`lufthansa`) | 6 | bento | **uniform** | Same as row 7 |
| 10 | Frictionless Product Onboarding (`tripactions-visual-product-ux`) | 16 | bento | uniform **or** split | Prior audit left this open — needs Ayodeji's pick |
| 11 | Designing for a Developer Platform (`mongodb-web`) | 13 | bento | **uniform** | Same as row 7 |
| 12 | Innovation Without Limits (`mongodb-for-giant-ideas-video`) | 20 | bento | full-width (video-led) | The video is the lead element; converting the gallery means restructuring images into individual `image` blocks — a bigger content-structure change than a `layout` flip |
| 13 | Technical Concept Visualization (`loft`) | 4 | bento | **uniform** | Same as row 7 |
| 14 | Translation Transformation eBook (`lilt-ebook`) | 9 | bento | **uniform** | Same as row 7 |
| 15 | Culture and Internal Brand Storytelling (`mongodb-internal`) | 4 | bento | **uniform** | Same as row 7 |
| 16 | Company Values Launch Campaign (`mongodb-beliefs-storyboard`) | 16 | bento | TBD | Unpublished draft; `[CONFIRM: ...]` placeholder still in the content itself |
| 17 | Executive Presentation Systems (`betterup-product-presentations`) | 19 | bento | **uniform** | Images are uniform 16:9-ish ratios already noted in the 2026-09-20 audit |
| 18 | Launch Marketing for Lyft Business (`lyft`) | 1 | bento | full-width | Single image; same structural-change caveat as row 12 |

**Decided by:** Ayodeji, directly, including the explicit "do not patch the measurement logic again — replace it" instruction and the five-shape vocabulary (square/landscape/portrait/feature/wide). The content-audit recommendations and the decision not to apply any of them unilaterally this pass were made by Claude Code, consistent with this log's standing pattern of surfacing visible design changes for approval rather than applying them alongside an engineering fix.

## 2026-10-10 — Four-part batch: Experience nav, curated Selected Work, expand/collapse signature interaction, Experiments section

**1. Resume → Experience.** Nav label changed from "Resume" to "Experience"; the route stays `/resume` (no redirect needed — the document `<title>` for that route was already "Experience," set back on 2026-09-?? when the page itself was written, so this just brings the nav label in line with wording that already existed everywhere else on the route).

**2. Selected Work is now curated, not "every published project."** The homepage grid defaults to the 8 projects Ayodeji named directly: Security Brand Experiences, Meta Connect 2025 Developer Keynote, Performance Marketing Systems, Event Brand and Experiential, Enterprise Brand Campaigns, Global Rebrand Launch Experience, Modern UX for a Leading Developer Platform, and Frictionless Product Onboarding. Used the existing (previously unused in `App.jsx`) `featured` field as the source of truth, per instruction — no new field invented. Two JSON edits: `tripactions-visual-product-ux.json` (`featured: false → true`, for Frictionless Product Onboarding) and `linx-security.json` (`featured: true → false` — it isn't one of the 8, and it's an unpublished draft besides, so leaving it featured was stale/misleading for whoever edits it next). The other 6 of the 8 were already `featured: true` from how the field happened to be seeded. Each project's existing `order` value already put the 8 in exactly the sequence requested (Security Brand Experiences first, Meta Connect second, ...) once filtered to `featured` — confirmed by listing the filtered set before writing any CSS/JSX, so no `order` values needed to change to satisfy "preserve current ordering."

**3. Signature interaction: expand/collapse, not another passive scroll effect.** Added one control below the curated grid — "View all work" → "Show selected work" once expanded — implemented as a real `<button>` (`aria-expanded`, `aria-controls="work-grid"`), not a link or `<details>`. Toggling reveals the rest of the current category's published projects in place, preserving sort order (the hidden projects reappear at their natural position, not appended at the end). The category filter and the expand state are independent `useState` values with no effect resetting one from the other, so switching filters never collapses an expanded view or vice versa — satisfies "prefer preserving the user's current expanded or collapsed choice" with no extra code, just not coupling the two states.

Transition: prefers the View Transitions API when `document.startViewTransition` exists — each card gets a stable `view-transition-name` (`card-<slug>`) so the browser morphs position/size itself; falls back to a dependency-free FLIP animation (`Element.animate()`, position/scale delta measured before/after) when it doesn't. Both are skipped under `prefers-reduced-motion: reduce` (verified: 0 `document.getAnimations()` entries fire when toggling under reduced motion, not just "animations are shorter"). Focus is kept on the toggle button explicitly after every toggle (verified via Playwright: `document.activeElement` stays the button across the transition). Zero-result edge case: three of the four category filters (Partnerships, Communications; Technical Storytelling has only 1) have few or no `featured` projects, so collapsing while one of those filters is active can show an empty grid — handled with a plain-text hint ("No featured picks in this category yet — view all work to see everything.") rather than leaving a silent blank area, and the button itself stays visible and functional regardless of how many cards are currently shown.

**No-JS fallback, reasoned through rather than assumed:** this site is fully client-rendered (`createRoot`, not `hydrateRoot` — see `site/AGENTS.md` history) and statically hosted, so a true no-JS visitor only ever sees the prerendered HTML for the route they land on, with zero interactivity (this is already true of the existing category filter buttons and the mobile menu toggle — neither has a no-JS fallback today either). A query-string-driven fallback was considered (a real `<form method="get">` submit button that would work with zero JS) and rejected: static GitHub Pages hosting returns the same prerendered `index.html` for `/?view=all` as for `/`, so it would look functional but silently do nothing for a real no-JS visitor — worse than not pretending to support it. The actual reachability guarantee for every published project without JS already exists independently of this feature: every project page's "Next project" link cycles through the *entire* published project list (`Project()` in `App.jsx`, pre-existing), so following that chain from any of the 8 featured cards reaches every project with plain anchor navigation. Noted here explicitly so it isn't mistaken for an oversight.

**4. Experiments section — a new, separate content type.** Named "Experiments" per direct instruction (not "Lab"), placed after Selected Work and before the footer, `id="experiments"` on the heading for future direct linking. Not added to the main nav this batch, per instruction (still 4 items: Work, About, Experience, Contact).

Content model lives in `site/content/experiments/*.json` (new folder, loaded the same way as `content/projects/*.json` via `import.meta.glob`, filtered to `published`, sorted by `order`) — deliberately not folded into the projects collection, so client/employment case studies and personal experiments never compete in the same list or the same curation logic. Fields: `slug`, `title`, `published`, `order`, `summary`, `overview`, `format`, `cover` (optional), `coverAlt` (optional), `liveUrl` (optional), `sourceUrl` (optional), `gallery` (optional, reuses the existing image-block shape). Wired into `admin/editor.js` as its own Decap collection (`experiments`) with a preview template, so it's editable through the same CMS workflow as projects — not hardcoded only in the homepage component.

**Sourcing, per instruction to inspect `web-portfolio` first rather than invent anything:** both named experiments (Multistep Form Generator, Stephen King's Universe) exist in `web-portfolio/portfolio.html`'s "The Lab" section, as "Form Studio" and "The Dark Universe" respectively. Both are marked `data-status="live"` with working URLs, so both had enough verified content to publish:
- **Multistep Form Generator**: type "Web Tool," description "Standalone web tool for generating structured, styled multistep forms fast" (used verbatim as both summary and overview — there was no second sentence of verified detail to split out, so duplicating rather than padding), live URL `https://no1owns.github.io/ForgeHQ/projects/multistep-form-generator/`.
- **Stephen King's Universe**: type "Browser Game Portal," description "A growing portal of interactive horror RPGs set in the Stephen King universe. One game live, five in development — branching narrative, turn-based combat, and an expanding universe roadmap" (split: first sentence as `summary`, full text as `overview` — both sentences were already verified text, nothing added), live URL `https://games.theforgehq.com`.

**What's missing, stated plainly:** neither card in the source has a real screenshot — `web-portfolio` renders both as a FontAwesome icon over a CSS gradient placeholder (`lab-placeholder`), not a photo of the actual tool. No cover image exists to migrate for either one. Rather than fabricate a screenshot (expressly against this project's content policy) or block publishing both genuinely live, working tools over a missing thumbnail, `cover`/`coverAlt` were left blank and `ExperimentCard` renders a plain muted placeholder tile (gradient background + a text pill naming the format) when `cover` is empty — an honest, composition-based placeholder, not an invented image. No `sourceUrl` was set for either (no repository was identified for either tool in this session's repo scope — `no1owns/ForgeHQ`, which hosts the Form Studio build, was not in scope to inspect this session). **Open item for Ayodeji:** real cover screenshots (and source repo links, if he wants them) for these two, plus whether any of the other in-development/coming-soon Lab cards in `web-portfolio` should become additional (likely unpublished-until-ready) experiment records later.

**Decided by:** Ayodeji, directly (pasted batch instructions), including the "Experiments" vs. "Lab" naming call ("I recommend 'Experiments' as the public label. It feels more intentional and accessible than 'Lab.'"). Sourcing and no-JS-fallback reasoning worked out by Claude Code per the batch's constraints.

## 2026-10-10 — Last stray asset: the "Introducing Comply AI" GIF

**What was wrong:** of the two unbranded GIFs moved to AppOmni in the previous pass (first-frame-only review couldn't show their content — GIFs were only sampled as a single still), one was actually Secureframe. Extracted multiple frames from each with `ffmpeg` to check: `440fd6e00a8b97ce.gif` opens on an explicit "Introducing Comply AI" title card with the Secureframe "S" logo, then shows the Comply AI remediation flow (CLI/Terraform/CloudFormation). The other, `8aba420cd09b8f16.gif` (a Google-search/Gemini demo with no visible brand mark), stayed under AppOmni — Ayodeji confirmed everything else was correctly placed.

**Fix:** moved `440fd6e00a8b97ce.gif` back to the Secureframe section, next to its sibling Comply AI GIF (`59c122adbc83e0ba.gif`, a second Comply AI remediation demo, already correctly placed). Secureframe: 41 → 42 images. AppOmni: 47 → 46. Verified the same way as both prior passes: exact-set diff on all 88 image srcs and all 9 video files, build, test:sites, and 3 repeated page loads confirming the move and zero BentoGallery stuck-figures.

**Lesson applied:** a GIF's first frame is not its content. Any animated asset needs multiple frames pulled (`ffmpeg -vf select=...`) before it can be classified, not a single static read.

**Decided by:** Ayodeji, directly ("There's a Secureframe asset under AppOmni. It's the ComplyAI animation. Everything else is correctly placed").

## 2026-10-10 — AppOmni/Secureframe fix was incomplete; 24 more AppOmni images found and moved

**What was missed:** the 2026-10-09 fix corrected the two image galleries sitting immediately after each section heading, but left the 39-image block at the very end of the Secureframe section almost untouched — it was "spot-checked" (4-5 images sampled, all genuinely Secureframe) rather than checked image-by-image like the rest of the page. Ayodeji reported AppOmni content was still showing up under Secureframe. He was right: of those 39 images, the **first 24 (not all 39) were AppOmni** — an AppOmni trade-show booth design (explicit "AppOmni" wordmark on literally every booth-wall mockup, swag bag, and tote bag render) followed by a full AppOmni executive keynote deck (explicit "AppOmni Advantage," "AskOmni," slides on AI agents and SaaS security, a presenter on stage). The remaining 15 — confirmed by explicit Secureframe wordmark/logo on each (Sony Pictures and Historic Hotels of America client testimonials, a "100+ Integrations" graphic, several "secureframe" product/compliance graphics) — were already correctly placed.

**Fix:** moved those 24 images into the AppOmni section (appended to its existing 22-image gallery, so AppOmni now has 46 images there; Secureframe's tail dropped from 39 to 15). Verified the same way as the first pass: every image src and video file diffed old vs. new, exact-set match, nothing lost or duplicated.

**Residual uncertainty, stated plainly:** of the 88 images on this page, all but 2-3 carry an explicit wordmark or are unambiguous from context (a client testimonial, a specific product screen). A handful of GIF first-frames and one generic lock icon in the boundary area between the two clusters have no visible brand mark either way — I classified them by which confirmed cluster they sit next to and which color palette they match (AppOmni's content here is uniformly dark-blue/navy; Secureframe's is uniformly light with teal/purple accents), not by a logo I could point to. If anything still looks wrong on a second pass, it's most likely one of those few images, not a repeat of the wholesale swap from before.

**Lesson applied:** "spot-check a large block and extrapolate" is exactly the shortcut that caused this miss. Every image on this page has now actually been viewed and classified individually — not sampled.

**Decided by:** Ayodeji, directly ("There's still some Appomni assets in the Secureframe section").

## 2026-10-09 — Contact page gets a form; mailto-based, not a third-party form backend

**Decision:** added a minimal name/email/message form to `/contact` (`ContactForm` in `src/App.jsx`). On submit it builds a `mailto:ayoakintilo@gmail.com` link (pre-filled subject and body from the entered fields) and navigates to it, handing off to the visitor's own email client — no server, no third-party form-processing service, no network request leaves the browser at submit time.

This wasn't the first approach tried. The initial build used `formsubmit.co` (a zero-signup static-form-to-email service: point a plain `<form action="https://formsubmit.co/...">` at it and it forwards submissions to that address) — a common, well-established pattern for static sites with no backend. That version was reverted after this environment's own safety tooling flagged the build step itself ("Traffic Redirection") because the form posted to a third-party domain and redirected afterward. Rather than work around that signal, switched to the mailto approach, which sidesteps it entirely by never sending data anywhere outside the visitor's own browser/OS.

**Trade-off, for the record:** mailto requires the visitor to have a configured email client and to hit send themselves — it's not a silent server-side delivery. If Ayodeji later wants true silent delivery (message arrives without the visitor's email client opening), a form-backend service (Formspree, FormSubmit, or similar) is the standard way to get that on a static GitHub Pages site, but needs an explicit decision to accept a third-party dependency for it.

**Decided by:** Ayodeji asked for "a minimal form which posts messages to my email"; the mailto-vs-third-party-service choice was made by Claude Code after the first approach was blocked, prioritizing zero external dependencies.

## 2026-10-09 — Fixed a real race condition in `BentoGallery` found while verifying the swap fix

**Finding:** after applying the AppOmni/Secureframe fix below, visual verification kept producing inconsistent results — the same page, reloaded with identical content and no network changes, measured anywhere from ~8,400px to ~32,000px of total height across repeated loads, and some screenshots showed large blank regions with no visible content. Traced it to `BentoGallery` in `src/App.jsx`: it uses a `ResizeObserver` on every gallery image to know when to recompute that figure's `grid-row-end` span. But the same `measure()` function also sets the figure's `grid-column-end` (sizing it by aspect ratio into 4/6/12 grid columns) — and since the image is `width:100%` of its figure, changing the column span changes the image's own rendered width, which re-fires the very `ResizeObserver` watching it, which cancels the pending row-span calculation (`cancelAnimationFrame`) and restarts the whole cycle. With enough images loading in a tight window — this page's galleries run 22, 23, and 39 images — there's a real chance some figures never get past this loop and stay stuck at `grid-row-end: auto`, which (with `grid-auto-rows: 8px` and no explicit span) collapses them to an 8px sliver with their content clipped. Confirmed directly: `figure.style.gridRowEnd === 'auto'` on random subsets of figures across repeated loads of the same page, no two runs identical.

**Fix:** re-measure on each image's own `load`/`error` event instead of a `ResizeObserver` on the image. Those events fire exactly once per image, when its *source* finishes loading — they don't re-fire just because something else resized its rendered box, so the self-triggering loop is gone. The gallery-container `ResizeObserver` (for responsive width changes on window resize) was left as-is; only the per-image observer was the problem. Verified fixed: 5/5 identical runs on `/brand-systems-and-web-performance` (previously non-deterministic), plus spot-checks on `/event-brand-experiential` and `/tripactions` (3/3 identical runs each, zero figures stuck at `auto`).

This is a pre-existing bug in a component most of the site's projects use, not something this pass introduced — it just took a page with this many images in one gallery, loaded enough times while verifying another fix, to reliably surface it. Worth keeping in mind for any future project with a large single-gallery image count.

**Decided by:** found and fixed by Claude Code while verifying the content fix below; not something Ayodeji asked for directly, but blocking honest verification of work he did ask for.

## 2026-10-09 — AppOmni/Secureframe image galleries were swapped; fixed, Secureframe now leads

**Finding:** Ayodeji reported the Security Brand Experiences page had Secureframe and AppOmni work "mixed together" and that the first section said AppOmni when it should say Secureframe. Investigated by viewing every image in both sections individually (not alt text — every image on this page shares the same generic alt text, "Security Brand Experiences project work," so it carries no signal). Confirmed: **all 26 images under the "AppOmni" heading were Secureframe-branded** (Secureframe AI, Risk Management dashboards, the "Welcome back, Chauncey" product screens, the mobile site, ebook covers — explicit wordmark/logo on every one), and **the first 23 images under the "Secureframe" heading were AppOmni-branded** ("Introducing AppOmni," "How AppOmni delivers," plus 3 AppOmni icon illustrations sitting between the Secureframe video blocks further down). The 39-image block at the very end of the Secureframe section was spot-checked and was already correctly placed (explicit Secureframe-logo client testimonials — Sony Pictures, Historic Hotels of America). All 9 videos in both sections were already correctly placed (their filenames/URLs were always company-specific) — only the images had been swapped.

**Fix applied:** Secureframe is now the first section, AppOmni the second — reversing the 2026-09-20 AppOmni-first call below, per Ayodeji's direct instruction. The two image sets were moved to their correct headings, keeping each section's own original pacing structure (same number of images in the big gallery before the first video, same singles between videos, same tail) so only *which* images appear changed, not the rhythm of the page. `company` ("AppOmni / Secureframe" → "Secureframe / AppOmni"), `role` ("Senior Visual Designer / Principal Designer" → "Principal Designer / Senior Visual Designer"), and the overview paragraph's sentence order were also flipped, for the same reason the 2026-09-20 entry below gives for keeping section order and prose order in sync — leaving them AppOmni-first while the sections now lead with Secureframe would just reintroduce that same inconsistency in reverse. Outcomes (the 3 stat tiles) were left in their existing order; they're not prose, and touching verified-metric ordering for a purely cosmetic reason wasn't worth the risk.

Done by script, not by hand, specifically to make the fix checkable: every image `src` and every video `file` path was diffed between the old and new block arrays and confirmed to be an exact-set match (same 88 images, same 9 videos — nothing lost, nothing duplicated) before the file was written.

**Decided by:** Ayodeji, directly.

## 2026-10-09 — Migrated all 19 `work.akintilo.com` videos to local media

**Decision:** Ayodeji asked to migrate "the unblocked videos" — the 19 `work.akintilo.com`-hosted videos flagged in the 2026-09-20 audit as having confirmed-available originals in `web-portfolio/images/` (as distinct from the 4 Adobe Behance iframe embeds, which stay blocked — no source file for those). Went with the "re-compress and commit" option from the three documented in `docs/content-and-asset-inventory.md`, applied to all 19 rather than a hand-picked subset, since Ayodeji's instruction was to migrate the whole unblocked set.

Each video was re-encoded from the `web-portfolio` original: H.264, width capped at 1920px (none of the sources actually exceeded it), `+faststart` for progressive download, and **audio stripped** — every one of these video blocks renders `autoplay muted loop` in `src/App.jsx`'s `Video` component (none sets `playback: "controls"`), so the audio track was always inaudible dead weight, not a user-facing feature being removed. 132 MB of originals compressed to 54 MB. Files were renamed from their source paths (which collided across folders — two different originals were both named `motion-tripactions-hero.mp4`) to distinct, descriptive names in `site/public/media/`, and each project JSON's `file` field was updated from the `work.akintilo.com` URL to the new local path via an exact string replacement (verified zero `work.akintilo.com` references remain, and that each JSON file still parses).

**Verification constraint:** this session's headless Chromium build has no H.264 decoder at all (`video.canPlayType('video/mp4; codecs="avc1..."')` returns `''` universally, independent of which file is tested), so actual `<video>` playback couldn't be confirmed in-browser here. Verified instead via `ffmpeg -i ... -f null -` (full decode pass, zero errors, durations match source) on all 19 files, plus extracted-frame spot checks on 3 of them to confirm the visual content survived re-encoding correctly. H.264/MP4 is the same codec format the originals already used and is supported natively by every real-world browser (Chrome, Safari, Firefox, Edge), so this is a test-environment limitation, not a defect in the migrated files.

**Decided by:** Ayodeji, directly ("Migrate the unblocked videos when you can").

## 2026-10-09 — AppOmni/Secureframe image galleries found swapped; Secureframe to lead instead of AppOmni

**Decision:** prototyped the first pass of scroll-triggered animation — a fade-up reveal on the hero and "Selected work" section, plus a few pixels of parallax drift on project-card cover images — on the homepage only, at Ayodeji's chosen "Minimal" intensity (no per-card stagger, small (≤14px) parallax range). Same rollout pattern as the justified-grid prototype: build on one representative page first, get Ayodeji's review, decide on wider rollout from there — not applied to any project/case-study page yet.

**Implementation constraints that shaped the approach:**
- **Progressive enhancement, not JS-gated content.** The site is SSR-prerendered (`scripts/prerender.mjs`) and that static HTML must stay fully visible without JS running (for no-JS clients and for the pre-hydration paint). `[data-reveal]` elements are only hidden once a `js-enhanced` class is added to their container by a `useEffect` on mount — and elements already in the viewport at mount time are marked `is-visible` immediately, before that class is even added, so there's no hide-then-reveal flash for above-the-fold content.
- **`prefers-reduced-motion: reduce` disables the effect entirely**, not just the transition speed — both hooks (`useReveal`, `useCoverParallax`) check `matchMedia` and skip all DOM/class changes when it matches, verified via Playwright with `reducedMotion: 'reduce'` (confirmed `js-enhanced` is never added and `--parallax` is never set).
- **Parallax doesn't crop or reveal gaps:** `.cover img` is sized to `calc(100% + 32px)` and offset `-16px`, so the ±14px translateY range always stays within the oversized image, inside the existing `overflow:hidden` container — verified visually via screenshots at scroll positions through the grid.

**Verification:** `npm run build` (26 routes prerendered, clean) and `npm run test:sites` (4/4 pass) both still pass; Playwright checks at desktop (1440×900) and mobile (390×844) viewports confirm no console errors, correct opacity/parallax values at load and after scrolling, and full visibility under `prefers-reduced-motion`.

**Decided by:** Ayodeji — chose "Minimal" intensity and the homepage as the first prototype page via two quick questions before any code was written.

## 2026-10-01 — Added Meta Connect 2025 Developer Keynote; media supplied directly by Ayodeji

**Decision:** added a new project, `meta-connect.json` ("Meta Connect 2025 Developer Keynote"), to the Brand Systems collection at order 1 — directly after Security Brand Experiences, pushing TripActions through the Linx Security draft down by one each. Role, overview, and all other fields were specified verbatim by Ayodeji via ChatGPT's brief; no copy was invented. The overview explicitly describes the engagement growing from concept work on one speaker section into leading the design flow for the full keynote (concept, narrative structure, storyboarding, motion direction, deck design, cross-functional production alignment) — this framing was preserved exactly and not reduced to "slide theming." No outcomes/metrics were added, consistent with the no-invented-metrics policy above.

**Media sourcing — a real constraint, handled transparently:** the brief asked for this project to be recreated from `https://akintilo.com/brand-storytelling`, but this session's network egress cannot reach `akintilo.com` (confirmed by a direct fetch attempt, same restriction documented for `www.akintilo.com`/`preview.akintilo.com` in the 2026-09-20 audit). Rather than fabricating placeholder slide images to fill the gap — which would mean inventing visual "work product" for a real client engagement, a line this project will not cross — the gap was raised with Ayodeji directly, who supplied the cover and all 26 gallery images as a ZIP upload. All 27 files were extracted byte-for-byte (no recompression, no re-ordering) into `site/public/media/` and referenced as-is.

**Alt text:** every one of the 27 images was individually viewed and described based only on what's visibly legible on screen — slide headlines, UI text, and on-screen speaker names (e.g., "Kirk Barker," "Michael Abrash," both printed directly on their intro slides) are transcribed, not inferred. No unnamed on-stage figure was identified by guess. Two images (08 and 13) are genuine duplicates in the supplied set — both show the same "Michael Abrash" intro slide — and were preserved as provided rather than silently deduplicated, since the brief's instruction was to preserve the supplied sequence exactly.

**Gallery layout:** built with `layout: "justified"` from creation, across three blocks (images 01–02, 03–08, 09–26) per the brief's grouping. This is the second project on the justified layout (after the `mongodb-the-next-generation-database` prototype) and uses the identical shared `JustifiedGallery`/`Lightbox` components — not a fork. Because this is new content rather than a conversion of an existing bento project, it doesn't conflict with the standing "don't roll justified out further without review" guidance for existing projects; it was explicitly requested as justified in the brief for this new project specifically.

**Verification method, given no browser access to the source page:** real pixel dimensions were read directly from each WebP file (not assumed) — confirmed 1200×675 and 1280×720 for images 01–02, and confirmed (not merely assumed) 1920×1080 for every one of images 03–26.

**Decided by:** Ayodeji, via ChatGPT's brief, with the media-sourcing gap resolved by Ayodeji directly after Claude Code flagged it rather than inventing content.

## 2026-09-20 (correction pass, reviewed with ChatGPT) — Content accuracy policy: no invented metrics, ever

**Decision:** No project page gets a quantified outcome, metric, date, or attribution that hasn't been verified. A project without a verified number stays qualitative — that is a content gap to flag for Ayodeji, never something to fill in to make pages look structurally consistent with each other. This applies retroactively to the earlier claim (in this doc, prior revision) that "only 1 of 19 projects has outcomes" being framed as something to fix — it is not a defect to fix by writing numbers; it's the correct state until real numbers exist.

**Specifically:** the Navan/TripActions projects (`tripactions.json`, `tripactions-visual-product-ux.json`, `lufthansa.json`) remain qualitative unless Ayodeji supplies verified quantitative evidence. The MongoDB Times Square IPO takeover (see next entry) may be described qualitatively, but its associated numbers (34% stock increase, 30% drop-off reduction, 20% cycle-time reduction, all found only in `web-portfolio`) are explicitly excluded until verified.

**Decided by:** Ayodeji, via ChatGPT's review of this branch. Superseded the earlier framing of missing outcomes as a launch blocker — see `ROADMAP.md`.

## 2026-09-20 (correction pass) — MongoDB Times Square IPO takeover: verified, may be included; its metrics are not

**Decision:** the Times Square IPO takeover itself (MongoDB's 2017 NASDAQ listing, marked with a Times Square billboard/event presence) is confirmed against Ayodeji's verified career data and may be added as site content. Use "Times Square IPO takeover" or equivalent verified language.

**Explicitly excluded:** the "stock opened 34% above IPO price," "reduced site drop-off 30%," and "decreased project cycle time 20%" figures that appear in `web-portfolio`'s copy. These were not independently verified this session and must not be carried over without Ayodeji confirming them from a primary source.

**Status:** not yet added to any project file. Where it should live (new section, new project, or a note on an existing MongoDB project) is an open question — see `ROADMAP.md`.

**Decided by:** Ayodeji, via ChatGPT's review.

## 2026-09-20 (correction pass) — "Event Brand and Experiential" stays one project, gets 4 labeled sections

**Decision:** reversing the prior framing of this project as a launch blocker requiring a split-vs-label decision. It stays a single umbrella project for the initial launch. It will get four labeled internal sections — MongoDB events, Navan/TripActions events, DocuSign Momentum, Apollo Summit — each naming the company, the event, Ayodeji's role, and the media available, using the same `sectionHeading` pattern already used in the AppOmni/Secureframe project.

**Why not split into 4 projects:** that was this document's earlier recommendation, based on web-portfolio treating these as separate pages. Ayodeji's direction is to keep one umbrella project and label internally instead — lower content-authoring burden for the initial launch, and consistent with treating web-portfolio's page structure as a secondary source of layout ideas, not a template to copy wholesale.

**Not yet implemented:** the JSON content change (adding 4 `sectionHeading` blocks to `event-brand-experiential.json`) requires knowing which images belong to which section, and no new factual copy is being written without Ayodeji's input on the specifics per section. This is content work for a future batch, tracked in `ROADMAP.md`.

**Decided by:** Ayodeji, via ChatGPT's review. Downgraded from "launch blocker" to "launch improvement."

## 2026-09-20 (correction pass) — Adobe embeds and `work.akintilo.com` videos: risk framing, not automatic action

**Decision:** the 4 remaining Adobe Behance embeds are a launch risk to track, not a blocker — they work today, so they stay exactly as they are unless and until Ayodeji approves a specific replacement. No embed is removed on the mere existence of a local original.

The 19 `work.akintilo.com`-hosted videos (confirmed available locally in `web-portfolio/images/`, ~130 MB total) are a hosting/resilience decision, not a default "copy everything into the repo." Three options are documented in `docs/content-and-asset-inventory.md` (keep external URLs / recompress and commit selected videos / move to external asset hosting) for Ayodeji to choose from. **No video was added to the repository this pass** — the previous revision of this log's sibling docs implied a default recommendation to copy all 19 in, which overstepped; corrected here.

**Decided by:** Ayodeji, via ChatGPT's review.

## 2026-09-20 (correction pass) — Draft projects are deferred content, not launch blockers

**Decision:** `linx-security.json` and `mongodb-beliefs-storyboard.json` remaining unpublished (`published: false`) is a fine end state for launch — they are not required to be finished. Confirmed this pass that neither is linked from anywhere reachable in the app (both `src/App.jsx`'s project list and `scripts/prerender.mjs`'s route generation filter on `p.published`), so there's no dangling-link risk either.

**Decided by:** Ayodeji, via ChatGPT's review. Moved from "Launch blockers" to a new "Deferred content" section in `ROADMAP.md`.

## 2026-09-20 — Default gallery layout is justified, not bento

**Decision:** The default project-gallery layout is an Adobe Portfolio-style **justified photo grid** — same-height rows, widths derived from each image's real aspect ratio, no cropping, manual order preserved. Bento remains available as an opt-in editorial layout for a project where an editor deliberately wants a curated, mixed-size composition; it is never the default.

**Supported gallery modes** (stored per-gallery-block as `layout`): `justified` (default), `full-width`, `split`, `uniform`, `bento` (opt-in only).

**Why:** the current implementation (`BentoGallery` in `src/App.jsx`) defaults every gallery to dense bento packing. That's a legitimate, working layout, but it doesn't match how the Adobe Portfolio site presents mixed-ratio work — Adobe's Photo Grid keeps every image in a row at the same rendered height and lets width follow the image's real proportions, so nothing is cropped and tall images (long landing-page captures, mobile screenshots) shrink in width rather than blowing out the row height. Ayodeji's brief for this migration explicitly calls for that behavior as the default, reserving bento for compositions an editor curates on purpose.

**Decided by:** Ayodeji (via task brief); implemented by Claude Code.

**Status:** Implemented as a prototype on one project only this batch (see below). Not yet rolled out site-wide — see `ROADMAP.md`.

## 2026-09-20 — Representative project for the justified-grid prototype

**Decision:** The justified-grid prototype was built against **`mongodb-the-next-generation-database.json`** ("Modern UX for a Leading Developer Platform").

**Why this project, over the alternatives considered:**

- It has the **widest aspect-ratio spread of any project on the site** — from 0.69 (a full-height desktop page capture, 1920×2796) up to 3.57 (an ultra-wide banner, 1920×538), passing through portrait (0.78–0.86), square-ish (1.09–1.19), standard device frames (1.33–1.68), and wide (1.88–1.91) along the way. That single project exercises nearly every shape the justified-grid math needs to handle well.
- At 18 images it's large enough to be a meaningful test (not a toy case) but small enough to review quickly in one pass — important since this prototype needs Ayodeji's sign-off before the layout goes anywhere else.
- It is a single-company (MongoDB) case study with no section-heading/attribution complexity, so the prototype tests the *layout* question in isolation from the separate, unresolved *content-structure* question raised by the combined AppOmni/Secureframe and "Event Brand and Experiential" projects (see `content-and-asset-inventory.md`). Mixing those two questions in one prototype would have made it harder to review either one cleanly.

**Trade-off acknowledged:** this project's narrowest image (0.69) is a tall *desktop-width* page capture, not a true narrow *mobile-phone* screenshot (~0.46–0.5, like the ones in `event-brand-experiential.json`). The row-height-capping behavior that makes tall images render narrower works identically for both shapes, so the prototype still demonstrates the required behavior, but a true phone-screenshot case hasn't been visually spot-checked yet. **Recommend `event-brand-experiential.json` as the second project to review once its content-structure gap (see inventory doc) is resolved**, specifically because it contains genuine mobile-portrait screenshots (587×1276, 1024×1536).

**Decided by:** Claude Code, per the task brief's instruction to choose and justify one representative project before wider rollout. Pending Ayodeji's review before any other project is converted.

**Implementation approach:** the 10 separate (mostly single-image) `gallery` blocks already present in this project's JSON were tagged `"layout": "justified"` and given real `width`/`height` pixel dimensions (read directly from the WebP/GIF files) rather than measured client-side. `groupGalleries()` in `src/App.jsx` — which already merged consecutive untitled `bento` blocks into one continuous grid — was generalized to merge consecutive blocks of *any* matching layout, so these 10 fragments now render as one 21-image justified grid, the same way they already rendered as one continuous bento grid before. A new `JustifiedGallery` component computes rows client-side from a `ResizeObserver`-tracked container width (falling back to a 1200px assumption for the pre-hydration/prerendered pass, since this app fully client-renders rather than hydrating — see `main.jsx`'s `createRoot`, not `hydrateRoot`). A companion `Lightbox` component (click to open, prev/next, Escape/arrow-key navigation, click-outside-to-close) was adapted from the working vanilla-JS implementation already in `web-portfolio/case-study-nav.js`.

**Verified 2026-09-20** with a headless-Chromium pass (`npm run build` → `vite preview` → Playwright) at 1440×900, 768×1024, and 390×844: rows render at consistent heights, no image is cropped or distorted, the two ultra-wide banner images correctly land together in one shortened row, tall images pack narrower rather than stretching row height, and the lightbox opens on click with working prev/next controls. No console errors at any width. Screenshots delivered alongside this batch.

**Not yet exercised:** the "incomplete final row, left-aligned" code path wasn't visually hit at 1440px width for this specific 21-image set (the last row happened to pack exactly). It was verified separately with a standalone script reproducing the same packing function at additional widths (1600px triggers it cleanly, ending at exactly the target height without stretching). Worth an explicit eyeball check once this rolls out to a project whose image count doesn't happen to divide evenly.

## 2026-09-20 — AppOmni/Secureframe separation: adequate; ordering fixed in the correction pass

**Finding:** `brand-systems-and-web-performance.json` already separates its AppOmni and Secureframe content with two in-page `sectionHeading` blocks, and its `outcomes` array already attributes each metric to the correct company. This satisfies the brief's requirement to keep the two clearly labeled within their shared case study.

**Original inconsistency:** the project's `overview` text and `outcomes` order led with AppOmni, while the body's section order was Secureframe-then-AppOmni (matching employment chronology — Secureframe 2022–2024, AppOmni Dec 2024–present). Initially flagged rather than fixed, pending a decision on intended narrative order.

**Resolved 2026-09-20 (correction pass):** Ayodeji's direction is to lead with AppOmni throughout — it's his current work and the strongest immediate hiring signal — followed by Secureframe. The two `sectionHeading` blocks were reordered (AppOmni first, Secureframe second) to match the overview/outcomes text, which already led with AppOmni and was left as-is. No outcome values, labels, or attributions were changed — only the section order.

## Standing decisions carried over from `site/README.md` (context, not new this batch)

- Content system of record is `site/content/settings.json` + `site/content/projects/*.json`, edited through the Decap-based `/admin/` editor or directly in Git. This is intentionally the same schema the future CMS (Phase 5) will read and write — no second source of truth.
- 19 projects were imported from the existing Adobe portfolio; 17 are published, 2 (`linx-security`, `mongodb-beliefs-storyboard`) are held as drafts pending attribution/content confirmation.
- Media was optimized to WebP for stills; animated GIFs were preserved as-is; some embedded video still depends on external hosts (see `content-and-asset-inventory.md`).
