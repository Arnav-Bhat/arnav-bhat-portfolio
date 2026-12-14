"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { KIP_ARCHITECTURE_LAYERS, PROJECTS } from "@/content/projects";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";

gsap.registerPlugin(ScrollTrigger);

export function ArchitectureChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(3);
  const { prefersReducedMotion } = useExperiencePreferences();

  const kip = PROJECTS[0];
  const selectedLayer =
    KIP_ARCHITECTURE_LAYERS[selectedLayerIdx] ?? KIP_ARCHITECTURE_LAYERS[0];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        end: "bottom 35%",
        scrub: 0.55,
        onUpdate: (self) => {
          scrollState.architectureProgress = self.progress;
        },
      });

      const layers = layerRefs.current.filter(Boolean);
      if (layers.length > 0) {
        gsap.fromTo(
          layers,
          {
            y: (i) => -i * 12,
            x: (i) => (i % 2 === 0 ? -18 : 18),
            opacity: 0.45,
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              end: "center 45%",
              scrub: 0.5,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      aria-labelledby="architecture-heading"
      className="relative z-10 scroll-mt-20 border-t border-[#263449]/60 bg-[#080D16]/94 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[#67E8F9]">
            CH.04 · Beneath the Interface
          </p>
          <h2
            id="architecture-heading"
            className="display-chapter mt-3 font-bold text-[#F8FAFC]"
          >
            Exploded system architecture.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
            Beneath KIP&apos;s interface is a bounded single-host architecture
            separating workspace authorization, durable ingestion, hybrid
            retrieval, and deterministic spreadsheet analytics. Select any layer
            to inspect verified repository behavior.
          </p>
        </div>

        {/* Exploded Spatial Stack + Inspector */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: 7 Interactive Architectural Layers with Data-Flow Conduit */}
          <div className="relative lg:col-span-7">
            {/* Animated Vertical Data-Flow Conduit */}
            <svg
              className="pointer-events-none absolute left-6 top-6 bottom-6 w-4"
              aria-hidden="true"
            >
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="100%"
                stroke="#263449"
                strokeWidth="2"
              />
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="100%"
                stroke="#22D3EE"
                strokeWidth="2"
                className="animate-flow-pulse"
              />
            </svg>

            <div className="space-y-3 pl-10">
              {KIP_ARCHITECTURE_LAYERS.map((layer, idx) => {
                const active = selectedLayerIdx === idx;
                return (
                  <button
                    key={layer.id}
                    ref={(el) => {
                      layerRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setSelectedLayerIdx(idx)}
                    aria-pressed={active}
                    className={`group relative w-full rounded-xl border p-4 text-left transition-all ${
                      active
                        ? "border-[#67E8F9] bg-[#101A2B] shadow-[0_0_28px_rgba(34,211,238,0.14)]"
                        : "border-[#263449] bg-[#0B1220]/90 hover:border-[#67E8F9]/45 hover:bg-[#101A2B]/65"
                    }`}
                  >
                    {/* Node Connector Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 transition-colors ${
                        active
                          ? "border-[#67E8F9] bg-[#22D3EE]"
                          : "border-[#263449] bg-[#05070B]"
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-[family-name:var(--font-mono)] text-xs text-[#67E8F9]">
                          {layer.index}
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                          {layer.title}
                        </span>
                      </div>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                        {layer.components.length} modules
                      </span>
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
                      {layer.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Layer Detail + Verified Metrics & Honest Limits */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#263449] bg-[#0B1220] p-6">
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#67E8F9]">
                  Layer {selectedLayer.index} Inspection
                </span>
                <span className="rounded bg-[#101A2B] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1]">
                  docs/Architecture.md
                </span>
              </div>

              <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#F8FAFC]">
                {selectedLayer.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                {selectedLayer.responsibility}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedLayer.components.map((comp) => (
                  <span
                    key={comp}
                    className="rounded border border-[#263449] bg-[#080D16] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1]"
                  >
                    {comp}
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/8 p-3.5 text-xs leading-relaxed text-[#CBD5E1]">
                <div className="mb-1 flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] uppercase text-[#67E8F9]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified Repository Evidence</span>
                </div>
                {selectedLayer.verifiedDetail}
              </div>
            </div>

            {/* Verified Benchmark Strip */}
            <div className="grid grid-cols-2 gap-3">
              {kip.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[#263449] bg-[#0B1220] p-4"
                >
                  <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#67E8F9]">
                    {metric.value}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#94A3B8]">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>

            {/* Explicit Engineering Boundaries */}
            <div className="rounded-xl border border-[#263449] bg-[#05070B]/90 p-5">
              <div className="mb-2.5 flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#A5B4FC]">
                <ShieldAlert className="h-4 w-4" />
                <span>Documented Boundaries &amp; Neutral Results</span>
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[#94A3B8]">
                {kip.limitations.slice(0, 3).map((limit) => (
                  <li key={limit} className="flex gap-2">
                    <span className="text-[#67E8F9]">•</span>
                    <span>{limit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
