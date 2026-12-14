export interface JourneyMilestone {
  id: string;
  period: string;
  category: "Education" | "Experience" | "Extracurricular";
  title: string;
  organization: string;
  location?: string;
  summary: string;
  details: readonly string[];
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
    details: [
      "Core focus across applied AI, retrieval systems, supervised ML, and full-stack intelligent applications.",
    ],
  },
  {
    id: "wayspire-intern",
    period: "Jan – Mar 2025",
    category: "Experience",
    title: "Artificial Intelligence Internship",
    organization: "Wayspire",
    summary:
      "Completed an AI internship exploring practical machine learning workflows and structured model development.",
    details: [
      "Focused on hands-on experimentation and applying AI concepts to structured problem statements.",
    ],
  },
  {
    id: "skill-nexis-intern",
    period: "Applied AI Track",
    category: "Experience",
    title: "Applied & Generative AI Workflows Internship",
    organization: "Skill Nexis",
    summary:
      "Internship centered on applied AI and generative AI workflows, culminating in the Week 4 DeskPilot AI business assistant project.",
    details: [
      "Built DeskPilot with bounded multi-stage orchestration, SQLite persistence, human-in-the-loop calendar approval, and standalone AWS Lambda reporting.",
    ],
  },
  {
    id: "tsdw-volunteer",
    period: "Institutional Involvement",
    category: "Extracurricular",
    title: "Discipline Volunteer",
    organization: "TCET Student Development and Welfare Association (TSDW)",
    location: "Mumbai, India",
    summary:
      "Supported crowd management, discipline, and event coordination across large institutional student events attended by more than 3,000 participants.",
    details: [
      "Collaborated with fellow volunteers and organizers on logistics, participant flow, and team communication under high-footfall schedules.",
    ],
  },
  {
    id: "internshala-partner",
    period: "Beginning Jun 2026",
    category: "Experience",
    title: "Student Partner",
    organization: "Internshala",
    summary:
      "Upcoming campus ambassador and student partner engagement connecting peers with technical learning and internship opportunities.",
    details: ["Scheduled to commence in June 2026."],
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
    title: "Python Training Certification",
    issuer: "IIT Bombay",
    note: "Structured programming foundations and Python problem-solving training certificate.",
  },
  {
    id: "tata-forage-genai",
    category: "Job Simulation",
    title: "Tata GenAI Job Simulation",
    issuer: "Forage",
    note: "Practical job simulation covering generative AI data analysis and business solution framing.",
  },
];
