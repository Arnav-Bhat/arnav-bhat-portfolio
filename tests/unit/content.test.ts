import { describe, expect, it } from "vitest";
import { OWNER } from "@/content/owner";
import { PROJECTS, getProjectBySlug } from "@/content/projects";
import { NETWORK_EDGES, NETWORK_NODES } from "@/content/network";
import { CREDENTIALS, JOURNEY_MILESTONES } from "@/content/journey";

describe("Owner & Profile Integrity", () => {
  it("uses authoritative GitHub and LinkedIn URLs without deprecated username", () => {
    expect(OWNER.links.github).toBe("https://github.com/Arnav-Bhat");
    expect(OWNER.links.linkedin).toBe("https://www.linkedin.com/in/arnav-bhat-ai/");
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
