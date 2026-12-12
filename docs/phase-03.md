# Phase 03 motion and manual acceptance

The hero uses a clipped photo window and a separate heading entrance. Batanes opens from a horizontal slit, Banaue raises the title against a terraced crop, and Siquijor opens a rounded side mask as the title moves inland. The home title resolves in two beats. On wide screens, the image moves slowly within its stationary frame as the caption travels with the page. Chapter headings enter as the reader reaches them.

GSAP 3.15.1 handles entrances and ScrollTrigger handles chapter timing and wide-screen parallax. The destination rail uses native overflow. CSS handles hover, focus feedback and same-origin cross-document View Transitions in supporting browsers. The reader keeps ordinary links, browser history and vertical scrolling. GSAP's package declares the [standard license](https://gsap.com/standard-license/).

## Manual acceptance

1. Run npm run build and npm run preview. Open home and each guide directly with normal motion. Check the photo crop, title and chapter sequence on a phone and wide screen.
2. At 760 CSS px or wider, use the previous and next buttons, keyboard Tab and a horizontal trackpad gesture. Confirm every destination link is reachable and vertical scrolling passes through the row. Resize across 760 px while the row is scrolled.
3. Enable reduced motion while a guide is open. Check that the image and title settle, then visit another page and use Back and Forward. Repeat with JavaScript disabled. Verify the skip link and page titles using a screen reader.
4. At 200% and 400% zoom, inspect focus indicators and body overflow. Check phone touch scrolling and the motion sequences on Safari, Firefox and Chromium. On a real device check for judder during entrances, parallax and navigation.
