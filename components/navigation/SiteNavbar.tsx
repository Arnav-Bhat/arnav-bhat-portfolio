"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, SlidersHorizontal, X } from "lucide-react";
import { ABMonogram } from "@/components/brand/ABMonogram";
import { OWNER } from "@/content/owner";
import { PROJECTS } from "@/content/projects";
import { CHAPTERS } from "@/lib/motion-config";
import {
  type MotionPreference,
  type QualityPreference,
  useExperiencePreferences,
} from "@/hooks/useExperiencePreferences";

interface SiteNavbarProps {
  isHomePage?: boolean;
}

const NAV_LINKS = [
  { label: "Home", href: "/#origin", homeHash: "#origin" },
  { label: "Work", href: "/#flagship", homeHash: "#flagship" },
  { label: "About", href: "/#engineer", homeHash: "#engineer" },
  { label: "Journey", href: "/#journey", homeHash: "#journey" },
  { label: "Contact", href: "/#future", homeHash: "#future" },
] as const;

export function SiteNavbar({ isHomePage = true }: SiteNavbarProps) {
  const {
    activeChapter,
    qualityPreference,
    resolvedTier,
    setQualityPreference,
    motionPreference,
    setMotionPreference,
    prefersReducedMotion,
  } = useExperiencePreferences();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setControlsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentChapter = CHAPTERS[activeChapter] ?? CHAPTERS[0];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#263449]/80 bg-[#05070B]/88 backdrop-blur-md"
          : "bg-gradient-to-b from-[#05070B]/85 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md py-1 pr-2 text-[#F8FAFC]"
        >
          <ABMonogram size={32} />
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight">
              {OWNER.name}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
              Intelligence in Motion
            </span>
          </div>
          <span className="sr-only"> — Return to homepage</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={isHomePage ? item.homeHash : item.href}
              className="editorial-link text-sm font-medium text-[#CBD5E1] transition-colors hover:text-[#F8FAFC]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/projects/knowledge-intelligence-platform"
            className="rounded-md border border-[#263449] bg-[#0B1220] px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[#67E8F9] transition-colors hover:border-[#67E8F9]/60 hover:bg-[#101A2B]"
          >
            Case Studies
          </Link>
        </nav>

        {/* Right Status & Controls */}
        <div className="flex items-center gap-2">
          {isHomePage && (
            <div
              className="hidden items-center gap-2 rounded-full border border-[#263449] bg-[#080D16]/90 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1] lg:flex"
              aria-live="polite"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
              <span className="text-[#67E8F9]">{currentChapter.code}</span>
              <span className="text-[#94A3B8]">{currentChapter.title}</span>
            </div>
          )}

          {/* Motion & Quality Controls Toggle */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setControlsOpen((v) => !v)}
              aria-expanded={controlsOpen}
              aria-controls="experience-controls-panel"
              className="flex h-10 items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D16]/90 px-2.5 font-[family-name:var(--font-mono)] text-xs text-[#CBD5E1] transition-colors hover:border-[#67E8F9]/60 hover:text-[#F8FAFC]"
            >
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-[#67E8F9]"
                aria-hidden="true"
              />
              <span className="sr-only">
                Graphics quality and motion preferences, active tier{" "}
              </span>
              <span className="hidden sm:inline uppercase">{resolvedTier}</span>
            </button>

            {controlsOpen && (
              <div
                id="experience-controls-panel"
                role="dialog"
                aria-label="Experience display settings"
                className="absolute right-0 mt-2 w-72 rounded-xl border border-[#263449] bg-[#0B1220] p-4 shadow-2xl"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#67E8F9]">
                    Rendering & Motion
                  </span>
                  <button
                    type="button"
                    onClick={() => setControlsOpen(false)}
                    aria-label="Close display settings"
                    className="rounded p-1 text-[#94A3B8] hover:text-[#F8FAFC]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs text-[#CBD5E1]">
                    <span>Graphics Tier</span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                      Active: {resolvedTier}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {(
                      [
                        "auto",
                        "high",
                        "balanced",
                        "lite",
                      ] as QualityPreference[]
                    ).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setQualityPreference(tier)}
                        className={`rounded px-2 py-1.5 font-[family-name:var(--font-mono)] text-[11px] capitalize transition-colors ${
                          qualityPreference === tier
                            ? "bg-[#67E8F9] font-semibold text-[#05070B]"
                            : "border border-[#263449] bg-[#080D16] text-[#CBD5E1] hover:border-[#67E8F9]/50"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-[#CBD5E1]">
                    <span>Motion Choreography</span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                      {prefersReducedMotion ? "Reduced" : "Full"}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      ["system", "standard", "reduced"] as MotionPreference[]
                    ).map((pref) => (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setMotionPreference(pref)}
                        className={`rounded px-2 py-1.5 font-[family-name:var(--font-mono)] text-[11px] capitalize transition-colors ${
                          motionPreference === pref
                            ? "bg-[#4F46E5] font-semibold text-[#F8FAFC]"
                            : "border border-[#263449] bg-[#080D16] text-[#CBD5E1] hover:border-[#6366F1]/60"
                        }`}
                      >
                        {pref}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#263449] bg-[#080D16] text-[#F8FAFC] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Chapter Progress Bar */}
      {isHomePage && (
        <div className="h-[2px] w-full bg-[#263449]/35" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-[#67E8F9] via-[#22D3EE] to-[#6366F1] transition-[width] duration-300"
            style={{
              width: `${((activeChapter + 1) / CHAPTERS.length) * 100}%`,
            }}
          />
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#263449] bg-[#05070B]/98 px-4 py-5 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={isHomePage ? item.homeHash : item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#F8FAFC] hover:bg-[#101A2B]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-[#263449] pt-4">
            <p className="mb-2 px-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#94A3B8]">
              Project Case Studies
            </p>
            <ul className="space-y-1">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm text-[#CBD5E1] hover:bg-[#101A2B] hover:text-[#67E8F9]"
                  >
                    <span>{project.shortTitle}</span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
