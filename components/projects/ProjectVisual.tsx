import type { ProjectStudy } from "@/content/projects";
import { Capture } from "./ScreenExplorer";
import {
  Mail,
  CalendarCheck,
  PenLine,
  UserRoundCheck,
  ArrowRight,
} from "lucide-react";

export function ProjectVisual({
  project: p,
  hero = false,
}: {
  project: ProjectStudy;
  hero?: boolean;
}) {
  if (p.visualMode === "workflow-diagram")
    return (
      <figure className="approval-map">
        <figcaption>DeskPilot &nbsp; / &nbsp; Workflow diagram</figcaption>
        <div className="handoff">
          <div>
            <Mail />
            <span>Inbox</span>
          </div>
          <ArrowRight />
          <div>
            <PenLine />
            <span>Draft</span>
          </div>
          <ArrowRight />
          <div>
            <UserRoundCheck />
            <span>You decide</span>
          </div>
        </div>
        <div className="gate">
          <CalendarCheck size={22} /> Meeting request{" "}
          <span>Approval required</span>
        </div>
        <p>Replies stay in drafts. Calendar changes need confirmation.</p>
      </figure>
    );
  const housing = p.slug === "housing-intelligence-platform";
  const shot = p.screenshots.find((s) => s.id === (housing ? "shap" : "chat"))!;
  return (
    <figure className="project-visual">
      <Capture shot={shot} eager={hero} />
      <figcaption>
        {housing
          ? "SHAP · Feature effects"
          : "Cited answer · Synthetic test data"}
        <strong>
          {housing
            ? p.metrics[1].value + " holdout R²"
            : p.screenshots.length + " modules"}
        </strong>
      </figcaption>
    </figure>
  );
}
