"use client";

import { useContext, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { WorkIndex } from "../MotionOrchestrator";

export function WorksChapter() {
  const index = useContext(WorkIndex);
  const section = useRef<HTMLElement>(null);
  const last = PROJECTS.length - 1;
  function go(i: number) {
    const el = section.current;
    if (!el || i < 0 || i > last) return;
    const rect = el.getBoundingClientRect();
    // Advance to the middle of a reading interval, including room at either end.
    const progress = i === 0 ? 0.09 : i === last ? 0.91 : i / last;
    window.scrollTo({
      top:
        window.scrollY +
        rect.top +
        (rect.height - window.innerHeight) * progress,
      behavior: "instant",
    });
  }
  return (
    <section id="work" ref={section} aria-labelledby="works-heading">
      <div className="work-stage">
        <div className="wrap">
          <div className="work-head">
            <div>
              <p className="kicker">05 / Portfolio</p>
              <h2 id="works-heading" className="headline">
                Selected work
              </h2>
            </div>
            <div
              className="work-controls"
              role="group"
              aria-label="Choose a project"
              onKeyDown={(e) => {
                if (index === null) return;
                const dest = (
                  {
                    ArrowRight: index + 1,
                    ArrowLeft: index - 1,
                    Home: 0,
                    End: last,
                  } as Record<string, number>
                )[e.key];
                if (dest === undefined || dest < 0 || dest > last) return;
                e.preventDefault();
                go(dest);
                e.currentTarget
                  .querySelectorAll<HTMLButtonElement>("[data-project]")
                  [dest].focus({ preventScroll: true });
              }}
            >
              <button
                className="action"
                aria-label="Previous project"
                aria-disabled={index === 0}
                onClick={() => go((index ?? 0) - 1)}
              >
                <ArrowLeft size={18} />
              </button>
              {PROJECTS.map((p, i) => (
                <button
                  key={p.slug}
                  data-project={p.slug}
                  aria-label={
                    "Show " +
                    p.code.slice(0, 2) +
                    " " +
                    p.shortTitle.split(" ")[0] +
                    " · " +
                    p.title
                  }
                  aria-pressed={index === i}
                  onClick={() => go(i)}
                >
                  {p.code.slice(0, 2)} <span>{p.shortTitle.split(" ")[0]}</span>
                </button>
              ))}
              <button
                className="action"
                aria-label="Next project"
                aria-disabled={index === last}
                onClick={() => go((index ?? 0) + 1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
          <div className="work-window">
            <div
              className="work-track"
              style={{
                transform:
                  index === null
                    ? undefined
                    : "translate3d(" + -100 * index + "%,0,0)",
              }}
            >
              {PROJECTS.map((p, i) => (
                <article
                  key={p.slug}
                  data-project-id={p.slug}
                  className="project-spread"
                  inert={index !== null && index !== i}
                >
                  <div className="work-copy">
                    <p className="kicker">{p.code}</p>
                    <h3>{p.title}</h3>
                    <p className="lead">{p.tagline}</p>
                    <p className="tech">
                      {p.technologies
                        .slice(0, p.visualMode === "workflow-diagram" ? 3 : 5)
                        .join("  ·  ")}
                    </p>
                    <ProjectActions project={p} />
                  </div>
                  <ProjectVisual project={p} />
                </article>
              ))}
            </div>
          </div>
          {index !== null && (
            <p className="sr-only" aria-live="polite">
              {index + 1} of {PROJECTS.length}, {PROJECTS[index].title}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
