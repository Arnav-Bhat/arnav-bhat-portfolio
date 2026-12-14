"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Tag,
} from "lucide-react";
import { GitHubIcon } from "@/components/brand/SocialIcons";
import {
  KIP_ARCHITECTURE_LAYERS,
  PROJECTS,
  type ProjectStudy,
} from "@/content/projects";
import { OWNER } from "@/content/owner";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";
import { ABMonogram } from "@/components/brand/ABMonogram";
import { DeskPilotWorkflowDiagram } from "@/components/projects/DeskPilotWorkflowDiagram";

export function CaseStudyView({ project }: { project: ProjectStudy }) {
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const activeShot =
    project.screenshots[activeShotIdx] ?? project.screenshots[0];

  return (
    <div className="min-h-screen bg-[#05070B] text-[#F8FAFC]">
      <SiteNavbar isHomePage={false} />

      <main
        id="main-content"
        className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6 lg:px-8"
      >
        {/* Breadcrumb + Direct Project Switcher */}
        <nav
          aria-label="Case study breadcrumb"
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#263449] pb-4"
        >
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[#67E8F9] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio Overview</span>
          </Link>

          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className={`rounded-md px-3 py-1 font-[family-name:var(--font-mono)] text-xs transition-colors ${
                  item.slug === project.slug
                    ? "bg-[#67E8F9] font-semibold text-[#05070B]"
                    : "border border-[#263449] bg-[#0B1220] text-[#CBD5E1] hover:border-[#67E8F9]/60"
                }`}
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>
        </nav>

        {/* Hero Header */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              {project.code}
            </span>
            {project.version && (
              <span className="rounded border border-[#263449] bg-[#0B1220] px-2 py-0.5 font-[family-name:var(--font-mono)] text-xs text-[#CBD5E1]">
                {project.version}
              </span>
            )}
          </div>

          <h1 className="display-chapter mt-3 font-bold text-[#F8FAFC]">
            {project.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#CBD5E1]">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#67E8F9] px-4 py-2 text-sm font-semibold text-[#05070B] transition-colors hover:bg-[#22D3EE]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Source Code</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#263449] bg-[#0B1220] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60"
              >
                <ExternalLink className="h-4 w-4 text-[#22D3EE]" />
                <span>Open Live Application</span>
              </a>
            )}

            {project.releaseUrl && (
              <a
                href={project.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#263449] bg-[#0B1220] px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#67E8F9]/60"
              >
                <Tag className="h-4 w-4 text-[#A5B4FC]" />
                <span>Release v2.0.0</span>
              </a>
            )}
          </div>
        </header>

        {/* Verified Metrics */}
        <section aria-labelledby="metrics-heading" className="mt-12">
          <h2 id="metrics-heading" className="sr-only">
            Verified metrics and evaluation context
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[#263449] bg-[#0B1220] p-5"
              >
                <div className="font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
                  {metric.label}
                </div>
                <div className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#67E8F9]">
                  {metric.value}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Visual Evidence Section: Genuine Screenshots or Explanatory Workflow */}
        <section aria-labelledby="visual-heading" className="mt-14">
          <h2
            id="visual-heading"
            className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8FAFC]"
          >
            {project.visualMode === "screenshots"
              ? "Application Screenshots"
              : "Explanatory System Workflow"}
          </h2>

          {project.visualMode === "screenshots" && activeShot ? (
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#263449] bg-[#080D16]">
              <div className="relative aspect-[16/9] w-full bg-[#05070B]">
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  fill
                  sizes="(max-width: 1152px) 100vw, 1152px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col justify-between gap-4 border-t border-[#263449] p-4 lg:flex-row lg:items-center">
                <div className="flex flex-wrap gap-1.5" role="tablist">
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={shot.id}
                      type="button"
                      role="tab"
                      aria-selected={activeShotIdx === idx}
                      onClick={() => setActiveShotIdx(idx)}
                      className={`min-h-[36px] rounded-md px-3 py-1 font-[family-name:var(--font-mono)] text-xs transition-colors ${
                        activeShotIdx === idx
                          ? "bg-[#67E8F9] font-semibold text-[#05070B]"
                          : "border border-[#263449] bg-[#0B1220] text-[#CBD5E1] hover:border-[#67E8F9]/60"
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
                <p className="max-w-xl text-xs leading-relaxed text-[#94A3B8]">
                  {activeShot.isSyntheticFixture && (
                    <span className="mr-2 inline-block rounded border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#67E8F9]">
                      Synthetic Fixture
                    </span>
                  )}
                  {activeShot.caption}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5">
              <DeskPilotWorkflowDiagram />
            </div>
          )}
        </section>

        {/* Problem, Engineering Approach & Highlights */}
        <section className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#263449] bg-[#080D16] p-6">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#67E8F9]">
              Problem Addressed
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-[#263449] bg-[#080D16] p-6">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#A5B4FC]">
              Engineering Approach
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
              {project.approach}
            </p>
          </div>
        </section>

        {/* Architecture Breakdown (especially rich for KIP) */}
        {project.slug === "knowledge-intelligence-platform" && (
          <section aria-labelledby="kip-arch-heading" className="mt-14">
            <h2
              id="kip-arch-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8FAFC]"
            >
              Verified System Architecture
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {KIP_ARCHITECTURE_LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  className="rounded-xl border border-[#263449] bg-[#0B1220] p-5"
                >
                  <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[#67E8F9]">
                    <span>{layer.index}</span>
                    <span>·</span>
                    <span className="text-[#94A3B8]">{layer.subtitle}</span>
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                    {layer.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {layer.responsibility}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Major Capabilities & Stack */}
        <section className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#263449] bg-[#0B1220] p-6 lg:col-span-8">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#67E8F9]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Major Capabilities &amp; Verification</span>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="text-[#67E8F9]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#263449] bg-[#0B1220] p-6 lg:col-span-4">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#94A3B8]">
              Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#263449] bg-[#080D16] px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#CBD5E1]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges, Limitations & Lessons Learned */}
        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#263449] bg-[#080D16] p-6">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#A5B4FC]">
              <AlertTriangle className="h-4 w-4" />
              <span>Explicit Challenges &amp; Limitations</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
              {project.limitations.map((limit) => (
                <li key={limit} className="flex gap-2">
                  <span className="text-[#A5B4FC]">•</span>
                  <span>{limit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#263449] bg-[#080D16] p-6">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#67E8F9]">
              <Lightbulb className="h-4 w-4" />
              <span>Lessons Learned</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
              {project.lessonsLearned.map((lesson) => (
                <li key={lesson} className="flex gap-2">
                  <span className="text-[#67E8F9]">•</span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Direct Next / Prev Case Study Navigation */}
        <nav
          aria-label="Adjacent project case studies"
          className="mt-16 grid gap-4 border-t border-[#263449] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group rounded-xl border border-[#263449] bg-[#0B1220] p-5 transition-colors hover:border-[#67E8F9]/60"
          >
            <div className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous Case Study</span>
            </div>
            <div className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC] group-hover:text-[#67E8F9]">
              {prevProject.title}
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group rounded-xl border border-[#263449] bg-[#0B1220] p-5 text-right transition-colors hover:border-[#67E8F9]/60"
          >
            <div className="flex items-center justify-end gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
              <span>Next Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
            <div className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC] group-hover:text-[#67E8F9]">
              {nextProject.title}
            </div>
          </Link>
        </nav>

        <footer className="mt-14 flex items-center justify-between border-t border-[#263449]/70 pt-6 text-xs text-[#94A3B8]">
          <div className="flex items-center gap-2.5">
            <ABMonogram size={26} />
            <span>
              {OWNER.name} · © {OWNER.copyrightYear}
            </span>
          </div>
          <Link href="/" className="text-[#67E8F9] hover:underline">
            Homepage Experience
          </Link>
        </footer>
      </main>
    </div>
  );
}
