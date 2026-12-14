"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OWNER } from "@/content/owner";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";

gsap.registerPlugin(ScrollTrigger);

export function EngineerChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const linePathRef = useRef<SVGPathElement>(null);
  const { prefersReducedMotion } = useExperiencePreferences();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 35%",
        scrub: 0.5,
        onUpdate: (self) => {
          scrollState.engineerProgress = self.progress;
        },
      });

      const blocks = sectionRef.current?.querySelectorAll(
        "[data-engineer-block]",
      );
      if (blocks && blocks.length > 0) {
        gsap.fromTo(
          blocks,
          { y: 28, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.14,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "center 48%",
              scrub: 0.5,
            },
          },
        );
      }

      if (linePathRef.current) {
        const len = linePathRef.current.getTotalLength();
        gsap.set(linePathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(linePathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 50%",
            scrub: 0.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="engineer"
      ref={sectionRef}
      aria-labelledby="engineer-heading"
      className="relative z-10 scroll-mt-20 border-t border-[#263449]/60 bg-[#05070B]/78 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Identity Rail */}
          <div className="lg:col-span-5" data-engineer-block>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[#67E8F9]">
              CH.02 · The Engineer
            </p>
            <h2
              id="engineer-heading"
              className="display-chapter mt-3 font-bold text-[#F8FAFC]"
            >
              From raw curiosity to structured systems.
            </h2>

            <div className="mt-8 rounded-xl border border-[#263449] bg-[#080D16]/90 p-5">
              <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Academic Foundation
              </div>
              <p className="mt-1.5 text-base font-semibold text-[#F8FAFC]">
                {OWNER.degree}
              </p>
              <p className="mt-1 text-sm text-[#CBD5E1]">{OWNER.institution}</p>
              <p className="mt-2 font-[family-name:var(--font-mono)] text-xs text-[#67E8F9]">
                {OWNER.educationPeriod}
              </p>
            </div>

            {/* Structural connector line guiding into Chapter 03 */}
            <div className="mt-8 hidden lg:block" aria-hidden="true">
              <svg viewBox="0 0 320 96" className="h-24 w-full" fill="none">
                <path
                  ref={linePathRef}
                  d="M 8 8 L 8 44 L 160 44 L 160 88 L 310 88"
                  stroke="#67E8F9"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                <circle cx="8" cy="8" r="3.5" fill="#22D3EE" />
                <circle cx="310" cy="88" r="3.5" fill="#6366F1" />
              </svg>
            </div>
          </div>

          {/* Right Editorial Prose + Pillars */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {OWNER.bioParagraphs.map((paragraph, idx) => (
                <p key={`bio-${idx}`} data-engineer-block className="max-w-2xl">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Four Editorial Pillars */}
            <div
              data-engineer-block
              className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4"
            >
              {OWNER.focusPillars.map((pillar, i) => (
                <div
                  key={pillar}
                  className="rounded-lg border border-[#263449] bg-[#0B1220]/90 p-3.5 transition-colors hover:border-[#67E8F9]/50"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#94A3B8]">
                    0{i + 1}
                  </span>
                  <div className="mt-1 font-[family-name:var(--font-display)] text-sm font-semibold text-[#F8FAFC]">
                    {pillar}
                  </div>
                </div>
              ))}
            </div>

            {/* Core Areas of Focus */}
            <div data-engineer-block className="pt-2">
              <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Engineering Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {OWNER.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-[#263449] bg-[#080D16] px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[#CBD5E1]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
