# Production migration: preview.akintilo.com → akintilo.com

Prepared 2026-12-10. **Nothing in this document has been executed.** akintilo.com still
serves Adobe Portfolio and work.akintilo.com still serves the legacy GitHub portfolio. Run
these steps only after Ayodeji approves the final migration.

## Where things stand

| Item | Today | At launch |
|---|---|---|
| New site host | GitHub Pages, `no1owns/akintilo-portfolio`, deployed by `.github/workflows/pages.yml` on every push to `main` | Same |
| New site domain | `preview.akintilo.com` (set in the repo's Pages settings) | `akintilo.com` |
| `site/content/settings.json` `siteUrl` | `https://preview.akintilo.com` | `https://akintilo.com` |
| akintilo.com | Adobe Portfolio | GitHub Pages |
| work.akintilo.com | Legacy GitHub portfolio (`no1owns/web-portfolio`, which has its own `CNAME`) | Redirect to akintilo.com, or retire later |
| Analytics | GTM `GTM-M57JKC34` in `site/index.html` | Same; add akintilo.com to any GTM/GA host filters |

## What `siteUrl` controls (`site/scripts/prerender.mjs`)

- **Canonical and `og:url`.** Every published page gets `<link rel="canonical">` pointing at
  `siteUrl` plus the page path, with a trailing slash (`https://akintilo.com/visa/`). That
  matches how GitHub Pages serves each prerendered folder.
- **Open Graph and Twitter images.** These are absolute URLs built from `siteUrl`.
- **Sitemap.** `dist/client/sitemap.xml` lists every published route: the homepage, About,
  Experience, Contact, Experiments, each project, collection and experiment detail page, and
  the legacy category pages. It leaves out `/reel` (unlisted), `404`, and redirect pages.
- **robots.txt.** `Allow: /`, `Disallow: /admin/` and the sitemap URL. If `siteUrl` is ever
  blank, robots.txt becomes `Disallow: /`, which is a deliberate safety net.
- **Noindex.** `/reel`, `404.html` and every redirect page carry `noindex`.

Changing `siteUrl` is a one-line content change. The next deploy regenerates all of the above.

## Legacy path compatibility

See `docs/legacy-url-map.md`. In short:

- Imported Adobe projects kept their slugs, so `/visa`, `/lyft`, `/dream-big`,
  `/docusign-for-evernote`, `/modern-assurance` and the rest resolve unchanged.
- `site/content/redirects.json` covers moved pages:
  - `/mongodb-brand-campaign-mission-critical` → `/dream-big#for-giant-ideas`
  - `/mongodb-ipo-launch` → `/mongodb-ipo-nasdaq-debut`
  - `/brand-systems-and-web-performance` → Brand Systems filter
- The five legacy category paths open the matching homepage filter.
- **Before launch:** crawl the live Adobe site (or its sitemap) for every path it serves and
  diff that against the new routes plus `redirects.json`. Add a redirect for anything missing.

## Launch steps (in order)

1. **Freeze content** and confirm `main` is green: build, `npm run test:sites`, `npm run audit:media`.
2. **Lower DNS TTLs** for `akintilo.com` and `www.akintilo.com` to 300 seconds, at least 24 hours ahead.
3. **Record the current DNS records** for `akintilo.com`, `www` and `work`, including any
   Adobe verification TXT records. These are the rollback values.
4. **Update `siteUrl`** to `https://akintilo.com` in `site/content/settings.json`. Merge and let
   Pages deploy. Until DNS moves, canonicals point at a host that still shows Adobe, so do
   steps 4–6 in one session.
5. **Set the custom domain** in the repo's Settings → Pages to `akintilo.com`. GitHub then
   expects the apex to resolve to Pages. Optionally add `site/public/CNAME` containing
   `akintilo.com` so the setting travels with the build.
6. **Change DNS:**
   - Apex `A` records to GitHub Pages (185.199.108.153, 185.199.109.153, 185.199.110.153,
     185.199.111.153), plus `AAAA` records if wanted.
   - `www` `CNAME` to `no1owns.github.io`.
   - Remove the Adobe Portfolio records.
7. **HTTPS.** Wait for GitHub to issue the certificate, then turn on "Enforce HTTPS" in the
   Pages settings.
8. **Verify:**
   - `https://akintilo.com/` and `/visa/` return 200 with canonicals on akintilo.com.
   - `/mongodb-ipo-launch/` forwards.
   - `sitemap.xml` and `robots.txt` show akintilo.com.
   - `http://` and `www.` redirect to `https://akintilo.com`.
   - Social cards load in a link preview.
9. **preview.akintilo.com.** GitHub Pages serves one custom domain per repository, so preview
   stops pointing at this site once the domain changes. Either let it lapse, point it at a
   separate preview build, or CNAME it to akintilo.com.
10. **Search Console.** Add or verify the akintilo.com property, submit the new sitemap, and
    use URL inspection on a few key pages.
11. **work.akintilo.com.** Leave it serving until Ayodeji decides to retire it. When retired,
    point it at akintilo.com, for example with a redirect page in `web-portfolio`.

## Rollback

1. Restore the DNS records saved in step 3. Adobe Portfolio serves again once the low TTL expires.
2. Remove the custom domain from the repo's Pages settings, or set it back to `preview.akintilo.com`.
3. Set `siteUrl` back to `https://preview.akintilo.com` and redeploy, so canonicals stop
   claiming akintilo.com.

Adobe Portfolio stays intact throughout. Nothing in this repository changes or deletes it,
so rollback is only a DNS and settings change.
