# WANDER Phase 00 research

Reviewed 12 December 2026. Proposed choices for Phase 01 approval. Findings come from publisher pages and primary technical documentation. The travel review covers page content and discovery patterns. Motion values below are design hypotheses for a later browser prototype.

## Travel precedents and WANDER direction

| Reference | Observed pattern | WANDER application |
| --- | --- | --- |
| [Six Senses resort directory](https://www.sixsenses.com/en/hotels-resorts/) | Geographic grouping gives a premium resort portfolio an explicit browse path. | Give all three places visible anchor or page links and a persistent Explore entry in the navigation. |
| [Japan National Tourism Organization destinations](https://www.japan.travel/en/destinations/) | Short region stories pair place names with a distinctive reason to explore. | Lead each WANDER story with one original editorial line and one accurately captioned photograph. |
| [Visit Faroe Islands sightseeing](https://visitfaroeislands.com/en/see-do/activities/sights-attractions/sightseeing-in-the-faroe-islands) | Landscape inspiration is paired with identifiable sights and practical visitor context. | Follow each opening image with named places, local context, and dated links to primary visitor information. |

Use an original editorial system with large still photography, generous margins, and a display serif paired with a readable body face. Trial coast and wind for Batanes, terraces and agricultural stewardship for Banaue, and a coast-to-inland sequence for Siquijor. Name places and contextualize local practices. UNESCO identifies the Batad and Bangaan clusters in Banaue as part of its five-cluster inscription. Siquijor's official destination page provides a starting point for place and access context. Recheck access details before publication. [UNESCO inscription](https://whc.unesco.org/en/list/722) · [Love Philippines Siquijor](https://philippines.travel/destinations/siquijor)

## Motion hypotheses

Keep native document scrolling and publish readable, fully visible content as the baseline. Opt into motion after setup. Respect live reduced-motion preference changes. Use a scoped React animation lifecycle so navigation and remounting clean up timelines and scroll listeners. Trial transform and opacity effects first and profile anything with substantial paint cost. [GSAP React integration](https://gsap.com/resources/React/) · [GSAP media queries](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) · [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) · [web.dev animation performance](https://web.dev/articles/animations-guide)

| Effect | Proposed treatment | Accessible behavior |
| --- | --- | --- |
| Cinematic image reveal | One 650–850 ms opening shot with a translated mask inside a fixed frame. Keep the hero image request eager and the image visibly useful while the effect initializes. | Show the final frame immediately for reduced motion or failed motion setup. |
| Animated typography | A one-time, 300–500 ms heading entrance. Start by animating the heading or phrase as a whole. | Keep the real heading in reading order with its accessible name intact. Show it immediately in reduced motion. |
| Parallax | Small transform offsets on decorative layers in wide layouts. Keep important content in ordinary document flow. | Use static art on narrow screens and in reduced motion. |
| Horizontal scrolling | Give the three destination cards a native overflow row with optional CSS scroll snap on suitable widths. Explore one desktop-only ScrollTrigger experiment if it passes interaction checks. | Provide named previous and next buttons where overflow exists. Keep tab order aligned with visual order and focused cards in view. Stack cards on narrow and reduced-motion layouts. |
| Page transitions | Trial a 120–220 ms fade for normal route navigation. Feature-detect native View Transition support and retain direct navigation. | Move focus appropriately after a deliberate route change, update the title, and test Back/Forward and scroll restoration. Use instant transitions in reduced motion. |
| Micro-interactions | Use short CSS transitions for pressed, hover, and focus-visible states. | Keep visible focus indicators and text labels. Confirm interaction feedback on touch and keyboard and retain static state cues. |

ScrollTrigger ties timelines to scroll progress and supports pinning. A pin or scrub is an enhancement with a higher test cost. Test short viewports, browser zoom, resizing, keyboard focus, mobile inertia, and cleanup during navigation. Adopt a pinned sequence only if its content remains easy to reach. Native View Transitions are optional, and a route must work on browsers without support. [ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)

## Stack evaluation

| Tool | Proposed role | Tradeoff and check |
| --- | --- | --- |
| [React](https://react.dev/learn/typescript) | Use reusable destination and media components with shared layouts. | Browser rendering adds runtime cost. Test direct entry and settle the static route strategy before building navigation. |
| [TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) | Describe destination records and require image metadata and credits through shared types. | Types catch many mismatches before execution. Validate source data and editorial facts separately. |
| [Vite](https://vite.dev/guide/static-deploy.html) | Use the dev server and static production output for a zero-cost hosting path. | Verify host support for clean deep links or static HTML entry points. Vite transpiles TypeScript, so add a separate type-check command. [Vite TypeScript behavior](https://vite.dev/guide/features.html#typescript) |
| [GSAP](https://gsap.com/resources/React/) | Sequence the cinematic reveal and scope setup and cleanup to components. Use CSS for simple interaction states. | Use the animation library selectively and measure transfer and runtime impact. Its current no-charge standard license permits use on a travel website and includes restrictions around competitive visual animation builders. [GSAP standard license](https://gsap.com/community/standard-license/) |
| [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Use selectively for a decorative parallax or one tested scroll sequence. | Breakpoint changes, resizing, and route teardown must leave content and focus usable. |

Start with static local content and no paid dependencies. Confirm the deployment provider and route architecture against deep links, refresh, and page metadata during Phase 01. Capture package versions and license notices when installing the approved stack.

## Accessibility, performance and assets

- Aim for WCAG 2.2 AA and honor reduced motion as an explicit project criterion. Verify semantic regions, landmarks, meaningful headings, alternative text, keyboard navigation, visible and unobscured focus, contrast, and reflow at 320 CSS px. Treat motion opt-out as a project requirement even though WCAG 2.3.3 is AAA. Use automated audits alongside keyboard and screen-reader checks. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Use responsive image candidates with `srcset` and `sizes`, fixed dimensions or aspect ratios, and modern compressed image formats with fallbacks. Reserve the highest fetch priority for the actual hero candidate and lazy-load offscreen images. Profile a cold mobile preview with the motion enabled and disabled. Target field p75 LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1 when sufficient traffic exists. In development, record lab results separately and check responsiveness using real interactions and performance traces. [Responsive images](https://web.dev/learn/images/responsive-images) · [Core Web Vitals](https://web.dev/articles/vitals)
- Start with original photography, public domain, CC0, or CC BY files with verified provenance. Record the source page, creator, license and version, acquisition date, edits, credits, and any relevant rights notes for each shipped media file. Check ShareAlike terms before using CC BY-SA derivatives. For recognizably private or sensitive subject matter, investigate applicable permissions and select alternative media if rights are unclear. Design references and destination information are independent of photo permissions. [Wikimedia Commons reuse guide](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Use system fonts or specific OFL font files with their accompanying licenses. Prefer small self-hosted WOFF2 files when the license allows and retain required notices. Check Reserved Font Names before distributing modified font builds. [SIL Open Font License](https://openfontlicense.org/)

