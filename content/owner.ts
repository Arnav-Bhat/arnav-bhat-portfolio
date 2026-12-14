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
  focusPillars: readonly string[];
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
  siteUrl: string;
  copyrightYear: number;
}

export const OWNER: OwnerProfile = {
  name: "Arnav Bhat",
  monogram: "AB",
  title: "Arnav Bhat — AI & ML Engineering Portfolio | Intelligence in Motion",
  headline:
    "AI & ML Engineering Undergraduate | Applied AI, Agentic Systems & Machine Learning | Building End-to-End Intelligent Applications",
  heroTitle: "Building intelligent systems.",
  heroStatement:
    "Exploring the intersection of artificial intelligence, engineering and meaningful real-world applications.",
  closingHeadline: "Let's build something meaningful.",
  closingStatement: "Always learning. Always exploring. Always building.",
  institution: "Thakur College of Engineering and Technology, Mumbai, India",
  institutionShort: "TCET, Mumbai",
  location: "Mumbai, India",
  degree:
    "Bachelor of Technology in Artificial Intelligence and Machine Learning",
  educationPeriod: "2024–2028, expected",
  bioParagraphs: [
    "I'm an Artificial Intelligence & Machine Learning Engineering undergraduate at TCET, Mumbai, with a strong interest in applied AI, intelligent systems and solution architecture.",
    "I'm particularly interested in how AI moves beyond experimentation into practical, reliable applications. My work explores machine learning, generative AI, agentic systems and end-to-end application development.",
    "I enjoy exploring new technologies, understanding complex systems and turning ideas into meaningful solutions.",
  ],
  focusPillars: [
    "Curiosity",
    "Intelligence",
    "Engineering",
    "Practical impact",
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
  siteUrl: "https://arnav-bhat.vercel.app",
  copyrightYear: 2026,
};
