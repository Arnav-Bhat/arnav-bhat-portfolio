# Development state · 15 December 2026

**Phase** — Local acceptance complete. Awaiting Arnav’s visual review. No public release, push or external project modification.

## Local checkpoints on `refinement/portfolio-final`

| Commit | Milestone |
|---|---|
| `293afea` | Preserved the original owner work and assets from master `54feb24`. |
| `f6f2644` | Audited the 49 supplied captures, original layout failures and baseline behavior. |
| `680ec36` | Refined eight chapters, native scroll, responsive work gallery and adaptive rendering. |
| `c5f0dc3` | Reworked the three case studies around source evidence, model evaluation and human approval. |
| `77fbf22` | Corrected focus, history, motion startup and unavailable WebGL handling. |
| `5834f86` | Started automatic adaptation earlier and paused the obscured orbit. |
| `3fc3a21` | Expanded interaction, viewport, failure and keyboard coverage. |
| `764d438` | Fixed same-fragment navigation and reduced-motion reload. Added desktop and phone regressions. |

The documentation checkpoint follows the application changes. Use `git log -1 --oneline` for its ID. The local review gallery and raw measurements reside in ignored `build/final` and `build/audit` folders.

## Verification and recovery

The prior 21-test pass missed a repeated Work link after scrolling away. The new regression failed before the fix. Both targeted tests and the entire production suite passed afterward. Last verified commands were `npm run build`, `npm run test:e2e` with `CAPTURE=1`, `npm run format:check`, `npm run typecheck`, `npm run lint` and `npm test`. The build generated all 12 pages, 23 browser tests and 9 unit tests passed, and 55 final screenshots were regenerated. See [QA](QA_REPORT.md).

Use the [local commands](../README.md) if the preview has stopped. The acceptance server used loopback port 3100. The default local canonical origin is localhost port 3000. Follow [deployment instructions](DEPLOYMENT.md) only after approval.

## Pending review

No known P0 defect remains on the tested paths. The closing chapter took 31.2 ms per frame in the refined software-rendering sweep, up from 25.8 ms. Physical hardware, assistive technology, other browser engines and field INP remain untested. LinkedIn blocked automated verification. Internshala status, exact dates for Skill Nexis and TSDW, precise IIT Bombay award wording, and the sources of the KIP and Housing reporting differences remain unconfirmed. The [refinement report](PORTFOLIO_REFINEMENT_REPORT.md) links to the evidence and implementation choices.
