import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { 
  Brain, Search, BarChart3, Users, Headphones, Bot, 
  Database, LineChart, Shield, Lock, FileCheck, Layers,
  GitBranch, Cloud, Eye, ArrowRight, Lightbulb, Workflow
} from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import { Link } from "wouter";

export default function CapabilityOverview() {
  return (
    <PageLayout>
      <ContentPage
        title="Agentic AI Capability Portfolio"
        subtitle="End-to-end capabilities for designing, building, and running production-grade AI agents across major cloud providers."
        badge="Capability Map"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/capabilities" },
          { label: "Capability Overview", href: "/platform/capabilities" },
        ]}
      >
        <TLDRBox points={[
          "This page focuses on what your agents can do for the business",
          "A separate Technology Stacks page shows how to implement these capabilities on AWS, Azure, GCP, and other vendors",
          "Six capability categories cover knowledge, workflows, customer experience, analytics, security, and platform reuse",
          "Each capability includes a learner path to guide your Academy journey"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-400" />
            1. Knowledge & Decision Agents
          </h2>
          <p className="text-muted-foreground mb-6">
            Agents that understand context, retrieve knowledge, and support or make decisions.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Search className="w-4 h-4 text-purple-400" />
                  Knowledge Assistants (RAG-based)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Natural language Q&A over policies, contracts, runbooks, and internal documentation",
                  "Use retrieval-augmented generation to ground answers in your own data"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-purple-400" />
                  Decision Support Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Analyze metrics, logs, and documents to recommend actions (approve/deny, escalate, prioritize)",
                  "Explain reasoning and cite sources for human review"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-purple-400" />
                  Research & Insight Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Multi-hop research across internal and external sources",
                  "Summarizing findings and risks for analysts"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50 bg-muted/30">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Learner path:</strong> Start with <Link href="/advanced/rag" className="text-purple-400 hover:underline">RAG</Link> and <Link href="/advanced/memory" className="text-purple-400 hover:underline">Knowledge & Memory</Link>, then move into <Link href="/advanced/planning" className="text-purple-400 hover:underline">Planning & Reasoning</Link> and <Link href="/architecture/single-agent" className="text-purple-400 hover:underline">Single-/Multi-Agent Design</Link>.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Workflow className="w-6 h-6 text-blue-400" />
            2. Workflow & Operations Agents
          </h2>
          <p className="text-muted-foreground mb-6">
            Agents that run multi-step workflows across systems and teams.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-blue-400" />
                  Workflow Orchestrators
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Own end-to-end flows like onboarding, case resolution, or incident management",
                  "Plan tasks, call APIs/tools, and update systems (CRM, ITSM, ERP)"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Eye className="w-4 h-4 text-blue-400" />
                  Operations & Reliability Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Monitor systems, logs, and alerts",
                  "Triage incidents, open tickets, and propose remediations"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bot className="w-4 h-4 text-blue-400" />
                  Back-office Automation Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Handle repetitive tasks in finance, HR, and supply chain",
                  "Reconciliations, updates, and status checks"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50 bg-muted/30">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Learner path:</strong> Focus on <Link href="/architecture/multi-agent" className="text-purple-400 hover:underline">Multi-Agent Systems</Link>, <Link href="/architecture/gateways" className="text-purple-400 hover:underline">Gateway Patterns</Link>, and <Link href="/services/frameworks" className="text-purple-400 hover:underline">Agent Frameworks</Link>, plus <Link href="/implementation/evaluation" className="text-purple-400 hover:underline">Testing & Evaluation</Link>.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Headphones className="w-6 h-6 text-green-400" />
            3. Customer & Employee Experience Agents
          </h2>
          <p className="text-muted-foreground mb-6">
            Agents that interact directly with customers and employees across channels.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-green-400" />
                  Customer Service Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Manage tickets from intake to resolution, coordinating knowledge, policies, and backend systems",
                  "Escalate intelligently with full context handoff"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-400" />
                  Sales & Marketing Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Qualify leads, personalize outreach, and coordinate campaigns",
                  "Using CRM and marketing tools"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bot className="w-4 h-4 text-green-400" />
                  Employee Copilots
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Embedded assistants in internal tools",
                  "Answer questions, draft content, and trigger workflows"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50 bg-muted/30">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Learner path:</strong> Combine <Link href="/advanced/memory" className="text-purple-400 hover:underline">Knowledge & Memory</Link>, <Link href="/services/tools" className="text-purple-400 hover:underline">Agent Tools</Link>, and <Link href="/implementation/security" className="text-purple-400 hover:underline">Security & Guardrails</Link> to safely serve end users.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-orange-400" />
            4. Data, Analytics & Simulation Agents
          </h2>
          <p className="text-muted-foreground mb-6">
            Agents that explore data, run analyses, and simulate scenarios.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <LineChart className="w-4 h-4 text-orange-400" />
                  Analytics & BI Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Natural language access to dashboards and metrics via Text-to-SQL and analytics APIs",
                  "Generate narratives, insights, and follow-up questions on top of BI tools"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-orange-400" />
                  Simulation & "What-if" Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Run scenario simulations (finance, capacity, risk) across compute and data services",
                  "Summarize results for decision makers"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="w-4 h-4 text-orange-400" />
                  Data Stewardship Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Help catalog, document, and validate data assets",
                  "Surface quality issues and lineage questions"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50 bg-muted/30">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Learner path:</strong> Blend <Link href="/advanced/rag" className="text-purple-400 hover:underline">Hybrid Data Access (RAG + SQL)</Link>, BI & Analytics (optional), and <Link href="/architecture/foundation" className="text-purple-400 hover:underline">Architecture Patterns</Link>.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-400" />
            5. Security, Governance & Compliance Agents
          </h2>
          <p className="text-muted-foreground mb-6">
            Agents that protect systems, enforce policies, and support compliance.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-red-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="w-4 h-4 text-red-400" />
                  Security Operations Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Ingest logs and alerts, correlate events",
                  "Propose or trigger responses"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-red-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-red-400" />
                  Policy & Compliance Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Check actions, content, and workflows against regulatory and internal policies",
                  "Generate evidence and reports for auditors"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-red-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lock className="w-4 h-4 text-red-400" />
                  Guardrail & Governance Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Act as overseers for other agents",
                  "Enforce safety, access control, and escalation rules"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50 bg-muted/30">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Learner path:</strong> Use <Link href="/implementation/security" className="text-purple-400 hover:underline">Security & Guardrails</Link>, <Link href="/implementation/platforms" className="text-purple-400 hover:underline">Enterprise Deployment</Link>, and <Link href="/advanced/protocols" className="text-purple-400 hover:underline">Agent Protocols</Link> for cross-agent governance.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Layers className="w-6 h-6 text-cyan-400" />
            6. Platform & Reuse Capabilities
          </h2>
          <p className="text-muted-foreground mb-6">
            Horizontal capabilities that make the portfolio scalable and repeatable.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-cyan-400" />
                  Reusable Agent Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Routing, research, workflow, and evaluator patterns",
                  "Can be cloned across domains"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-cyan-400" />
                  Multi-Cloud & Multi-Framework Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Run agents on AWS first",
                  "Patterns extend to other major clouds and orchestration frameworks"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Eye className="w-4 h-4 text-cyan-400" />
                  Observability & Evaluation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Shared logging, tracing, metrics",
                  "Evaluation suites reused across all agent types"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50 bg-muted/30">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Learner path:</strong> Explore <Link href="/architecture/foundation" className="text-purple-400 hover:underline">Reference Architecture</Link>, <Link href="/architecture/gateways" className="text-purple-400 hover:underline">Gateway Patterns</Link>, <Link href="/implementation/best-practices" className="text-purple-400 hover:underline">Best Practices</Link>, and <Link href="/implementation/evaluation" className="text-purple-400 hover:underline">Testing & Evaluation</Link>.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <ArrowRight className="w-6 h-6 text-purple-400" />
            How This Portfolio Connects to the Academy
          </h2>
          <p className="text-muted-foreground mb-6">
            Use this page as your map of real agent capabilities; the <Link href="/platform/portfolio" className="text-purple-400 hover:underline">Technology Stacks</Link> page shows how to implement them on each cloud.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-purple-500/30 hover-elevate">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="font-semibold">To Design</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Start with Vision & Roadmap and Learning Paths.
                </p>
                <Link href="/platform/vision" className="text-sm text-purple-400 hover:underline inline-flex items-center gap-1">
                  Vision & Roadmap <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 hover-elevate">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-semibold">To Build</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Follow Core Agent Concepts and Knowledge & Memory.
                </p>
                <Link href="/architecture/single-agent" className="text-sm text-blue-400 hover:underline inline-flex items-center gap-1">
                  Core Agent Concepts <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-green-500/30 hover-elevate">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-400" />
                  </div>
                  <h3 className="font-semibold">To Run in Production</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Use Agentic Production & Ops (Testing, Security, Deployment).
                </p>
                <Link href="/implementation/getting-started" className="text-sm text-green-400 hover:underline inline-flex items-center gap-1">
                  Getting Started <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
            <CardContent className="pt-6">
              <p className="text-muted-foreground text-center">
                This structure keeps <strong className="text-foreground">capabilities front and center</strong>, while your <Link href="/platform/portfolio" className="text-purple-400 hover:underline">Technology Stacks</Link> page handles the detailed layers for AWS, Azure, GCP, and other vendors.
              </p>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
