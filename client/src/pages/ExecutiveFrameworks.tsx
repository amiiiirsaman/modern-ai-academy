import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Crown, Scale, Globe, Building2, GraduationCap, 
  CheckCircle2, ExternalLink, Target, Users, Shield
} from "lucide-react";
import { ComparisonDiagram, LayeredDiagram } from "@/components/FlowDiagram";

const frameworks = [
  {
    name: "OPM AI Competency Model",
    source: "U.S. Office of Personnel Management (April 2024)",
    url: "https://www.opm.gov/chcoc/transmittals/2024/",
    focus: "Government AI workforce development",
    icon: Building2,
    whenToUse: "Federal agencies, government contractors, public sector AI roles. Best for structured competency-based hiring and training.",
    strengths: ["Skills-based hiring guidance", "Clear competency definitions", "Workforce planning framework", "Training development support"],
    competencies: ["AI System Design", "ML & Data Science", "Performance Analysis", "AI Governance", "Ethical Behavior", "Critical Thinking"]
  },
  {
    name: "UNESCO AI Competency Framework",
    source: "UNESCO (2024)",
    url: "https://www.unesco.org/en/articles/ai-competency-framework-students",
    focus: "Educational AI literacy across all levels",
    icon: GraduationCap,
    whenToUse: "Educational institutions, curriculum development, student assessment. Ideal for building foundational AI literacy programs.",
    strengths: ["Age-appropriate progression", "Human-centered focus", "Ethics-first approach", "Interdisciplinary integration"],
    competencies: ["Human-Centered AI", "Ethics of AI", "AI Techniques & Apps", "AI System Design"]
  },
  {
    name: "McKinsey AI Framework",
    source: "McKinsey & Company",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/an-executives-guide-to-ai",
    focus: "Enterprise AI transformation and business value",
    icon: Target,
    whenToUse: "Large enterprises, strategic AI initiatives, C-suite decisions. Best for ROI-focused AI implementations.",
    strengths: ["70% people focus", "AI Playbooks", "Executive immersions", "Change management"],
    competencies: ["AI Strategy", "Business Value", "Organizational Change", "Tech Savviness", "Agile Teams"]
  },
  {
    name: "BCG 10-20-70 Framework",
    source: "Boston Consulting Group",
    url: "https://www.bcg.com/capabilities/people-strategy/talent-development/organizational-development-training",
    focus: "AI implementation success factors",
    icon: Users,
    whenToUse: "AI project planning, resource allocation, transformation initiatives. Best for understanding where to invest efforts.",
    strengths: ["Deploy-Reshape-Invent model", "Clear resource allocation", "Harvard partnership", "Function-specific playbooks"],
    competencies: ["10% Algorithms", "20% Tech & Data", "70% People & Processes"]
  },
  {
    name: "Chief AI Officer (CAIO) Model",
    source: "Industry Standards (IDC, Gartner, CIO.com)",
    url: "https://www.cio.com/article/2097676/essential-skills-and-traits-of-chief-ai-officers.html",
    focus: "Executive AI leadership role definition",
    icon: Crown,
    whenToUse: "Hiring CAIOs, executive development, career planning for AI leaders. Best for defining senior AI leadership requirements.",
    strengths: ["Comprehensive skill mapping", "Career path guidance", "Salary benchmarks", "Role clarity"],
    competencies: ["Technical Leadership", "Strategic Vision", "Change Management", "Ethics & Governance", "Talent Development"]
  }
];

export default function ExecutiveFrameworks() {
  return (
    <PageLayout>
      <ContentPage
        badge="Framework Analysis"
        title="AI Executive Leadership Frameworks"
        description="Comprehensive comparison of industry-leading AI competency frameworks. Understand when to use each framework and how they complement each other."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="mb-10">
          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-400" />
                Framework Selection Guide
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                No single framework covers all aspects of AI executive leadership. Our curriculum synthesizes the best elements from each, providing comprehensive coverage that exceeds any individual framework.
              </p>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                <div className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-medium text-sm">Government/Public Sector</span>
                    <p className="text-xs text-muted-foreground">Use OPM Model</p>
                  </div>
                </div>
                <div className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-medium text-sm">Education/Training</span>
                    <p className="text-xs text-muted-foreground">Use UNESCO Framework</p>
                  </div>
                </div>
                <div className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-medium text-sm">Enterprise Strategy</span>
                    <p className="text-xs text-muted-foreground">Use McKinsey Framework</p>
                  </div>
                </div>
                <div className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-medium text-sm">Implementation Focus</span>
                    <p className="text-xs text-muted-foreground">Use BCG 10-20-70</p>
                  </div>
                </div>
                <div className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-medium text-sm">Executive Hiring</span>
                    <p className="text-xs text-muted-foreground">Use CAIO Model</p>
                  </div>
                </div>
                <div className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-medium text-sm">Comprehensive Development</span>
                    <p className="text-xs text-muted-foreground">Use Our 75-Chapter Curriculum</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <ComparisonDiagram
            title="Framework Focus Areas"
            headers={["Framework", "Primary Focus"]}
            headerColors={["text-amber-400", "text-orange-400"]}
            items={[
              { label: "OPM Model", values: ["Government AI workforce", "Competency-based hiring"] },
              { label: "UNESCO", values: ["Educational AI literacy", "Human-centered ethics"] },
              { label: "McKinsey", values: ["Enterprise transformation", "ROI & business value"] },
              { label: "BCG 10-20-70", values: ["Implementation success", "Resource allocation"] },
              { label: "CAIO Model", values: ["Executive leadership", "Role definition"] },
            ]}
          />
          <ComparisonDiagram
            title="When to Use Each Framework"
            headers={["Scenario", "Framework", "Why This Framework"]}
            headerColors={["text-amber-400", "text-orange-400", "text-yellow-400"]}
            items={[
              { label: "Federal AI hiring", values: ["OPM Competency Model", "Official govt competency standards, required for federal roles"] },
              { label: "Curriculum design", values: ["UNESCO Framework", "Global education standards, human-centered AI ethics focus"] },
              { label: "Board presentations", values: ["McKinsey AI Playbook", "Business-focused ROI metrics, executive-friendly language"] },
              { label: "Budget planning", values: ["BCG 10-20-70", "Clear resource allocation ratios, proven implementation model"] },
              { label: "CAIO job description", values: ["CAIO Industry Model", "Role-specific competencies, industry-validated requirements"] },
              { label: "Career development", values: ["All frameworks combined", "Comprehensive skill coverage, multi-perspective growth"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Our Curriculum Coverage vs. Industry Frameworks"
          className="mb-10"
          layers={[
            { 
              name: "Executive Mastery (Books 4-5)", 
              components: ["Financial Leadership", "M&A Strategy", "Global Teams", "Future Tech", "Legacy Planning"], 
              color: "bg-amber-500/20",
              description: "Why: Goes beyond standard frameworks with consulting excellence, financial acumen, and future-focused leadership." 
            },
            { 
              name: "Strategic Implementation (Books 2-3)", 
              components: ["AI Governance", "Risk Management", "Change Management", "Consulting Skills"], 
              color: "bg-orange-500/20",
              description: "Covers: McKinsey transformation, BCG implementation, CAIO governance requirements." 
            },
            { 
              name: "Leadership Foundation (Book 1)", 
              components: ["Executive Presence", "Industry Specialization", "Stakeholder Management", "Ethics"], 
              color: "bg-yellow-500/20",
              description: "Covers: OPM competencies, UNESCO ethics, CAIO leadership fundamentals." 
            },
          ]}
        />

        <div className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Globe className="w-6 h-6 text-amber-400" />
            Detailed Framework Analysis
          </h2>
          
          {frameworks.map((framework, idx) => {
            const Icon = framework.icon;
            return (
              <Card key={idx} className="border-amber-500/20 bg-amber-500/5" data-testid={`card-framework-${idx}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{framework.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{framework.source}</p>
                      </div>
                    </div>
                    <a 
                      href={framework.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-amber-400 hover:underline"
                      data-testid={`link-framework-${idx}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Source
                    </a>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                        <Target className="w-4 h-4 text-amber-400" />
                        When to Use
                      </h4>
                      <p className="text-sm text-muted-foreground">{framework.whenToUse}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                        <Shield className="w-4 h-4 text-amber-400" />
                        Key Strengths
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {framework.strengths.map((strength, sIdx) => (
                          <Badge key={sIdx} variant="secondary" className="text-xs">
                            {strength}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h4 className="font-semibold text-sm mb-2">Core Competencies</h4>
                    <div className="flex flex-wrap gap-2">
                      {framework.competencies.map((comp, cIdx) => (
                        <Badge key={cIdx} className="bg-amber-500/20 text-amber-300 border-amber-500/30">
                          {comp}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-10 border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" />
              Our Curriculum Advantage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <h4 className="font-semibold mb-2">Depth</h4>
                <p className="text-sm text-muted-foreground">
                  75 chapters vs. typical 5-day executive programs. Comprehensive coverage of all competency areas.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Breadth</h4>
                <p className="text-sm text-muted-foreground">
                  Synthesizes OPM, UNESCO, McKinsey, BCG, and CAIO frameworks into one coherent curriculum.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Unique Content</h4>
                <p className="text-sm text-muted-foreground">
                  Consulting excellence, industry specialization, executive brand building, and future technologies not found elsewhere.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </ContentPage>
    </PageLayout>
  );
}
