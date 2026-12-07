import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LEARNING_SECTIONS } from "@/components/Navigation";

export interface Neighbor { route: string; label: string }

/** Previous and next learning pages in menu order, within the same section. */
export function neighbors(route: string): { prev?: Neighbor; next?: Neighbor; section?: string } {
  for (const s of LEARNING_SECTIONS) {
    const pages = s.pages.filter((p, i, all) => all.findIndex((q) => q.route === p.route) === i);
    const i = pages.findIndex((p) => p.route === route);
    if (i >= 0) return { prev: pages[i - 1], next: pages[i + 1], section: s.label };
  }
  return {};
}

/** "Previous / Next" cards at the end of a learning page. Renders nothing off the learning routes. */
export default function PageFooterNav() {
  const [location] = useLocation();
  const { prev, next, section } = neighbors(location);
  if (!prev && !next) return null;
  const card =
    "group not-prose flex min-w-0 flex-col gap-1 rounded-xl border border-border bg-card/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <nav aria-label={`More in ${section}`} className="not-prose mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2" data-testid="page-footer-nav">
      {prev ? (
        <Link href={prev.route} className={card} onClick={() => window.scrollTo({ top: 0 })}>
          <span className="flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" /> Previous</span>
          <span className="truncate font-medium text-foreground">{prev.label}</span>
        </Link>
      ) : <span className="hidden sm:block" />}
      {next && (
        <Link href={next.route} className={`${card} sm:items-end sm:text-right`} onClick={() => window.scrollTo({ top: 0 })}>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">Next <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span>
          <span className="max-w-full truncate font-medium text-foreground">{next.label}</span>
        </Link>
      )}
    </nav>
  );
}
