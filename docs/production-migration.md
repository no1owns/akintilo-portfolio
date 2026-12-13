# Production migration: preview.akintilo.com to akintilo.com

## Current status (2026-12-11)

The owner approved the cutover, updated GoDaddy DNS and GitHub Pages custom domain, and reported a successful DNS check and the new portfolio loading on a phone. The owner subsequently confirmed production deployment and working forwarding, including project paths. GoDaddy temporary (302) forwarding for preview.akintilo.com was configured; the owner confirmed path preservation; query-string preservation has not been separately confirmed. Do not claim the migration is fully verified until the checks below pass.

Production uses no1owns/akintilo-portfolio and GitHub Actions on main. The siteUrl setting targets https://akintilo.com. The PR build generates an artifact, not a hosted staging site. No new repository is required for the current transition.

| Host | Intended behavior |
| --- | --- |
| akintilo.com | Primary GitHub Pages portfolio |
| www.akintilo.com | GitHub Pages redirect to apex |
| preview.akintilo.com | GoDaddy temporary 302 forwarding to https://akintilo.com, pending verification |
| work.akintilo.com | Existing legacy GitHub portfolio; unchanged |

## DNS configuration

The owner manages DNS at GoDaddy. Target apex A records: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153. www CNAME points to no1owns.github.io. GoDaddy manages preview forwarding DNS; the observed forwarding A records were 15.197.225.128 and 3.33.251.168. work CNAME points to no1owns.github.io. Preserve unrelated DNS, mail and verification records. Do not modify DNS or Pages settings without owner approval.

## Build and metadata

site/content/settings.json siteUrl controls canonical URLs, og:url, absolute social sharing images, sitemap and robots.txt through scripts/prerender.mjs. GitHub Actions deployment does not require a CNAME file. Keep existing routes and redirects. See legacy-url-map.md for old paths. The final production metadata must use https://akintilo.com, not preview.

## Forge HQ experiments

The owner completed the separate Forge HQ custom-domain migration and enabled HTTPS. The two tools are present in no1owns/ForgeHQ and the owner reported they load on another computer; the owner subsequently confirmed both links worked. Use https://www.theforgehq.com/projects/creative-brief-generator/ and https://www.theforgehq.com/projects/multistep-form-generator/ as live destinations. Keep source repository links and internal portfolio paths unchanged. Verify cross-network access before marking complete.

## Verification checklist

- [x] Production deployment confirmed by owner after PR #72.
- [ ] Apex HTTPS loads new portfolio; www redirects correctly.
- [ ] Canonical and og:url, sitemap.xml and robots.txt reference the apex.
- [ ] Existing published project paths and compatibility redirects resolve; compare old Adobe paths where available.
- [ ] preview HTTPS returns a temporary redirect and preserves case-study paths and query strings (test /visa/, /experiments/, /resume/ and a query parameter). If GoDaddy drops paths, use a path-preserving HTTPS redirect solution instead; do not silently send old deep links to the homepage.
- [x] Both Forge HQ tools confirmed working by owner.
- [ ] Legacy work site remains accessible.
- [ ] Update Search Console, analytics host filters if needed, and resume/profile links.

## Future staging

Keep the temporary redirect while previously distributed resumes and links may still be used. Do not convert it to a permanent redirect or retire it automatically. When the owner approves repurposing preview.akintilo.com, establish independent staging hosting from the same source codebase, disable search indexing, and change forwarding only after staging is ready. Staging may need a separate deployment repository or hosting service. Preserve old case-study paths where possible.

## Rollback

Original Adobe Portfolio DNS values, confirmed from the owner's Adobe settings screenshot on December 11:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 151.101.128.119 |
| A | @ | 151.101.192.119 |
| A | www | 151.101.128.119 |
| A | www | 151.101.192.119 |

Retain the Adobe site and verification TXT records. To roll back with approval: remove conflicting GitHub apex A and www CNAME records, restore the four Adobe A records, remove preview forwarding, restore preview CNAME to no1owns.github.io, set Pages custom domain back to preview.akintilo.com, and revert siteUrl to https://preview.akintilo.com. Verify both hosts and HTTPS. Do not change unrelated DNS. A rollback may require propagation and certificate provisioning.

The original pre-cutover plan remains available in Git history.
