# Performance Report

## Test Environment & Methodology
- **Date**: 2026-12-14
- **Target**: Production build (`npm run build` + `npm run start -- -p 3000`) at `http://127.0.0.1:3000`
- **Browser**: Headless Chromium 160 (`playwright chromium v1259`, `--headless=new`)
- **Lighthouse Version**: CLI (`npx lighthouse`, 1 desktop preset run + 1 mobile default Moto G Power 4x CPU / Slow 4G run per pass, before and after optimization)
- **Caveat**: Lab Lighthouse audits and headless SwiftShader WebGL measurements are not real-user Core Web Vitals on physical mobile/integrated-GPU hardware.

## Lighthouse Results (Post-Optimization)

| Audit | Desktop (1350×940 preset) | Mobile (Moto G Power, 4x CPU) | Target |
|---|---:|---:|---|
| Performance | **96** | **77** | >= 90 |
| Accessibility | **100** | **100** | >= 95 |
| Best Practices | **100** | **100** | >= 95 |
| SEO | **100** | **100** | >= 95 |
| FCP | 0.3 s | 0.9 s | <= 2.5 s |
| LCP | 1.1 s | 0.9 s | <= 2.5 s |
| CLS | 0 | 0 | <= 0.1 |
| Total Blocking Time (TBT) | 130 ms | 1,100 ms | — |
| Speed Index | 0.8 s | 2.0 s | — |
| Total Transfer Weight | 762 KiB | 721 KiB | < 1.5 MB |

### Optimization Impact
1. Initial desktop Performance was `88` (TBT `250 ms`) and Accessibility was `97` (`color-contrast` on `#6366F1` button/label and `label-content-name-mismatch` on navbar brand & tier button).
2. Deferring WebGL Three.js canvas initialization until first interaction or `2400 ms` post-paint, simplifying ring/icosahedron segment density, and fixing contrast/accessible-name mismatches lifted Desktop Performance to **96** and Accessibility to **100** on both Desktop and Mobile.
3. **Remaining Mobile Bottleneck**: Mobile Lighthouse TBT (`1,100 ms`) reflects 4× throttled CPU evaluation + software SwiftShader WebGL compilation when the deferred 3D canvas activates. On hardware-accelerated mobile GPUs, frame setup is faster, and `useExperiencePreferences` automatically selects `balanced` or `lite` tier based on `hardwareConcurrency` / `deviceMemory` and sustained frame-time hysteresis.

## Runtime Scroll Frame-Time Measurements (Headless SwiftShader)
Measured via `requestAnimationFrame` stepping across scroll segments at `1440×900` in headless Chromium (software WebGL rasterizer, prior to final minor geometry segment reduction):
- **Hero / Origin Disassembly**: `49.67 ms` avg / `66.60 ms` p95
- **KIP Spatial Assembly**: `45.88 ms` avg / `50.10 ms` p95
- **Exploded Architecture**: `39.60 ms` avg / `50.10 ms` p95
- **Selected Works**: `44.32 ms` avg / `66.60 ms` p95
- **Intelligence Network**: `33.95 ms` avg / `50.00 ms` p95
- **Initial Load Timing**: `domContentLoadedMs: 91 ms`, `loadMs: 280.4 ms`, `totalTransferKB: 762.9 KB`

*Note*: Headless Chromium lacks physical GPU acceleration, causing SwiftShader CPU WebGL rendering to run near 20–30 FPS; physical hardware acceleration is required to verify 60 FPS desktop targets.
