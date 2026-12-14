export interface ChapterDefinition {
  id: string;
  index: number;
  code: string;
  title: string;
  shortLabel: string;
  navAnchor?: string;
}

export const CHAPTERS: readonly ChapterDefinition[] = [
  {
    id: "origin",
    index: 0,
    code: "CH.01",
    title: "The Origin",
    shortLabel: "Origin",
    navAnchor: "#origin",
  },
  {
    id: "engineer",
    index: 1,
    code: "CH.02",
    title: "The Engineer",
    shortLabel: "About",
    navAnchor: "#engineer",
  },
  {
    id: "flagship",
    index: 2,
    code: "CH.03",
    title: "The Flagship",
    shortLabel: "KIP",
    navAnchor: "#flagship",
  },
  {
    id: "architecture",
    index: 3,
    code: "CH.04",
    title: "Beneath the Interface",
    shortLabel: "Architecture",
    navAnchor: "#architecture",
  },
  {
    id: "work",
    index: 4,
    code: "CH.05",
    title: "Selected Works",
    shortLabel: "Work",
    navAnchor: "#work",
  },
  {
    id: "network",
    index: 5,
    code: "CH.06",
    title: "The Intelligence Network",
    shortLabel: "Network",
    navAnchor: "#network",
  },
  {
    id: "journey",
    index: 6,
    code: "CH.07",
    title: "The Journey",
    shortLabel: "Journey",
    navAnchor: "#journey",
  },
  {
    id: "future",
    index: 7,
    code: "CH.08",
    title: "The Future",
    shortLabel: "Contact",
    navAnchor: "#future",
  },
];
