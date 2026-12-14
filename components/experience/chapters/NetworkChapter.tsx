"use client";

import React, { useMemo, useState } from "react";
import { PortfolioLink } from "@/components/navigation/PortfolioLink";
import { ArrowRight } from "lucide-react";
import {
  CLUSTER_META,
  NETWORK_EDGES,
  NETWORK_NODES,
  type NetworkClusterId,
} from "@/content/network";

export function NetworkChapter() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeClusterFilter, setActiveClusterFilter] = useState<
    NetworkClusterId | "all"
  >("all");

  function select(id: string | null) {
    setHoveredId(null);
    setSelectedId((current) => (current === id ? null : id));
  }
  function filter(cluster: NetworkClusterId | "all") {
    setActiveClusterFilter(cluster);
    setHoveredId(null);
    if (
      cluster !== "all" &&
      NETWORK_NODES.find((n) => n.id === selectedId)?.cluster !== cluster
    )
      setSelectedId(null);
  }
  const focusId = hoveredId ?? selectedId;

  const connectedMap = useMemo(() => {
    const map = new Map<string, Set<string>>();
    NETWORK_NODES.forEach((n) => map.set(n.id, new Set([n.id])));
    NETWORK_EDGES.forEach((edge) => {
      map.get(edge.from)?.add(edge.to);
      map.get(edge.to)?.add(edge.from);
    });
    return map;
  }, []);

  const focusNode = NETWORK_NODES.find((n) => n.id === selectedId);
  const focusConnections = NETWORK_EDGES.filter(
    (e) => e.from === selectedId || e.to === selectedId,
  );
  const activeSet = focusId ? connectedMap.get(focusId) : undefined;

  return (
    <section
      onKeyDown={(e) => {
        if (e.key === "Escape") select(null);
      }}
      id="network"
      aria-labelledby="network-heading"
      className="relative z-10 border-t border-[#263449]/60 bg-[#080D16]/95 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[#67E8F9]">
              CH.06 · The Intelligence Network
            </p>
            <h2
              id="network-heading"
              className="display-chapter mt-3 font-bold text-[#F8FAFC]"
            >
              Skills in practice.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
              Choose a skill or project to trace its connections. Select it
              again to clear.
            </p>
          </div>

          {/* Cluster Filter */}
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter capability cluster"
          >
            <button
              type="button"
              aria-pressed={activeClusterFilter === "all"}
              onClick={() => filter("all")}
              className={`rounded-md px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs transition-colors ${
                activeClusterFilter === "all"
                  ? "bg-[#67E8F9] font-semibold text-[#05070B]"
                  : "border border-[#263449] bg-[#0B1220] text-[#CBD5E1] hover:border-[#67E8F9]/60"
              }`}
            >
              All Clusters
            </button>
            {(Object.keys(CLUSTER_META) as NetworkClusterId[]).map((cid) => (
              <button
                key={cid}
                type="button"
                aria-pressed={activeClusterFilter === cid}
                onClick={() => filter(cid)}
                className={`rounded-md px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs transition-colors ${
                  activeClusterFilter === cid
                    ? "bg-[#4F46E5] font-semibold text-[#F8FAFC]"
                    : "border border-[#263449] bg-[#0B1220] text-[#CBD5E1] hover:border-[#6366F1]/60"
                }`}
              >
                {CLUSTER_META[cid].label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Interactive SVG Constellation + Context Panel */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Graph (Visible on md+ screens; clean HTML list also available below/on mobile) */}
          <div className="hidden rounded-2xl border border-[#263449] bg-[#05070B] p-4 md:block lg:col-span-8">
            <svg
              viewBox="0 0 1000 560"
              className="h-auto w-full"
              role="group"
              onClick={(e) => {
                if (!(e.target as Element).closest("g[role=button]"))
                  select(null);
              }}
              aria-label="Interactive capability graph connecting Applied AI, Engineering, and Data Intelligence to projects"
            >
              {/* Cluster Subtle Guide Labels */}
              <text
                x="110"
                y="42"
                fill="#67E8F9"
                fontSize="11"
                fontFamily="monospace"
                opacity="0.7"
              >
                APPLIED AI
              </text>
              <text
                x="456"
                y="42"
                fill="#A5B4FC"
                fontSize="11"
                fontFamily="monospace"
                opacity="0.8"
              >
                PROJECTS
              </text>
              <text
                x="765"
                y="42"
                fill="#a5b4fc"
                fontSize="11"
                fontFamily="monospace"
                opacity="0.8"
              >
                ENGINEERING
              </text>
              <text
                x="460"
                y="546"
                fill="#22D3EE"
                fontSize="11"
                fontFamily="monospace"
                opacity="0.7"
              >
                DATA &amp; INTELLIGENCE
              </text>

              {/* Edges */}
              {NETWORK_EDGES.map((edge, idx) => {
                const fromNode = NETWORK_NODES.find((n) => n.id === edge.from);
                const toNode = NETWORK_NODES.find((n) => n.id === edge.to);
                if (!fromNode || !toNode) return null;

                const isHighlighted =
                  edge.from === focusId || edge.to === focusId;
                const clusterMatch =
                  activeClusterFilter === "all" ||
                  fromNode.cluster === activeClusterFilter ||
                  toNode.cluster === activeClusterFilter;

                return (
                  <line
                    key={`${edge.from}-${edge.to}-${idx}`}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={isHighlighted ? "#67E8F9" : "#34465D"}
                    strokeWidth={isHighlighted ? 2.1 : 1.1}
                    strokeOpacity={
                      !clusterMatch ? 0.14 : isHighlighted ? 0.92 : 0.55
                    }
                  />
                );
              })}

              {/* Nodes */}
              {NETWORK_NODES.map((node) => {
                const isProject = node.cluster === "projects";
                const isSelected = node.id === selectedId;
                const isConnected = !activeSet || activeSet.has(node.id);
                const clusterMatch =
                  activeClusterFilter === "all" ||
                  node.cluster === activeClusterFilter;
                const accent = CLUSTER_META[node.cluster].accent;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    style={{ cursor: "pointer" }}
                    tabIndex={clusterMatch ? 0 : -1}
                    aria-disabled={!clusterMatch}
                    role="button"
                    aria-label={`${node.label} (${CLUSTER_META[node.cluster].label})`}
                    aria-pressed={isSelected}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse" && clusterMatch)
                        setHoveredId(node.id);
                    }}
                    onPointerLeave={() => setHoveredId(null)}
                    onClick={() => {
                      if (clusterMatch) select(node.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (clusterMatch) select(node.id);
                      }
                    }}
                  >
                    <circle
                      className="focus-ring"
                      r={isProject ? 32 : 24}
                      strokeDasharray="4 3"
                      fill="transparent"
                    />
                    {isSelected && (
                      <circle
                        r={isProject ? 29 : 21}
                        stroke="#67e8f9"
                        fill="none"
                      />
                    )}
                    <circle
                      r={isProject ? 24 : 16}
                      fill="#0B1220"
                      stroke={isSelected ? "#F8FAFC" : accent}
                      strokeWidth={isSelected ? 2.6 : 1.6}
                      opacity={!clusterMatch ? 0.25 : isConnected ? 1 : 0.45}
                    />
                    <circle
                      r={isProject ? 6 : 4}
                      fill={accent}
                      opacity={!clusterMatch ? 0.25 : 1}
                    />
                    <text
                      y={isProject ? 48 : 40}
                      textAnchor="middle"
                      fill={isConnected ? "#F8FAFC" : "#94A3B8"}
                      fontSize={isProject ? "17" : "16"}
                      fontWeight={isProject || isSelected ? "600" : "400"}
                      opacity={!clusterMatch ? 0.3 : 1}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Context Inspector Panel */}
          <div
            className="inspector rounded-2xl border border-[#263449] bg-[#0B1220] p-5 lg:col-span-4"
            aria-live="polite"
          >
            {focusNode ? (
              <>
                <button
                  className="clear-selection"
                  onClick={() => select(null)}
                >
                  Clear selection
                </button>
                <div className="flex items-center justify-between">
                  <span
                    className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider"
                    style={{ color: CLUSTER_META[focusNode.cluster].accent }}
                  >
                    {CLUSTER_META[focusNode.cluster].label}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                    {focusConnections.length} links
                  </span>
                </div>

                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8FAFC]">
                  {focusNode.label}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  {focusNode.summary}
                </p>

                {focusNode.href && (
                  <PortfolioLink
                    href={focusNode.href}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#67E8F9] px-3.5 py-2 text-xs font-semibold text-[#05070B] hover:bg-[#22D3EE]"
                  >
                    <span>Open Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </PortfolioLink>
                )}

                <div className="mt-6 border-t border-[#263449] pt-4">
                  <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#94A3B8]">
                    Verified Connections
                  </p>
                  <ul
                    className="max-h-52 space-y-2 overflow-y-auto pr-1 text-sm"
                    key={focusNode.id}
                  >
                    {focusConnections.map((edge, idx) => {
                      const targetId =
                        edge.from === focusNode.id ? edge.to : edge.from;
                      const target = NETWORK_NODES.find(
                        (n) => n.id === targetId,
                      );
                      if (!target) return null;
                      return (
                        <li
                          key={`${target.id}-${idx}`}
                          className="rounded-lg border border-[#263449] bg-[#080D16] p-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              filter("all");
                              select(target.id);
                            }}
                            className="font-semibold text-[#67E8F9] hover:underline"
                          >
                            {target.label}
                          </button>
                          <p className="mt-0.5 text-[#94A3B8]">
                            {edge.evidence}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </>
            ) : (
              <div className="neutral">
                <p className="kicker">Connection map</p>
                <h3>
                  {activeClusterFilter === "all"
                    ? "Across three projects"
                    : CLUSTER_META[activeClusterFilter].label}
                </h3>
                <p>
                  {activeClusterFilter === "all"
                    ? "The same tool can play different roles. Choose FastAPI to see how each project uses it, or explore a different connection."
                    : CLUSTER_META[activeClusterFilter].description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Accessible Cluster Cards (Primary view on mobile, semantic complement on desktop) */}
        <div className="clusters mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(CLUSTER_META) as NetworkClusterId[]).map((cid) => {
            if (activeClusterFilter !== "all" && activeClusterFilter !== cid)
              return null;
            const nodesInCluster = NETWORK_NODES.filter(
              (n) => n.cluster === cid,
            );
            const meta = CLUSTER_META[cid];
            return (
              <div
                key={cid}
                className="rounded-xl border border-[#263449] bg-[#05070B]/90 p-4"
              >
                <div
                  className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider"
                  style={{ color: meta.accent }}
                >
                  {meta.label}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                  {meta.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {nodesInCluster.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      aria-pressed={selectedId === node.id}
                      onClick={() => {
                        select(node.id);
                        if (!matchMedia("(min-width: 64rem)").matches)
                          document
                            .querySelector(".inspector")
                            ?.scrollIntoView({ block: "nearest" });
                      }}
                      className={`rounded px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] transition-colors ${
                        selectedId === node.id
                          ? "bg-[#67E8F9] font-semibold text-[#05070B]"
                          : "border border-[#263449] bg-[#0B1220] text-[#CBD5E1] hover:border-[#67E8F9]/60"
                      }`}
                    >
                      {node.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
