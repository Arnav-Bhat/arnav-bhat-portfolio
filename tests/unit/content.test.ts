import { describe, expect, it } from "vitest";
import { OWNER } from "@/content/owner";
import { trackIndex } from "@/lib/scroll-store";
import {
  PROJECTS,
  getProjectBySlug,
  KIP_ARCHITECTURE_LAYERS,
} from "@/content/projects";
import { NETWORK_EDGES, NETWORK_NODES } from "@/content/network";
import { CREDENTIALS, JOURNEY_MILESTONES } from "@/content/journey";

describe("Owner & Profile Integrity", () => {
  it("uses authoritative GitHub and LinkedIn URLs without deprecated username", () => {
    expect(OWNER.links.github).toBe("https://github.com/Arnav-Bhat");
    expect(OWNER.links.linkedin).toBe(
      "https://www.linkedin.com/in/arnav-bhat-ai/",
    );
    expect(JSON.stringify(OWNER)).not.toContain("ArnavLegends");
    expect(JSON.stringify(PROJECTS)).not.toContain("ArnavLegends");
  });

  it("keeps unverified resume and email fields disabled by default", () => {
    expect(OWNER.resumeUrl).toBeNull();
    expect(OWNER.publicEmail).toBeNull();
  });
});

describe("Project Studies & Screenshot Paths", () => {
  it("resolves all three dedicated case-study routes", () => {
    expect(getProjectBySlug("knowledge-intelligence-platform")).toBeDefined();
    expect(getProjectBySlug("housing-intelligence-platform")).toBeDefined();
    expect(getProjectBySlug("deskpilot")).toBeDefined();
    expect(PROJECTS).toHaveLength(3);
  });

  it("assigns screenshots for KIP and Housing, and explanatory workflow for DeskPilot", () => {
    const kip = getProjectBySlug("knowledge-intelligence-platform")!;
    const housing = getProjectBySlug("housing-intelligence-platform")!;
    const deskpilot = getProjectBySlug("deskpilot")!;

    expect(kip.visualMode).toBe("screenshots");
    expect(kip.screenshots.length).toBeGreaterThanOrEqual(4);
    expect(housing.visualMode).toBe("screenshots");
    expect(housing.screenshots.length).toBeGreaterThanOrEqual(4);
    expect(deskpilot.visualMode).toBe("workflow-diagram");
    expect(deskpilot.screenshots).toHaveLength(0);
  });
});

describe("Intelligence Network Graph Integrity", () => {
  it("ensures every edge connects valid nodes with documented evidence", () => {
    const nodeIds = new Set(NETWORK_NODES.map((n) => n.id));
    for (const edge of NETWORK_EDGES) {
      expect(nodeIds.has(edge.from)).toBe(true);
      expect(nodeIds.has(edge.to)).toBe(true);
      expect(edge.evidence.trim().length).toBeGreaterThan(8);
    }
  });
});

describe("Journey & Credentials Integrity", () => {
  it("includes TCET, Wayspire, Skill Nexis, TSDW, Internshala, and verified credentials", () => {
    const orgs = JOURNEY_MILESTONES.map((m) => m.organization);
    expect(orgs.some((o) => o.includes("Thakur College"))).toBe(true);
    expect(orgs).toContain("Wayspire");
    expect(orgs).toContain("Skill Nexis");
    expect(orgs).toContain("Internshala");
    expect(orgs.some((o) => o.includes("TSDW"))).toBe(true);
    expect(CREDENTIALS.length).toBe(4);
  });
});

it("uses one numbered project order, with live links only for hosted work", () => {
  expect(PROJECTS.map((p) => p.title)).toEqual([
    "Knowledge Intelligence Platform",
    "Housing Intelligence Platform",
    "DeskPilot",
  ]);
  expect(PROJECTS.map((p) => p.code.slice(0, 2))).toEqual(["01", "02", "03"]);
  expect(PROJECTS.map((p) => p.liveUrl)).toEqual([
    OWNER.links.kipLive,
    OWNER.links.housingLive,
    undefined,
  ]);
  expect(PROJECTS[0].metrics[0].value).not.toContain("/");
  expect(KIP_ARCHITECTURE_LAYERS).toHaveLength(7);
  for (const attr of ["input", "output", "responsibility"] as const)
    expect(new Set(KIP_ARCHITECTURE_LAYERS.map((l) => l[attr])).size).toBe(7);
});
it("selects the same reading intervals in either scroll direction", () => {
  expect(
    [-1, 0, 0.24, 0.25, 0.5, 0.749, 0.75, 1, 2, 0.5, 0].map((p) =>
      trackIndex(p, 3),
    ),
  ).toEqual([0, 0, 0, 1, 1, 1, 2, 2, 2, 1, 0]);
});
it("avoids time-sensitive claims about the Student Partner programme", () => {
  expect(JSON.stringify(JOURNEY_MILESTONES)).not.toMatch(
    /Upcoming|scheduled to commence/i,
  );
});
