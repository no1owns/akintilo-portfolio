# Ayo Akintilo portfolio

A project-led portfolio for brand, creative direction, digital experiences and experiments. React/Vite, structured JSON content and a static GitHub Pages build.

## Start here

| Document | Purpose |
| --- | --- |
| [site/AGENTS.md](site/AGENTS.md) | Standing development and design instructions |
| [Content management](docs/content-management.md) | Projects, collections, experiments, taxonomy and publishing |
| [Asset management](docs/asset-management.md) | Import, provenance, curation, optimization and replacement |
| [CHANGELOG.md](CHANGELOG.md) | Dated releases, deployment evidence, pending PRs and QA handoff |
| [ROADMAP.md](ROADMAP.md) | Current priorities, followed by historical milestones |
| [Portfolio decisions](docs/portfolio-decisions.md) | Historical decision log, newest first |
| [Launch checklist](docs/launch-checklist.md) | Release and QA acceptance checks |
| [Production migration](docs/production-migration.md) | Domain cutover and rollback plan |
| [Legacy URL map](docs/legacy-url-map.md) | Compatibility routes and source history |

Current code and JSON, plus the owner's latest explicit decisions, take precedence over older audit snapshots. Do not infer current inventory counts from historical reports.

## Run and edit

Requires Node 22 or later.

```sh
cd site
npm ci
npm run dev
```

Open the URL printed by Vite. Visit /admin/ and click Login for the local Decap editor. Local Publish saves files locally; it does not push GitHub or deploy. Direct edits to the same JSON are also supported.

- Site configuration: site/content/settings.json
- Projects: site/content/projects/*.json
- Collections: site/content/collections/*.json
- Experiments: site/content/experiments/*.json
- Testimonials: site/content/recommendations.json
- Reel: site/content/reel.json
- Compatibility redirects: site/content/redirects.json
- Media: site/public/media/

## Build and check

```sh
cd site
npm run build
npm run test:sites
npm run audit:media
```

Static output is site/dist/client. The build prerenders published routes, compatibility pages and a 404, and generates metadata and sitemap from siteUrl. The Sites worker packaging is retained for compatibility. The generated public/preview.css is copied from src/styles.css; do not hand-edit it.

## Deployment

The repository is no1owns/akintilo-portfolio. The configured production URL is https://akintilo.com. On December 11, 2026 the owner moved the custom domain to GitHub Pages and reported successful DNS validation and access on a phone. GoDaddy temporary (302) forwarding from preview.akintilo.com is configured; HTTPS and deep-link preservation require verification. The legacy work.akintilo.com remains unchanged. No portfolio media depends on either legacy host. See the migration record for rollback and future staging.

Pushes to main trigger the live GitHub Pages deployment. Pull requests run a build and tests and attach a downloadable static preview artifact, not a hosted preview. Download and serve that artifact locally to review. Never describe a PR build as a live deployment. Maintain [CHANGELOG.md](CHANGELOG.md) in each user-visible change and reconcile deployment evidence following its update protocol.

GitHub Pages must serve at the domain root. Follow docs/production-migration.md for custom domain, canonical URL, sitemap, HTTPS, legacy paths and rollback. A blank siteUrl intentionally suppresses indexing. Check current settings before release.

Online Decap publishing requires a Decap-compatible GitHub OAuth service: set VITE_CMS_AUTH_URL to its HTTPS origin in the hosting build environment. The service must expose /auth and complete GitHub authentication. Keep secrets server-side. Without it, /admin/ displays setup instructions.

## Content safeguards

Do not rerun initial migration scripts over edited content. Drafts are not private: repository and bundled content may still be accessible. Never commit confidential artwork or personal data. No invented outcomes or attribution. See the content and asset guides for routine changes.
