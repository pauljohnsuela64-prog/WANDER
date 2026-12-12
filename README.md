# WANDER

An independent Philippine travel journal exploring Batanes, Banaue and Siquijor through original stories, licensed landscape photography and optional cinematic motion.

![WANDER home](docs/screenshots/home.png)

## Run locally

Requires Node 24 and npm.

    npm ci
    npm run build
    npm run preview

For tests, run npm run typecheck and npm test. Install a Playwright browser with npx playwright install chromium. WANDER_BROWSER can select an installed Chromium channel.

## Built with

React and TypeScript generate four static HTML documents through Vite. GSAP and ScrollTrigger enhance the readable baseline with image masks, title entrances and parallax. Native links, browser history, keyboard navigation and reduced motion support remain part of the experience.

## Production

Set SITE_URL to the final HTTPS origin before building for production. Without it the output carries noindex and a restrictive robots.txt. The build generates page canonicals, Open Graph tags, a sitemap and a bundle report. Vercel configuration is included. See [release preparation](docs/release.md) for deployment, acceptance and rollback.

## Design and provenance

Warm paper, deep green and Fraunces display typography frame an editorial reading experience. Manrope supplies compact navigation and body text. Photography credits and license links appear on each page. See the [media ledger](docs/phase-01.md#prototype-media-ledger) and [editorial sources](docs/phase-02.md).

## Portfolio

This project demonstrates static React rendering, typed editorial content, accessible progressive enhancement and measured motion. The implementation balances four destination routes with one reusable guide layout and destination-specific visual treatment. [Roadmap](docs/roadmap.md) · [Verification history](docs/progress.md)
