"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, Mail, ShieldCheck } from "lucide-react";

const PIPELINE_STEPS = [
  {
    id: "ingest",
    label: "1. Ingestion",
    detail: "Stable message IDs + SQLite deduplication",
  },
  {
    id: "triage",
    label: "2. Triage",
    detail: "Priority & meeting-request classification",
  },
  {
    id: "summary",
    label: "3. Summary",
    detail: "Action items extracted into SQLite WAL",
  },
  {
    id: "draft",
    label: "4. Reply Draft",
    detail: "Copyable draft; never auto-sent",
  },
];

export function DeskPilotWorkflowDiagram() {
  const [mode, setMode] = useState<"demo" | "live">("demo");

  return (
    <div className="rounded-xl border border-[#263449] bg-[#080D16] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#263449]/70 pb-3">
        <div>
          <span className="rounded border border-[#6366F1]/45 bg-[#6366F1]/12 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#A5B4FC]">
            Explanatory Workflow Diagram · Not a Live Screenshot
          </span>
          <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
            Bounded 4-stage pipeline (Native or optional LangGraph StateGraph)
          </p>
        </div>

        <div
          className="inline-flex rounded-lg border border-[#263449] bg-[#05070B] p-1"
          role="group"
          aria-label="DeskPilot execution mode comparison"
        >
          <button
            type="button"
            onClick={() => setMode("demo")}
            aria-pressed={mode === "demo"}
            className={`rounded-md px-3 py-1 font-[family-name:var(--font-mono)] text-xs transition-colors ${
              mode === "demo"
                ? "bg-[#67E8F9] font-semibold text-[#05070B]"
                : "text-[#CBD5E1] hover:text-[#F8FAFC]"
            }`}
          >
            Demo Mode
          </button>
          <button
            type="button"
            onClick={() => setMode("live")}
            aria-pressed={mode === "live"}
            className={`rounded-md px-3 py-1 font-[family-name:var(--font-mono)] text-xs transition-colors ${
              mode === "live"
                ? "bg-[#6366F1] font-semibold text-[#F8FAFC]"
                : "text-[#CBD5E1] hover:text-[#F8FAFC]"
            }`}
          >
            Live Mode
          </button>
        </div>
      </div>

      {/* Pipeline Source Banner */}
      <div className="mb-4 flex items-center justify-between rounded-lg border border-[#263449] bg-[#0B1220] px-3.5 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-[#F8FAFC]">
          <Mail className="h-4 w-4 text-[#67E8F9]" />
          <span>
            {mode === "demo"
              ? "Source: 6 fictional demo emails + simulated calendar"
              : "Source: Authorized Gmail (max 30 messages / 14 days) + Google Calendar"}
          </span>
        </div>
        <span className="hidden font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8] sm:inline">
          {mode === "demo"
            ? "Offline templates / ₹0"
            : "HTTP Basic Auth + OAuth"}
        </span>
      </div>

      {/* 4 Bounded Processing Stages */}
      <div className="grid gap-2.5 sm:grid-cols-4">
        {PIPELINE_STEPS.map((step) => (
          <div
            key={step.id}
            className="rounded-lg border border-[#263449] bg-[#101A2B]/85 p-3"
          >
            <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#67E8F9]">
              {step.label}
            </div>
            <p className="mt-1 text-xs leading-snug text-[#CBD5E1]">
              {step.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Human Approval Gate */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="flex items-start gap-2.5 rounded-lg border border-[#22D3EE]/35 bg-[#22D3EE]/8 p-3 text-xs text-[#CBD5E1]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#67E8F9]" />
          <div>
            <div className="font-semibold text-[#F8FAFC]">
              Explicit Human Approval Gate
            </div>
            <p className="mt-0.5 text-[#94A3B8]">
              Drafts remain copy-only and are never sent automatically. Meeting
              slots require manual confirmation plus free/busy conflict checks.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5 rounded-lg border border-[#263449] bg-[#0B1220] p-3 text-xs text-[#CBD5E1]">
          {mode === "demo" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A5B4FC]" />
          ) : (
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#A5B4FC]" />
          )}
          <div>
            <div className="font-semibold text-[#F8FAFC]">
              {mode === "demo"
                ? "Deterministic Fallback & Audit Trail"
                : "Untrusted Text Isolation"}
            </div>
            <p className="mt-0.5 text-[#94A3B8]">
              {mode === "demo"
                ? "Rule-based triage and templates keep DeskPilot usable even when optional Groq LLM is disabled."
                : "Email and DDGS web research snippets carry zero tool-execution authority, mitigating prompt injection."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
