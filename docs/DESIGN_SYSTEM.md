# Design system

The dark field and cyan orbit persist across the eight chapters. The first heading names Arnav. Space Grotesk sets headings, Inter carries explanations and Geist Mono marks chapter numbers, status and technical labels. Near-white body copy sits on midnight surfaces. Cyan marks KIP, mint distinguishes Housing and violet marks DeskPilot. Labels and diagrams carry meaning alongside color.

## Layout

- [Global CSS](../app/globals.css) defines the palette, wrap, fluid typography and interaction states. The main wrap caps at 82rem. Headings respond to both width and height. The fixed 66px header has a 68px scroll allowance.
- At 64rem wide and 43rem high, the flagship and work stages can stick if motion is enabled. Narrower or shorter screens stack the content. A collapsed menu takes over below the full navigation width. The 320px layout drops the small brand subtitle.
- The flagship holds the overview aspect ratio. Each module uses contain sizing and its original proportions. In case studies the frame follows the source. A native dialog offers fit and actual size. Keep the test-data disclosure with KIP captures.
- Use the shared project actions for case, source and optional demo links. A missing demo is omitted. A separate project index, adjacent navigation and All work keep each route connected to the portfolio.
- Preserve visible keyboard focus. The constellation uses a circular keyboard ring. Buttons and the connection list provide equivalent text and interaction on narrow displays. Never hide an overflowing page globally.

Before accepting changes to copy or assets, check the short laptop and narrow phone matrix in [QA](QA_REPORT.md). Recheck the seven clip boundaries in [ScreenExplorer](../components/projects/ScreenExplorer.tsx) if the overview capture changes.
