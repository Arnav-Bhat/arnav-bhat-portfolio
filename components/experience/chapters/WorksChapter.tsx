"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/brand/SocialIcons";
import { HOUSING_SCREENSHOTS, PROJECTS } from "@/content/projects";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";
import { DeskPilotWorkflowDiagram } from "@/components/projects/DeskPilotWorkflowDiagram";

gsap.registerPlugin(ScrollTrigger);

const SCATTER_POINTS = [
  { x: 18, y: 84 },
  { x: 42, y: 72 },
  { x: 68, y: 69 },
  { x: 96, y: 58 },
  { x: 124, y: 53 },
  { x: 152, y: 44 },
  { x: 180, y: 39 },
  { x: 208, y: 28 },
  { x: 238, y: 22 },
  { x: 264, y: 15 },
];

export function WorksChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<SVGPathElement>(null);
  const [housingShotIdx, setHousingShotIdx] = useState(0);
  const { prefersReducedMotion } = useExperiencePreferences();

  const housing = PROJECTS[1];
  const deskpilot = PROJECTS[2];
  const kip = PROJECTS[0];
  const activeHousingShot =
    HOUSING_SCREENSHOTS[housingShotIdx] ?? HOUSING_SCREENSHOTS[0];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !trackRef.current)
      return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${Math.max(600, getScrollDistance())}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              scrollState.worksProgress = self.progress;
            },
          },
        });
      });

      if (curveRef.current) {
        const length = curveRef.current.getTotalLength();
        gsap.set(curveRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(curveRef.current, {
          strokeDashoffset: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 20%",
            scrub: 0.5,
          },
        });
      }
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="works-heading"
      className="relative z-10 scroll-mt-20 overflow-hidden border-t border-[#263449]/60 bg-[#05070B]/95 pt-18 pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[#67E8F9]">
              CH.05 · Selected Works
            </p>
            <h2
              id="works-heading"
              className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl"
            >
              Applied ML &amp; agentic engineering.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Each system balances predictive or generative capability with
            explainability, explicit failure boundaries, and reproducible
            verification.
          </p>
        </div>

        {/* Exhibition Track: horizontal scroll-driven on desktop, clean vertical on mobile */}
        <div className="overflow-visible">
          <div
            ref={trackRef}
            className="flex flex-col gap-8 lg:flex-row lg:items-stretch"
          >
            {/* Card A: Housing Intelligence Platform */}
            <article className="w-full shrink-0 rounded-2xl border border-[#263449] bg-[#0B1220] p-5 sm:p-6 lg:w-[820px]">
              <div className="flex flex-wrap items-start justify-between gap-4 lg:flex-nowrap">
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#67E8F9]">
                    {housing.code}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8FAFC]">
                    {housing.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#CBD5E1]">
                    {housing.summary}
                  </p>
                </div>

                {/* Data points organizing into a predictive curve */}
                <div
                  className="hidden w-52 rounded-lg border border-[#263449] bg-[#080D16] p-2.5 sm:block"
                  aria-hidden="true"
                >
                  <div className="mb-1 flex justify-between font-[family-name:var(--font-mono)] text-[9px] text-[#94A3B8]">
                    <span>XGBOOST FIT</span>
                    <span className="text-[#67E8F9]">R² 0.8934</span>
                  </div>
                  <svg viewBox="0 0 280 96" className="h-16 w-full" fill="none">
                    {SCATTER_POINTS.map((pt, i) => (
                      <circle
                        key={i}
                        cx={pt.x}
                        cy={pt.y}
                        r="3"
                        fill="#6366F1"
                        fillOpacity="0.85"
                      />
                    ))}
                    <path
                      ref={curveRef}
                      d="M 14 86 Q 110 62 268 14"
                      stroke="#67E8F9"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>

              {/* Verified Hold-out Metrics */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {housing.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-[#263449] bg-[#080D16] p-3"
                  >
                    <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#94A3B8]">
                      {m.label}
                    </div>
                    <div className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold text-[#F8FAFC]">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                Evaluated on fixed 80/20 test split of House Price India.csv
                (14,620 records); does not guarantee unseen market
                generalization.
              </p>

              {/* Genuine Screenshot Gallery */}
              <div className="mt-4 overflow-hidden rounded-xl border border-[#263449] bg-[#05070B]">
                <div className="relative aspect-[16/9] w-full bg-[#F8FAFC]/5 lg:h-[205px] lg:aspect-auto">
                  <Image
                    src={activeHousingShot.src}
                    alt={activeHousingShot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#263449] bg-[#080D16] px-3 py-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {HOUSING_SCREENSHOTS.map((shot, i) => (
                      <button
                        key={shot.id}
                        type="button"
                        onClick={() => setHousingShotIdx(i)}
                        className={`rounded px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] transition-colors ${
                          housingShotIdx === i
                            ? "bg-[#67E8F9] font-semibold text-[#05070B]"
                            : "border border-[#263449] bg-[#0B1220] text-[#CBD5E1] hover:border-[#67E8F9]/60"
                        }`}
                      >
                        {shot.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tech & Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {housing.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#263449] bg-[#080D16] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={housing.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D16] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-[#67E8F9]" />
                    <span>Source</span>
                    <ArrowUpRight className="h-3 w-3 text-[#94A3B8]" />
                  </a>
                  {housing.liveUrl && (
                    <a
                      href={housing.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D16] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <Link
                    href="/projects/housing-intelligence-platform"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#67E8F9] px-3.5 py-1.5 text-xs font-semibold text-[#05070B] hover:bg-[#22D3EE]"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Case Study</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Card B: DeskPilot */}
            <article className="flex w-full shrink-0 flex-col justify-between rounded-2xl border border-[#263449] bg-[#0B1220] p-6 sm:p-8 lg:w-[760px]">
              <div>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#A5B4FC]">
                  {deskpilot.code}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  {deskpilot.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {deskpilot.summary}
                </p>

                <div className="mt-5">
                  <DeskPilotWorkflowDiagram />
                </div>

                <ul className="mt-5 grid gap-2 text-xs text-[#CBD5E1] sm:grid-cols-2">
                  {deskpilot.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[#263449] bg-[#080D16] p-3 leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#263449]/70 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {deskpilot.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#263449] bg-[#080D16] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={deskpilot.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D16] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-[#67E8F9]" />
                    <span>Source</span>
                    <ArrowUpRight className="h-3 w-3 text-[#94A3B8]" />
                  </a>
                  <Link
                    href="/projects/deskpilot"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#4338CA]"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Case Study</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Card C: KIP Case Study Recap & Direct Access */}
            <article className="flex w-full shrink-0 flex-col justify-between rounded-2xl border border-[#263449] bg-[#080D16] p-6 sm:p-8 lg:w-[460px]">
              <div>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#67E8F9]">
                  {kip.code} · DEEP DIVE
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8FAFC]">
                  {kip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  Explore the full v2.0.0 technical case study, retrieval
                  ablation findings (including negative and neutral results),
                  and release verification limits.
                </p>

                <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-[#94A3B8]">
                  {kip.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-lg border border-[#263449] bg-[#0B1220] p-3 text-[#CBD5E1]"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#263449]/70 pt-5">
                <a
                  href={kip.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#0B1220] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-[#67E8F9]" />
                  <span>Source</span>
                </a>
                <Link
                  href="/projects/knowledge-intelligence-platform"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-1.5 text-xs font-semibold text-[#05070B] hover:bg-[#22D3EE]"
                >
                  <span>Read KIP Case Study →</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
