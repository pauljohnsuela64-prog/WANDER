# WANDER progress

## Phase 03 · Motion implemented, manual acceptance pending

Phase 02 was accepted and merged at 873d3a4. Phase 03 is uncommitted on codex/phase-03-motion. See [motion design and manual acceptance](phase-03.md).

Production build, TypeScript, two HTTP tests and eleven Chromium tests passed. The JS bundle is 45.3 KiB gzip. Three cold runs per route used headless Chromium, a 390 × 844 viewport at DPR 2, native scroll during the entrance, loopback serving and no CPU or network throttling. Median results:

| Route | Transfer KiB | LCP ms | CLS | p95 frame interval ms |
| --- | ---: | ---: | ---: | ---: |
| Home | 643.6 | 236 | 0 | 16.8 |
| Batanes | 228.1 | 212 | 0 | 16.8 |
| Banaue | 289.1 | 228 | 0 | 16.8 |
| Siquijor | 240.2 | 188 | 0 | 16.7 |

Frame intervals measure requestAnimationFrame scheduling during load and scroll. Real-device GPU performance, touch, zoom, screen-reader and cross-browser review remain manual.

## Phase 02 · Destination guides ready for manual acceptance

Phase 01 passed manual acceptance and merged at de77019. Phase 02 is uncommitted on codex/phase-02-guides. All three guides have original chapters, dated primary-source visitor links, accessible responsive photographs and linked credits. See [editorial record and manual checks](phase-02.md).

TypeScript, production build, two HTTP tests and ten Chromium tests passed. At 390 CSS px and DPR 2, median cold transfer over three local runs was 597.4 KiB for home, 182.0 for Batanes, 243.0 for Banaue and 194.1 for Siquijor. All pages ship zero browser JavaScript. Manual visual, zoom, screen-reader and cross-device acceptance remains open.

## Phase 01 · Foundation implemented, manual acceptance pending

Updated 2026-12-12, Asia/Manila. Phase 00 was approved and native Bash helper verification remains a non-blocking follow-up. Phase 01 work is in the working tree on `codex/phase-01-foundation`, based on `95c8c21`.

- Built the journal home with three destination previews and the Batanes prototype at `/destinations/batanes/`. Build-time React rendering creates separately addressable HTML pages with distinct titles and descriptions. The build ships zero browser JavaScript.
- Established the editorial layout, typography, palette, shared shell and photo rendering, accessible native navigation, and a sourced responsive image set. Static content and component boundaries are ready for later motion experiments.
- Production build and TypeScript checks passed. Two HTTP tests verified distinct pages, a real 404 for an unpublished route, responsive assets, CSS, and font notices.
- Eight bundled Chromium tests passed. Coverage includes four widths (320/390/768/1440 CSS px) on both pages, image loading, reduced-motion emulation, skip-link and keyboard focus, direct navigation with JavaScript disabled, refresh and history, and axe WCAG A/AA rules on each page.
- Visually reviewed 1440 CSS px desktop and 390 CSS px mobile previews. Screen-reader, zoom, physical-device, and cross-browser acceptance are pending.

Three cold Chromium loopback runs per route at 390 × 844 CSS px, DPR 2, 150 ms latency, 1.6 Mbps download and 4× CPU slowdown yielded these medians. The starting budgets are 175 KiB gzip initial JavaScript and 750 KiB initial mobile transfer.

| Route | Initial JS | Transfer | LCP | CLS |
| --- | ---: | ---: | ---: | ---: |
| Home | 0 KiB | 597.2 KiB | 1.75 s | 0.017 |
| Batanes | 0 KiB | 181.4 KiB | 1.37 s | 0.0014 |

**Next action** — Review the local preview and complete [Phase 01 manual acceptance](phase-01.md#manual-acceptance). Phase 02 is pending that review.

## Phase 00 · Historical verification

Established 2026-12-12, Asia/Manila. At the end of Phase 00, planning and local registration were in place and native PolPol helper verification was open.

### Verification

- The catalog exposed the global polpol-workspace skill. Its local manifest matched the workspace bridge template byte for byte. Its pointer read /c/PolPol-AI-Workspace, where AGENTS.md, scripts/agent.sh, and the bundled skills were readable.
- Both Git Bash launch paths failed with NtCreateDirectoryObject 0xC0000022 before the scripts ran. WSL was unavailable. PowerShell and Git were used against the documented PolPol layout. No central scripts were changed.
- PowerShell retrieved the new-project development context and the WANDER route inputs: central AGENTS.md, preferences, goals, development workflow, and projects/wander/brief.md. The single-line local pointer /c/WANDER resolved to the same C:/WANDER root reported by Git.
- The scoped handoff and decision files read back within the 8 KiB limit. Git check-ignore confirmed the repository pointer, handoff, and decision record are ignored. The central brief is an untracked workspace change.
- WANDER is on main with no commits. The working tree contains Phase 00 documentation. Build, browser, and accessibility testing apply after the site exists.
- The live tool catalog exposed Codebase Memory MCP. An index was unnecessary for the documentation-only repository. Research used public primary sources via web search. The Obsidian start page was consulted and no vault notes were edited.

### Native smoke test

From a Git Bash session that can start, run the following from the central workspace. Expect the plan to select the WANDER brief, locate to return /c/WANDER, inspect to report the active branch and available source docs, and resume to print only the WANDER handoff.

```bash
cd /c/PolPol-AI-Workspace
bash scripts/agent.sh doctor
bash scripts/agent.sh plan new
bash scripts/agent.sh plan project wander
bash scripts/project.sh locate wander
bash scripts/project.sh inspect wander
bash scripts/memory.sh resume project wander
bash scripts/memory.sh decisions project wander
```
## Phase 04 · Release candidate prepared

Phase 03 merged at 89d2ad4. Local work is on codex/phase-04-release. Version 1.0.0 metadata, favicon, social card, robots, sitemap, Vercel configuration, screenshot, README and release runbook are prepared. Build, type checks, two HTTP tests, eleven Chromium tests and release asset tests passed. Production-origin generation was smoke tested with example.com locally.

Production JS remains 46,391 bytes gzip (45.3 KiB). Phase 03 transfer and frame measurements remain the baseline because the motion bundle is unchanged. Added PNG/JPEG files are fetched only when requested. Fresh hosted mobile measurements are pending deployment approval.

Firefox/WebKit and physical-device acceptance remain open. Native Bash helpers returned no output and remain unverified. SITE_URL requires the chosen HTTPS origin. See docs/release.md for manual acceptance, deployment and rollback.
