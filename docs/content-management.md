# Portfolio content management

Updated 2026-12-10. This is the living editorial workflow, not a historical inventory. Current schema lives in site/content, site/admin/editor.js, site/src/App.jsx and site/src/taxonomy.js.

## Choose the right content type

| Type | Location | When to use |
| --- | --- | --- |
| Project | site/content/projects/<slug>.json | A coherent client or employment case study |
| Company collection | site/content/collections/<slug>.json | Connect multiple related projects and limited additional work |
| Experiment | site/content/experiments/<slug>.json | Independent tool, prototype, game or creative workflow |
| Recommendations | site/content/recommendations.json | Verified, attributed testimonials with appropriate permission |
| Reel | site/content/reel.json | Curated shareable motion work |
| Redirect | site/content/redirects.json | Preserve a moved or retired path |

Use stable lowercase hyphenated slugs. Never repurpose a live slug for unrelated content. Check for route collisions with projects, collections, experiments, redirects and reserved pages.

## Add or revise a project

1. Establish the creative purpose, audience, actual role, company, and approved source material. Verify facts against career records or Ayo's correction; omit unverified outcomes. Do not publish permission-sensitive work until approved.
2. Start from a similar current JSON record. Set slug, title, company, companyFolder, category, summary, overview, order, published and featured deliberately. Add role/period only if established. Use local cover, coverAlt and real dimensions; cardImage is optional for a better crop.
3. Curate blocks around narrative, not asset volume. Use the existing block types supported by App.jsx and the CMS. Justified galleries preserve proportions by default; intentional editorial layout, guide viewers, comparisons and presentation blocks are available where useful. Keep interview viewing scroll-first, with optional expanded presentation.
4. Assign a collection if relevant and update that collection's linkedProjects. Set relatedSlugs to useful published projects. Confirm the new project is reachable through the intended filters and All Work. Featured is a deliberate editorial choice, not automatic.
5. Check the old path and any inbound links. Add a redirect only when needed, using the current schema and legacy-url-map.
6. Run the verification steps below. Record unresolved attribution or permissions without exposing private information in the public repository.

## Capability taxonomy

Source of truth: site/src/taxonomy.js. Current primary categories: Brand Systems; Campaigns and Partnerships; Web and Digital Experiences; Presentations and Storytelling; Events and Environments; Creative Tools and AI.

Use one primary category and optional capabilities for additional filters. Keep the CMS category choices and legacy aliases synchronized with taxonomy changes. Do not use older names merely because a historical audit used them.

## Add or update a collection

Use the current company collection records as examples. Set company, companyFolder, slug, scope, order, published and verified role/tenure. Use linkedProjects in deliberate order and make each child project's collection field consistent. Additional work is for meaningful creative that does not need a standalone page. Avoid repeating full case studies in a company overview.

## Add an experiment from a URL

When Ayo shares a URL, inspect the actual tool and source repository if available. Verify what works, what is a prototype and what is conceptual. Capture a representative screenshot or use supplied original artwork. Use site/public/media/lab/<slug>/.

Required editorial fields: slug, title, published, order, summary (one sentence), overview (longer explanation), format, status, cover and coverAlt where available. Status values supported by the CMS are Live tool, Prototype and Concept. Do not publish speculative placeholders. Optional fields: coverPosition, detailUrl, liveUrl, sourceUrl, gallery.

A detailUrl is an exact root-relative path such as /creative-brief-generator with no trailing slash, query or fragment; it creates a prerendered page. Use it for a meaningful explanation or gallery, not automatically for every tool. liveUrl/sourceUrl are absolute HTTP(S) URLs. The card opens detail first, otherwise live, otherwise source. External actions open in a new tab; a detail page can retain a separate live/source action. No destination means no link. Keep gallery dimensions and alt text accurate. Check every destination signed out where possible.

Example structure (illustrative, not a real publishable record):

```json
{
  "slug": "example-tool",
  "title": "Example Tool",
  "published": false,
  "order": 20,
  "summary": "One accurate sentence about what the tool does.",
  "overview": "Explain the actual purpose, design decisions and verified capabilities.",
  "format": "Web Tool",
  "status": "Prototype",
  "cover": "",
  "coverAlt": "",
  "liveUrl": "",
  "sourceUrl": "",
  "gallery": []
}
```

## Standing editorial decisions

Transcarent displays Creative Director and identifies Pinwheel; proposed work must not be called shipped or approved, and publication permission is independent. Mission Critical is part of Giant Ideas; do not duplicate it. Preserve the DocuSign for Evernote and Modern Assurance routes. Use direct, human copy and do not invent metrics or testimonials. Keep experiments distinct from client work.

## Verification and release

- Validate JSON, media paths, real pixel dimensions and alt text; check collection/related references and published destinations.
- From site, run npm run build, npm run test:sites, npm run audit:media. Check generated routes and browser console.
- Review cards and representative case studies at desktop and mobile widths; confirm link destinations, keyboard focus, reduced motion, lightbox and expanded presentation behavior.
- Open a branch and PR, check Actions and preview artifact. main deploys the live site. Do not merge without Ayo's approval.
- Update ROADMAP and decision log only for durable changes or unresolved work. Never mark visual QA complete without rendered evidence.

## Work navigation (2026-12-12)

The homepage uses one Explore work grid with Capability and Company controls. Category labels are presentation-only; keep canonical category values in JSON. Company filters use collection identifiers, with Meta and Other clients for independent work. Selected and All are available in either mode, and filters can be shared via query parameters. Keep /reel/ unlisted while curating Film & Animation separately.

## Film & Animation curation (2026-12-12)

The unlisted /reel/ route retains its URL and presents nine selected pieces, grouped by product films and explainers, campaigns and brand films, and brand animation. Existing source case-study links are exposed where available. Selection is based on existing descriptions and credited contributions, not playback quality; visually review before promotion. The previous 21-entry record remains in Git history and all original media files are retained. Omitted clips can be restored selectively after visual review.

Omitted titles: Inside the Card; Surface, Correlate, Prioritize, Remediate; SOC 2 Trust Service Criteria; Bring It On; Future of Work; Goodbye Expenses, Hello Liquid; Hello, Liquid; TripActions Liquid: Money 20/20 Launch; Connected Network; Visibility & Protection; Introducing Comply AI; Coffee is for Closers.
