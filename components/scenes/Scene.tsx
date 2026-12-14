"use client";
import { useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";
import { IntelligenceCore } from "./IntelligenceCore";

function ContextEvents({ onReady }: { onReady: (v: boolean) => void }) {
  const gl = useThree((s) => s.gl);
  const { markWebglFailed } = useExperiencePreferences();
  useEffect(() => {
    const dom = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      markWebglFailed();
    };
    dom.addEventListener("webglcontextlost", lost);
    onReady(true);
    return () => {
      dom.removeEventListener("webglcontextlost", lost);
      onReady(false);
    };
  }, [gl, onReady, markWebglFailed]);
  return null;
}

export default function Scene({
  visible,
  onReady,
}: {
  visible: boolean;
  onReady: (v: boolean) => void;
}) {
  const { resolvedTier, reportFrameTimeMs, prefersReducedMotion } =
    useExperiencePreferences();
  const [hidden, setHidden] = useState(() => document.hidden);
  useEffect(() => {
    const reset = () => {
      scrollState.pointerX = scrollState.pointerY = 0;
    };
    const change = () => {
      setHidden(document.hidden);
      reset();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      scrollState.pointerX = (2 * event.clientX) / innerWidth - 1;
      scrollState.pointerY = (2 * event.clientY) / innerHeight - 1;
    };
    document.addEventListener("visibilitychange", change);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      reset();
      document.removeEventListener("visibilitychange", change);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, []);
  return (
    <div
      className="absolute inset-0"
      data-tier={resolvedTier}
      data-testid="intelligence-core-canvas"
    >
      <Canvas
        dpr={[1, DESIGN_TOKENS.qualityTiers[resolvedTier].maxDpr]}
        frameloop={!hidden && visible ? "always" : "never"}
        camera={{ position: [0, 0, 6.4], fov: 42, near: 0.1, far: 60 }}
        gl={{
          antialias: resolvedTier === "high",
          alpha: true,
          powerPreference: "default",
        }}
      >
        <ContextEvents onReady={onReady} />
        <IntelligenceCore
          tier={resolvedTier}
          reducedMotion={prefersReducedMotion}
          onFrameTimeMs={reportFrameTimeMs}
        />
      </Canvas>
    </div>
  );
}
