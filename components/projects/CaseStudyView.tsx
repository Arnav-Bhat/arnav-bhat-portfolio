import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS, type ProjectStudy } from "@/content/projects";
import { ProjectActions } from "./ProjectActions";
import { ProjectVisual } from "./ProjectVisual";
import { ScreenExplorer } from "./ScreenExplorer";
import { DeskPilotWorkflowDiagram } from "./DeskPilotWorkflowDiagram";
import { ArchitectureExplorer } from "./ArchitectureExplorer";

function HousingPipeline() {
  return (
    <section className="study-section" id="pipeline">
      <p className="kicker">Model pipeline</p>
      <h2>From a row of data to a price</h2>
      <ol className="pipeline">
        {[
          [
            "Prepare",
            "Separate Price from the inputs. Drop the identifier and date, then split the rows 80/20 with random seed 42.",
          ],
          [
            "Fit",
            "Pass numeric columns through and one-hot encode categorical features. Fit preprocessing and XGBoost on training rows.",
          ],
          [
            "Evaluate",
            "Predict the held-out prices and compare them with the recorded values. Save the fitted pipeline and training metadata.",
          ],
          [
            "Serve",
            "FastAPI accepts 20 property attributes at /predict. The Streamlit dashboard can also run the model directly.",
          ],
          [
            "Explain",
            "A SHAP tree explainer estimates each feature’s contribution on a sample of the filtered rows.",
          ],
        ].map(([label, body], i) => (
          <li key={label}>
            <span>0{i + 1}</span>
            <h3>{label}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const questions = [
  "What did the search miss?",
  "How much can a price tell us?",
  "Where should automation stop?",
];
export function CaseStudyView({ project: p }: { project: ProjectStudy }) {
  const i = PROJECTS.findIndex((item) => item.slug === p.slug);
  const previous = PROJECTS[i - 1],
    next = PROJECTS[i + 1];
  const housing = p.slug === "housing-intelligence-platform",
    kip = p.slug === "knowledge-intelligence-platform";
  return (
    <main id="main-content" tabIndex={-1} className={"study " + p.slug}>
      <div className="wrap">
        <nav aria-label="Project index" className="study-nav">
          <Link href="/#work">
            <ArrowLeft size={16} />
            All work
          </Link>
          <div>
            {PROJECTS.map((q, j) => (
              <Link
                key={q.slug}
                href={"/projects/" + q.slug}
                aria-current={q === p ? "page" : undefined}
              >
                <span>0{j + 1}</span> {q.shortTitle.split(" ")[0]}
              </Link>
            ))}
          </div>
        </nav>
        <section className="study-hero split" aria-labelledby="study-name">
          <div>
            <p className="kicker">
              {p.code}
              {p.version && " · " + p.version}
            </p>
            <h1 id="study-name">{p.title}</h1>
            <p className="lead">{p.tagline}</p>
            <ProjectActions project={p} study />
            {p.liveUrl && (
              <p className="cold">The demo may take a moment to wake up.</p>
            )}
          </div>
          <ProjectVisual project={p} hero />
        </section>
        <section className="study-section split story">
          <div>
            <p className="kicker">The question</p>
            <h2>{questions[i]}</h2>
          </div>
          <div className="prose-column">
            <p>{p.problem}</p>
            <p>{p.approach}</p>
          </div>
        </section>
        {kip ? (
          <ArchitectureExplorer />
        ) : housing ? (
          <HousingPipeline />
        ) : (
          <DeskPilotWorkflowDiagram />
        )}
        {p.screenshots.length > 0 && (
          <section className="study-section" id="gallery">
            <p className="kicker">
              {kip
                ? "Release acceptance · Synthetic test data"
                : "Streamlit dashboard"}
            </p>
            <h2>{kip ? "Inside the workspace" : "Explore the model"}</h2>
            <ScreenExplorer shots={p.screenshots} />
          </section>
        )}
        <section className="study-section" id="results">
          <p className="kicker">
            {kip
              ? "Evaluation"
              : housing
                ? "Fixed 20% holdout"
                : "Operational limits"}
          </p>
          <h2>
            {kip
              ? "Which search did I keep?"
              : housing
                ? "Reading the errors"
                : "What the assistant can do"}
          </h2>
          {kip && (
            <p className="lead">
              Mean reciprocal rank rewards finding the first relevant result
              early. On the expanded set, reranking reached 0.7762 but added
              latency and hurt multi-concept searches. Mixing BM25 with dense
              search dropped the score to 0.7094. I kept the dense baseline.
            </p>
          )}
          <dl className="results">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>
                  <strong>{m.value}</strong>
                  <p>{m.context}</p>
                </dd>
              </div>
            ))}
          </dl>
          {kip && (
            <p className="source-note">
              Compare the{" "}
              <a href={p.repositoryUrl + "/blob/main/docs/CURRENT_STATUS.md"}>
                stabilization record
              </a>{" "}
              and <a href={p.releaseUrl}>release announcement</a>.
            </p>
          )}
          {housing && (
            <p className="source-note">
              These values follow the dashboard capture. The repository overview
              lists R² as 0.893 and RMSE as ₹122,590.
            </p>
          )}
        </section>
        <section className="study-section split lessons">
          <div>
            <p className="kicker">Engineering notes</p>
            <h2>What I learned</h2>
            {p.lessonsLearned.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div>
            <h3>Where the results stop</h3>
            {p.limitations.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <details>
              <summary>Implementation details</summary>
              {p.highlights.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <p className="tech">{p.technologies.join(" · ")}</p>
            </details>
          </div>
        </section>
        <nav aria-label="Adjacent case studies" className="adjacent">
          {previous && (
            <Link href={"/projects/" + previous.slug}>
              <span>
                <ArrowLeft size={16} /> Previous project
              </span>
              {previous.title}
            </Link>
          )}
          {next ? (
            <Link href={"/projects/" + next.slug}>
              <span>
                Next project <ArrowRight size={16} />
              </span>
              {next.title}
            </Link>
          ) : (
            <Link href="/#work">
              <span>
                All work <ArrowRight size={16} />
              </span>
              Back to the portfolio
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
