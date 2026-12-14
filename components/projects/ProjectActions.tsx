import { PortfolioLink } from "@/components/navigation/PortfolioLink";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ProjectStudy } from "@/content/projects";
import { GitHubIcon } from "@/components/brand/SocialIcons";

export function ProjectActions({
  project,
  study = false,
}: {
  project: ProjectStudy;
  study?: boolean;
}) {
  return (
    <div className="actions">
      {!study && (
        <PortfolioLink
          className="action primary"
          href={"/projects/" + project.slug}
        >
          Case study <ArrowRight size={16} />
        </PortfolioLink>
      )}
      <a
        className={study ? "action primary" : "action"}
        href={project.repositoryUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <GitHubIcon className="size-4" />
        Source
      </a>
      {project.liveUrl && (
        <a
          className="action"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live demo <ArrowUpRight size={16} />
        </a>
      )}
      {study && project.releaseUrl && (
        <a
          className="action"
          href={project.releaseUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Release {project.version} <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}
