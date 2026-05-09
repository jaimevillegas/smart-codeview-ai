export type Language =
  | "TypeScript"
  | "JavaScript"
  | "React/TSX"
  | "Python"
  | "Node.js"
  | "Other";

export interface ReviewRequest {
  code: string;
  language: Language;
  context?: string;
}

export interface ReviewSection {
  id: string;
  title: string;
  emoji: string;
  content: string;
}

export const LANGUAGES: Language[] = [
  "TypeScript",
  "JavaScript",
  "React/TSX",
  "Python",
  "Node.js",
  "Other",
];

export const SECTION_HEADINGS = [
  { emoji: "🐛", title: "Bugs & Issues" },
  { emoji: "🏗️", title: "Architecture & Design" },
  { emoji: "⚡", title: "Performance" },
  { emoji: "🔒", title: "Security" },
  { emoji: "❓", title: "Clarifying Questions" },
] as const;
