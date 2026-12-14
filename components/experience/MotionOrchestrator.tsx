"use client";

import { createContext, useEffect, useState } from "react";
import { CHAPTERS } from "@/lib/motion-config";
import { scrollState, trackIndex } from "@/lib/scroll-store";
import { PROJECTS } from "@/content/projects";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";

// A null index means normal document flow. CSS decides which layout fits.
export const WorkIndex = createContext<number | null>(null);
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function MotionOrchestrator({
  children,
}: {
  children: React.ReactNode;
}) {
  const { prefersReducedMotion, setActiveChapter } = useExperiencePreferences();
  const [project, setProject] = useState<number | null>(null);
  useEffect(() => {
    const sections = CHAPTERS.map(({ id }) => document.getElementById(id)!);
    const work = sections[4],
      stage = work.querySelector<HTMLElement>(".work-stage")!;
    let previous = -1,
      index: number | null | undefined,
      frame = 0,
      height = 0,
      horizontal = false;
    let rects: { top: number; height: number }[] = [];
    function sync() {
      frame = 0;
      const y = window.scrollY;
      const chapter = rects.reduce(
        (active, r, i) => (r.top <= y + height * 0.46 ? i : active),
        0,
      );
      if (previous !== chapter) {
        previous = chapter;
        setActiveChapter(chapter);
      }
      const [origin, engineer, flag, , works, , , future] = rects;
      const p = clamp((y - works.top) / Math.max(1, works.height - height));
      const next = horizontal ? trackIndex(p, PROJECTS.length) : null;
      if (index !== next) {
        index = next;
        if (next !== null && document.activeElement?.closest("#work article")) {
          work
            .querySelectorAll<HTMLButtonElement>("[data-project]")
            [next]?.focus({ preventScroll: true });
        }
        setProject(next);
      }
      scrollState.originProgress = clamp(y / Math.max(1, origin.height * 0.73));
      scrollState.engineerProgress = clamp(
        (y + height * 0.8 - engineer.top) / engineer.height,
      );
      scrollState.flagshipProgress = clamp(
        (y + height * 0.9 - flag.top) / height,
      );
      scrollState.futureProgress = clamp(
        (y + height - future.top) / Math.min(height, future.height),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    function measure() {
      height = window.innerHeight;
      horizontal = getComputedStyle(stage).position === "sticky";
      rects = sections.map((s) => ({
        top: s.getBoundingClientRect().top + window.scrollY,
        height: s.offsetHeight,
      }));
      schedule();
    }
    const observer = new ResizeObserver(measure);
    sections.forEach((el) => observer.observe(el));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pageshow", measure);
    measure();
    let alive = true,
      cleanup: (() => void) | undefined;
    // Only wide, motion-enabled layouts need the spatial timelines.
    const media = matchMedia("(min-width: 64rem) and (min-height: 43rem)");
    function configure() {
      cleanup?.();
      cleanup = undefined;
      if (!prefersReducedMotion && media.matches)
        void import("./timelines").then(({ mountTimelines }) => {
          if (alive && media.matches && !cleanup)
            cleanup = mountTimelines(sections);
        });
    }
    configure();
    media.addEventListener("change", configure);
    return () => {
      alive = false;
      cleanup?.();
      media.removeEventListener("change", configure);
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pageshow", measure);
    };
  }, [prefersReducedMotion, setActiveChapter]);
  return <WorkIndex.Provider value={project}>{children}</WorkIndex.Provider>;
}
