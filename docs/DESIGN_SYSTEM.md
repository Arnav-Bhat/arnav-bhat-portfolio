# Design System — Intelligence in Motion

## Visual Philosophy
**Intelligence emerges when individual components connect into meaningful systems.**  
The interface pairs near-black studio surfaces (`#05070B` to `#101A2B`) with restrained cyan (`#67E8F9`, `#22D3EE`) and indigo (`#6366F1`, `#A5B4FC`) optical illumination. High-contrast typography and generous negative space ensure readability without decorative clutter.

## Color Tokens (`lib/design-tokens.ts` & `app/globals.css`)
| Token | Hex | Role |
|---|---|---|
| `--bg-absolute` | `#05070B` | Primary canvas & hero environment |
| `--bg-midnight` | `#080D16` | Elevated panels & structural frames |
| `--bg-secondary` | `#0B1220` | Interactive surfaces & cards |
| `--surface-elevated` | `#101A2B` | Active inspector & selected states |
| `--cyan-primary` | `#67E8F9` | Primary CTA, active indicators, key metrics |
| `--cyan-electric` | `#22D3EE` | Data-flow pulses & optical highlights |
| `--blue-electric` | `#2563EB` | Supporting cool spectrum accent |
| `--indigo` | `#6366F1` | Secondary agentic/ML accent |
| `--violet-soft` | `#A5B4FC` | Labels, secondary badges & boundary callouts |
| `--text-primary` | `#F8FAFC` | Headings & primary body copy |
| `--text-secondary` | `#CBD5E1` | Editorial paragraphs & supporting copy |
| `--text-muted` | `#94A3B8` | Technical metadata, captions & caveats |
| `--border-structural` | `#263449` | Architectural hairlines & component borders |

## Typography
Self-hosted via `next/font/google`:
- **Display (`--font-display`)**: Space Grotesk — fluid `clamp()` scales (`display-hero` `2.65rem..6.5rem`, `display-chapter` `2rem..4.25rem`).
- **Body (`--font-sans`)**: Inter — comfortable reading line length (`max-w-2xl` / `max-w-3xl`).
- **Technical Labels (`--font-mono`)**: Geist Mono — chapter codes (`CH.01`..`CH.08`), metrics, repository paths, and status chips.

## Brand Identity (`AB` Monogram)
Original SVG architectural monogram (`components/brand/ABMonogram.tsx`, `app/icon.svg`, `public/brand/ab-monogram.svg`) combining a chamfered octagonal frame with interlocking A/B planes and a `#22D3EE` datum node. Integrated into the top navigation bar, favicon, Open Graph preview (`app/opengraph-image.tsx`), and closing footer.
