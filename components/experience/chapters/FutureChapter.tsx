"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { OWNER } from "@/content/owner";
import { PROJECTS } from "@/content/projects";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";
import { ABMonogram } from "@/components/brand/ABMonogram";
import { MagneticAction } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function FutureChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useExperiencePreferences();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 85%",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          scrollState.futureProgress = self.progress;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="future"
      ref={sectionRef}
      aria-labelledby="future-heading"
      className="relative z-10 scroll-mt-20 border-t border-[#263449]/60 bg-gradient-to-b from-[#05070B]/70 via-[#05070B]/88 to-[#05070B] pt-28 pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Convergence Editorial Closing */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#263449] bg-[#080D16]/90 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#67E8F9]" />
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              CH.08 · The Future
            </span>
          </div>

          <h2
            id="future-heading"
            className="display-hero font-bold text-[#F8FAFC]"
          >
            {OWNER.closingHeadline}
          </h2>

          <p className="mt-5 font-[family-name:var(--font-mono)] text-sm uppercase tracking-[0.18em] text-[#A5B4FC]">
            {OWNER.closingStatement}
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
            Open to research collaborations, AI &amp; ML engineering
            internships, and technical discussions around applied retrieval,
            agentic systems, and reliable ML applications.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticAction
              href={OWNER.links.github}
              external
              variant="primary"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticAction>

            <MagneticAction
              href={OWNER.links.linkedin}
              external
              variant="secondary"
            >
              <LinkedInIcon className="h-4 w-4 text-[#A5B4FC]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" />
            </MagneticAction>

            {OWNER.publicEmail && (
              <MagneticAction
                href={`mailto:${OWNER.publicEmail}`}
                variant="secondary"
              >
                <Mail className="h-4 w-4 text-[#67E8F9]" />
                <span>Email</span>
              </MagneticAction>
            )}

            {OWNER.resumeUrl && (
              <MagneticAction
                href={OWNER.resumeUrl}
                external
                variant="secondary"
              >
                <FileText className="h-4 w-4 text-[#67E8F9]" />
                <span>Résumé</span>
              </MagneticAction>
            )}
          </div>

          {/* Direct Case Studies Bar */}
          <div className="mt-12 grid gap-3 text-left sm:grid-cols-3">
            {PROJECTS.map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="group rounded-xl border border-[#263449] bg-[#0B1220]/90 p-4 transition-colors hover:border-[#67E8F9]/60"
              >
                <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#67E8F9]">
                  {proj.code}
                </div>
                <div className="mt-1 flex items-center justify-between font-[family-name:var(--font-display)] text-sm font-semibold text-[#F8FAFC]">
                  <span>{proj.shortTitle}</span>
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Refined Architectural Footer */}
        <footer className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-[#263449] pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <ABMonogram size={32} />
            <div>
              <div className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#F8FAFC]">
                {OWNER.name}
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                © {OWNER.copyrightYear} · {OWNER.institutionShort}
              </div>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-xs text-[#CBD5E1]"
          >
            <a href="#origin" className="hover:text-[#67E8F9]">
              Origin
            </a>
            <a href="#engineer" className="hover:text-[#67E8F9]">
              About
            </a>
            <a href="#flagship" className="hover:text-[#67E8F9]">
              KIP
            </a>
            <a href="#work" className="hover:text-[#67E8F9]">
              Work
            </a>
            <a href="#journey" className="hover:text-[#67E8F9]">
              Journey
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#0B1220] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] text-[#67E8F9] transition-colors hover:border-[#67E8F9]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </nav>
        </footer>
      </div>
    </section>
  );
}
