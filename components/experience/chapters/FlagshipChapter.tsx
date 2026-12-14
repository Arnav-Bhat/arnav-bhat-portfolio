import { PROJECTS } from "@/content/projects";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { ScreenExplorer } from "@/components/projects/ScreenExplorer";

export function FlagshipChapter() {
  const kip = PROJECTS[0];
  return (
    <section id="flagship" aria-labelledby="flagship-heading">
      <div className="flag-stage">
        <div className="wrap flagship-grid">
          <div className="flag-copy">
            <p className="kicker">
              03 / Flagship &nbsp; · &nbsp; {kip.shortTitle}
            </p>
            <h2 className="headline" id="flagship-heading">
              {kip.title}
            </h2>
            <p className="lead">{kip.summary}</p>
            <ProjectActions project={kip} />
          </div>
          <ScreenExplorer flagship shots={kip.screenshots} />
        </div>
      </div>
    </section>
  );
}
