"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { OWNER } from "@/content/owner";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";
import { MagneticAction } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function OriginChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useExperiencePreferences();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !contentRef.current) {
      return;
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=75%",
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            onUpdate: (self) => {
              scrollState.originProgress = self.progress;
            },
          },
        });

        tl.to(
          contentRef.current,
          {
            y: -48,
            opacity: 0.18,
            scale: 0.97,
            ease: "none",
          },
          0,
        );
      });

      mm.add("(max-width: 1023px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
          onUpdate: (self) => {
            scrollState.originProgress = self.progress;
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
      id="origin"
      ref={sectionRef}
      aria-labelledby="origin-heading"
      className="relative z-10 flex min-h-[100svh] items-center pt-20 pb-14"
    >
      <div
        ref={contentRef}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl rounded-2xl bg-gradient-to-r from-[#05070B]/82 via-[#05070B]/55 to-transparent py-4 pr-4 backdrop-blur-[2px]">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#263449] bg-[#080D16]/85 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              CH.01 · The Origin
            </span>
            <span className="text-[#263449]">|</span>
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
              {OWNER.institutionShort}
            </span>
          </div>

          <p className="mb-2 font-[family-name:var(--font-mono)] text-sm uppercase tracking-[0.18em] text-[#CBD5E1]">
            {OWNER.name}
          </p>

          <h1
            id="origin-heading"
            className="display-hero font-bold text-[#F8FAFC]"
          >
            Building{" "}
            <span className="bg-gradient-to-r from-[#67E8F9] via-[#22D3EE] to-[#A5B4FC] bg-clip-text text-transparent">
              intelligent
            </span>{" "}
            systems.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#CBD5E1] sm:text-xl">
            {OWNER.heroStatement}
          </p>

          <p className="mt-3 font-[family-name:var(--font-mono)] text-xs text-[#94A3B8] sm:text-sm">
            {OWNER.degree} · {OWNER.educationPeriod}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticAction href="#flagship" variant="primary">
              <span>Explore my work</span>
              <ArrowDown className="h-4 w-4" />
            </MagneticAction>

            <MagneticAction
              href={OWNER.links.github}
              external
              variant="secondary"
            >
              <GitHubIcon className="h-4 w-4 text-[#67E8F9]" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            </MagneticAction>

            <MagneticAction
              href={OWNER.links.linkedin}
              external
              variant="secondary"
            >
              <LinkedInIcon className="h-4 w-4 text-[#A5B4FC]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            </MagneticAction>

            <MagneticAction href="#future" variant="ghost">
              <span>Get in touch</span>
            </MagneticAction>
          </div>

          {/* Minimal Scroll Indicator + Direct Skip */}
          <div className="mt-12 flex flex-wrap items-center gap-6 text-xs text-[#94A3B8]">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] uppercase tracking-widest">
              <span className="inline-block h-6 w-[1px] bg-gradient-to-b from-[#67E8F9] to-transparent" />
              <span>Scroll to disassemble the core</span>
            </div>
            <a
              href="#work"
              className="editorial-link font-[family-name:var(--font-mono)] text-[#67E8F9] hover:text-[#F8FAFC]"
            >
              Jump to selected work →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
