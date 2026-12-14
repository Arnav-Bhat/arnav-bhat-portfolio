export interface JourneyMilestone {
  id: string;
  period: string;
  category: "Education" | "Experience" | "Extracurricular";
  title: string;
  organization: string;
  location?: string;
  summary: string;
}

export interface CredentialItem {
  id: string;
  category:
    "Industry Certification" | "Training Certificate" | "Job Simulation";
  title: string;
  issuer: string;
  note: string;
}

export const JOURNEY_MILESTONES: readonly JourneyMilestone[] = [
  {
    id: "tcet-btech",
    period: "2024 – 2028 (Expected)",
    category: "Education",
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    organization: "Thakur College of Engineering and Technology (TCET)",
    location: "Mumbai, India",
    summary:
      "Undergraduate engineering studies focused on machine learning foundations, algorithms, software architecture, and applied artificial intelligence.",
  },
  {
    id: "wayspire-intern",
    period: "Jan – Mar 2025",
    category: "Experience",
    title: "Artificial Intelligence Internship",
    organization: "Wayspire",
    summary:
      "Completed an AI internship exploring practical machine learning workflows and structured model development.",
  },
  {
    id: "skill-nexis-intern",
    period: "Applied AI Track",
    category: "Experience",
    title: "Applied and generative AI",
    organization: "Skill Nexis",
    summary:
      "Built DeskPilot during the internship to turn email into draft replies and tasks while keeping meeting approval with the user.",
  },
  {
    id: "tsdw-volunteer",
    period: "Campus events",
    category: "Extracurricular",
    title: "Discipline Volunteer",
    organization: "TCET Student Development and Welfare Association (TSDW)",
    location: "Mumbai, India",
    summary:
      "Supported crowd management, discipline, and event coordination across large institutional student events attended by more than 3,000 participants.",
  },
  {
    id: "internshala-partner",
    period: "June 2026 intake",
    category: "Experience",
    title: "Student Partner",
    organization: "Internshala",
    summary:
      "The campus programme connects students with learning and internship opportunities.",
  },
];

export const CREDENTIALS: readonly CredentialItem[] = [
  {
    id: "azure-ai-900",
    category: "Industry Certification",
    title: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    note: "Foundational cloud AI workloads, machine learning concepts, NLP, and responsible AI principles.",
  },
  {
    id: "oci-ai-foundations",
    category: "Industry Certification",
    title: "Oracle Cloud Infrastructure AI Foundations Associate",
    issuer: "Oracle",
    note: "Core AI, deep learning, generative AI, and OCI AI service architecture fundamentals.",
  },
  {
    id: "iitb-python",
    category: "Training Certificate",
    title: "Python training",
    issuer: "IIT Bombay",
    note: "Structured programming foundations and Python problem-solving training certificate.",
  },
  {
    id: "tata-forage-genai",
    category: "Job Simulation",
    title: "Tata GenAI Powered Data Analytics",
    issuer: "Forage",
    note: "Practical job simulation covering generative AI data analysis and business solution framing.",
  },
];
