"use client";
import { useState } from "react";
import {
  Mail,
  ListFilter,
  Text,
  FilePenLine,
  UserRoundCheck,
  CalendarCheck,
} from "lucide-react";

export function DeskPilotWorkflowDiagram() {
  const [live, setLive] = useState(false);
  const steps = [
    [
      Mail,
      live ? "Authorized Gmail" : "Demo inbox",
      live
        ? "Read up to 30 messages from the last 14 days. Attachments stay out of scope."
        : "Start with six fictional messages. No mailbox connection is needed.",
    ],
    [
      ListFilter,
      "Triage",
      live
        ? "Check stored IDs to skip duplicates. Classify new messages and flag meeting requests."
        : "Classify the sample messages by priority and intent. A repeat scan skips known IDs.",
    ],
    [
      Text,
      "Summarize",
      "Extract the request and any follow-up task. Store the message and task together in SQLite.",
    ],
    [
      FilePenLine,
      "Draft and review",
      "Prepare a reply. Optional Groq review can refine it. Local rules and templates work without a model. Replies stay unsent.",
    ],
    [
      UserRoundCheck,
      "Your approval",
      live
        ? "Only a meeting request can proceed. Choose the exact title and time and confirm before a calendar write."
        : "Choose the title and time and approve the example meeting. Skipping this step leaves the simulated calendar untouched.",
    ],
    [
      CalendarCheck,
      live ? "Primary calendar" : "Simulated calendar",
      live
        ? "Check availability, then create an authorized event without invitations. A stable ID helps prevent duplicate bookings."
        : "Record the approved event locally. The demo makes no changes to a Google account.",
    ],
  ] as const;
  return (
    <section className="study-section" id="workflow">
      <p className="kicker">Explanatory workflow diagram</p>
      <h2>A person makes the call</h2>
      <p className="lead">
        This diagram explains the two operating modes. It has no mailbox or
        calendar connection.
      </p>
      <div role="group" aria-label="Workflow mode" className="screen-tabs">
        {["Demo mode", "Live mode"].map((m, i) => (
          <button
            key={m}
            aria-pressed={live === Boolean(i)}
            onClick={() => setLive(Boolean(i))}
          >
            {m}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="workflow">
        <ol key={String(live)} className="reveal">
          {steps.map(([Icon, name, body], i) => (
            <li key={name} className={i === 4 ? "approval" : ""}>
              <Icon size={24} />
              <h3>{name}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <p className="source-note">
          {live
            ? "The live adapters require authorization. Repository tests substitute a simulated Google adapter."
            : "The demo can run locally without a Google account or an AI key."}
        </p>
      </div>
    </section>
  );
}
