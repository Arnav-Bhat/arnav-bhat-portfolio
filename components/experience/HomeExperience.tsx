"use client";

import React from "react";
import dynamic from "next/dynamic";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";
import { MotionOrchestrator } from "@/components/experience/MotionOrchestrator";
import { OriginChapter } from "@/components/experience/chapters/OriginChapter";
import { EngineerChapter } from "@/components/experience/chapters/EngineerChapter";
import { FlagshipChapter } from "@/components/experience/chapters/FlagshipChapter";
import { ArchitectureChapter } from "@/components/experience/chapters/ArchitectureChapter";
import { WorksChapter } from "@/components/experience/chapters/WorksChapter";
import { NetworkChapter } from "@/components/experience/chapters/NetworkChapter";
import { JourneyChapter } from "@/components/experience/chapters/JourneyChapter";
import { FutureChapter } from "@/components/experience/chapters/FutureChapter";

const IntelligenceCanvas = dynamic(
  () =>
    import("@/components/scenes/IntelligenceCanvas").then(
      (mod) => mod.IntelligenceCanvas,
    ),
  { ssr: false },
);

export function HomeExperience() {
  return (
    <>
      <IntelligenceCanvas />
      <SiteNavbar isHomePage />
      <MotionOrchestrator>
        <main id="main-content" className="relative z-10">
          <OriginChapter />
          <EngineerChapter />
          <FlagshipChapter />
          <ArchitectureChapter />
          <WorksChapter />
          <NetworkChapter />
          <JourneyChapter />
          <FutureChapter />
        </main>
      </MotionOrchestrator>
    </>
  );
}
