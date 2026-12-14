"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, GraduationCap, Users } from "lucide-react";
import { CREDENTIALS, JOURNEY_MILESTONES } from "@/content/journey";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";

gsap.registerPlugin(ScrollTrigger);

export function JourneyChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<SVGLineElement>(null);
  const { prefersReducedMotion } = useExperiencePreferences();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        end: "bottom 55%",
        scrub: 0.5,
        onUpdate: (self) => {
          scrollState.journeyProgress = self.progress;
        },
      });

      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { strokeDashoffset: 1000 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              end: "bottom 65%",
              scrub: 0.5,
            },
          },
        );
      }

      const cards = sectionRef.current?.querySelectorAll("[data-milestone]");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 22, opacity: 0.4 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "center 35%",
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
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="relative z-10 scroll-mt-20 border-t border-[#263449]/60 bg-[#05070B]/92 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[#67E8F9]">
            CH.07 · The Journey
          </p>
          <h2
            id="journey-heading"
            className="display-chapter mt-3 font-bold text-[#F8FAFC]"
          >
            Education, experience &amp; verified foundations.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
            A transparent record of academic training, applied AI internships,
            campus volunteer service, and foundational credentials.
          </p>
        </div>

        {/* Illuminated Structural Timeline */}
        <div className="relative mt-14 pl-8 sm:pl-12">
          <svg
            className="pointer-events-none absolute left-2.5 top-2 bottom-2 w-4 sm:left-4"
            aria-hidden="true"
            preserveAspectRatio="none"
            viewBox="0 0 16 1000"
          >
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="1000"
              stroke="#263449"
              strokeWidth="2"
            />
            <line
              ref={spineRef}
              x1="8"
              y1="0"
              x2="8"
              y2="1000"
              stroke="#67E8F9"
              strokeWidth="2"
              strokeDasharray="1000"
              strokeDashoffset={prefersReducedMotion ? 0 : 1000}
            />
          </svg>

          <div className="space-y-6">
            {JOURNEY_MILESTONES.map((item) => (
              <article
                key={item.id}
                data-milestone
                className="relative rounded-2xl border border-[#263449] bg-[#0B1220]/95 p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#67E8F9] bg-[#05070B] sm:-left-[39px]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {item.category === "Education" && (
                      <GraduationCap className="h-4 w-4 text-[#67E8F9]" />
                    )}
                    {item.category === "Extracurricular" && (
                      <Users className="h-4 w-4 text-[#A5B4FC]" />
                    )}
                    <span className="rounded border border-[#263449] bg-[#080D16] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] uppercase text-[#67E8F9]">
                      {item.category}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
                      {item.period}
                    </span>
                  </div>
                  {item.location && (
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
                      {item.location}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-[#A5B4FC]">
                  {item.organization}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {item.summary}
                </p>

                {item.details.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {item.details.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span className="text-[#67E8F9]">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Categorized Credentials (Industry Certs, Training Certs, Job Simulations) */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-2">
            <Award className="h-4 w-4 text-[#67E8F9]" />
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
              Certifications, Training &amp; Job Simulations
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.id}
                className="flex flex-col justify-between rounded-xl border border-[#263449] bg-[#080D16] p-5"
              >
                <div>
                  <span className="inline-block rounded border border-[#263449] bg-[#0B1220] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#67E8F9]">
                    {cred.category}
                  </span>
                  <h4 className="mt-3 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                    {cred.title}
                  </h4>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[#A5B4FC]">
                    {cred.issuer}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  {cred.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
