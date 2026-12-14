"use client";

import { Award, GraduationCap, Users } from "lucide-react";
import { CREDENTIALS, JOURNEY_MILESTONES } from "@/content/journey";

export function JourneyChapter() {
  return (
    <section
      id="journey"

      aria-labelledby="journey-heading"
      className="relative z-10 border-t border-[#263449]/60 bg-[#05070B]/92 py-24 sm:py-32"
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
            Learning by building.
          </h2>
        </div>

        {/* Illuminated Structural Timeline */}
        <div className="relative mt-14 pl-8 sm:pl-12">
          <svg
            className="pointer-events-none absolute left-0 top-0 h-full w-4 sm:left-4"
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
              data-spine
              x1="8"
              y1="0"
              x2="8"
              y2="1000"
              stroke="#67E8F9"
              strokeWidth="2"
              strokeDasharray="1000"
            />
          </svg>

          <div className="space-y-6">
            {JOURNEY_MILESTONES.map((item) => (
              <article
                key={item.id}
                data-milestone
                className="relative border-t border-[#263449] pt-5 pb-3"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#67E8F9] bg-[#05070B] "
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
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
                <p className="mt-2.5 text-base max-w-3xl leading-relaxed text-[#CBD5E1]">
                  {item.summary}
                </p>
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
