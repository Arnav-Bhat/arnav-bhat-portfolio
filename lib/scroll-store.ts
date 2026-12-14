/**
 * Mutable high-frequency animation state shared between GSAP ScrollTrigger
 * and the persistent React Three Fiber render loop without triggering React re-renders.
 */
export interface CinematicScrollState {
  /** Overall page normalized progress 0..1 */
  globalProgress: number;
  /** Chapter 1 (The Origin) hero reveal/disassembly progress 0..1 */
  originProgress: number;
  /** Chapter 2 (The Engineer) structure formation progress 0..1 */
  engineerProgress: number;
  /** Chapter 3 (The Flagship) KIP assembly progress 0..1 */
  flagshipProgress: number;
  /** Chapter 4 (Beneath the Interface) exploded stack progress 0..1 */
  architectureProgress: number;
  /** Chapter 5 (Selected Works) gallery progress 0..1 */
  worksProgress: number;
  /** Chapter 6 (Intelligence Network) graph settle progress 0..1 */
  networkProgress: number;
  /** Chapter 7 (The Journey) timeline path progress 0..1 */
  journeyProgress: number;
  /** Chapter 8 (The Future) convergence progress 0..1 */
  futureProgress: number;
  /** Normalized pointer coordinates (-1..1) for subtle parallax */
  pointerX: number;
  pointerY: number;
  /** Active chapter index 0..7 */
  activeChapter: number;
}

export const scrollState: CinematicScrollState = {
  globalProgress: 0,
  originProgress: 0,
  engineerProgress: 0,
  flagshipProgress: 0,
  architectureProgress: 0,
  worksProgress: 0,
  networkProgress: 0,
  journeyProgress: 0,
  futureProgress: 0,
  pointerX: 0,
  pointerY: 0,
  activeChapter: 0,
};
