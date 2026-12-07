import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import MarkComplete from "@/components/MarkComplete";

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
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        {breadcrumbs && (
          <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-6" data-testid="breadcrumbs">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.href || crumb.label} className="flex items-center gap-1">
                {index > 0 && <ChevronRight className="w-4 h-4" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-foreground transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-foreground font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        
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
        
        <div className="prose dark:prose-invert prose-purple max-w-none" data-testid="page-content">
          {children}
        </div>

        {moduleSlug && (
          <div className="mt-12">
            <MarkComplete slug={moduleSlug} variant="banner" />
          </div>
        )}
      </div>
    </div>
  );
}
