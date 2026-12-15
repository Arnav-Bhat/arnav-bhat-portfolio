# Portfolio acceptance · 15 December 2026

**Ready for owner visual review.** Local production build on `refinement/portfolio-final`, application checkpoint `764d438`. No release blocker was reproduced after the corrections in the [refinement report](PORTFOLIO_REFINEMENT_REPORT.md). No public deployment was performed.

## Final checks

| Check | Result |
|---|---|
| `npm run format:check`, Prettier on tests and both test configs | Pass |
| `npm run typecheck`, `npm run lint` | Pass |
| `npm test` | 9 passed |
| `npm run build` | Next.js 16.5.1 generated 12 of 12 pages. The homepage and three named studies are static. |
| `npm run test:e2e` with capture enabled | 23 passed, 0 failed or skipped in 2.0 minutes. Nine workflows ran on both desktop and touch-emulated mobile. Five additional desktop cases included the viewport matrix. |
| Browser errors | Normal journeys completed without captured page errors, console errors or hydration failures. The failure tests deliberately block resources. Warnings are listed below. |

[Playwright workflows](../tests/e2e/portfolio.spec.ts) and [reflow and failure tests](../tests/e2e/reflow.spec.ts) use the production server. An element existing in the DOM is insufficient. The gallery checks its order, which panel is inert, destination URLs, the active card’s alignment, viewport intersection, center hit testing and actionability. All three study links are followed. External links are checked separately from opening the local pages.

## Browser walkthrough

- **Repeated fragment defect.** On the prior build, Work → scroll to Contact → Work left the heading at zero viewport intersection while focus returned to Work. The URL still contained `#work`. The added test failed there before the patch. The corrected link scrolls an unchanged fragment directly, without another history entry. The tests now cover two motion modes on desktop and phone, scrolling away, reselecting, reloading from another position and using Back once. All passed.
- **Hands-on laptop pass.** In the in-app browser at 1366 × 768, reloaded the existing Work tab, jumped from both ends of the page back to the identical fragment and checked that the heading and first study were visible. In standard motion, paged through all eight chapters and back to Origin. Changed KIP to Chat and selected the method-choice example. Direct pointer clicks on gallery arrows traversed DeskPilot → Housing → KIP → Housing → DeskPilot. Repeated Work returned to KIP. The in-app locator sometimes repositioned a sticky control before clicking. Native pointer checks and Playwright’s independent tests both passed.
- **Graph and timeline.** FastAPI and RAG & Evidence marked the corresponding graph and lower button together. Selecting RAG again restored the neutral panel. Checked the education, volunteer, Student Partner and credential sections and the closing invitation. Automated checks also cover pointer exit, replacement, Escape, filters, the clear button, keyboard ring and text evidence.
- **Compact browser pass.** At about 564 × 419, opened Explore my work, scrolled to Housing, entered the case, used Back and Forward, switched to DeskPilot, inspected its mode explanation and used All work. The return restored the reading position. The compact version stacks the work and keeps source and available demo actions accessible.
- **Keyboard and media.** Verified focus after Skip, Work and Contact, gallery keyboard controls, all six KIP views, caption changes, reverse assembly, resize, dialog enlargement, Escape and focus return. Checked the seven KIP layer results, five Housing screens, DeskPilot modes, case switching, direct entry, refresh and previous/next links. The approach has four distinct diagrams linking to all three studies.

The introduction answers who Arnav is and how to see the work. The studies explain evaluation, engineering choices and limitations. Education, credentials and the campus role are separated from employment. The three project summaries and example questions also provide a path through the site without the technical detail.

## Reflow and actual tab zoom

The normal-zoom matrix covers 1280 × 720, 1366 × 768, 1440 × 900, 1536 × 864, 1920 × 1080, 2560 × 1440, 1024 × 688, 1366 × 640, 768 × 1024, 390 × 844, 360 × 800 and 320 × 640. The matrix uses Lite graphics to isolate layout. Separate desktop tests exercise WebGL. No unintended document overflow was detected on the homepage or three studies.

A disposable, automated Chromium profile changed actual browser tab zoom and read back each factor. All eight gallery links passed click trials at each setting. Stacked content uses normal vertical scrolling.

| Zoom | CSS viewport | Presentation | Horizontal overflow |
|---|---|---|---|
| 75% | 1821 × 1013 | Sticky | 0 px |
| 100% | 1366 × 760 | Sticky, Housing actions end at y=637 | 0 px |
| 125% | 1093 × 608 | Stacked | 0 px |
| 150% | 911 × 507 | Stacked | 0 px |
| 200% | 683 × 380 | Stacked | 0 px |

## Failure checks and diagnostics

- WebGL unavailable and deliberate context loss both left the fallback, links and study navigation usable. Blocking the overview exposed descriptive text and allowed another tab to load. Delaying scripts still exposed identity, education and all case links.
- A separate throttled production run at 1.5 Mbps down and 150 ms latency reached the introduction before hydration and completed KIP → DeskPilot → All work. Three rapid forward and reverse sweeps returned to Origin with one canvas. A route change during the assembly opened KIP. Simulated visibility changes stopped and restarted drawing.
- Development reproduced a Next.js instant-navigation Insight. It cleared on all three case routes after isolating the asynchronous parameter read under Suspense. The developer indicator was left enabled. Jumping directly to the below-fold overview in development could trigger an image-priority suggestion. The homepage retains lazy loading there.
- The Three.js integration emits a dependency warning for `THREE.Clock`. Software Chromium can warn about ReadPixels stalls. These remain visible. The test runner also reports a terminal color environment warning. No warning suppression was added.
- The four public paths returned HTTP 200. Checked each title, description, canonical path, Open Graph and Twitter metadata, one h1, parsed Person and project SoftwareSourceCode JSON, four sitemap entries, robots, AB SVG and ICO, and the shared social PNG. The local build origin is `http://localhost:3000` even when previewed on 3100. An unknown project displayed Next’s 404 UI and noindex. A streamed response may carry HTTP 200 after headers have been sent.

## Evidence and limits

Open `build/final/index.html` locally for 29 laptop and 26 mobile captures at 100%, five zoom examples and six original views. Final captures were regenerated on the navigation fix and checked for file integrity and dimensions. Full-size PNGs are under `build/final/laptop` and `build/final/mobile`. The original run, raw audit reports, `repeat-before.txt`, `repeat-after.txt`, `final-acceptance.txt` and `final-contact-sheet.jpg` are in `build/audit`. Evidence stays local in ignored build output. The tracked `docs/screenshots` directory is historical.

No physical phone, Ryzen 3 5300U GPU, screen reader, Safari or Firefox acceptance run was performed. The automated accessibility score cannot establish complete assistive technology compatibility. LinkedIn returned 999 and live application behavior beyond HTTP reachability was not verified. See [content evidence](CONTENT_VERIFICATION.md) and the [software-rendering regression](PERFORMANCE_REPORT.md).
