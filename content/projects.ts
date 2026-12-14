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
    responsibility:
      "Presents workspace sessions, durable chat threads, citation inspection, bounded workflow traces, ingestion queues, and structured charts through one unified web interface.",
    verifiedDetail:
      "Replaced Streamlit as the reference UI in KIP v2.0.0; verified across six Chrome production-browser scenarios against isolated storage.",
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
    responsibility:
      "Retains raw bytes, extracts text with page/slide/row locators across PDF, DOCX, PPTX, CSV/TSV/XLSX, JSON, TXT, and Markdown, and publishes index generations atomically.",
    verifiedDetail:
      "Replacement keeps the prior searchable generation live until staging succeeds; failed jobs resume from SQLite checkpoints.",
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
    responsibility:
      "Pairs dense semantic similarity search with workspace- and generation-scoped lexical passage lookup for exact identifier queries.",
    verifiedDetail:
      "Synthetic SQLite text index retrieved 11/11 tested exact identifiers across 200,000 passages; v1.2 expanded dense control achieved 0.7623 MRR and 643 ms P95 latency on 50 docs / 80 cases.",
  },
  {
    id: "outputs",
    index: "07",
    title: "Evidence-Grounded Responses & Analytics",
    subtitle: "services/rag & services/analytics · Provable outputs",
    components: [
      "Passage citation validator",
      "Pandas & openpyxl deterministic engine",
      "Row/sheet scope disclosure",
      "JSON / report export",
    ],
    responsibility:
      "Links claims to retrieved passages and runs deterministic tabular operations directly on retained CSV, TSV, and XLSX files without executing spreadsheet formulas or model-written code.",
    verifiedDetail:
      "Citation reference validation checks linkage to supplied evidence; semantic correctness still requires human review of the cited passage.",
  },
];

export const KIP_SCREENSHOTS: readonly ProjectScreenshot[] = [
  {
    id: "overview",
    label: "Workspace Overview",
    src: "/projects/kip/overview.webp",
    width: 1280,
    height: 1200,
    alt: "KIP Workspace Overview screen showing indexed documents, knowledge activity chart, quick actions, and system status in synthetic Release Acceptance Lab",
    caption:
      "Overview module showing corpus inventory (7 documents), knowledge activity graph, quick actions, and system limits (captured on synthetic Release Acceptance Lab fixture).",
    isSyntheticFixture: true,
  },
  {
    id: "chat",
    label: "Knowledge Chat",
    src: "/projects/kip/chat.webp",
    width: 1280,
    height: 1050,
    alt: "KIP Knowledge Chat screen displaying a cited answer referencing atlas-brief.txt with expandable execution coverage",
    caption:
      "Knowledge Chat showing scoped follow-up routing, Source 1 citation linkage, and expandable execution coverage (synthetic browser fixture).",
    isSyntheticFixture: true,
  },
  {
    id: "agent-studio",
    label: "Agent Studio",
    src: "/projects/kip/agent-studio.webp",
    width: 1280,
    height: 1600,
    alt: "KIP Agent Studio screen running a bounded summarization workflow across six synthetic brief files with evidence trace",
    caption:
      "Agent Studio running a bounded Intelligent-depth workflow over 6 selected documents with evidence badges and trace tabs (synthetic fixture).",
    isSyntheticFixture: true,
  },
  {
    id: "data-intelligence",
    label: "Data Intelligence",
    src: "/projects/kip/data-intelligence.webp",
    width: 1280,
    height: 1120,
    alt: "KIP Data Intelligence module calculating 75% quarterly revenue growth on quarterly-revenue.csv with chart and tabular breakdown",
    caption:
      "Data Intelligence executing deterministic period-growth analytics on quarterly-revenue.csv with source-row scope and chart output.",
    isSyntheticFixture: true,
  },
  {
    id: "library",
    label: "Document Library",
    src: "/projects/kip/library.webp",
    width: 1280,
    height: 1080,
    alt: "KIP Document Library showing ingestion queue, indexed files, and version management controls",
    caption:
      "Document Library tracking durable upload queues, indexed versions, and deletion/reindexing controls.",
    isSyntheticFixture: true,
  },
  {
    id: "settings",
    label: "Settings & System",
    src: "/projects/kip/settings.webp",
    width: 1280,
    height: 1050,
    alt: "KIP Settings and System screen in light theme showing deployment profile and provider configuration",
    caption:
      "Settings & System view exposing active storage profile, model configuration, and workspace recovery controls.",
    isSyntheticFixture: true,
  },
];

export const HOUSING_SCREENSHOTS: readonly ProjectScreenshot[] = [
  {
    id: "model-performance",
    label: "Model Performance",
    src: "/projects/housing/model_performance.png",
    width: 1400,
    height: 360,
    alt: "Housing Intelligence Platform Model Performance Dashboard displaying R² 0.8934, MAE ₹63,533, RMSE ₹122,591, 14,620 records, and XGBoost Regressor",
    caption:
      "Test-set evaluation dashboard (80/20 split on 14,620 records): R² 0.8934, MAE ₹63,533, RMSE ₹122,591.",
    isSyntheticFixture: false,
  },
  {
    id: "shap",
    label: "SHAP Explainability",
    src: "/projects/housing/shap_explainability.png",
    width: 1400,
    height: 820,
    alt: "SHAP Explainability screen showing global mean absolute SHAP bar chart and beeswarm summary plot led by latitude, house grade, and living area",
    caption:
      "Global SHAP importance and summary beeswarm plot computed on a cached sample of filtered records.",
    isSyntheticFixture: false,
  },
  {
    id: "dashboard",
    label: "Analytics Overview",
    src: "/projects/housing/dashboard_overview.png",
    width: 1400,
    height: 1040,
    alt: "Dataset Overview showing 14,620 total records, 20 model input features, 0 missing values, and descriptive feature statistics",
    caption:
      "Dataset Overview confirming 14,620 records, 20 model features, zero missing values, and distribution statistics.",
    isSyntheticFixture: false,
  },
  {
    id: "prediction",
    label: "Price Prediction",
    src: "/projects/housing/prediction_interface.png",
    width: 900,
    height: 290,
    alt: "Prediction interface showing predicted house price ₹994,338.81 from deployed XGBoost model v1.0.0",
    caption:
      "Live inference output from the deployed XGBoost pipeline via FastAPI / Streamlit.",
    isSyntheticFixture: false,
  },
  {
    id: "correlation",
    label: "Correlation Heatmap",
    src: "/projects/housing/correlation_heatmap.png",
    width: 1400,
    height: 980,
    alt: "Correlation heatmap visualizing feature relationships across housing attributes and Price",
    caption:
      "Pairwise correlation matrix used during exploratory analysis prior to pipeline training.",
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
      "Open-source AI workspace for evidence-grounded RAG, bounded agentic workflows, multi-document comparison, and deterministic spreadsheet analytics.",
    summary:
      "KIP started as a retrieval-grounded generation research project and evolved in v2.0.0 into a unified React + FastAPI workspace with durable ingestion, corpus-level coverage tracking, and verifiable calculations.",
    problem:
      "Standard vector chat interfaces retrieve top-k passages while hiding how much of a multi-document workspace was actually examined—and often ask LLMs to guess arithmetic on spreadsheets.",
    approach:
      "Separated factual passage retrieval from outline-guided corpus assessment, paired Chroma/Qdrant dense search with SQLite lexical passage lookup for exact identifiers, and routed tabular questions to deterministic pandas/openpyxl operations.",
    repositoryUrl:
      "https://github.com/Arnav-Bhat/knowledge-intelligence-platform",
    liveUrl: "https://kip-api-no1h.onrender.com",
    releaseUrl:
      "https://github.com/Arnav-Bhat/knowledge-intelligence-platform/releases/tag/v2.0.0",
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
      "Six integrated modules: Overview, Knowledge Chat, Agent Studio, Data Intelligence, Document Library, and Settings.",
      "Durable SQLite job leases, checkpoints, SHA-256 deduplication, and atomic staged index generations.",
      "Documented v1.2 retrieval ablation study preserving negative and neutral findings (e.g., generic BM25+dense fusion dropped MRR from 0.7623 to 0.7094; reranking added latency without improving multi-concept queries).",
      "Deterministic CSV/TSV/XLSX analytics disclosing row, column, and worksheet scope without executing model-generated code.",
    ],
    metrics: [
      {
        label: "Backend Test Suite",
        value: "552 / 555",
        context:
          "552 backend pytest tests passed in release stabilization docs (555 noted in v2.0.0 GitHub release body) plus 6 Chrome e2e scenarios on scripted fixtures.",
      },
      {
        label: "Dense Retrieval Control",
        value: "0.7623 MRR",
        context:
          "Measured on v1.2 expanded frozen benchmark (50 documents, 80 queries); P95 retrieval latency 643 ms.",
      },
      {
        label: "Asymmetric Pilot",
        value: "0.9133 MRR",
        context:
          "Earlier pilot benchmark on 18 documents and 25 queries before expanding corpus difficulty.",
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
      "Citation reference validation verifies linkage to supplied passages; it does not prove semantic factual accuracy of generated claims.",
      "Single-host SQLite and in-process LRU/executor model targets bounded deployments; full extended-scale (250 MiB / 10 GiB) vector ingestion remains unverified.",
      "Public Render free-tier demo uses ephemeral local storage that resets on redeploy or sleep, and depends on provider quotas.",
      "Independent-corpus generalization and comprehensive multilingual retrieval evaluation remain open.",
    ],
    lessonsLearned: [
      "Making execution coverage explicit changes user trust more than tuning top-k similarity alone.",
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
      "End-to-end XGBoost housing price prediction platform combining FastAPI inference, a Streamlit analytics dashboard, and SHAP explainability.",
    summary:
      "A full machine learning pipeline trained on 14,620 Indian housing records with reproducible 80/20 preprocessing artifacts, REST inference endpoints, interactive filtering, and local/global SHAP feature attribution.",
    problem:
      "Opaque regression models produce single-point price estimates without exposing which structural or geographic attributes drive predictions or where error variance concentrates.",
    approach:
      "Packaged scikit-learn preprocessing and an XGBoost Regressor into versioned joblib artifacts served by FastAPI and surfaced in a multi-tab Streamlit workspace with correlation matrices and cached SHAP explanations.",
    repositoryUrl:
      "https://github.com/Arnav-Bhat/housing-intelligence-platform",
    liveUrl: "https://housing-intelligence-platform.streamlit.app/",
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
      "Reproducible CLI training pipeline (`train.py`) exporting full model, preprocessor, and metadata artifacts.",
      "FastAPI `/predict` REST endpoint accepting 20 structured property attributes.",
      "Multi-tab Streamlit interface covering Price Analytics, Correlation Heatmap, Feature Importance, Model Performance, and SHAP Explainability.",
      "Interactive dataset filtering and CSV export for exploratory inspection.",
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
        context: "Evaluated on the fixed-seed 20% hold-out test split.",
      },
      {
        label: "MAE",
        value: "₹63,533",
        context:
          "Mean absolute error on the hold-out test split (not a guarantee on unseen market regions).",
      },
      {
        label: "RMSE",
        value: "₹122,591",
        context:
          "Root mean squared error reflecting sensitivity to high-value property outliers.",
      },
    ],
    screenshots: HOUSING_SCREENSHOTS,
    limitations: [
      "Metrics reflect a fixed 80/20 split on a single static CSV dataset (`House Price India.csv`); real-world temporal drift and unrepresented regions are not captured.",
      "High-value outliers increase RMSE relative to MAE, indicating wider error bars in luxury price brackets.",
      "Global SHAP summary plots are computed on a cached sample of filtered records for interactive responsiveness.",
    ],
    lessonsLearned: [
      "Persisting preprocessing alongside the model (`housing_model.joblib`) prevents training-serving feature skew.",
      "Pairing MAE with RMSE and SHAP beeswarm plots gives non-technical users honest intuition about both typical error and extreme predictions.",
    ],
    visualMode: "screenshots",
  },
  {
    slug: "deskpilot",
    code: "03 / AGENTIC WORKFLOW",
    title: "DeskPilot",
    shortTitle: "DeskPilot",
    tagline:
      "AI-assisted business productivity workspace for inbox triage, follow-up tracking, and human-approved meeting coordination.",
    summary:
      "Built as the Skill Nexis Week 4 major project, DeskPilot orchestrates bounded triage, summary, reply drafting, and optional review stages with strict human-in-the-loop approval before any calendar action.",
    problem:
      "Background automation scripts that silently modify inboxes or book calendar slots create unacceptable risk when LLM classifications misfire or prompt injections appear in emails.",
    approach:
      "Implemented a transparent FastAPI + SQLite WAL workspace with an optional 4-node LangGraph StateGraph (and native fallback), explicit Demo vs Live mode isolation, duplicate-safe message ingestion, and mandatory manual confirmation for replies and calendar events.",
    repositoryUrl:
      "https://github.com/Arnav-Bhat/deskpilot-ai-business-assistant",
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
      "Two isolated modes: Demo mode (6 fictional emails + simulated calendar, ₹0 local run) and Live mode (Basic Auth + explicit Gmail/Calendar OAuth).",
      "Four bounded stages: Triage → Summary → Reply Draft → Optional AI Review, runnable natively or via LangGraph StateGraph.",
      "Human-controlled boundary: drafts are never auto-sent, and meeting slots require explicit user confirmation plus free/busy conflict checks.",
      "Includes standalone AWS Lambda weekly report formatter, read-only DDGS research tab, Docker image, and Render Blueprint.",
    ],
    metrics: [
      {
        label: "Demo Corpus",
        value: "6 emails",
        context:
          "Fictional demo inbox generating 5 initial action items with idempotent re-scan protection.",
      },
      {
        label: "Live Scan Window",
        value: "30 msgs / 14d",
        context:
          "Bounded Gmail connector scope per scan; does not sync full mailbox or read attachments.",
      },
      {
        label: "Pipeline Boundary",
        value: "0 auto-sends",
        context:
          "No LLM node holds write authority to send emails or create calendar invitations autonomously.",
      },
    ],
    screenshots: [],
    limitations: [
      "Repository contains no live production screenshots; visual architecture on this portfolio is an explanatory workflow diagram rather than captured app screens.",
      "Google integration tests in the repository use a fake adapter; live OAuth and calendar writes require user-supplied credentials.",
      "Single-user, single-worker SQLite design without encryption at rest or multi-tenant isolation; AWS Lambda formatter is packaged standalone.",
    ],
    lessonsLearned: [
      "Designing deterministic rule/template fallbacks ensures the workflow stays usable even when external LLM keys are disabled or rate-limited.",
      "Treating external email and search text strictly as untrusted data (no tool execution authority) mitigates prompt-injection blast radius.",
    ],
    visualMode: "workflow-diagram",
  },
];

export function getProjectBySlug(slug: string): ProjectStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
