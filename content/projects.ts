import { OWNER } from "./owner";

export interface ProjectScreenshot {
  id: string;
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  isSyntheticFixture: boolean;
}

export interface ArchitectureLayer {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  components: readonly string[];
  input: string;
  output: string;
  responsibility: string;
  verifiedDetail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectStudy {
  slug:
    | "knowledge-intelligence-platform"
    | "housing-intelligence-platform"
    | "deskpilot";
  code: string;
  title: string;
  shortTitle: string;
  version?: string;
  tagline: string;
  summary: string;
  problem: string;
  approach: string;
  repositoryUrl: string;
  liveUrl?: string;
  releaseUrl?: string;
  technologies: readonly string[];
  highlights: readonly string[];
  metrics: readonly ProjectMetric[];
  screenshots: readonly ProjectScreenshot[];
  limitations: readonly string[];
  lessonsLearned: readonly string[];
  visualMode: "screenshots" | "workflow-diagram";
}

export const KIP_ARCHITECTURE_LAYERS: readonly ArchitectureLayer[] = [
  {
    id: "client",
    index: "01",
    title: "React & TypeScript Client",
    subtitle: "frontend-web/ · Vite, TanStack Query, Recharts, Mermaid",
    components: [
      "Overview",
      "Knowledge Chat",
      "Agent Studio",
      "Data Intelligence",
      "Document Library",
      "Settings & System",
    ],
    input: "Question, files or a table",
    output: "Workspace request to FastAPI",
    responsibility:
      "Presents workspace sessions, durable chat threads, citation inspection, bounded workflow traces, ingestion queues, and structured charts through one unified web interface.",
    verifiedDetail:
      "Replaced Streamlit as the reference UI in KIP v2.0.0. verified across six Chrome production-browser scenarios against isolated storage.",
  },
  {
    id: "api",
    index: "02",
    title: "FastAPI Application & Workspace Auth",
    subtitle: "backend/app/main.py · Workspace registry & API boundary",
    components: [
      "Token & browser session auth",
      "Workspace scoping",
      "Normalized error mapping",
      "Same-origin static serving",
    ],
    input: "Browser session or workspace token",
    output: "Scoped request to a job or query handler",
    responsibility:
      "Authenticates workspace tokens and HTTP-only browser grants, enforces capacity quotas, dispatches bounded executor tasks, and sanitizes streamed phase records.",
    verifiedDetail:
      "Enforces Cloud (10 MiB/file), Local (100 MiB/file), and Local Extended (250 MiB/file) deployment ceilings.",
  },
  {
    id: "ingestion",
    index: "03",
    title: "Durable Ingestion & Source Versioning",
    subtitle: "backend/app/services/documents · Queue, leases, checkpoints",
    components: [
      "SHA-256 deduplication",
      "Atomic source retention",
      "Staged generation publication",
      "Optional Poppler/Tesseract OCR",
    ],
    input: "Uploaded file and its version",
    output: "Published passages, outlines and index for search",
    responsibility:
      "Retains raw bytes, extracts text with page/slide/row locators across PDF, DOCX, PPTX, CSV/TSV/XLSX, JSON, TXT, and Markdown, and publishes index generations atomically.",
    verifiedDetail:
      "Replacement keeps the prior searchable generation live until staging succeeds. retriable jobs can resume from SQLite checkpoints.",
  },
  {
    id: "intelligence",
    index: "04",
    title: "Retrieval & Agentic Orchestration",
    subtitle: "services/intelligence & services/agents · State machine",
    components: [
      "Intent router",
      "Quick / Intelligent / Deep profiles",
      "Evidence ledger",
      "Corpus coverage disclosure",
    ],
    input: "Scoped question and available documents",
    output: "Retrieval plan and evidence for the answer",
    responsibility:
      "Routes factual QA, multi-document comparison, contradiction checks, and corpus assessments while tracking which documents were available, examined, synthesized, and cited.",
    verifiedDetail:
      "On a 20-document scripted corpus fixture, outline reuse increased unique cited documents from 6 to 20 while eliminating 6 per-document vector calls (1.85 ms to 2.89 ms orchestration time).",
  },
  {
    id: "providers",
    index: "05",
    title: "Model & Embedding Adapters",
    subtitle: "Replaceable LLM & embedding interfaces",
    components: [
      "Gemini / OpenAI generation",
      "Gemini / OpenAI embeddings",
      "Opt-in local CPU ONNX (BGE)",
      "Rolling quota cooldowns",
    ],
    input: "Text to embed or a grounded prompt",
    output: "Vectors for search or generated text for review",
    responsibility:
      "Supplies replaceable generation and embedding providers with persistent workspace embedding caches and rolling quota reservation windows.",
    verifiedDetail:
      "Changing embedding space or dimensions requires a separate collection and reindexing retained sources.",
  },
  {
    id: "storage",
    index: "06",
    title: "Hybrid Storage & Vector Retrieval",
    subtitle: "SQLite + Chroma / Qdrant · Scoped indexes",
    components: [
      "SQLite metadata, outlines & lexical passages",
      "Chroma (local) or Qdrant (remote)",
      "Generation-filtered vector IDs",
      "In-memory LRU search cache",
    ],
    input: "Query vector or exact identifier",
    output: "Matching passages with source locations for the evidence ledger",
    responsibility:
      "Pairs dense semantic similarity search with workspace- and generation-scoped lexical passage lookup for exact identifier queries.",
    verifiedDetail:
      "SQLite retrieved all 11 test identifiers in a synthetic index of 200,000 passages. This checks exact lookup separately from semantic ranking.",
  },
  {
    id: "outputs",
    index: "07",
    title: "Evidence-Grounded Responses & Analytics",
    subtitle: "services/rag & services/analytics · Citations and calculations",
    components: [
      "Passage citation validator",
      "Pandas & openpyxl deterministic engine",
      "Row/sheet scope disclosure",
      "JSON / report export",
    ],
    input: "Passages or selected rows and columns",
    output: "Cited answer or calculation returned to the client",
    responsibility:
      "Links claims to retrieved passages and runs deterministic tabular operations directly on retained CSV, TSV, and XLSX files without executing spreadsheet formulas or model-written code.",
    verifiedDetail:
      "Citation reference validation checks linkage to supplied evidence. semantic correctness still requires human review of the cited passage.",
  },
];

export const KIP_SCREENSHOTS: readonly ProjectScreenshot[] = [
  {
    id: "overview",
    label: "Workspace Overview",
    src: "/projects/kip/overview.webp",
    width: 1100,
    height: 1061,
    alt: "KIP Workspace Overview screen showing indexed documents, knowledge activity chart, quick actions, and system status in synthetic Release Acceptance Lab",
    caption:
      "See which documents are indexed, check recent activity and start a new task.",
    isSyntheticFixture: true,
  },
  {
    id: "chat",
    label: "Knowledge Chat",
    src: "/projects/kip/chat.webp",
    width: 1100,
    height: 902,
    alt: "KIP Knowledge Chat screen displaying a cited answer referencing atlas-brief.txt with expandable execution coverage",
    caption:
      "Follow a cited answer back to the passage it used and check which files were searched.",
    isSyntheticFixture: true,
  },
  {
    id: "agent-studio",
    label: "Agent Studio",
    src: "/projects/kip/agent-studio.webp",
    width: 814,
    height: 1400,
    alt: "KIP Agent Studio screen running a bounded summarization workflow across six synthetic brief files with evidence trace",
    caption: "Trace a multi-step summary across six selected documents.",
    isSyntheticFixture: true,
  },
  {
    id: "data-intelligence",
    label: "Data Intelligence",
    src: "/projects/kip/data-intelligence.webp",
    width: 1100,
    height: 997,
    alt: "KIP Data Intelligence module calculating 75% quarterly revenue growth on quarterly-revenue.csv with chart and tabular breakdown",
    caption:
      "Inspect how the workspace calculates revenue growth from a CSV and see the rows it used.",
    isSyntheticFixture: true,
  },
  {
    id: "library",
    label: "Document Library",
    src: "/projects/kip/library.webp",
    width: 1085,
    height: 1400,
    alt: "KIP Document Library showing ingestion queue, indexed files, and version management controls",
    caption: "Track uploads and check which version of a file is searchable.",
    isSyntheticFixture: true,
  },
  {
    id: "settings",
    label: "Settings & System",
    src: "/projects/kip/settings.webp",
    width: 1023,
    height: 1400,
    alt: "KIP Settings and System screen in light theme showing deployment profile and provider configuration",
    caption:
      "Check storage limits, model settings and workspace recovery options.",
    isSyntheticFixture: true,
  },
];

export const HOUSING_SCREENSHOTS: readonly ProjectScreenshot[] = [
  {
    id: "model-performance",
    label: "Model Performance",
    src: "/projects/housing/model_performance.png",
    width: 1385,
    height: 342,
    alt: "Housing Intelligence Platform Model Performance Dashboard displaying R² 0.8934, MAE ₹63,533, RMSE ₹122,591, 14,620 records, and XGBoost Regressor",
    caption: "Read the test scores alongside the dataset size and model type.",
    isSyntheticFixture: false,
  },
  {
    id: "shap",
    label: "SHAP Explainability",
    src: "/projects/housing/shap_explainability.png",
    width: 1363,
    height: 803,
    alt: "SHAP Explainability screen showing global mean absolute SHAP bar chart and beeswarm summary plot led by latitude, house grade, and living area",
    caption:
      "Compare the most influential features and see how their effects vary across a filtered sample.",
    isSyntheticFixture: false,
  },
  {
    id: "dashboard",
    label: "Analytics Overview",
    src: "/projects/housing/dashboard_overview.png",
    width: 1147,
    height: 877,
    alt: "Dataset Overview showing 14,620 total records, 20 model input features, 0 missing values, and descriptive feature statistics",
    caption:
      "Check the dataset size, missing values and input distributions before modeling.",
    isSyntheticFixture: false,
  },
  {
    id: "prediction",
    label: "Price Prediction",
    src: "/projects/housing/prediction_interface.png",
    width: 652,
    height: 202,
    alt: "Prediction interface showing predicted house price ₹994,338.81 from deployed XGBoost model v1.0.0",
    caption: "A saved price estimate from the project interface.",
    isSyntheticFixture: false,
  },
  {
    id: "correlation",
    label: "Correlation Heatmap",
    src: "/projects/housing/correlation_heatmap.png",
    width: 1268,
    height: 881,
    alt: "Correlation heatmap visualizing feature relationships across housing attributes and Price",
    caption:
      "Compare how pairs of property attributes vary together. Correlation alone cannot establish cause.",
    isSyntheticFixture: false,
  },
];

export const PROJECTS: readonly ProjectStudy[] = [
  {
    slug: "knowledge-intelligence-platform",
    code: "01 / FLAGSHIP",
    title: "Knowledge Intelligence Platform",
    shortTitle: "KIP v2.0.0",
    version: "v2.0.0",
    tagline:
      "Ask questions across files, trace answers to their sources and calculate directly from spreadsheets.",
    summary:
      "I built KIP to make document search inspectable. It shows which files an answer draws on and uses code to calculate spreadsheet results.",
    problem:
      "A relevant paragraph can answer a narrow question. But what if the question asks for every contract with a missing clause? A handful of search hits can quietly leave most of the folder unread.",
    approach:
      "I separated passage search from folder-wide review. A review works through document outlines, records what was checked and flags gaps. For a table, the workspace calculates from the selected rows and columns.",
    repositoryUrl: OWNER.links.kipRepo,
    liveUrl: OWNER.links.kipLive,
    releaseUrl: OWNER.links.kipRelease,
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "SQLite",
      "Chroma / Qdrant",
      "Gemini / OpenAI / ONNX",
      "TanStack Query",
      "Recharts",
      "pandas",
      "Playwright",
    ],
    highlights: [
      "A failed replacement upload leaves the previous searchable version available.",
      "The router limits agent steps and records the sources examined during a run.",
      "For CSV, TSV and XLSX files, the calculation runs without executing generated code or spreadsheet formulas.",
    ],
    metrics: [
      {
        label: "Stabilization",
        value: "552 passed",
        context:
          "The release notes record 552 backend tests and six Chrome scenarios with deterministic providers. The published release separately reports 555 backend tests passed during development. The sources do not explain the difference.",
      },
      {
        label: "Dense Retrieval Control",
        value: "0.7623 MRR",
        context:
          "Measured on v1.2 expanded frozen benchmark (50 documents, 80 queries). P95 retrieval latency 643 ms.",
      },
      {
        label: "Asymmetric Pilot",
        value: "0.9133 MRR",
        context:
          "Both pilot runs used 18 documents and 25 queries. The expanded benchmark used a different corpus, so the two scores cannot measure improvement.",
      },
      {
        label: "Outline Coverage Gain",
        value: "6 → 20 docs",
        context:
          "On a 20-document deterministic fixture, prepared outlines expanded unique cited documents from 6 to 20 (1.85 ms to 2.89 ms orchestration time).",
      },
    ],
    screenshots: KIP_SCREENSHOTS,
    limitations: [
      "Citation reference validation verifies linkage to supplied passages. it does not prove semantic factual accuracy of generated claims.",
      "Single-host SQLite and in-process LRU/executor model targets bounded deployments. full extended-scale (250 MiB / 10 GiB) vector ingestion remains unverified.",
      "The public demo depends on provider quotas. Local files can disappear when the free Render instance restarts.",
      "Independent-corpus generalization and comprehensive multilingual retrieval evaluation remain open.",
    ],
    lessonsLearned: [
      "Showing which files were skipped lets a reader decide whether to trust a folder-wide answer.",
      "Recording negative experimental results prevented shipping extra reranking/fusion complexity that hurt latency and paraphrases.",
      "Keeping analytics deterministic and decoupled from embeddings lets users inspect spreadsheets even during remote embedding pauses.",
    ],
    visualMode: "screenshots",
  },
  {
    slug: "housing-intelligence-platform",
    code: "02 / APPLIED ML",
    title: "Housing Intelligence Platform",
    shortTitle: "Housing Intelligence",
    tagline:
      "Estimate a home’s price, then explore how its features influence the model.",
    summary:
      "I paired a housing price model with a dashboard so people can inspect the data, the size of the errors and the features behind the estimates.",
    problem:
      "A price estimate looks precise down to the rupee. How far off might it be, and what did the model learn from location, living area or grade?",
    approach:
      "I saved preprocessing and the XGBoost regressor together. The FastAPI endpoint and Streamlit app can each use the fitted pipeline. In the dashboard, SHAP shows how features influence predictions across a sample.",
    repositoryUrl: OWNER.links.housingRepo,
    liveUrl: OWNER.links.housingLive,
    technologies: [
      "Python",
      "XGBoost",
      "FastAPI",
      "Streamlit",
      "SHAP",
      "scikit-learn",
      "pandas",
    ],
    highlights: [
      "The dashboard supports filtering and CSV export.",
      "The API accepts 20 property attributes at /predict.",
    ],
    metrics: [
      {
        label: "Dataset Size",
        value: "14,620",
        context:
          "Records in House Price India.csv with 20 model input features and zero missing values.",
      },
      {
        label: "R² Score",
        value: "0.8934",
        context:
          "R² compares squared errors against predicting the test-set mean. The model accounts for about 89% of the price variation on this split.",
      },
      {
        label: "MAE",
        value: "₹63,533",
        context:
          "The average distance between a prediction and the recorded price, regardless of direction.",
      },
      {
        label: "RMSE",
        value: "₹122,591",
        context:
          "Squaring errors before averaging gives large misses more weight. That makes RMSE higher than MAE here.",
      },
    ],
    screenshots: HOUSING_SCREENSHOTS,
    limitations: [
      "One random split of House Price India.csv cannot test future prices or new markets. Removing identifiers alone cannot rule out overlap between related properties.",
      "SHAP describes the fitted model on a sample of filtered rows. It cannot establish what causes a price to change.",
    ],
    lessonsLearned: [
      "I kept feature preparation with the saved model so both interfaces can use the same column order and transformations.",
      "The gap between average and large-error metrics made it important to show both alongside the estimate.",
    ],
    visualMode: "screenshots",
  },
  {
    slug: "deskpilot",
    code: "03 / AGENTIC WORKFLOW",
    title: "DeskPilot",
    shortTitle: "DeskPilot",
    tagline:
      "Turn an inbox into a short list of tasks and draft replies. A person decides what goes on the calendar.",
    summary:
      "I built DeskPilot at Skill Nexis to help sort messages and draft replies. It leaves meeting times and approval in human hands.",
    problem:
      "A message that mentions a meeting might be a request, a suggestion or a cancellation. A classification error should never book time on someone’s calendar.",
    approach:
      "I kept the four processing steps separate from the calendar action. The user picks a title and time, then confirms. DeskPilot checks for conflicts and uses a stable event ID so retries can find an existing booking.",
    repositoryUrl: OWNER.links.deskpilotRepo,
    technologies: [
      "Python",
      "FastAPI",
      "SQLite (WAL)",
      "LangGraph (Optional)",
      "Groq (Optional)",
      "Google Workspace APIs",
      "AWS Lambda",
      "Docker",
    ],
    highlights: [
      "The native pipeline can also run as a LangGraph StateGraph.",
      "Weekly reports use stored task status. A standalone Lambda formatter was tested locally.",
      "Research uses read-only DDGS search snippets.",
    ],
    metrics: [
      {
        label: "Demo Corpus",
        value: "6 emails",
        context:
          "Fictional messages with stable IDs keep repeated scans from creating duplicate tasks.",
      },
      {
        label: "Live Scan Window",
        value: "30 messages",
        context:
          "Each authorized scan covers up to 30 inbox messages from the last 14 days and skips attachments.",
      },
      {
        label: "Pipeline Boundary",
        value: "0 auto-sends",
        context:
          "The assistant writes drafts. It has no action for sending email.",
      },
    ],
    screenshots: [],
    limitations: [
      "Google integration tests in the repository use a fake adapter. live OAuth and calendar writes require user-supplied credentials.",
      "The SQLite store targets one user and one worker. It lacks encryption at rest and tenant isolation. A second calendar client could still book a slot after the availability check.",
    ],
    lessonsLearned: [
      "Designing deterministic rule/template fallbacks ensures the workflow stays usable even when external LLM keys are disabled or rate-limited.",
      "I treat messages and search snippets as untrusted text. They can influence a draft, but they cannot authorize a tool action.",
    ],
    visualMode: "workflow-diagram",
  },
];

export function getProjectBySlug(slug: string): ProjectStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
