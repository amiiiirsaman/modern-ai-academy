import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, TrendingUp, CheckCircle2 } from "lucide-react";

interface CaseStudyProps {
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack?: string[];
  className?: string;
}

export function CaseStudy({ company, industry, challenge, solution, results, techStack, className = "" }: CaseStudyProps) {
  return (
    <Card className={`overflow-hidden ${className}`} data-testid={`case-study-${company.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="bg-gradient-to-r from-slate-800 to-slate-700 text-white pb-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-lg">{company}</CardTitle>
              <Badge variant="outline" className="text-white/80 border-white/30 text-xs mt-1">{industry}</Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-5 space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Challenge</h4>
          <p className="text-sm">{challenge}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Solution</h4>
          <p className="text-sm">{solution}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Results</h4>
          <div className="space-y-2">
            {results.map((result, idx) => (
              <div key={idx} className="flex items-start gap-2" data-testid={`text-result-${company.toLowerCase().replace(/\s+/g, '-')}-${idx}`}>
                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                <span className="text-sm">{result}</span>
              </div>
            ))}
          </div>
        </div>
        {techStack && techStack.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-tech-${company.toLowerCase().replace(/\s+/g, '-')}-${tech.toLowerCase().replace(/\s+/g, '-')}`}>{tech}</Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface CaseStudyGridProps {
  title: string;
  caseStudies: CaseStudyProps[];
  className?: string;
}

export function CaseStudyGrid({ title, caseStudies, className = "" }: CaseStudyGridProps) {
  return (
    <div className={className} data-testid="case-study-grid">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Building2 className="w-5 h-5 text-purple-500" />
        {title}
      </h3>
      <div className="grid gap-6 md:grid-cols-2">
        {caseStudies.map((caseStudy, idx) => (
          <CaseStudy key={idx} {...caseStudy} />
        ))}
      </div>
    </div>
  );
}
