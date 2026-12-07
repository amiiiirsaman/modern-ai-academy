import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject, useLayoutEffect } from "react";
import { BookOpen, ListTree } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import PageFooterNav from "@/components/PageFooterNav";
import { RouteBreadcrumbs } from "@/components/Breadcrumbs";

export interface PageSection {
  id: string;
  label: string;
  step?: string;
  /** The section is a tab of the page's main tab bar: going to it selects the tab. */
  tab?: boolean;
}

/** Below this many sections a page is short enough not to need a navigator. */
export const MIN_SECTIONS = 3;

const HEADER_OFFSET = 64; // fixed top bar (h-16)

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60) || "section";
}

/** Heading text without badges ("New · Dec 2026") or other decorations marked for the navigator to skip. */
function headingText(el: HTMLElement) {
  const copy = el.cloneNode(true) as HTMLElement;
  copy.querySelectorAll("[data-testid='badge-new'], [data-nav-skip], svg").forEach((n) => n.remove());
  return (copy.textContent || "").replace(/\s+/g, " ").trim();
}

/**
 * Sections, in page order. Explicit markers win: elements with `data-section`
 * (label from `data-section-label`, else their text). Without markers, visible
 * h2 headings are used. Headings without an id get one, so links and the URL hash work.
 */
export function collectSections(root: HTMLElement): PageSection[] {
  const visible = (el: Element) => (el as HTMLElement).offsetParent !== null || el.getClientRects().length > 0;
  let nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-section]")).filter(visible);
  if (nodes.length === 0) {
    nodes = Array.from(root.querySelectorAll<HTMLElement>("h2")).filter(
      (h) => visible(h) && !h.closest("[data-section-nav], [role='tabpanel'][hidden], [data-no-section]"),
    );
  }
  if (nodes.length < MIN_SECTIONS) {
    const cards = stackedTitledCards(root);
    if (cards.length > nodes.length) nodes = cards;
  }
  if (nodes.length < MIN_SECTIONS) {
    // Tabbed pages: the main tab bar is the page's table of contents.
    const tabs = pageTabs(root);
    if (tabs.length >= MIN_SECTIONS) {
      return tabs.map((t) => ({ id: t.id, label: headingText(t), tab: true }));
    }
  }
  const used = new Set<string>();
  return nodes.map((el) => {
    const label = el.dataset.sectionLabel || headingText(el);
    if (!el.id) {
      let id = slugify(label);
      while (used.has(id) || document.getElementById(id)) id = `${id}-x`;
      el.id = id;
    }
    used.add(el.id);
    return { id: el.id, label, step: el.dataset.sectionStep || undefined };
  });
}

/** Tabs of the first visible tab bar on the page (Radix gives each trigger an id). */
function pageTabs(root: HTMLElement): HTMLElement[] {
  const list = Array.from(root.querySelectorAll<HTMLElement>("[role='tablist']")).find(
    (l) => !l.closest("[data-section-nav], [data-no-section]") && (l.offsetParent !== null || l.getClientRects().length > 0),
  );
  if (!list) return [];
  return Array.from(list.querySelectorAll<HTMLElement>("[role='tab']")).filter((t) => t.id);
}

/**
 * Titled cards that sit directly in a vertical stack of the page (not inside a grid or another card).
 * Many pages use one such card per topic instead of h2 headings. The label comes from the card title.
 */
function stackedTitledCards(root: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  const isStack = (el: Element) => {
    const cs = getComputedStyle(el);
    return cs.display === "block" || (cs.display === "flex" && cs.flexDirection === "column");
  };
  const walk = (el: Element) => {
    for (const child of Array.from(el.children)) {
      if (!(child instanceof HTMLElement) || child.closest("[data-section-nav], [data-no-section]")) continue;
      if (child.classList.contains("shadcn-card")) {
        const title = child.querySelector<HTMLElement>(":scope > div:first-child [data-card-title], :scope > [data-card-title]");
        if (title && (child.offsetParent !== null || child.getClientRects().length > 0)) {
          if (!child.dataset.sectionLabel) child.dataset.sectionLabel = headingText(title);
          out.push(child);
        }
        continue; // never look inside a card
      }
      if (child.tagName === "SECTION" || child.tagName === "DIV") {
        if (isStack(child)) walk(child);
      }
    }
  };
  if (isStack(root)) walk(root);
  return out;
}

/** Scroll so the section's top sits just under the fixed bar (and the compact navigator on small screens). */
export function scrollToSection(id: string, behavior: ScrollBehavior = "smooth") {
  let el = document.getElementById(id);
  if (!el) return;
  if (el.getAttribute("role") === "tab") {
    // Select the tab (Radix tabs switch on mousedown/focus as well as click), then bring the tab bar into view.
    el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    el.click();
    const list = el.closest<HTMLElement>("[role='tablist']");
    if (list) el = list;
    const compact = document.querySelector<HTMLElement>("[data-section-nav-compact]");
    const extra = compact && compact.offsetParent !== null ? compact.getBoundingClientRect().height : 0;
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET - extra - 16;
    if (top < window.scrollY) window.scrollTo({ top, behavior });
    return;
  }
  const compact = document.querySelector<HTMLElement>("[data-section-nav-compact]");
  const extra = compact && compact.offsetParent !== null ? compact.getBoundingClientRect().height : 0;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET - extra - 16;
  window.scrollTo({ top, behavior });
  history.replaceState(null, "", `#${id}`);
}

/** Collects sections from `rootRef` (re-collecting when the page's content changes) and tracks the current one. */
export function usePageSections(rootRef: RefObject<HTMLElement>) {
  const [sections, setSections] = useState<PageSection[]>([]);
  const [active, setActive] = useState<string | null>(null);

  // Layout effect with a synchronous first pass: the first paint already has the final layout.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    setSections(collectSections(root));
    let frame = 0;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = collectSections(root);
        setSections((prev) =>
          prev.length === next.length && prev.every((p, i) => p.id === next[i].id && p.label === next[i].label) ? prev : next,
        );
      });
    };
    const mo = new MutationObserver(refresh);
    mo.observe(root, { childList: true, subtree: true });
    return () => { mo.disconnect(); cancelAnimationFrame(frame); };
  }, [rootRef]);

  useEffect(() => {
    if (sections.length === 0 || !sections[0].tab) return;
    // Tab sections: the current one is the selected tab.
    const update = () => setActive(sections.find((x) => document.getElementById(x.id)?.getAttribute("aria-selected") === "true")?.id ?? null);
    update();
    const list = document.getElementById(sections[0].id)?.closest("[role='tablist']");
    const mo = new MutationObserver(update);
    if (list) mo.observe(list, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] });
    return () => mo.disconnect();
  }, [sections]);

  useEffect(() => {
    if (sections.length === 0 || sections[0].tab) return;
    const onScroll = () => {
      const line = HEADER_OFFSET + 120;
      // Before the first section is reached nothing is current, so the picker reads "Jump to section...".
      let current: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      // "At the bottom" only counts once the reader has scrolled: a page still loading is short.
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => onScroll());
    ro?.observe(document.body);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); ro?.disconnect(); };
  }, [sections]);

  // Honor a hash in the URL once sections exist (the browser may have tried before they rendered).
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && sections.some((s) => s.id === id)) {
      const t = window.setTimeout(() => scrollToSection(id, "auto"), 60);
      return () => window.clearTimeout(t);
    }
  }, [sections.length > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  return { sections, active };
}

/** Desktop: sticky "On this page" rail. Rendered in the left column at xl widths. */
export function SectionRail({ sections, active }: { sections: PageSection[]; active: string | null }) {
  const go = useCallback((e: React.MouseEvent, id: string) => { e.preventDefault(); scrollToSection(id); }, []);
  const hasSteps = sections.some((s) => s.step);
  return (
    <nav aria-label="On this page" data-section-nav className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 pb-6">
      <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <BookOpen className="h-4 w-4" /> On this page
      </p>
      <ol className="space-y-0.5 border-l border-border">
        {sections.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={(e) => go(e, s.id)}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "-ml-px flex gap-2 border-l-2 py-1.5 pl-3 pr-1 text-sm leading-snug transition-colors",
                  on
                    ? "border-[hsl(var(--section,var(--primary)))] font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                {hasSteps && <span className={cn("w-5 shrink-0 text-right font-mono text-xs leading-5 tabular-nums", on ? "section-accent" : "text-muted-foreground/80")}>{s.step ?? ""}</span>}
                <span>{s.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Phone and tablet: compact sticky selector, styled like the Foundations "Jump to Chapter" selector. */
export function SectionSelect({ sections, active, className }: { sections: PageSection[]; active: string | null; className?: string }) {
  return (
    <div data-section-nav data-section-nav-compact className={cn("not-prose sticky top-16 z-30 -mx-6 mb-8 border-b border-border/60 bg-background/95 px-6 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/90", className)}>
      <div className="flex items-center gap-3">
        <ListTree className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        <Select value={active ?? undefined} onValueChange={(id) => scrollToSection(id)}>
          <SelectTrigger className="h-9 w-full min-w-0 flex-1 text-left [&>span]:min-w-0 [&>span]:truncate" aria-label="Jump to section" data-testid="select-section">
            <SelectValue placeholder="Jump to section..." />
          </SelectTrigger>
          <SelectContent className="max-h-[60vh]">
            {sections.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                <span className="flex min-w-0 items-baseline gap-2">
                  {s.step && <span className="shrink-0 font-mono text-xs text-muted-foreground">{s.step}</span>}
                  <span className="truncate">{s.label}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

/**
 * The section navigator layout for pages that do not use ContentPage: a left rail at xl widths,
 * a compact selector below that, and the children as the content column. `header` (title block)
 * sits between the breadcrumbs and the selector, as on ContentPage.
 */
export function SectionNavLayout({ children, className, header }: { children: ReactNode; className?: string; header?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { sections, active } = usePageSections(ref);
  const hasNav = sections.length >= MIN_SECTIONS;
  return (
    <div className={hasNav ? "mx-auto max-w-5xl px-6 xl:grid xl:max-w-[84rem] xl:grid-cols-[13.5rem_minmax(0,1fr)] xl:gap-12" : "mx-auto max-w-5xl px-6"} data-layout={hasNav ? "with-section-nav" : "single"}>
      {hasNav && (
        <aside className="hidden xl:block">
          <SectionRail sections={sections} active={active} />
        </aside>
      )}
      <div className="min-w-0">
        <RouteBreadcrumbs />
        {header}
        {hasNav && !sections[0].tab && <SectionSelect sections={sections} active={active} className="xl:hidden" />}
        <div ref={ref} className={className}>{children}</div>
        <PageFooterNav />
      </div>
    </div>
  );
}
