"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/brand/SocialIcons";
import { KIP_SCREENSHOTS, PROJECTS } from "@/content/projects";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";

gsap.registerPlugin(ScrollTrigger);

export function FlagshipChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const blueprintRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const kpiRefs = useRef<Array<HTMLDivElement | null>>([]);
  const chartCardRef = useRef<HTMLDivElement>(null);
  const actionsCardRef = useRef<HTMLDivElement>(null);
  const docsCardRef = useRef<HTMLDivElement>(null);
  const realScreenRef = useRef<HTMLDivElement>(null);

  const { prefersReducedMotion } = useExperiencePreferences();
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const kip = PROJECTS[0];
  const activeScreen = KIP_SCREENSHOTS[activeScreenIdx] ?? KIP_SCREENSHOTS[0];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !stageRef.current) {
      return;
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=145%",
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            onUpdate: (self) => {
              scrollState.flagshipProgress = self.progress;
            },
          },
        });

        // Initial spatial separation before alignment
        gsap.set(frameRef.current, {
          rotateX: 16,
          rotateY: -8,
          scale: 0.9,
          opacity: 0.55,
        });
        gsap.set(sidebarRef.current, { x: -130, z: 110, opacity: 0 });
        gsap.set(headerRef.current, { y: -75, z: 95, opacity: 0 });
        gsap.set(kpiRefs.current.filter(Boolean), {
          y: 45,
          z: 140,
          rotateX: -14,
          opacity: 0,
        });
        gsap.set(chartCardRef.current, {
          x: -95,
          y: 35,
          rotateY: 14,
          opacity: 0,
        });
        gsap.set(actionsCardRef.current, {
          x: 110,
          y: -25,
          rotateY: -14,
          opacity: 0,
        });
        gsap.set(docsCardRef.current, { y: 80, z: 90, opacity: 0 });
        gsap.set(realScreenRef.current, { opacity: 0, scale: 0.985 });

        // Choreographed assembly timeline (0 -> 1)
        tl.to(
          frameRef.current,
          { rotateX: 0, rotateY: 0, scale: 1, opacity: 1, duration: 0.28 },
          0,
        )
          .to(
            sidebarRef.current,
            { x: 0, z: 0, opacity: 1, duration: 0.24, ease: "power3.out" },
            0.08,
          )
          .to(
            headerRef.current,
            { y: 0, z: 0, opacity: 1, duration: 0.22, ease: "power3.out" },
            0.14,
          )
          .to(
            kpiRefs.current.filter(Boolean),
            {
              y: 0,
              z: 0,
              rotateX: 0,
              opacity: 1,
              stagger: 0.05,
              duration: 0.24,
              ease: "power3.out",
            },
            0.22,
          )
          .to(
            chartCardRef.current,
            {
              x: 0,
              y: 0,
              rotateY: 0,
              opacity: 1,
              duration: 0.25,
              ease: "power3.out",
            },
            0.36,
          )
          .to(
            actionsCardRef.current,
            {
              x: 0,
              y: 0,
              rotateY: 0,
              opacity: 1,
              duration: 0.25,
              ease: "power3.out",
            },
            0.4,
          )
          .to(
            docsCardRef.current,
            { y: 0, z: 0, opacity: 1, duration: 0.24, ease: "power3.out" },
            0.46,
          )
          // Subtle boundary settle pulse, fade blueprint out, then reveal genuine screenshot
          .to(
            frameRef.current,
            {
              boxShadow: "0 0 42px rgba(34, 211, 238, 0.22)",
              duration: 0.12,
            },
            0.66,
          )
          .to(
            blueprintRef.current,
            { opacity: 0, duration: 0.14, ease: "power2.inOut" },
            0.7,
          )
          .to(
            realScreenRef.current,
            { opacity: 1, scale: 1, duration: 0.18, ease: "power2.out" },
            0.76,
          );
      });

      mm.add("(max-width: 1023px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
          scrub: 0.5,
          onUpdate: (self) => {
            scrollState.flagshipProgress = self.progress;
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="flagship"
      ref={sectionRef}
      aria-labelledby="flagship-heading"
      className="relative z-10 scroll-mt-20 border-t border-[#263449]/60 bg-[#05070B]/92 pt-20 pb-12 lg:pt-20 lg:pb-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Metadata & Immediate Access Bar (never gated behind scroll animation) */}
        <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[#67E8F9]">
                CH.03 · The Flagship
              </span>
              <span className="rounded border border-[#263449] bg-[#0B1220] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1]">
                KIP v2.0.0
              </span>
            </div>
            <h2
              id="flagship-heading"
              className="display-chapter mt-2 font-bold text-[#F8FAFC]"
            >
              Knowledge Intelligence Platform
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {kip.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={kip.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#0B1220] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-[#67E8F9]" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            </a>
            {kip.liveUrl && (
              <a
                href={kip.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#0B1220] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" />
                <span>Live App</span>
              </a>
            )}
            <Link
              href="/projects/knowledge-intelligence-platform"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#05070B] transition-colors hover:bg-[#22D3EE]"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Full Case Study</span>
            </Link>
          </div>
        </div>

        {/* Spatial Assembly Stage (Desktop scrubbed 3D assembly -> Real KIP Screenshot) */}
        <div
          ref={stageRef}
          className="relative"
          style={{ perspective: "1400px" }}
        >
          <div
            ref={frameRef}
            className="relative overflow-hidden rounded-2xl border border-[#263449] bg-[#080D16] shadow-2xl"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Reconstructed Spatial Assembly Blueprint (Visible during scroll construction on desktop) */}
            {!prefersReducedMotion && (
              <div
                ref={blueprintRef}
                className="hidden h-[460px] grid-cols-12 gap-3 p-4 lg:grid"
                aria-hidden="true"
              >
                {/* Left Sidebar Fragment */}
                <div
                  ref={sidebarRef}
                  className="col-span-3 flex flex-col justify-between rounded-xl border border-[#263449] bg-[#0B1220] p-4"
                >
                  <div>
                    <div className="mb-4 flex items-center gap-2">
                      <span className="h-6 w-6 rounded bg-[#22D3EE]/20 border border-[#22D3EE]/50" />
                      <div>
                        <div className="text-xs font-semibold text-[#F8FAFC]">
                          KIP
                        </div>
                        <div className="font-[family-name:var(--font-mono)] text-[9px] text-[#94A3B8]">
                          Retrieve. Reason. Verify.
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-1.5 font-[family-name:var(--font-mono)] text-[11px]">
                      {[
                        "Overview",
                        "Knowledge Chat",
                        "Agent Studio",
                        "Data Intelligence",
                        "Document Library",
                        "Settings & System",
                      ].map((mod, idx) => (
                        <li
                          key={mod}
                          className={`rounded-md px-2.5 py-1.5 ${
                            idx === 0
                              ? "border border-[#22D3EE]/40 bg-[#22D3EE]/12 text-[#67E8F9]"
                              : "text-[#94A3B8]"
                          }`}
                        >
                          {mod}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-[#263449] bg-[#080D16] p-2.5 font-[family-name:var(--font-mono)] text-[10px] text-[#94A3B8]">
                    Release Acceptance Lab · v2.0.0
                  </div>
                </div>

                {/* Main Workspace Column */}
                <div className="col-span-9 flex flex-col gap-3">
                  {/* Top Header Fragment */}
                  <div
                    ref={headerRef}
                    className="flex items-center justify-between rounded-xl border border-[#263449] bg-[#0B1220] px-4 py-3"
                  >
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#94A3B8]">
                        Workspace &gt; Overview
                      </div>
                      <div className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                        Workspace overview
                      </div>
                    </div>
                    <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px]">
                      <span className="rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2.5 py-1 text-[#67E8F9]">
                        API available
                      </span>
                      <span className="rounded-full border border-[#263449] bg-[#101A2B] px-2.5 py-1 text-[#CBD5E1]">
                        Spatial Assembly Blueprint
                      </span>
                    </div>
                  </div>

                  {/* 4 Staggered KPI Fragments */}
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { label: "Documents", val: "7", sub: "Retained sources" },
                      {
                        label: "Indexed chunks",
                        val: "7",
                        sub: "Limit 20,000",
                      },
                      { label: "Saved reports", val: "3", sub: "Agent Studio" },
                      {
                        label: "AI provider",
                        val: "Fixture",
                        sub: "Deterministic",
                      },
                    ].map((card, i) => (
                      <div
                        key={card.label}
                        ref={(el) => {
                          kpiRefs.current[i] = el;
                        }}
                        className="rounded-xl border border-[#263449] bg-[#101A2B]/90 p-3"
                      >
                        <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#94A3B8]">
                          {card.label}
                        </div>
                        <div className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#F8FAFC]">
                          {card.val}
                        </div>
                        <div className="text-[10px] text-[#67E8F9]">
                          {card.sub}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Middle Chart + Quick Actions */}
                  <div className="grid grid-cols-12 gap-3">
                    <div
                      ref={chartCardRef}
                      className="col-span-7 rounded-xl border border-[#263449] bg-[#0B1220] p-4"
                    >
                      <div className="text-xs font-medium text-[#F8FAFC]">
                        Knowledge activity
                      </div>
                      <svg
                        viewBox="0 0 360 110"
                        className="mt-3 h-28 w-full"
                        fill="none"
                      >
                        <line
                          x1="0"
                          y1="95"
                          x2="360"
                          y2="95"
                          stroke="#263449"
                        />
                        <path
                          d="M 10 95 L 240 95 Q 305 90 348 16"
                          stroke="#22D3EE"
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>
                    <div
                      ref={actionsCardRef}
                      className="col-span-5 rounded-xl border border-[#263449] bg-[#0B1220] p-4"
                    >
                      <div className="text-xs font-medium text-[#F8FAFC]">
                        Quick actions
                      </div>
                      <div className="mt-3 space-y-2">
                        <div className="rounded-lg bg-[#22D3EE]/20 border border-[#22D3EE]/40 px-3 py-2 text-xs font-semibold text-[#67E8F9]">
                          Upload documents
                        </div>
                        <div className="rounded-lg border border-[#263449] bg-[#101A2B] px-3 py-2 text-xs text-[#CBD5E1]">
                          Ask a question · Cited retrieval
                        </div>
                        <div className="rounded-lg border border-[#263449] bg-[#101A2B] px-3 py-2 text-xs text-[#CBD5E1]">
                          Launch an agent · Bounded profile
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Recent Documents */}
                  <div
                    ref={docsCardRef}
                    className="rounded-xl border border-[#263449] bg-[#0B1220] px-4 py-3"
                  >
                    <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                      <span className="font-medium text-[#F8FAFC]">
                        Recent documents
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#67E8F9]">
                        quarterly-revenue.csv · finch-brief.txt · elm-brief.txt
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Genuine KIP Release Screenshot Overlay (Settles cleanly after blueprint fades on desktop) */}
            <div
              ref={realScreenRef}
              className="bg-[#05070B] lg:absolute lg:inset-0 lg:z-10"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#05070B] lg:h-full lg:aspect-auto">
                <Image
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-contain object-top"
                  priority={activeScreenIdx === 0}
                />
              </div>
            </div>
          </div>

          {/* Interactive Module Switcher & Authentic Fixture Disclosure */}
          <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-[#263449] bg-[#080D16]/95 p-4 lg:flex-row lg:items-center">
            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="KIP application screenshots"
            >
              {KIP_SCREENSHOTS.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={activeScreenIdx === idx}
                  onClick={() => setActiveScreenIdx(idx)}
                  className={`min-h-[38px] rounded-md px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs transition-colors ${
                    activeScreenIdx === idx
                      ? "bg-[#67E8F9] font-semibold text-[#05070B]"
                      : "border border-[#263449] bg-[#0B1220] text-[#CBD5E1] hover:border-[#67E8F9]/60"
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>

            <div className="max-w-xl text-xs leading-relaxed text-[#94A3B8]">
              <span className="mr-2 inline-block rounded border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#67E8F9]">
                Genuine v2.0.0 Capture · Synthetic Fixture
              </span>
              {activeScreen.caption}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
