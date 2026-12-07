/**
 * The four learning sections and their one accent color each. Every section-colored surface
 * (top-bar switcher, sidebar logo, eyebrow chips, heading icons) reads from here or from the
 * matching `--section` CSS variable set on <main data-section> in index.css.
 */
export type SectionKey = "genai" | "agentic" | "ml" | "executive";

export const SECTIONS: ReadonlyArray<{ key: SectionKey; label: string; short: string; home: string; dot: string; logo: string }> = [
  { key: "genai", label: "Generative AI", short: "GenAI", home: "/genai", dot: "bg-cyan-500", logo: "from-cyan-500 to-blue-500" },
  { key: "agentic", label: "Agentic AI", short: "Agentic AI", home: "/platform/vision", dot: "bg-violet-500", logo: "from-violet-500 to-blue-500" },
  { key: "ml", label: "Machine Learning", short: "ML", home: "/ml", dot: "bg-emerald-500", logo: "from-emerald-500 to-teal-500" },
  { key: "executive", label: "Executive Leadership", short: "Executive", home: "/executive", dot: "bg-amber-500", logo: "from-amber-500 to-orange-500" },
];

export function sectionFromLocation(location: string): SectionKey {
  if (location.startsWith("/genai")) return "genai";
  if (location.startsWith("/executive")) return "executive";
  if (location.startsWith("/ml")) return "ml";
  return "agentic";
}
