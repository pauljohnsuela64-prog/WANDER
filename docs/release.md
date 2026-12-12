# WANDER v1.0.0 release preparation

Release candidate prepared locally. Production origin, cross-browser acceptance and deployment approval are open.

## Deploy after approval

Use a personal non-commercial Vercel Hobby project, subject to the current plan terms and quotas. Import this repository, select Node 24, install with npm ci, build with npm run build and publish dist. Set SITE_URL to the chosen production HTTPS origin. Use the supplied vercel.json and inspect a preview before promoting production. Keep preview indexing disabled by building previews without SITE_URL. Confirm the project environment scope before deployment.

[Hobby terms and limits](https://vercel.com/docs/plans/hobby) · [Configuration](https://vercel.com/docs/project-configuration)

## Live verification after approval

Open all four URLs directly over HTTPS. Refresh each, use Back and Forward and follow all destination links. Inspect canonical, OG image and sitemap URLs against the final origin. Request favicon.png, og.jpg, robots.txt and sitemap.xml. Confirm a missing path returns 404, hashed assets receive immutable caching, and reduced motion and JavaScript-disabled browsing work. Repeat cold mobile measurements on the actual host.

## Rollback

Record the previous healthy production deployment URL before promotion. In the Vercel deployment dashboard use Instant Rollback to restore the previous production deployment, then recheck all routes and metadata. For the first deployment, remove its domain assignment if rollback has no previous target. Keep the local source and deployment identifiers available for diagnosis. [Vercel rollback](https://vercel.com/docs/instant-rollback)

## Manual release acceptance

Complete the Phase 03 motion checklist, keyboard and screen-reader checks, 200% and 400% zoom, and physical iOS/Android touch checks. Check Safari and Firefox alongside Chromium. Review all source and image license links. Confirm the social image, favicon and portfolio screenshot match the design. Inspect a Vercel preview before approving production.

## Attribution audit

Three existing photo records retain creator, source, license, date, conversion notes and page attribution in the Phase 01 ledger. Fraunces and Manrope OFL notices ship in public/licenses. GSAP 3.15.1 declares its standard no-charge license in package metadata. The favicon and social card are original typographic compositions using system Georgia. React, React DOM, TypeScript and Vite retain their installed package notices. A final human review of photo rights and cultural context is part of release acceptance.

## Exceptions

Native Git Bash was attempted again but returned no helper output. Its smoke test remains unverified. Firefox and WebKit executables were absent in the local Playwright installation. Their browser checks and physical devices remain open. The final production origin is required for indexable output and absolute social URLs.
