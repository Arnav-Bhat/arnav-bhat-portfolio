"use client";
import { useState } from "react";
import { KIP_ARCHITECTURE_LAYERS as layers } from "@/content/projects";
import { ArrowDown } from "lucide-react";

export function ArchitectureExplorer() {
  const [index, setIndex] = useState(0);
  const layer = layers[index];
  return (
    <section className="study-section" id="system">
      <p className="kicker">System architecture</p>
      <h2>Follow the evidence</h2>
      <p className="lead">
        A file takes a different path from a question. Choose a layer to see
        what it receives, what it returns and how it connects to the rest of
        KIP.
      </p>
      <div className="architecture-map">
        <div role="group" aria-label="System layers">
          {layers.map((l, i) => (
            <button
              key={l.id}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <span>{l.index}</span>
              {l.title}
            </button>
          ))}
        </div>
        <div className="layer-detail" aria-live="polite">
          <div className="reveal" key={layer.id}>
            <p className="kicker">Layer {layer.index}</p>
            <h3>{layer.title}</h3>
            <div className="flow-pair">
              <span>{layer.input}</span>
              <ArrowDown size={17} />
              <span>{layer.output}</span>
            </div>
            <p>{layer.responsibility}</p>
            <p>{layer.verifiedDetail}</p>
            <p className="tech">{layer.components.join(" · ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
