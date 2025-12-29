import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, Code, Building2, Clock, Users, Target, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { Link } from "wouter";

interface PathStep {
  number: number;
  title: string;
  description: string;
  href: string;
  duration: string;
}

const businessLeaderPath: PathStep[] = [
  { number: 1, title: "Vision & Roadmap", description: "Understand Amazon's agentic AI vision and strategic direction", href: "/platform/vision", duration: "15 min" },
  { number: 2, title: "Capability Overview", description: "Explore the complete AWS agentic AI portfolio", href: "/platform/portfolio", duration: "20 min" },
  { number: 3, title: "Industry Use Cases", description: "See real-world applications across industries", href: "/implementation/use-cases", duration: "25 min" },
  { number: 4, title: "Enterprise Deployment", description: "Learn deployment patterns for enterprise scale", href: "/implementation/platforms", duration: "20 min" },
  { number: 5, title: "Future Trends", description: "Discover emerging trends and what's next", href: "/advanced/trends", duration: "15 min" },
];

const developerPath: PathStep[] = [
  { number: 1, title: "Getting Started", description: "Set up your development environment and first agent", href: "/implementation/getting-started", duration: "30 min" },
  { number: 2, title: "Agent Playground", description: "Experiment with agents in an interactive environment", href: "/development/playground", duration: "45 min" },
  { number: 3, title: "Agent SDK (Strands)", description: "Master the Strands Agents SDK for production code", href: "/services/strands", duration: "60 min" },
  { number: 4, title: "Agent Runtime (AgentCore)", description: "Deploy agents with serverless infrastructure", href: "/services/agentcore", duration: "45 min" },
  { number: 5, title: "Single-Agent Design", description: "Design patterns for effective single agents", href: "/architecture/single-agent", duration: "40 min" },
  { number: 6, title: "Testing & Evaluation", description: "Test, evaluate, and benchmark your agents", href: "/implementation/evaluation", duration: "35 min" },
  { number: 7, title: "Security & Guardrails", description: "Implement safety controls and security best practices", href: "/implementation/security", duration: "30 min" },
];

const architectPath: PathStep[] = [
  { number: 1, title: "Framework Comparison", description: "Compare agent frameworks and choose the right one", href: "/services/frameworks", duration: "30 min" },
  { number: 2, title: "Reference Architecture", description: "Study production-ready architecture patterns", href: "/architecture/foundation", duration: "45 min" },
  { number: 3, title: "Gateway Patterns", description: "Design API gateways and integration patterns", href: "/architecture/gateways", duration: "35 min" },
  { number: 4, title: "Multi-Agent Systems", description: "Orchestrate multiple agents working together", href: "/architecture/multi-agent", duration: "50 min" },
  { number: 5, title: "Memory Systems", description: "Implement persistent memory and knowledge management", href: "/advanced/memory", duration: "40 min" },
  { number: 6, title: "Enterprise Deployment", description: "Scale agents across the enterprise with governance", href: "/implementation/platforms", duration: "45 min" },
];

function PathStepCard({ step, accentColor }: { step: PathStep; accentColor: string }) {
  return (
    <Link href={step.href}>
      <div className={`group flex items-start gap-4 p-4 rounded-lg border border-${accentColor}-500/20 bg-${accentColor}-500/5 hover-elevate cursor-pointer`} data-testid={`path-step-${step.number}`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-${accentColor}-500/20 flex items-center justify-center text-${accentColor}-400 font-bold text-sm`}>
          {step.number}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">{step.title}</h4>
            <Badge variant="outline" className="text-xs text-muted-foreground">
              <Clock className="w-3 h-3 mr-1" />
              {step.duration}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
        </div>
        <ChevronRight className={`w-5 h-5 text-${accentColor}-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0`} />
      </div>
    </Link>
  );
}

export default function LearningPaths() {
  return (
    <PageLayout>
      <ContentPage
        title="Learning Paths"
        subtitle="Choose your path based on your role. Each journey guides you through the platform in a structured sequence designed for your goals."
        badge="Choose Your Journey"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/paths" },
          { label: "Learning Paths", href: "/platform/paths" },
        ]}
      >
        {/* Path 1: Business Leader */}
        <section className="mb-12" id="business-leader" data-testid="path-business-leader">
          <Card className="border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-orange-500/5">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">The Business Leader</CardTitle>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge className="bg-amber-500/20 text-amber-300">
                      <Target className="w-3 h-3 mr-1" />
                      Strategic Focus
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Clock className="w-3 h-3 mr-1" />
                      ~2 hours total
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Users className="w-3 h-3 mr-1" />
                      Executives & PMs
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-amber-300">Goal</h4>
                    <p className="text-sm text-muted-foreground">Understand the strategic implications of agentic AI for your organization. Learn how to evaluate opportunities, make investment decisions, and communicate AI strategy to stakeholders.</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-4 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                  Learning Sequence
                </h4>
                <div className="space-y-3">
                  {businessLeaderPath.map((step) => (
                    <PathStepCard key={step.number} step={step} accentColor="amber" />
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Link href={businessLeaderPath[0].href}>
                  <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white" data-testid="btn-start-business-path">
                    Start This Path
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Path 2: AI Developer */}
        <section className="mb-12" id="developer" data-testid="path-developer">
          <Card className="border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-blue-500/5">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">The AI Developer</CardTitle>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge className="bg-purple-500/20 text-purple-300">
                      <Target className="w-3 h-3 mr-1" />
                      Build & Deploy
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Clock className="w-3 h-3 mr-1" />
                      ~5 hours total
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Users className="w-3 h-3 mr-1" />
                      Engineers & Developers
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-purple-300">Goal</h4>
                    <p className="text-sm text-muted-foreground">Learn to build and deploy production-grade AI agents. Master the Strands SDK, AgentCore runtime, and best practices for testing, evaluation, and security.</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-4 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-purple-400" />
                  Learning Sequence
                </h4>
                <div className="space-y-3">
                  {developerPath.map((step) => (
                    <PathStepCard key={step.number} step={step} accentColor="purple" />
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Link href={developerPath[0].href}>
                  <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white" data-testid="btn-start-developer-path">
                    Start This Path
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Path 3: AI Architect */}
        <section className="mb-12" id="architect" data-testid="path-architect">
          <Card className="border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-blue-500/5">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">The AI Architect</CardTitle>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge className="bg-cyan-500/20 text-cyan-300">
                      <Target className="w-3 h-3 mr-1" />
                      Design & Scale
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Clock className="w-3 h-3 mr-1" />
                      ~4 hours total
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Users className="w-3 h-3 mr-1" />
                      Architects & Tech Leads
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-cyan-300">Goal</h4>
                    <p className="text-sm text-muted-foreground">Design scalable, multi-cloud agentic systems. Learn reference architectures, multi-agent orchestration, memory systems, and enterprise deployment patterns.</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-4 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-cyan-400" />
                  Learning Sequence
                </h4>
                <div className="space-y-3">
                  {architectPath.map((step) => (
                    <PathStepCard key={step.number} step={step} accentColor="cyan" />
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Link href={architectPath[0].href}>
                  <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white" data-testid="btn-start-architect-path">
                    Start This Path
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Comparison Table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Path Comparison</h2>
          <Card className="border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 font-medium">Aspect</th>
                    <th className="text-left p-4 font-medium text-amber-400">Business Leader</th>
                    <th className="text-left p-4 font-medium text-purple-400">AI Developer</th>
                    <th className="text-left p-4 font-medium text-cyan-400">AI Architect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="p-4 font-medium">Primary Goal</td>
                    <td className="p-4 text-muted-foreground">Strategic understanding</td>
                    <td className="p-4 text-muted-foreground">Build production agents</td>
                    <td className="p-4 text-muted-foreground">Design scalable systems</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Time Investment</td>
                    <td className="p-4 text-muted-foreground">~2 hours</td>
                    <td className="p-4 text-muted-foreground">~5 hours</td>
                    <td className="p-4 text-muted-foreground">~4 hours</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Technical Depth</td>
                    <td className="p-4 text-muted-foreground">Conceptual</td>
                    <td className="p-4 text-muted-foreground">Hands-on coding</td>
                    <td className="p-4 text-muted-foreground">System design</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Key Topics</td>
                    <td className="p-4 text-muted-foreground">Vision, Use Cases, ROI</td>
                    <td className="p-4 text-muted-foreground">SDK, Runtime, Testing</td>
                    <td className="p-4 text-muted-foreground">Patterns, Scale, Memory</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Outcome</td>
                    <td className="p-4 text-muted-foreground">Make informed decisions</td>
                    <td className="p-4 text-muted-foreground">Deploy working agents</td>
                    <td className="p-4 text-muted-foreground">Enterprise architecture</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        {/* Recommendation Box */}
        <section className="mb-8">
          <Card className="border-border/50 bg-gradient-to-r from-purple-500/5 to-cyan-500/5">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4">Not Sure Which Path to Choose?</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Choose Business Leader if...</p>
                    <p className="text-xs text-muted-foreground">You need to understand AI strategy without writing code</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Code className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Choose AI Developer if...</p>
                    <p className="text-xs text-muted-foreground">You want to build agents from scratch with code</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Choose AI Architect if...</p>
                    <p className="text-xs text-muted-foreground">You need to design systems that scale across teams</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
