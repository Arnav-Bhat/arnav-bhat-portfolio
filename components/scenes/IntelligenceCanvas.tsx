"use client";

import { Component, useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function IntelligenceCanvas() {
  const { resolvedTier, markWebglFailed, activeChapter } =
    useExperiencePreferences();
  const [ready, setReady] = useState(false);
  const lite = resolvedTier === "lite";
  const [canRender, setCanRender] = useState(false);
  useEffect(() => {
    if (lite || canRender) return;
    // Avoid importing the renderer or letting it throw on unsupported devices.
    const check = requestAnimationFrame(() => {
      try {
        const context = document.createElement("canvas").getContext("webgl2");
        if (!context) return markWebglFailed();
        context.getExtension("WEBGL_lose_context")?.loseContext();
        setCanRender(true);
      } catch {
        markWebglFailed();
      }
    });
    return () => cancelAnimationFrame(check);
  }, [lite, canRender, markWebglFailed]);
  const visible = activeChapter < 3 || activeChapter >= 6;
  return (
    <div
      className="core-backdrop"
      data-end={activeChapter === 7}
      aria-hidden="true"
    >
      <div
        className="optics"
        data-testid="intelligence-core-fallback"
        hidden={ready && !lite}
      >
        <svg viewBox="0 0 600 600" fill="none">
          <defs>
            <radialGradient id="lens" cx=".65" cy=".32" r=".74">
              <stop stopColor="#d8feff" />
              <stop offset=".25" stopColor="#28d8ee" />
              <stop offset=".64" stopColor="#312e81" />
              <stop offset="1" stopColor="#05070b" />
            </radialGradient>
            <linearGradient id="orbit">
              <stop stopColor="#67e8f9" />
              <stop offset=".55" stopColor="#396a9b" />
              <stop offset="1" stopColor="#8880ff" />
            </linearGradient>
          </defs>
          <circle
            cx="300"
            cy="300"
            r="255"
            stroke="#37506a"
            strokeDasharray="1 6"
            strokeWidth="2"
          />
          <g
            className="orbital"
            style={{ animationPlayState: visible ? "running" : "paused" }}
          >
            {[25, 82, 140].map((deg, i) => (
              <g
                key={deg}
                transform={"rotate(" + deg + " 300 300)"}
                stroke="url(#orbit)"
              >
                <ellipse
                  cx="300"
                  cy="300"
                  rx="246"
                  ry={95 + i * 16}
                  strokeWidth="1.6"
                />
                <ellipse
                  cx="300"
                  cy="300"
                  rx="231"
                  ry={88 + i * 16}
                  opacity=".42"
                />
                <circle cx="546" cy="300" r="5" fill="#c8fbff" />
              </g>
            ))}
            <circle
              cx="300"
              cy="300"
              r="134"
              stroke="#67e8f9"
              strokeDasharray="2 10"
            />
            <circle cx="300" cy="300" r="81" fill="url(#lens)" />
            {[0, 30, 60, 90, 120, 150].map((a) => (
              <path
                key={a}
                transform={"rotate(" + a + " 300 300)"}
                d="M300 188 397 356H203Z"
                stroke="url(#orbit)"
                opacity=".62"
              />
            ))}
          </g>
        </svg>
      </div>
      {!lite && canRender && (
        <SceneBoundary onFailure={markWebglFailed}>
          <Scene visible={visible} onReady={setReady} />
        </SceneBoundary>
      )}
    </div>
  );
}
