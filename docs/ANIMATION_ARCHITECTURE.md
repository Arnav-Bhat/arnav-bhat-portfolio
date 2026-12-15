# Motion and rendering

## Ownership

[MotionOrchestrator](../components/experience/MotionOrchestrator.tsx) measures sections on resize, ResizeObserver updates and page restoration. A passive listener coalesces scroll changes into one animation frame. Camera values live in [scrollState](../lib/scroll-store.ts). React receives discrete chapter and gallery changes. Native scrolling owns wheel, keyboard and touch. The previous Lenis integration is inactive.

[Timelines](../components/experience/timelines.ts) load only on a motion-enabled wide and tall viewport. A GSAP context owns the intro drift, engineer text, assembly and timeline strokes. Revert cleans up on unmount or mode change. No JS pin spacers determine document height. When changing breakpoints, update both the CSS and the media query in the orchestrator.

## Interaction boundaries

- The flagship uses seven clipped samples of one genuine overview in a shared perspective container. Translation and rotation converge before the underlying image takes over. Reverse scrolling scrubs the same sequence. Selecting a tab or opening the dialog settles the inspector and preserves the chosen module as the reader scrolls back. The assembly replays on a fresh visit. Image dimensions and the frame stay independent of module selection.
- In [WorksChapter](../components/experience/chapters/WorksChapter.tsx), the sticky stage reads native travel between its top and bottom minus the viewport. The nearest of three project positions wins. The first and last quarters show KIP and DeskPilot. The middle half shows Housing. Controls write a position inside the corresponding interval. Inactive panels are inert. A focused link leaving view hands focus to the active selector. The stacked layout clears the transform and inert states.
- [PortfolioLink](../components/navigation/PortfolioLink.tsx) hands keyboard focus to visible same-page targets. Repeating the current fragment scrolls the target back into view without duplicating history. Leaving the homepage for a project removes a stale fragment from the current history entry so Back restores the precise scroll offset. An explicit All work link returns to the beginning of Work. The preference provider realigns the initial fragment in either motion mode and leaves browser history restoration alone.
- [NetworkChapter](../components/experience/chapters/NetworkChapter.tsx) keeps separate preview, selection and filter values. Mouse hover temporarily changes edges. It never changes the selected panel. A click, Enter or Space toggles the selection. Another choice replaces it. Empty space, Escape, Clear selection and incompatible filters reset it. SVG keyboard focus uses a dashed circle. The HTML list shares the selection and connection evidence.

## Graphics

The homepage renders an SVG orbit immediately. Automatic mode starts with that lighter view on coarse or narrow displays. On larger screens with WebGL 2, the scene loads asynchronously. The renderer stops drawing during the approach, work and network chapters and while the document is hidden. Case pages do not mount their own scene. The Next.js route cache may retain a hidden tree with its effects deactivated.

High caps pixel ratio at 1.5 and uses 840 particles. Balanced caps it at 1.1 and uses 360 particles. Devices reporting at most four cores or 4 GB start at Balanced on desktop. Frame intervals above 26 ms accumulate toward 45 slow frames on High. Above 42 ms, 60 slow frames on Balanced trigger Lite. Faster samples reduce the counters. Pauses above 250 ms are ignored and a five-second cooldown separates changes. Manual quality is session-local. Reduced motion takes priority. Unsupported WebGL, renderer failure and context loss leave the SVG and HTML usable.

The scene reuses vectors, geometries and typed buffers. The shader particle attributes are deterministic. Expensive full-screen post-processing is absent. R3F owns mounted scene objects, explicit geometric resources are disposed and listeners are removed on teardown. See [performance](PERFORMANCE_REPORT.md) for the practical limits of software rendering.
