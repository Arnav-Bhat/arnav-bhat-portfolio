"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ProjectScreenshot } from "@/content/projects";

// Boundaries in overview.webp. Every piece samples the same complete image.
const regions = [
  "0 82.7% 0 0",
  "0 0 87.8% 17.3%",
  "12.2% 0 78% 17.3%",
  "22% 28.5% 51.3% 17.3%",
  "22% 0 51.3% 71.5%",
  "48.7% 0 21.2% 17.3%",
  "78.8% 0 0 17.3%",
];

export function Capture({
  shot,
  eager = false,
}: {
  shot: ProjectScreenshot;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return <span className="image-error">Image unavailable. {shot.alt}</span>;
  return (
    <Image
      src={shot.src}
      unoptimized
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      onError={() => setFailed(true)}
      loading={eager ? "eager" : "lazy"}
    />
  );
}

export function ScreenExplorer({
  shots,
  flagship = false,
}: {
  shots: readonly ProjectScreenshot[];
  flagship?: boolean;
}) {
  const [index, setIndex] = useState(0),
    [zoom, setZoom] = useState(false);
  const id = useId(),
    dialog = useRef<HTMLDialogElement>(null),
    root = useRef<HTMLDivElement>(null);
  const shot = shots[index];
  function select(i: number) {
    root.current?.setAttribute("data-inspecting", "");
    setIndex(i);
  }
  const tabs = (
    <div className="screen-tabs" role="tablist" aria-label="Application views">
      {shots.map((s, i) => (
        <button
          type="button"
          role="tab"
          key={s.id}
          id={id + s.id}
          aria-controls={id}
          aria-selected={index === i}
          tabIndex={index === i ? 0 : -1}
          onClick={() => select(i)}
          onKeyDown={(e) => {
            const next = (
              {
                Home: 0,
                End: shots.length - 1,
                ArrowLeft: (i + shots.length - 1) % shots.length,
                ArrowRight: (i + 1) % shots.length,
              } as Record<string, number>
            )[e.key];
            if (next === undefined) return;
            e.preventDefault();
            select(next);
            document.getElementById(id + shots[next].id)?.focus();
          }}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
  return (
    <div
      className={flagship ? "explorer flagship-explorer" : "explorer"}
      ref={root}
    >
      {tabs}
      <div
        role="tabpanel"
        aria-labelledby={id + shot.id}
        id={id}
        className="screen-panel"
      >
        <p className="caption" aria-live="polite">
          {shot.caption}
        </p>
        <div className="screen-stage">
          <button
            className="assembly"
            type="button"
            aria-label={
              (shot.isSyntheticFixture
                ? "Synthetic test data"
                : "Application capture") +
              " Enlarge " +
              shot.label
            }
            onClick={() => {
              select(index);
              dialog.current?.showModal();
            }}
          >
            <span className="frame-bar" aria-hidden="true">
              <span>
                {shot.isSyntheticFixture
                  ? "Synthetic test data"
                  : "Application capture"}
              </span>
              <span>
                Enlarge <Maximize2 size={14} />
              </span>
            </span>
            <span className="screen-art">
              <span className="assembled">
                <Capture key={shot.id} shot={shot} />
              </span>
              {flagship && (
                <span className="pieces" aria-hidden="true">
                  {regions.map((clip) => (
                    <span
                      key={clip}
                      className="piece"
                      style={{
                        clipPath: "inset(" + clip + ")",
                        backgroundImage: "url(" + shots[0].src + ")",
                      }}
                    />
                  ))}
                </span>
              )}
            </span>
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={shot.label + " screenshot"}
        onClose={() => setZoom(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-bar">
          <strong>{shot.label}</strong>
          <button
            className="action"
            aria-label={zoom ? "Fit image" : "Actual size"}
            onClick={() => setZoom((v) => !v)}
          >
            {zoom ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
          </button>
          <button
            className="action"
            aria-label="Close image"
            onClick={() => dialog.current?.close()}
          >
            <X size={19} />
          </button>
        </div>
        <div
          tabIndex={0}
          className={zoom ? "image-scroll enlarged" : "image-scroll"}
        >
          {/* Only fetch the inspected original when visible. */}
          <Image
            key={shot.id}
            src={shot.src}
            width={shot.width}
            height={shot.height}
            unoptimized
            alt={shot.alt}
          />
        </div>
      </dialog>
    </div>
  );
}
