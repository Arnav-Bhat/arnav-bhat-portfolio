"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { QualityTier } from "@/lib/design-tokens";

export type QualityPreference = "auto" | QualityTier;
export type MotionPreference = "system" | "standard" | "reduced";

interface ExperienceContextValue {
  qualityPreference: QualityPreference;
  resolvedTier: QualityTier;
  setQualityPreference: (pref: QualityPreference) => void;
  reportFrameTimeMs: (frameMs: number) => void;
  webglSupported: boolean;
  webglFailed: boolean;
  markWebglFailed: () => void;
  motionPreference: MotionPreference;
  setMotionPreference: (pref: MotionPreference) => void;
  prefersReducedMotion: boolean;
  activeChapter: number;
  setActiveChapter: (chapter: number) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGL2RenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

function detectInitialAutoTier(): QualityTier {
  if (typeof window === "undefined") return "balanced";
  if (!detectWebGLSupport()) return "lite";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return "lite";

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const narrowViewport = window.innerWidth < 768;

  if (narrowViewport || cores <= 4 || memory <= 4) {
    return "balanced";
  }
  return "high";
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function ExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [qualityPreference, setQualityPreference] =
    useState<QualityPreference>("auto");
  const [autoTier, setAutoTier] = useState<QualityTier>("balanced");
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [webglFailed, setWebglFailed] = useState<boolean>(false);
  const [motionPreference, setMotionPreference] =
    useState<MotionPreference>("system");
  const [activeChapter, setActiveChapter] = useState<number>(0);

  const systemReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  // Hysteresis accumulators stored outside state to avoid re-renders on every frame.
  const frameStatsRef = React.useRef({
    slowHighFrames: 0,
    slowBalancedFrames: 0,
    lastDownshiftAt: 0,
  });

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setWebglSupported(detectWebGLSupport());
      setAutoTier(detectInitialAutoTier());
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const prefersReducedMotion =
    motionPreference === "reduced" ||
    (motionPreference === "system" && systemReducedMotion);

  const resolvedTier: QualityTier = useMemo(() => {
    if (!webglSupported || webglFailed) return "lite";
    if (prefersReducedMotion && qualityPreference === "auto") return "lite";
    return qualityPreference === "auto" ? autoTier : qualityPreference;
  }, [
    autoTier,
    prefersReducedMotion,
    qualityPreference,
    webglFailed,
    webglSupported,
  ]);

  const markWebglFailed = useCallback(() => {
    setWebglFailed(true);
  }, []);

  /**
   * Sustained frame-time monitor with cooldown hysteresis to avoid tier oscillation.
   */
  const reportFrameTimeMs = useCallback(
    (frameMs: number) => {
      if (qualityPreference !== "auto") return;
      const now = performance.now();
      const stats = frameStatsRef.current;

      if (frameMs > 250 || now - stats.lastDownshiftAt < 5000) return;

      if (autoTier === "high") {
        if (frameMs > 26) {
          stats.slowHighFrames += 1;
        } else {
          stats.slowHighFrames = Math.max(0, stats.slowHighFrames - 1);
        }
        if (stats.slowHighFrames >= 45) {
          stats.slowHighFrames = 0;
          stats.lastDownshiftAt = now;
          setAutoTier("balanced");
        }
      } else if (autoTier === "balanced") {
        if (frameMs > 42) {
          stats.slowBalancedFrames += 1;
        } else {
          stats.slowBalancedFrames = Math.max(0, stats.slowBalancedFrames - 1);
        }
        if (stats.slowBalancedFrames >= 60) {
          stats.slowBalancedFrames = 0;
          stats.lastDownshiftAt = now;
          setAutoTier("lite");
        }
      }
    },
    [autoTier, qualityPreference],
  );

  const value = useMemo<ExperienceContextValue>(
    () => ({
      qualityPreference,
      resolvedTier,
      setQualityPreference,
      reportFrameTimeMs,
      webglSupported,
      webglFailed,
      markWebglFailed,
      motionPreference,
      setMotionPreference,
      prefersReducedMotion,
      activeChapter,
      setActiveChapter,
    }),
    [
      activeChapter,
      markWebglFailed,
      motionPreference,
      prefersReducedMotion,
      qualityPreference,
      reportFrameTimeMs,
      resolvedTier,
      webglFailed,
      webglSupported,
    ],
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperiencePreferences(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error(
      "useExperiencePreferences must be used within ExperienceProvider",
    );
  }
  return ctx;
}
