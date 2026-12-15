# Portfolio refinement · 14–15 December 2026

## Handover

**Ready for local visual acceptance.** All eight chapters and three case studies are on `refinement/portfolio-final`. The latest application checkpoint is `764d438`. No remote publication or deployment took place.

| Review | Result and evidence |
|---|---|
| Visual comparison | Open `build/final/index.html` in this workspace for the 55 final screenshots, five zoom levels and six original views. The full archive remains local. |
| Acceptance | [QA and manual walkthrough](QA_REPORT.md) covers 23 passing browser tests, 9 unit tests, the clean build, reflow, failure modes, repeated links and browser limitations. |
| Performance | [Measured results](PERFORMANCE_REPORT.md) show desktop 95 → 100, mobile 80 → 98 and mobile blocking 871 → 142 ms. The closing chapter regressed from 25.8 to 31.2 ms per frame on software rendering. |
| Source checks | [Content verification](CONTENT_VERIFICATION.md) records external links, differences between reported metrics and unresolved dates. |
| Local operation | [README](../README.md) contains run and verification commands. [Deployment](DEPLOYMENT.md) covers production preview, origin configuration and the steps for a future approved Vercel release. |
| Maintenance | [Development state](DEVELOPMENT_STATE.md), [design system](DESIGN_SYSTEM.md) and [animation architecture](ANIMATION_ARCHITECTURE.md) cover checkpoints, content and motion decisions. |

## Baseline and evidence

Reviewed all 49 owner captures in filename order. The archive and contact sheets stay outside public and Git. Use the time suffix of Screenshot 2026-12-14 HHMMSS.png to match each range.

| Capture times | Content |
|---|---|
|185432, 185725, 185819|Origin at rest, enlarged core, Engineer|
|185828–185842, 185957, 190059|Empty frame, assembly, blueprint, real overview, Chat controls|
|190152, 190335, 190351–190721|Architecture overview, repeated metrics, client twice then layers 2 through 7|
|190837–190957, 191121|Housing and DeskPilot, translated track and bottom actions|
|191429, 191600, 191611, 191617|Network, FastAPI, RAG & Evidence, matching lower button|
|191719–191737|Education, experience, campus activities, credentials|
|191750, 191757|Closing and footer|
|191810, 192014–192051|KIP hero, metrics and gallery, problem, architecture, verification, lessons and footer|
|192236–192254|Housing hero, wide image, decisions and navigation|
|192302–192323|DeskPilot hero, diagram, problem, evidence, lessons and footer|

In production at 1366 × 768, the original pinned flagship measured 943 px, with module buttons ending at y=849 and 893. Work measured 1154 px, Housing actions ended at 814 and DeskPilot at 1081. After 850 px of travel the Housing case link started at x=−523. In reduced motion the row remained at x=75, 927 and 1719 with no translation. Repeated selection and Escape both left FastAPI pressed. The original tall desktop screenshots and DOM-only assertions missed these failures. Development emitted an instant navigation Insight when reading project params. The screenshots alone could not establish that cause.

Local baseline captures and Lighthouse JSON are in `build/audit/before*` and `build/audit/baseline/`. Earlier owner-supplied reports and images are preserved in 293afea.
## Chapter comparison

| Chapter | Original | Final experience |
|---|---|---|
| 01 Origin | The large graphic and slogan competed with the owner’s identity. | Arnav Bhat leads, followed by degree, Mumbai, one sentence on inspectable AI and direct project and profile links. The orbital core sits beside the type. |
| 02 Engineer | A technical introduction led quickly into KIP. | Three questions about evidence, explanation and authority introduce all the work. |
| 03 Flagship | A facsimile gave way to a differently shaped dashboard. | Seven real panel regions settle into a single inspectable workspace. All six views share one frame. |
| 04 How I build | A second consecutive KIP chapter repeated evaluation data. | Four engineering decisions draw on all three projects. The seven-layer explorer lives in the KIP case study. Existing links to `#architecture` still work. |
| 05 Selected work | A continuously moving row began with Housing. | Each project receives a full reading position, in 01 KIP, 02 Housing, 03 DeskPilot order. |
| 06 Network | Hover, focus and persistent selection were visually conflated. | The original constellation has explicit toggle, preview, filter and clear behavior. Relationship descriptions also work via HTML buttons. |
| 07 Journey | Large cards and an expired future-tense entry. | A continuous spine links shorter entries, followed by categorized credentials and neutral timing. |
| 08 Future | Closing links and the graphic competed for attention. | The core converges behind the invitation. GitHub, LinkedIn, all three studies and Back to top remain easy to reach. |

## Complaint and resolution matrix

Each diagnosis comes from the original code, browser behavior or both. Visual judgments are identified separately. “Pass” covers the environments in [QA](QA_REPORT.md).

| Complaint | Cause and evidence | Correction | Verification | Status |
|---|---|---|---|---|
| Normal zoom required shrinking the page | Width-only pins could exceed the usable height. The 943 and 1154px stage measurements above reproduced this. | Size from both axes. Use stacked content below 1024 × 688 CSS pixels or with reduced motion. | 12 viewport sizes and real Chromium tab zoom from 75% through 200%. | Pass |
| 03 cramped workspace | The full image, description and module controls exceeded the pinned area. | Cap the dashboard by viewport height, put tabs and captions beside it and stack on compact displays. | Six tab hit tests at laptop sizes, reflow and zoom checks. | Pass |
| 03 assembly looked shattered | The original sidebar, cards and charts started at widely separated depths and offsets. The perceived quality is subjective. | Seven aligned regions from the product capture use short ordered offsets and easing. | Early, aligning and completed frames, reverse scrub and resize. | Reviewed |
| 03 abrupt flat screenshot | The old blueprint faded out independently of the scaled real image. The initial index was Overview. An automatic switch to Chat was not reproduced. | Share perspective, geometry and overview pixels. Briefly blend the aligned layers. Keep the reader’s chosen module. | Frame inspection, all tabs, stable scroll position and dialog focus. | Pass |
| 04 excessive KIP focus | Chapter data bound directly to the KIP layer array and metrics. | Replace with problem framing, system design, method choice and evaluation. | Follow example destinations across three studies and inspect the dedicated KIP map. | Pass |
| 04 repetitive states | Each layer kept the same metrics and limitations around changing layer text. | Give each principle a different question, visual topology and decision. | Four unique SVGs and headings, three project destinations. | Pass |
| 05 wrong project order | Hardcoded articles rendered Housing, DeskPilot and a KIP recap despite the correct content order. | Map the canonical typed array once. | Order assertions and direct project selection. | Pass |
| 05 incomplete KIP | The last recap omitted a full product presentation and demo action. | First spread has the genuine cited-answer view, module count, stack and three actions. | Verify hrefs, visibility, center hit and clickability. | Pass |
| 05 unreachable Housing actions | The 1154px pinned row translated the card offscreen before actions at y=814 could be reached. | Fit each spread in the stage and hold its horizontal position. | At 100% tab zoom Housing actions ended at y=637 of 760. All three passed click trials. | Pass |
| 05 forward and reverse scrolling | A scrubbed translation used the entire excess width. No project had a dedicated interval or direct control. | One index derived from native vertical position drives slides, indicators and inert states. Buttons and keyboard change that position. | Forward and reverse wheel, arrows, Home/End logic, project return and short screens. | Pass |
| 06 FastAPI stuck | Repeated click assigned the same ID and focus also wrote hover. No neutral state or Escape reset existed. | Toggle selection, separate mouse preview, remove the generic outline only on SVG buttons and supply a keyboard ring. | Hover exit, three highlighted edges, repeat selection, Escape and keyboard ring. | Pass |
| 06 RAG & Evidence stuck | The same handler and focus coupling affected RAG. The exact input mode behind the supplied rectangle cannot be inferred. | A new choice replaces selection. Toggle, empty space, Clear selection or Escape restore neutrality. | Switch from FastAPI, toggle RAG, check edge count and selected text. | Pass |
| 06 lower controls | The old controls already shared selection, but filters could leave an excluded node selected. Focus preview could override the graph. | Use one toggle function and clear invalid selections on filter changes. | Paired pressed states, filter exclusion and touch buttons. | Pass |
| 07 stale wording | June 2026 was still called upcoming. Current status was unavailable. | Use “June 2026 intake” and omit unconfirmed dates and completion claims. | Content regression and timeline capture. | Corrected, status unconfirmed |
| Documentation-like case studies | The same dense section sequence underplayed the actual product decisions. | Give KIP a source path and evaluation, Housing a model pipeline and error reading, DeskPilot an approval walkthrough. | Direct route inspection, seven layers, pipeline and both workflow modes. | Reviewed |
| Case-study framing | Tall and unusually wide captures were treated alike in rigid media areas. | Native proportions, source-specific frames, captions and a zoomable dialog. DeskPilot uses a labeled diagram. | Compare all 11 natural sizes and inspect enlargement, close and focus. | Pass |
| Ambiguous test count | A slash joined two reports with no established denominator. | Attribute 552 and 555 separately and distinguish six browser scenarios. | Compare [sources](CONTENT_VERIFICATION.md) and reject fractions in unit tests. | Corrected, difference unexplained |
| Browser diagnostics | Development reproduced a Next.js instant navigation Insight for project parameters outside a Suspense boundary. The screenshots alone did not prove that every badge had this cause. | Keep prerendered slugs. Move the async route read below the boundary. | Revisit all three in development, check production DOM, errors and hydration. | Insight resolved, warnings listed in QA |
| Mobile blocking | The initial bundle included the renderer and motion stack even on constrained displays. The baseline trace showed high script evaluation and layout time. Exact per-component attribution is unavailable. | Defer the scene and GSAP. Start touch devices with the orbit illustration. Coalesce scroll work and avoid per-frame React updates. | Comparable production Lighthouse runs and separate draw-call sampling in [performance](PERFORMANCE_REPORT.md). | Measured improvement |

## Additional findings and decisions

- Reduced motion originally stopped translation without stacking the row. Two projects could remain unreachable. Their content now stays in normal flow. An intermediate build briefly changed layout during preference hydration. The final version opts into sticky behavior only after motion resolves.
- Native fragment history and router navigation could leave a stale case on Back. Returning via a saved fragment could also reset Housing to KIP. Next links, precise history restoration and a first-load fragment alignment fix both paths. Keyboard testing found that a visually successful jump could leave focus in the header. The new link helper moves the reading position too.
- A later walkthrough exposed a distinct repeated-click failure. After clicking Work and scrolling to Contact, clicking Work again left the heading offscreen. Next skipped the scroll for an unchanged URL. The link now scrolls the visible target directly and avoids a duplicate history entry. Reload realignment also covers reduced motion. The regression failed on the previous build and passed in both browser profiles after the fix.
- The old test output path belonged to a different machine. Tests now use a local evidence directory. The expanded suite checks actual intersections, hit testing, focus and image dimensions.
- A blocked WebGL context once logged a renderer exception despite a visible fallback. Check availability before importing the scene. The wireframe cage also exposes the previously obscured nucleus.
- The original canonical domain was an assumption, and the favicon was generic. Canonicals now use the build origin, and both icon formats use the AB mark. No production domain was selected.
- The principal design choices left to implementation were the sticky threshold, the four examples, the stacked fallback, retaining the old chapter ID, the mobile text equivalent of the graph and keeping the selected workspace stable after interaction. The gallery has no forced snapping or wheel interception.
- No known release-blocking issue remains in the tested paths. See [QA](QA_REPORT.md), [source limits](CONTENT_VERIFICATION.md) and [performance](PERFORMANCE_REPORT.md) for unverified conditions. No deployed-site or hardware acceptance is implied.
