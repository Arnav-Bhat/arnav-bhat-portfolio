export interface OwnerProfile {
  name: string;
  monogram: string;
  title: string;
  headline: string;
  heroTitle: string;
  heroStatement: string;
  closingHeadline: string;
  closingStatement: string;
  institution: string;
  institutionShort: string;
  location: string;
  degree: string;
  educationPeriod: string;
  bioParagraphs: readonly string[];
  interests: readonly string[];
  links: {
    github: string;
    linkedin: string;
    kipRepo: string;
    kipLive: string;
    kipRelease: string;
    housingRepo: string;
    housingLive: string;
    deskpilotRepo: string;
  };
  /**
   * Optional résumé URL. Leave null until a verified public résumé PDF is supplied;
   * the UI automatically hides any résumé download action while this is null.
   */
  resumeUrl: string | null;
  /**
   * Optional explicitly authorized public contact email. Null hides mailto links.
   */
  publicEmail: string | null;
  copyrightYear: number;
}

export const OWNER: OwnerProfile = {
  name: "Arnav Bhat",
  monogram: "AB",
  title: "Arnav Bhat — AI & ML Engineering Portfolio | Intelligence in Motion",
  headline: "AI & ML Engineering undergraduate at TCET, Mumbai",
  heroTitle: "Building intelligent systems.",
  heroStatement:
    "I build AI tools that show their sources, explain predictions and leave important decisions to people.",
  closingHeadline: "Let's build something meaningful.",
  closingStatement: "Mumbai, India",
  institution: "Thakur College of Engineering and Technology, Mumbai, India",
  institutionShort: "TCET, Mumbai",
  location: "Mumbai, India",
  degree:
    "Bachelor of Technology in Artificial Intelligence and Machine Learning",
  educationPeriod: "2024–2028, expected",
  bioParagraphs: [
    "I’m an AI and Machine Learning Engineering undergraduate at TCET in Mumbai. I like working on the parts of an AI system that people can question.",
    "Which documents did it read? Why did a price estimate change? Who decides whether to book a meeting?",
    "Those questions take me from retrieval and machine learning to the APIs, agent workflows and interfaces that make a result useful.",
  ],
  interests: [
    "Applied Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Agentic Systems",
    "Retrieval-Augmented Generation",
    "Intelligent Applications",
    "AI Solution Architecture",
    "End-to-End AI Systems",
  ],
  links: {
    github: "https://github.com/Arnav-Bhat",
    linkedin: "https://www.linkedin.com/in/arnav-bhat-ai/",
    kipRepo: "https://github.com/Arnav-Bhat/knowledge-intelligence-platform",
    kipLive: "https://kip-api-no1h.onrender.com",
    kipRelease:
      "https://github.com/Arnav-Bhat/knowledge-intelligence-platform/releases/tag/v2.0.0",
    housingRepo: "https://github.com/Arnav-Bhat/housing-intelligence-platform",
    housingLive: "https://housing-intelligence-platform.streamlit.app/",
    deskpilotRepo:
      "https://github.com/Arnav-Bhat/deskpilot-ai-business-assistant",
  },
  resumeUrl: null,
  publicEmail: null,
  copyrightYear: 2026,
};
