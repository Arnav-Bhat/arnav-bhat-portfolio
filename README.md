# Intelligence in Motion — Arnav Bhat Portfolio

Cinematic, scroll-choreographed AI & ML engineering portfolio for **Arnav Bhat** (B.Tech AI & ML, Thakur College of Engineering and Technology, Mumbai).

## Architecture Highlights
- **Next.js 16 (App Router) + TypeScript (Strict) + Tailwind CSS v4**
- **Single Persistent WebGL Canvas** (`@react-three/fiber`, `three`, custom GLSL vertex/fragment shaders) featuring an articulated 6-blade Intelligence Core, optical containment shell, and GPU particle constellation
- **GSAP + ScrollTrigger + Lenis** synchronized through a mutable `scrollState` store (zero per-frame React re-renders)
- **Adaptive Quality Tiers & Accessibility**: Automatic `High` / `Balanced` / `Lite` hardware scaling with sustained frame-time hysteresis, WebGL context-loss fallback, `prefers-reduced-motion` support, and WCAG 2.2 AA semantic structure
- **Dedicated Project Case Studies**:
  - `/projects/knowledge-intelligence-platform` (KIP v2.0.0)
  - `/projects/housing-intelligence-platform`
  - `/projects/deskpilot`

## Local Startup
```bash
npm install
npm run dev
```
Visit `http://localhost:3000`.

## Verification Commands
```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

## Documentation
- [Design System](docs/DESIGN_SYSTEM.md)
- [Animation & WebGL Architecture](docs/ANIMATION_ARCHITECTURE.md)
- [Content Verification Record](docs/CONTENT_VERIFICATION.md)
- [Performance Report](docs/PERFORMANCE_REPORT.md)
- [Visual & Functional QA Report](docs/QA_REPORT.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
