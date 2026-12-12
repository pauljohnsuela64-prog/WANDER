# Phase 01 foundation

## Visual identity

WANDER uses warm paper, deep green ink, Fraunces for display typography, and Manrope for navigation and body copy. A split cover gives the panoramic Vayang photograph its own frame and keeps the title and controls legible against paper. On narrow screens the cover and cards stack in document order.

The home page introduces all three places. Batanes is the one destination prototype. Banaue and Siquijor have preview cards while their full stories are scheduled for Phase 02.

## Routes and motion

The build renders React components to HTML, combining Vite's hashed CSS with page-specific markup and metadata. The output is `dist/index.html` and `dist/destinations/batanes/index.html`. A static host needs directory-index support and a root-path deployment. Native anchors handle navigation, history, and hash links. The component tree separates the cover, photographs, cards, and story layout so Phase 03 can enhance those sections individually. Content is visible immediately and Phase 01 ships no browser JavaScript.

Build-time pages make metadata and content available on the first response and preserve deep links on ordinary static hosting. A client-rendered route with a history fallback can also support deep links, but requires a host rewrite to the application shell and a browser runtime to render route content and titles. Cloudflare Pages Free is a candidate for the static output and documents clean HTML routes, 500 monthly builds, and a 25 MiB per-file cap. Confirm host choice and deployed routing in Phase 04. [Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) · [Free plan limits](https://developers.cloudflare.com/pages/platform/limits/)

## Prototype media ledger

Acquired 2026-12-12. Image variants were resized and converted to WebP. The layout crops them in some viewports. The variants retain the licenses listed below. The site displays credits and links to the source and license.

| Local files | Place and source | Creator | License |
| --- | --- | --- | --- |
| `public/media/vayang-*.webp` | [Vayang Rolling Hills, Batanes](https://commons.wikimedia.org/wiki/File:Vayang_Rolling_Hills_-_Batanes.jpg) | Glenn.manalo | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `public/media/batad-*.webp` | [Batad Rice Terraces, Banaue](https://commons.wikimedia.org/wiki/File:Batad_Rice_Terraces_(aerial).jpg) | Bien02 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `public/media/salagdoong-*.webp` | [Salagdoong Beach, Siquijor](https://commons.wikimedia.org/wiki/File:Salagdoong_Beach_01.JPG) | Lawrence Ruiz | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Fraunces and Manrope are self-hosted variable fonts distributed under the SIL Open Font License. Their notices ship from `public/licenses/`. Direct build dependencies and installed versions are pinned in `package.json` and `package-lock.json`.

## Manual acceptance

1. Run `npm ci`, `npm run build`, and `npm run preview` from the repository. Open the printed loopback URL.
2. Check the cover, cards, text wrapping, and image crops at 320, 390, 768, and 1440 CSS px. Check 200% and 400% desktop zoom. Each viewport should fit without horizontal scrolling.
3. Starting on the home page, Tab to **Skip to content** and press Enter. Continue with Tab and Shift+Tab. Confirm a visible focus ring and logical reading order, reach the Batanes story link, and follow it with Enter.
4. Open `/destinations/batanes/` directly, refresh, then use **All destinations**, Back, and Forward. Confirm the correct page title, heading, and destination section. Repeat with JavaScript disabled and reduced motion enabled.
5. With a screen reader, confirm a single main landmark and page heading, named navigation, meaningful image descriptions, and descriptive link names. Compare the narration with the visual reading order.
6. Review credits on both pages. On a 390 CSS px viewport, use a cold mobile performance profile for three runs per page. Record transfer, LCP, and CLS medians and browser/device coverage.

For automated checks run `npm run typecheck` and `npm test`. Install Playwright Chromium with `npx playwright install chromium`, or set `WANDER_BROWSER` to an available Chromium channel such as `msedge`.


On this Windows sandbox, bundled Chromium worked when Playwright reused an explicitly managed preview server. If automatic preview shutdown stalls, run the preview first on port 4173, set `WANDER_REUSE_PREVIEW=1`, then run `npm run test:browser`. Use `WANDER_TEST_PORT` if the preview uses a different port.
