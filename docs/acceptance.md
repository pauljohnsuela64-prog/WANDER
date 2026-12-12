# Acceptance criteria

## Phase 00 review

- WANDER has a separate Git root. PolPol resolves a single WANDER brief, ignored source pointer, and ignored scoped decision and handoff records. Record the actual context retrieval method and any unresolved native integration checks.
- Research covers all five stack candidates, all six motion techniques, editorial precedents, licensing, and constraints. The roadmap defines an approval gate before application work.

## Release checks

| Area | Pass condition |
| --- | --- |
| Discovery | Home links to Batanes, Banaue, and Siquijor. Each destination has an original story, identified locations, and dated primary sources for practical details. Deep links, refresh, Back and Forward, titles, and route focus work. |
| Responsive | Observe 320, 390, 768, and 1440 CSS px and 200%/400% desktop zoom. Keep body-level horizontal overflow absent and all content reachable. Test Chromium, Firefox, and Safari plus touch on Android and iOS where available. Record coverage gaps. |
| Accessibility | Target WCAG 2.2 AA. Test keyboard-only navigation, skip link, logical headings, meaningful alt text, visible focus, contrast, and screen-reader reading order on home and a destination. Check 4.5:1 for normal text and 3:1 for large text and relevant UI boundaries. Run an automated audit and review findings manually. |
| Motion | Reveal images and headings fully with reduced motion or failed enhancement. Disable decorative parallax and route animations with reduced motion. The destination sequence supports keyboard, touch, and ordinary vertical scrolling. Focusing an offscreen card brings it into view. Navigation and resize leave no stale pins or listeners. |
| Performance | Proposed Phase 01 starting budgets of 175 KiB gzip initial JS and 750 KiB total initial mobile transfer, verified against a cold production preview at 390 CSS px. Record the median of three comparable mobile lab runs. Aim for lab LCP ≤ 2.5 s and CLS ≤ 0.1. Track p75 LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1 once enough field data exists. |
| Rights | Every shipped asset has a ledger entry with source, author, license, date, modifications, attribution, and rights notes. Include font and dependency notices where required. Confirm place identity, consent or permission where applicable, and cultural context before publication. |
| Budget | No paid dependencies, assets, services, or domain required. Record the selected free host's deployment constraints before release. |
