export type NetworkClusterId =
  "applied-ai" | "engineering" | "data-intelligence" | "projects";

export interface NetworkNode {
  id: string;
  label: string;
  cluster: NetworkClusterId;
  summary: string;
  x: number; // Normalized 0..1000 SVG coordinate space
  y: number; // Normalized 0..560 SVG coordinate space
  href?: string;
}

export interface NetworkEdge {
  from: string;
  to: string;
  evidence: string;
}

export const CLUSTER_META: Record<
  NetworkClusterId,
  { label: string; accent: string; description: string }
> = {
  "applied-ai": {
    label: "Applied AI",
    accent: "#67E8F9",
    description:
      "Retrieval architectures, bounded agentic orchestration, and LLM integration patterns applied in end-to-end projects.",
  },
  engineering: {
    label: "Engineering",
    accent: "#818CF8",
    description:
      "Backend APIs, typed web interfaces, relational persistence, and automated test pipelines.",
  },
  "data-intelligence": {
    label: "Data & Intelligence",
    accent: "#22D3EE",
    description:
      "Tabular modeling, explainable feature attribution, deterministic analytics, and quantitative evaluation.",
  },
  projects: {
    label: "Projects",
    accent: "#A5B4FC",
    description:
      "Flagship systems anchoring each technical capability in verifiable repository code.",
  },
};

export const NETWORK_NODES: readonly NetworkNode[] = [
  // Projects (central spine)
  {
    id: "proj-kip",
    label: "KIP v2.0.0",
    cluster: "projects",
    summary:
      "Flagship AI workspace combining evidence-grounded RAG, bounded Agent Studio workflows, SQLite persistence, and deterministic spreadsheet analytics.",
    x: 500,
    y: 165,
    href: "/projects/knowledge-intelligence-platform",
  },
  {
    id: "proj-housing",
    label: "Housing Intelligence",
    cluster: "projects",
    summary:
      "End-to-end XGBoost regression platform with FastAPI inference, Streamlit analytics, and SHAP explainability across 14,620 records.",
    x: 500,
    y: 300,
    href: "/projects/housing-intelligence-platform",
  },
  {
    id: "proj-deskpilot",
    label: "DeskPilot",
    cluster: "projects",
    summary:
      "Human-in-the-loop inbox triage, follow-up extraction, and meeting coordination workspace with optional LangGraph & Groq orchestration.",
    x: 500,
    y: 435,
    href: "/projects/deskpilot",
  },

  // Applied AI (left arc)
  {
    id: "ai-rag",
    label: "RAG & Evidence",
    cluster: "applied-ai",
    summary:
      "Dense semantic search paired with scoped lexical passage lookup, source locators, and citation linkage in KIP.",
    x: 190,
    y: 95,
  },
  {
    id: "ai-agentic",
    label: "Agentic Systems",
    cluster: "applied-ai",
    summary:
      "Bounded multi-step state machines with explicit depth profiles (KIP Agent Studio) and sequential/LangGraph pipelines (DeskPilot).",
    x: 155,
    y: 210,
  },
  {
    id: "ai-genai",
    label: "Generative AI & LLMs",
    cluster: "applied-ai",
    summary:
      "Provider-abstracted Gemini, OpenAI, and Groq adapters with quota awareness and graceful rule-based fallbacks.",
    x: 185,
    y: 335,
  },
  {
    id: "ai-ml",
    label: "Machine Learning",
    cluster: "applied-ai",
    summary:
      "Supervised regression modeling, train/test evaluation, and artifact serialization in Housing Intelligence Platform.",
    x: 235,
    y: 445,
  },

  // Engineering (right-top / middle)
  {
    id: "eng-python",
    label: "Python",
    cluster: "engineering",
    summary:
      "Primary backend, ML training, and orchestration language across KIP, Housing Intelligence, and DeskPilot.",
    x: 845,
    y: 120,
  },
  {
    id: "eng-fastapi",
    label: "FastAPI",
    cluster: "engineering",
    summary:
      "REST & streaming API layer powering KIP workspace services, Housing `/predict` inference, and DeskPilot.",
    x: 865,
    y: 235,
  },
  {
    id: "eng-react",
    label: "React & TypeScript",
    cluster: "engineering",
    summary:
      "Reference frontend client in KIP v2.0.0 (`frontend-web/`) with TanStack Query, Recharts, and Playwright tests.",
    x: 730,
    y: 66,
  },
  {
    id: "eng-sql",
    label: "SQL & SQLite",
    cluster: "engineering",
    summary:
      "Durable workspace registry, job checkpoints, lexical passage index (KIP), and WAL message/task persistence (DeskPilot).",
    x: 825,
    y: 345,
  },
  {
    id: "eng-api",
    label: "API Integration",
    cluster: "engineering",
    summary:
      "Provider adapters (Gemini, OpenAI, Groq) and authorized Google Gmail/Calendar connectors with conflict validation.",
    x: 775,
    y: 455,
  },

  // Data & Intelligence (bottom / upper-mid bridges)
  {
    id: "data-xgboost",
    label: "XGBoost",
    cluster: "data-intelligence",
    summary:
      "Gradient-boosted tree regressor achieving 0.8934 R² on the Housing Intelligence Platform hold-out test split.",
    x: 335,
    y: 375,
  },
  {
    id: "data-shap",
    label: "SHAP Explainability",
    cluster: "data-intelligence",
    summary:
      "Global feature importance and summary beeswarm attribution explaining property price predictions.",
    x: 345,
    y: 495,
  },
  {
    id: "data-analytics",
    label: "Structured Analytics",
    cluster: "data-intelligence",
    summary:
      "Deterministic pandas/openpyxl spreadsheet computations in KIP Data Intelligence and exploratory dataset slicing in Housing.",
    x: 650,
    y: 230,
  },
  {
    id: "data-eval",
    label: "Model & Retrieval Eval",
    cluster: "data-intelligence",
    summary:
      "Frozen MRR / Hit@k retrieval benchmarks in KIP and R² / MAE / RMSE hold-out evaluation in Housing Intelligence.",
    x: 655,
    y: 365,
  },
];

/**
 * Every edge below corresponds strictly to verified repository evidence.
 */
export const NETWORK_EDGES: readonly NetworkEdge[] = [
  {
    from: "ai-rag",
    to: "proj-kip",
    evidence: "Chroma/Qdrant + SQLite lexical retrieval in KIP",
  },
  {
    from: "ai-agentic",
    to: "proj-kip",
    evidence: "Agent Studio bounded state-machine workflows in KIP",
  },
  {
    from: "ai-agentic",
    to: "proj-deskpilot",
    evidence: "4-stage sequential / LangGraph pipeline in DeskPilot",
  },
  {
    from: "ai-genai",
    to: "proj-kip",
    evidence: "Gemini & OpenAI generation/embedding adapters in KIP",
  },
  {
    from: "ai-genai",
    to: "proj-deskpilot",
    evidence: "Optional Groq classification & draft review in DeskPilot",
  },
  {
    from: "ai-ml",
    to: "proj-housing",
    evidence: "Supervised price regression pipeline in Housing Intelligence",
  },

  {
    from: "eng-python",
    to: "proj-kip",
    evidence: "FastAPI backend & ingestion services in KIP",
  },
  {
    from: "eng-python",
    to: "proj-housing",
    evidence: "Training, SHAP, FastAPI & Streamlit in Housing Intelligence",
  },
  {
    from: "eng-python",
    to: "proj-deskpilot",
    evidence: "FastAPI backend, connectors & Lambda handler in DeskPilot",
  },
  {
    from: "eng-fastapi",
    to: "proj-kip",
    evidence: "Core API & SSE turn orchestration in KIP",
  },
  {
    from: "eng-fastapi",
    to: "proj-housing",
    evidence: "REST `/predict` inference service in Housing Intelligence",
  },
  {
    from: "eng-fastapi",
    to: "proj-deskpilot",
    evidence: "Same-origin API & dashboard server in DeskPilot",
  },
  {
    from: "eng-react",
    to: "proj-kip",
    evidence: "KIP v2.0.0 React + TypeScript client",
  },
  {
    from: "eng-sql",
    to: "proj-kip",
    evidence: "SQLite job state, outlines & lexical passages in KIP",
  },
  {
    from: "eng-sql",
    to: "proj-deskpilot",
    evidence:
      "SQLite WAL persistence for messages, tasks & meetings in DeskPilot",
  },
  {
    from: "eng-api",
    to: "proj-kip",
    evidence: "Gemini/OpenAI/Qdrant provider integration in KIP",
  },
  {
    from: "eng-api",
    to: "proj-deskpilot",
    evidence: "Authorized Gmail & Google Calendar APIs in DeskPilot",
  },

  {
    from: "data-xgboost",
    to: "proj-housing",
    evidence: "XGBoost Regressor model in Housing Intelligence",
  },
  {
    from: "data-shap",
    to: "proj-housing",
    evidence: "SHAP global importance & beeswarm plots in Housing Intelligence",
  },
  {
    from: "data-analytics",
    to: "proj-kip",
    evidence: "Deterministic Data Intelligence module in KIP",
  },
  {
    from: "data-analytics",
    to: "proj-housing",
    evidence: "Streamlit exploratory filtering & correlation analysis",
  },
  {
    from: "data-eval",
    to: "proj-kip",
    evidence: "Frozen v1.2 retrieval benchmark suite & pytest suite in KIP",
  },
  {
    from: "data-eval",
    to: "proj-housing",
    evidence: "Hold-out R², MAE, RMSE evaluation in Housing Intelligence",
  },
];
