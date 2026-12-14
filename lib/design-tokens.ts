export const DESIGN_TOKENS = {
  colors: {
    bgAbsolute: "#05070B",
    bgMidnight: "#080D16",
    bgSecondary: "#0B1220",
    surfaceElevated: "#101A2B",
    cyanPrimary: "#67E8F9",
    cyanElectric: "#22D3EE",
    blueElectric: "#2563EB",
    indigo: "#6366F1",
    violetSoft: "#A5B4FC",
    textPrimary: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#94A3B8",
    borderStructural: "#263449",
  },
  motion: {
    easeEditorial: "cubic-bezier(0.22, 1, 0.36, 1)",
    easeMechanical: "cubic-bezier(0.16, 1, 0.3, 1)",
    scrubSmooth: 0.65,
  },
  qualityTiers: {
    high: {
      label: "High",
      maxDpr: 1.75,
      particleCount: 840,
      enableBloomHalo: true,
      enablePointerParallax: true,
    },
    balanced: {
      label: "Balanced",
      maxDpr: 1.25,
      particleCount: 360,
      enableBloomHalo: false,
      enablePointerParallax: true,
    },
    lite: {
      label: "Lite",
      maxDpr: 1,
      particleCount: 0,
      enableBloomHalo: false,
      enablePointerParallax: false,
    },
  },
} as const;

export type QualityTier = keyof typeof DESIGN_TOKENS.qualityTiers;
