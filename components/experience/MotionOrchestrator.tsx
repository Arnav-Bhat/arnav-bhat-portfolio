"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { scrollState } from "@/lib/scroll-store";
import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";
import { CHAPTERS } from "@/lib/motion-config";

gsap.registerPlugin(ScrollTrigger);

export function MotionOrchestrator({
  children,
}: {
  children: React.ReactNode;
}) {
  const { prefersReducedMotion, setActiveChapter } = useExperiencePreferences();

  useEffect(() => {
    let lastChapter = -1;
    const notifyChapter = (idx: number) => {
      if (idx !== lastChapter) {
        lastChapter = idx;
        scrollState.activeChapter = idx;
        setActiveChapter(idx);
      }
    };

    // Track active chapter cleanly in both standard and reduced-motion modes
    const chapterTriggers: ScrollTrigger[] = CHAPTERS.map((chapter) =>
      ScrollTrigger.create({
        trigger: `#${chapter.id}`,
        start: "top 52%",
        end: "bottom 48%",
        onEnter: () => notifyChapter(chapter.index),
        onEnterBack: () => notifyChapter(chapter.index),
      }),
    );

    if (prefersReducedMotion) {
      scrollState.originProgress = 0;
      scrollState.engineerProgress = 1;
      scrollState.flagshipProgress = 1;
      scrollState.architectureProgress = 1;
      scrollState.worksProgress = 0;
      scrollState.networkProgress = 1;
      scrollState.journeyProgress = 1;
      scrollState.futureProgress = 0;

      return () => {
        chapterTriggers.forEach((t) => t.kill());
      };
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const globalTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollState.globalProgress = self.progress;
      },
    });

    // Refresh ScrollTrigger after all chapter timelines mount
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(refreshId);
      window.removeEventListener("resize", onResize);
      globalTrigger.kill();
      chapterTriggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [prefersReducedMotion, setActiveChapter]);

  return <>{children}</>;
}
