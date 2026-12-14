"use client";

import { PortfolioLink } from "@/components/navigation/PortfolioLink";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/content/projects";

const principles = [
  {
    name: "Understand the problem",
    question: "Who should make the decision?",
    example:
      "An email can suggest a meeting without committing to it. In DeskPilot, I let the assistant prepare a draft and leave the time and approval to the person reading it.",
    project: PROJECTS[2],
    labels: ["Inbox", "Proposal", "Your call"],
    points: [
      [76, 107],
      [228, 107],
      [384, 107],
      [228, 34],
      [228, 179],
    ],
    links: [
      [0, 1],
      [1, 2],
      [3, 1],
      [4, 1],
    ],
  },
  {
    name: "Design the system",
    question: "Will a new input take the same path?",
    example:
      "A training notebook and a prediction form can disagree about a column. I saved the housing model and its preprocessing together so the dashboard and API use the same transformations.",
    project: PROJECTS[1],
    labels: ["Inputs", "Pipeline", "Estimate"],
    points: [
      [76, 105],
      [228, 105],
      [384, 105],
      [140, 105],
      [316, 105],
    ],
    links: [
      [0, 3],
      [3, 1],
      [1, 4],
      [4, 2],
    ],
  },
  {
    name: "Choose the right method",
    question: "Does this need a language model?",
    example:
      "I use retrieval to find passages in KIP. When a question asks for a total, the workspace reads the table and runs a reproducible calculation. The user can inspect the source rows.",
    project: PROJECTS[0],
    labels: ["Question", "Passage", "Calculation"],
    points: [
      [76, 105],
      [355, 48],
      [355, 158],
      [203, 105],
      [261, 48],
    ],
    links: [
      [0, 3],
      [3, 4],
      [4, 1],
      [3, 2],
    ],
  },
  {
    name: "Evaluate and refine",
    question: "What did a better score cost?",
    example:
      "Reranking nudged KIP’s overall retrieval score up, but it slowed searches and hurt questions that combined several ideas. I kept the simpler dense search as the baseline.",
    project: PROJECTS[0],
    labels: ["Baseline", "Trial", "Review"],
    points: [
      [70, 105],
      [228, 46],
      [390, 105],
      [290, 173],
      [168, 173],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
];

export function ArchitectureChapter() {
  const [step, setStep] = useState(0);
  const p = principles[step];
  return (
    <section id="architecture" aria-labelledby="approach" className="chapter">
      <div className="wrap split">
        <div>
          <p className="kicker">04 / Approach</p>
          <h2 className="headline" id="approach">
            How I build
          </h2>
          <div
            className="principles"
            role="group"
            aria-label="Engineering principles"
          >
            {principles.map((s, i) => (
              <button
                key={s.name}
                aria-pressed={step === i}
                onClick={() => setStep(i)}
              >
                <span>0{i + 1}</span>
                {s.name}
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
        </div>
        <div className="principle-example" aria-live="polite">
          <svg viewBox="0 0 460 222" aria-hidden="true">
            <g key={step}>
              {p.links.map(([a, b]) => (
                <line
                  key={a + "-" + b}
                  className="animate-flow-pulse"
                  x1={p.points[a][0]}
                  x2={p.points[b][0]}
                  y1={p.points[a][1]}
                  y2={p.points[b][1]}
                  stroke="#67e8f9"
                  opacity=".72"
                />
              ))}
            </g>
            {p.points.map(([x, y], i) => (
              <g
                key={i}
                style={{ transform: "translate(" + x + "px," + y + "px)" }}
              >
                <circle
                  r={i === step % 3 ? 25 : i < 3 ? 19 : 6}
                  fill="#0b1827"
                  stroke={i === step % 3 ? "#67e8f9" : "#818cf8"}
                />
                <circle r={i < 3 ? 6 : 2} fill="#67e8f9" />
                {p.labels[i] && (
                  <text textAnchor="middle" y="46" fill="#e2e8f0" fontSize="17">
                    {p.labels[i]}
                  </text>
                )}
              </g>
            ))}
          </svg>
          <div key={p.name} className="reveal">
            <h3>{p.question}</h3>
            <p>{p.example}</p>
            <PortfolioLink
              href={"/projects/" + p.project.slug}
              className="editorial-link"
            >
              {p.project.title}
              <ArrowUpRight size={17} />
            </PortfolioLink>
          </div>
        </div>
      </div>
    </section>
  );
}
