# Intelligence in Motion

Arnav Bhat’s AI and ML engineering portfolio. Eight chapters lead from a short introduction to an interactive workspace, engineering decisions, three projects, a capability graph, a timeline and contact links.

The Next.js App Router prerenders the homepage and all three case studies. The browser adds optional WebGL, GSAP sequences and interactive diagrams. Mobile and reduced-motion layouts use normal page flow. There is no database, external API integration or sign-in for the portfolio.

## Run locally

Use the repository root and a recent Node 24 installation. The verified environment used Node 24.21.0 and npm 11.19.0. Run `npm ci` on a fresh checkout. The existing workspace already has dependencies.

```powershell
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). Stop the development server with Ctrl+C before the production preview.

```powershell
npm run build
npm run start -- -H 127.0.0.1 -p 3000
```

## Verify

```powershell
npm run format:check
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Install Chromium once per Playwright version. The tests start a production server on 127.0.0.1 port 3100 or reuse an existing local one. Stop any older preview on that port before testing a new build. Set `$env:PORTFOLIO_TEST_PORT="3102"` for another port. To regenerate screenshots, run `$env:CAPTURE="1"` before the browser suite. Images go to `build/final/laptop` and `build/final/mobile` in the local checkout.

## Edit the portfolio

| Change | Location |
|---|---|
| Identity, social profiles, source and demo links, approved résumé or email | [content/owner.ts](content/owner.ts) |
| Project order, summaries, case evidence, screenshot captions and KIP layers | [content/projects.ts](content/projects.ts) |
| Project imagery | [public/projects](public/projects) and the corresponding source dimensions in the screenshot records |
| Education, experience and credentials | [content/journey.ts](content/journey.ts) |
| Skills and the project links that substantiate them | [content/network.ts](content/network.ts) |
| Chapter labels and IDs | [lib/motion-config.ts](lib/motion-config.ts) |
| Canonical origin | [lib/site.ts](lib/site.ts) and [deployment](docs/DEPLOYMENT.md) |

Project paths are `/projects/knowledge-intelligence-platform`, `/projects/housing-intelligence-platform` and `/projects/deskpilot`. Keep that order in the typed array. The home gallery, project index and chapter examples use it.

## Records

- [Refinement report and complaint matrix](docs/PORTFOLIO_REFINEMENT_REPORT.md)
- [Browser and regression results](docs/QA_REPORT.md) and [performance measurements](docs/PERFORMANCE_REPORT.md)
- [Content sources and uncertainties](docs/CONTENT_VERIFICATION.md)
- [Design](docs/DESIGN_SYSTEM.md) and [animation](docs/ANIMATION_ARCHITECTURE.md)
- [Vercel deployment](docs/DEPLOYMENT.md) and [development state](docs/DEVELOPMENT_STATE.md)
