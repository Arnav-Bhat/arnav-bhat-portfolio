// Shared between the chapter observer and R3F. Only discrete changes go to React.
export const scrollState = {
  originProgress: 0,
  engineerProgress: 0,
  flagshipProgress: 0,
  futureProgress: 0,
  pointerX: 0,
  pointerY: 0,
};

export function trackIndex(progress: number, count: number) {
  return Math.max(0, Math.min(count - 1, Math.round(progress * (count - 1))));
}
