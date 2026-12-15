# Production performance · 14–15 December 2026

The original homepage scored 95 desktop and 80 mobile. The final production build scored **100 desktop and 98 mobile**. Mobile total blocking time fell about **84%**, from 871 to 142 ms. The closing animation was slower in software rendering. The measurements below separate page loading from animation.

## Comparable homepage loads

Lighthouse 13.8.0 with Headless Chrome 160 against local Next.js production on 127.0.0.1 port 3100. Mobile simulated 412 × 823, 1.75 DPR, 150 ms RTT, 1,638 Kbps and 4× CPU slowdown. The desktop preset used 1350 × 940, 1 DPR, 40 ms RTT, 10,240 Kbps and 1× CPU. Each column is a single local lab run rounded for readability. The baseline comes from the captured original checkout.

| Metric | Original desktop | Final desktop | Original mobile | Final mobile |
|---|---:|---:|---:|---:|
| Performance | 95 | 100 | 80 | 98 |
| Accessibility / best practices / SEO | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 |
| First contentful paint | 254 ms | 279 ms | 916 ms | 912 ms |
| Largest contentful paint | 1,256 ms | 279 ms | 916 ms | 912 ms |
| Total blocking time | 123 ms | 0 ms | 871 ms | 142 ms |
| Cumulative layout shift | 0.00042 | 0 | 0 | 0 |
| Speed Index | 739 ms | 782 ms | 1,933 ms | 2,049 ms |
| Transferred | 780,245 B | 435,879 B | 738,340 B | 354,672 B |
| Script transfer | 488,203 B | 227,705 B | 484,515 B | 182,338 B |
| Script evaluation | 314 ms | 129 ms | 1,254 ms | 293 ms |
| Style and layout | 289 ms | 173 ms | 1,019 ms | 459 ms |

The final run followed the fragment navigation fix in `764d438`. In the preceding run the desktop score was 100 with 3 ms blocking and mobile was 99 with 133 ms blocking. The variation is consistent with single-run sensitivity. No cause is established for the slower Speed Index on both presets or the 25 ms increase in desktop first paint. Local evidence lives in `build/audit` as `before-*.json`, `release-*.json` and `accepted-*.json`, respectively for original, preceding and final builds.

## What changed

- The original mobile trace included a 246,815-byte rendering chunk and eight long tasks, the longest 608 ms. The final run had five long tasks, the longest 171 ms. Small or coarse-pointer screens start on the lightweight orbit. GSAP is conditional on viewport and motion. Measured mobile script transfer fell 62%. Style and layout remain the largest measured mobile main-thread category.
- The desktop audit also did not record the full WebGL chunk. A separate WebGL-enabled desktop run loaded another roughly 246 KB of Three.js and Fiber code. The Lighthouse desktop figure describes the observed initial load. It cannot predict an accelerated scene’s startup or sustained frame rate.
- The browser schedules one scroll update per frame with cached geometry. Only chapter and project changes update React. A sampled 38-step flagship traversal took 1,706 ms on software rendering, including 70 ms of script, 20 ms of style calculation and 1 ms of layout across seven layouts. The CPU profile contains renderer, React DOM and ScrollTrigger work. It does not isolate the cost of every component.
- In a separate instrumented desktop run the first shader compilation call occurred at 697 ms and the first draw at 710 ms. GPU compilation duration was not measured separately. Startup included an observed 246 ms long task. WebGL draw calls in half-second windows were 224 on Origin, zero with simulated hidden visibility, 210 on return, zero in Work and zero in the Housing study. The six local module changes took 37–137 ms from selection to decoded image readiness, including scheduling and loading.
- A local Housing case transition took 136 ms from click initiation to finding its visible title. Three observed interaction durations were 72, 40 and 32 ms. **Field INP is unknown.** These short samples cannot establish the 200 ms field target. TBT measures loading-time blocking separately.

## Software rendering and the remaining regression

The same 1366 × 768 headless Playwright Chromium sweep used SwiftShader, a 3.15 second warmup, 32 animation frame timestamps per chapter and 13px scroll steps. Each cell gives mean and approximate 95th percentile intervals in milliseconds. Lower values mean shorter intervals. The refined sweep reached Balanced earlier. The final fragment-only patch did not change the renderer, and this sweep predates that patch.

| Chapter | Original mean / p95 | Refined mean / p95 |
|---|---:|---:|
| Origin | 37.1 / 50 | 31.7 / 50 |
| Flagship | 35.5 / 50 | 28.5 / 33 |
| Work | 28.5 / 33 | 16.7 / 17 |
| Network | 23.7 / 33 | 16.7 / 17 |
| Future | 25.8 / 33 | 31.2 / 50 |

**Future regressed by 5.4 ms per frame, about 21% more time.** The reciprocal means are roughly 39 and 32 frames per second. Both samples used Balanced. The closing core resumes drawing, but the short trace cannot establish which change caused the slowdown. Work and Network benefit from pausing the obscured 3D scene. The site retains the intended closing animation, with Lite and reduced motion available in Display settings.

These are software-rendering samples with variable scheduling and occasional GPU readback warnings. Physical Ryzen 3 5300U performance, mobile thermals, battery use, long-session memory behavior, real network latency and deployed field metrics remain unverified. No sustained 60 FPS or device-specific claim follows from these results.
