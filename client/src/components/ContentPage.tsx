import { ReactNode, useLayoutEffect, useRef, useState } from "react";
import { PageFreshness } from "@/components/NewBadge";
import { useLocation } from "wouter";
import MarkComplete from "@/components/MarkComplete";
import { MIN_SECTIONS, SectionRail, SectionSelect, usePageSections } from "@/components/SectionNav";
import PageFooterNav from "@/components/PageFooterNav";
import Breadcrumbs, { autoBreadcrumbs } from "@/components/Breadcrumbs";

interface ContentPageProps {
  title: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  breadcrumbs?: { label: string; href?: string }[];
  gradientColors?: string;
  moduleSlug?: string;
  /** Buttons under the lede (hub pages). */
  actions?: ReactNode;
  /** Render children without prose typography (hub pages built from cards). */
  plain?: boolean;
  children: ReactNode;
}

export default function ContentPage({ title, subtitle, description, badge, breadcrumbs, gradientColors, moduleSlug, actions, plain, children }: ContentPageProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();
  // Learning pages always use the menu trail, so every page reads Section > Group > Page.
  const trail = autoBreadcrumbs(location);
  // The last crumb is the page's own title, so the trail and the heading always agree.
  const crumbs = trail ? [...trail.slice(0, -1), { label: title }] : breadcrumbs;
  const { sections, active } = usePageSections(contentRef);
  const hasNav = sections.length >= MIN_SECTIONS;
  // The page states the Dec 2026 refresh once, in its header, when anything on it is marked.
  const [fresh, setFresh] = useState<"new" | "updated" | null>(null);
  useLayoutEffect(() => {
    const marks = contentRef.current?.querySelectorAll<HTMLElement>("[data-testid='badge-new']");
    if (!marks || marks.length === 0) return setFresh(null);
    setFresh(Array.from(marks).some((m) => m.dataset.kind === "updated") ? "updated" : "new");
  }, [location]);

  return (
    <div className="pt-10 pb-16">
      <div
        className={hasNav ? "mx-auto max-w-5xl px-6 xl:grid xl:max-w-[84rem] xl:grid-cols-[13.5rem_minmax(0,1fr)] xl:gap-12" : "max-w-5xl mx-auto px-6"}
        data-layout={hasNav ? "with-section-nav" : "single"}
      >
        {hasNav && (
          <aside className="hidden xl:block">
            <SectionRail sections={sections} active={active} />
          </aside>
        )}
        <div className="min-w-0">
        {crumbs && <Breadcrumbs crumbs={crumbs} />}

        <header className="mb-12">
          {(badge || fresh) && (
            <div className="mb-4 flex flex-wrap items-center gap-2" data-testid="page-eyebrow">
              {badge && <span className="eyebrow">{badge}</span>}
              {fresh && <PageFreshness kind={fresh} />}
            </div>
          )}
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="page-title">{title}</h1>
          {(subtitle || description) && (
            <p className="text-xl text-muted-foreground" data-testid="page-subtitle">{subtitle || description}</p>
          )}
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-testid="page-actions">{actions}</div>}
        </header>

        {moduleSlug && (
          <div className="mb-8">
            <MarkComplete slug={moduleSlug} variant="banner" />
          </div>
        )}
        
        {hasNav && !sections[0].tab && <SectionSelect sections={sections} active={active} className="xl:hidden" />}

        <div ref={contentRef} className={plain ? "max-w-none" : "prose dark:prose-invert prose-purple max-w-none"} data-testid="page-content">
          {children}
        </div>

        {moduleSlug && (
          <div className="mt-12">
            <MarkComplete slug={moduleSlug} variant="banner" />
          </div>
        )}

        <PageFooterNav />
        </div>
      </div>
    </div>
  );
}
