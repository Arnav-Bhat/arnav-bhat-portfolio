# Animation & WebGL Architecture

## Single-Canvas Shared Scene (`IntelligenceCanvas.tsx`)
Instead of spawning multiple competing WebGL contexts, the portfolio runs one persistent React Three Fiber `<Canvas>` behind the DOM scroll narrative (`components/scenes/IntelligenceCanvas.tsx`).

### State Synchronization (`lib/scroll-store.ts`)
GSAP `ScrollTrigger` writes normalized chapter progresses (`originProgress`, `engineerProgress`, `flagshipProgress`, `architectureProgress`, `worksProgress`, `networkProgress`, `journeyProgress`, `futureProgress`) into a mutable `scrollState` object. The Three.js `useFrame` loop reads `scrollState` directly at 60 FPS with **zero React `setState` calls per frame**.

### Smooth Scrolling (`MotionOrchestrator.tsx`)
When `prefers-reduced-motion` is inactive, `Lenis` normalizes wheel deltas and synchronizes with `gsap.ticker` (`lagSmoothing(0)`) and `ScrollTrigger.update`. When Reduced Motion is active (via OS setting or the navbar preference toggle), Lenis and ScrollTrigger pins are completely disabled.

## Adaptive Quality Tiers & Fallbacks (`hooks/useExperiencePreferences.tsx`)
| Tier | Max DPR | Particle Count | Optical Material | Trigger |
|---|---|---|---|---|
| `high` | 1.75 | 840 | `MeshPhysicalMaterial` | Desktop > 4 cores & > 4 GB RAM |
| `balanced` | 1.25 | 360 | `MeshBasicMaterial` | Mobile / <= 4 cores / sustained > 26ms frames |
| `lite` | 1.0 | 0 (SVG/CSS) | Static SVG/CSS backdrop | Reduced Motion, WebGL failure, or sustained > 42ms frames |

A sustained frame-time monitor applies hysteresis (45 slow frames at >26ms for `high -> balanced`, 60 slow frames at >42ms for `balanced -> lite`, with a 5-second cooldown) so quality never oscillates.

## Chapter Choreography Summary
1. **CH.01 The Origin**: Desktop brief pin (`+=75%`); camera dollies in while the 6 articulated titanium blades separate to reveal internal luminous connection bridges.
2. **CH.02 The Engineer**: Particles morph from spherical orbit into a structured orthogonal lattice (`uGridMorph`); editorial blocks reveal via `ScrollTrigger` + SVG structural path drawing.
3. **CH.03 The Flagship (Signature Sequence)**: Desktop pin (`+=145%`); KIP's sidebar, header, KPI cards, chart, and document list fly in from staggered Z/X/Y spatial vectors into perspective alignment, pulse at lock-in, and cross-dissolve into the genuine `overview.webp` release capture.
4. **CH.04 Beneath the Interface**: Seven verified KIP architectural layers separate vertically with animated SVG data-flow pulses and interactive layer inspection.
5. **CH.05 Selected Works**: Desktop horizontal exhibition track driven by vertical scroll (`min-width: 1024px`) and natural vertical stack on mobile, paired with an animated XGBoost scatter-to-curve SVG and DeskPilot's interactive workflow diagram.
6. **CH.06 The Intelligence Network**: Interactive vector graph with hover/focus edge illumination and accessible HTML cluster cards.
7. **CH.07 The Journey**: Scroll-drawn SVG timeline spine illuminating chronological education, internship, and extracurricular milestones.
8. **CH.08 The Future**: WebGL core blades and orbital particles reconverge back to center (`uConvergence`) above the closing call to action.
