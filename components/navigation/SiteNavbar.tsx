"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { PortfolioLink } from "@/components/navigation/PortfolioLink";
import { ChevronDown, Menu, SlidersHorizontal, X } from "lucide-react";
import { ABMonogram } from "@/components/brand/ABMonogram";
import { OWNER } from "@/content/owner";
import { PROJECTS } from "@/content/projects";
import { CHAPTERS } from "@/lib/motion-config";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";

type Panel = "settings" | "projects" | "navigation";
const links = [
  ["Home", "origin"],
  ["About", "engineer"],
  ["Work", "work"],
  ["Journey", "journey"],
  ["Contact", "future"],
];

export function SiteNavbar({ isHomePage = true }: { isHomePage?: boolean }) {
  const {
    activeChapter,
    qualityPreference,
    resolvedTier,
    setQualityPreference,
    motionPreference,
    setMotionPreference,
    webglFailed,
  } = useExperiencePreferences();
  const [open, setOpen] = useState<Panel | null>(null);
  const bar = useRef<HTMLElement>(null);
  const chapter = CHAPTERS[activeChapter];
  const toggle = (panel: Panel) => setOpen(open === panel ? null : panel);
  const dismiss = () => setOpen(null);
  const close = useCallback(() => {
    bar.current
      ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
      ?.focus();
    setOpen(null);
  }, []);
  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!bar.current?.contains(event.target as Node)) dismiss();
    };
    const esc = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", esc);
    window.addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", esc);
      window.removeEventListener("resize", dismiss);
    };
  }, [open, close]);
  const mainLinks = links.map(([label, id]) => (
    <PortfolioLink
      key={id}
      className="editorial-link"
      onClick={dismiss}
      aria-current={isHomePage && chapter.id === id ? "location" : undefined}
      href={(isHomePage ? "" : "/") + "#" + id}
    >
      {label}
    </PortfolioLink>
  ));
  const projects = PROJECTS.map((p) => (
    <PortfolioLink key={p.slug} href={"/projects/" + p.slug} onClick={dismiss}>
      {p.title}
    </PortfolioLink>
  ));
  return (
    <header ref={bar} className="site-header">
      <div className="wrap nav-line">
        <PortfolioLink
          className="identity-mark"
          href={isHomePage ? "#origin" : "/"}
          onClick={dismiss}
        >
          <ABMonogram size={34} />
          <span>
            {OWNER.name}
            <small>Intelligence in motion</small>
          </span>
        </PortfolioLink>
        <nav aria-label="Primary navigation" className="main-nav">
          {mainLinks}
          <div className="relative">
            <button
              aria-expanded={open === "projects"}
              onClick={() => toggle("projects")}
            >
              Case studies <ChevronDown size={15} />
            </button>
            {open === "projects" && (
              <div className="popover project-menu">{projects}</div>
            )}
          </div>
        </nav>
        <div className="nav-tools">
          {isHomePage && (
            <span className="chapter-readout">
              <b>{chapter.code}</b> {chapter.shortLabel}
            </span>
          )}
          <button
            className="action"
            onClick={() => toggle("settings")}
            aria-label="Graphics quality and motion preferences"
            title="Display settings"
            aria-expanded={open === "settings"}
          >
            <SlidersHorizontal size={17} />
          </button>
          {open === "settings" && (
            <div
              className="popover settings"
              role="group"
              aria-label="Display settings"
            >
              <div className="flex items-center justify-between">
                Display settings
                <button aria-label="Close display settings" onClick={close}>
                  <X size={18} />
                </button>
              </div>
              <p>Graphics · {webglFailed ? "Static fallback" : resolvedTier}</p>
              <div>
                {(["auto", "high", "balanced", "lite"] as const).map((t) => (
                  <button
                    key={t}
                    aria-pressed={qualityPreference === t}
                    onClick={() => setQualityPreference(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <p>Motion</p>
              <div>
                {(["system", "standard", "reduced"] as const).map((t) => (
                  <button
                    key={t}
                    aria-pressed={motionPreference === t}
                    onClick={() => setMotionPreference(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
          <button
            className="action mobile-trigger"
            onClick={() => toggle("navigation")}
            aria-expanded={open === "navigation"}
            aria-label={
              open === "navigation"
                ? "Close navigation menu"
                : "Open navigation menu"
            }
          >
            {open === "navigation" ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {open === "navigation" && (
        <nav aria-label="Mobile navigation" className="popover mobile-nav">
          {mainLinks}
          <p>Case studies</p>
          {projects}
        </nav>
      )}
      {isHomePage && (
        <div
          className="reading-line"
          style={{
            transform: "scaleX(" + (activeChapter + 1) / CHAPTERS.length + ")",
          }}
        />
      )}
    </header>
  );
}
