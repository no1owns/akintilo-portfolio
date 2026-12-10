# Legacy URL map

How addresses from the legacy portfolios resolve on the new site. Use this during the
production migration, when akintilo.com moves from Adobe Portfolio to this site.

## How it works

- **Same slug, same page.** Most Adobe Portfolio projects were imported with their original
  slugs (see `README.md`), so `/visa`, `/lyft`, `/dream-big` and the rest keep working with
  no redirect.
- **Moved or merged pages.** `site/content/redirects.json` lists old paths whose content now
  lives elsewhere. `site/scripts/prerender.mjs` builds each one as a small static page
  (`noindex`, a canonical link to the successor, `meta refresh` and `location.replace`).
  The build fails if a redirect collides with a published page. Redirect pages are left out
  of the sitemap.
- **Category paths.** Five legacy category paths are real pages that open the homepage
  filter (`src/App.jsx`, `aliasCategories`; prerendered in `scripts/prerender.mjs`).

## Map

| Legacy path | Resolves to | How |
|---|---|---|
| `/docusign-for-evernote` | `/docusign-for-evernote` | Same slug (restored 2026-12) |
| `/modern-assurance` | `/modern-assurance` | Same slug (restored 2026-12) |
| `/mongodb-brand-campaign-mission-critical` | `/dream-big#for-giant-ideas` | Redirect. Mission Critical became part of the Giant Ideas campaign; no separate page. |
| `/mongodb-ipo-launch` | `/mongodb-ipo-nasdaq-debut` | Redirect |
| `/brand-systems-and-web-performance` | `/?category=Brand%20Systems#work` | Redirect (shared Security Brand page, sunset 2026-12) |
| `/brand-storytelling` | Homepage, Brand Systems filter | Category page |
| `/partnership-campaigns` | Homepage, Partnerships filter | Category page |
| `/technical-storytelling` | Homepage, Technical Storytelling filter | Category page |
| `/communications` | Homepage, Communications filter | Category page |
| `/events-and-environments` | Homepage, Events and Environments filter | Category page |

To add a mapping, add an entry to `site/content/redirects.json` with `from` (the old slug),
`to` (a site path, optionally with a `#section` anchor) and `label` (the link text on the
fallback page). A section anchor comes from a block's `anchor` field.
