import { Link, useLocation } from "wouter";
import { ChevronRight } from "lucide-react";
import { LEARNING_SECTIONS } from "@/components/Navigation";

export type Crumb = { label: string; href?: string };

const SECTION_HOME: Record<string, string> = { agentic: "/platform/vision", genai: "/genai", executive: "/executive", ml: "/ml" };
const ACRONYMS: Record<string, string> = { GENAI: "GenAI", ML: "ML", RAG: "RAG", BI: "BI", AI: "AI", LLM: "LLM", NLP: "NLP" };
/** Menu group titles are upper case; mixed-case titles are kept as written. */
export const titleCase = (t: string) =>
  t !== t.toUpperCase()
    ? t
    : t.split(" ").map((w) => ACRONYMS[w] ?? w.charAt(0) + w.slice(1).toLowerCase()).join(" ");

/** Section > group > page, from the menu, for pages that do not pass their own breadcrumbs. */
export function autoBreadcrumbs(route: string): { label: string; href?: string }[] | undefined {
  for (const s of LEARNING_SECTIONS) {
    const page = s.pages.find((p) => p.route === route);
    if (page) {
      const crumbs: { label: string; href?: string }[] = [{ label: s.label, href: SECTION_HOME[s.key] }];
      if (!/^NEW/.test(page.group)) crumbs.push({ label: titleCase(page.group) });
      crumbs.push({ label: page.label });
      return crumbs;
    }
  }
  return undefined;
}

/** Breadcrumb trail shown above every learning page title. */
export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted-foreground" data-testid="breadcrumbs">
      {crumbs.map((crumb, index) => (
        <span key={crumb.href || crumb.label} className="flex items-center gap-1">
          {index > 0 && <ChevronRight className="h-4 w-4" aria-hidden />}
          {crumb.href ? (
            <Link href={crumb.href} className="transition-colors hover:text-foreground">{crumb.label}</Link>
          ) : (
            <span className={index === crumbs.length - 1 ? "font-medium text-foreground" : undefined} aria-current={index === crumbs.length - 1 ? "page" : undefined}>{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/** Breadcrumbs for the current route, from the menu. Renders nothing off the learning routes. */
export function RouteBreadcrumbs() {
  const [location] = useLocation();
  const crumbs = autoBreadcrumbs(location);
  return crumbs ? <Breadcrumbs crumbs={crumbs} /> : null;
}
