import { ReactNode, useRef } from "react";
import { Badge } from "@/components/ui/badge";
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
  children: ReactNode;
}

export default function ContentPage({ title, subtitle, description, badge, breadcrumbs, gradientColors, moduleSlug, children }: ContentPageProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();
  // Learning pages always use the menu trail, so every page reads Section > Group > Page.
  const trail = autoBreadcrumbs(location);
  // The last crumb is the page's own title, so the trail and the heading always agree.
  const crumbs = trail ? [...trail.slice(0, -1), { label: title }] : breadcrumbs;
  const { sections, active } = usePageSections(contentRef);
  const hasNav = sections.length >= MIN_SECTIONS;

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
          {badge && (
            <Badge variant="secondary" className="mb-4 bg-purple-500/20 text-purple-300 border-purple-500/30">
              {badge}
            </Badge>
          )}
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="page-title">{title}</h1>
          {(subtitle || description) && (
            <p className="text-xl text-muted-foreground" data-testid="page-subtitle">{subtitle || description}</p>
          )}
        </header>

        {moduleSlug && (
          <div className="mb-8">
            <MarkComplete slug={moduleSlug} variant="banner" />
          </div>
        )}
        
        {hasNav && <SectionSelect sections={sections} active={active} className="xl:hidden" />}

        <div ref={contentRef} className="prose dark:prose-invert prose-purple max-w-none" data-testid="page-content">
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
