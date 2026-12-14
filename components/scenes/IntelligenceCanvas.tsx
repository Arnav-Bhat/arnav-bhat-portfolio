"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";
import { IntelligenceCore } from "./IntelligenceCore";

/**
 * Polished static/SVG architectural backdrop shown in Lite mode, Reduced Motion,
 * or whenever WebGL is unavailable or context is lost.
 */
function ArchitecturalCoreFallback({
  reason,
}: {
  reason: "lite" | "fallback";
}) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
      data-testid="intelligence-core-fallback"
      data-mode={reason}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 38%, rgba(34, 211, 238, 0.11), transparent 46%), radial-gradient(circle at 22% 72%, rgba(99, 102, 241, 0.09), transparent 44%), #05070B",
        }}
      />
      <div className="bg-architectural-grid absolute inset-0 opacity-45" />
      <svg
        className="absolute right-[-12%] top-[10%] h-[520px] w-[520px] opacity-40 md:right-[6%] md:h-[640px] md:w-[640px]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle
          cx="300"
          cy="300"
          r="240"
          stroke="#263449"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="210"
          ry="92"
          transform="rotate(-24 300 300)"
          stroke="#67E8F9"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="210"
          ry="92"
          transform="rotate(34 300 300)"
          stroke="#6366F1"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <polygon
          points="300,192 394,246 394,354 300,408 206,354 206,246"
          stroke="#CBD5E1"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <circle cx="300" cy="300" r="36" fill="#22D3EE" fillOpacity="0.18" />
        <circle cx="300" cy="300" r="6" fill="#67E8F9" />
      </svg>
    </div>
  );
}

export function IntelligenceCanvas() {
  const {
    resolvedTier,
    prefersReducedMotion,
    webglSupported,
    webglFailed,
    markWebglFailed,
    reportFrameTimeMs,
  } = useExperiencePreferences();

  const [mountedForScene, setMountedForScene] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  // Defer WebGL initialization until first interaction or idle post-paint so LCP/TBT remain fast.
  useEffect(() => {
    let activated = false;
    const activate = () => {
      if (activated) return;
      activated = true;
      setMountedForScene(true);
    };

    const timeoutId = window.setTimeout(activate, 2400);
    window.addEventListener("pointerdown", activate, {
      once: true,
      passive: true,
    });
    window.addEventListener("scroll", activate, { once: true, passive: true });
    window.addEventListener("keydown", activate, { once: true, passive: true });

    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("pointerdown", activate);
      window.removeEventListener("scroll", activate);
      window.removeEventListener("keydown", activate);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Track subtle pointer coordinates for fine-pointer devices only.
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || prefersReducedMotion) return;

    const onPointerMove = (e: PointerEvent) => {
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [prefersReducedMotion]);

  if (!webglSupported || webglFailed) {
    return <ArchitecturalCoreFallback reason="fallback" />;
  }

  if (resolvedTier === "lite" || !mountedForScene) {
    return <ArchitecturalCoreFallback reason="lite" />;
  }

  const maxDpr = DESIGN_TOKENS.qualityTiers[resolvedTier].maxDpr;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
      data-testid="intelligence-core-canvas"
      data-tier={resolvedTier}
    >
      <Canvas
        dpr={[1, maxDpr]}
        frameloop={tabVisible ? "always" : "never"}
        camera={{ position: [0, 0, 6.4], fov: 42, near: 0.1, far: 60 }}
        gl={{
          antialias: resolvedTier === "high",
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          const handleContextLost = (e: Event) => {
            e.preventDefault();
            markWebglFailed();
          };
          dom.addEventListener("webglcontextlost", handleContextLost, false);
        }}
      >
        <IntelligenceCore
          tier={resolvedTier}
          reducedMotion={prefersReducedMotion}
          onFrameTimeMs={reportFrameTimeMs}
        />
      </Canvas>
    </div>
  );
}
