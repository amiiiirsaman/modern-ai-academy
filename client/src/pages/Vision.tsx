import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { 
  Target, TrendingUp, Brain, Layers, Shield, Eye, Rocket, Users, 
  Cpu, Wrench, Database, Zap, Clock, ArrowRight,
  Settings, BarChart3, Lock, FileSearch, GitBranch
} from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import { Link } from "wouter";

export default function Vision() {
  return (
    <PageLayout>
      <ContentPage
        title="Vision & Roadmap"
        subtitle="Understanding the agentic AI revolution and your journey from prototype to production-ready agents delivering meaningful business value."
        badge="Strategic Overview"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/vision" },
          { label: "Vision & Roadmap", href: "/platform/vision" },
        ]}
      >
        <TLDRBox points={[
          "82% of organizations plan to integrate AI agents within 1-3 years, making agentic AI a near-term competitive imperative",
          "AWS offers an end-to-end ecosystem to move from prototype to production with managed models, agent runtimes, and governance",
          "Effective agent platforms rest on three core pillars: Security, Operations, and Observability",
          "Most teams stall at POC; this platform helps you cross the last mile into production with real business impact"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Zap className="w-6 h-6 text-purple-400" />
            The Agentic AI Revolution
          </h2>
          <p className="text-muted-foreground mb-6">
            Agentic AI is shifting AI from passive assistants to goal-driven systems that can reason, plan, and act across tools and data. Surveys and analyst forecasts show that around <strong className="text-foreground">82% of organizations</strong> intend to integrate AI agents within 1-3 years, and by 2028, roughly <strong className="text-foreground">15% of day-to-day work decisions</strong> are expected to be made autonomously by agentic AI.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-8">
            <Card className="border-purple-500/30 bg-purple-500/10">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-400 mb-2">82%</div>
                <p className="text-muted-foreground">of organizations plan to integrate AI agents within the next 1-3 years</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/10">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-blue-400 mb-2">15%</div>
                <p className="text-muted-foreground">of all day-to-day work decisions will be made autonomously by agentic AI by 2028</p>
              </CardContent>
            </Card>
          </div>
          
          <p className="text-muted-foreground">
            For enterprises, this means moving beyond chatbots toward decision-making, workflows, and autonomous agents that can own meaningful slices of operations under clear guardrails.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-400" />
            What Are AI Agents?
          </h2>
          <p className="text-muted-foreground mb-6">
            AI agents are autonomous software systems that use AI to understand goals, reason about options, and complete tasks on behalf of humans or other systems. They combine a reasoning core, an orchestrator, tools, and memory so they can operate over multiple steps and adapt to new information.
          </p>

          <div className="grid gap-4 md:grid-cols-2 mb-8">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-purple-400" />
                  Agent "Brain" (LLM)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The primary reasoning engine that interprets requests, decomposes goals, and chooses actions. Often a foundation model with strong planning and tool-use abilities.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Agent Orchestrator
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The control layer that receives goals, manages state, sequences tool calls, and oversees the agent lifecycle. Handles retries, error recovery, guardrails, and multi-step workflows.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-xl font-semibold mb-4 text-foreground">Three Fundamental Capabilities</h3>
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-purple-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-8 h-8 text-purple-400 shrink-0" />
                  <h4 className="font-semibold">Plan & Reason</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Break complex goals into steps, handle dependencies, and adjust plans as new data arrives.
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Wrench className="w-8 h-8 text-blue-400 shrink-0" />
                  <h4 className="font-semibold">Interact with Tools</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Call external systems, APIs, databases, and knowledge bases to go beyond static model knowledge and affect real-world processes.
                </p>
              </CardContent>
            </Card>
            <Card className="border-green-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-8 h-8 text-green-400 shrink-0" />
                  <h4 className="font-semibold">Store Memory</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Maintain short-term and long-term memory so interactions become more contextual, personalized, and efficient over time.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <p className="text-center font-mono text-lg">
                <span className="text-purple-400">Brain (LLM)</span> + <span className="text-blue-400">Tools</span> + <span className="text-green-400">Memory</span> + <span className="text-orange-400">Orchestrator</span> = <span className="text-foreground font-bold">Production-grade Agent</span>
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Clock className="w-6 h-6 text-purple-400" />
            1-3 Year Agentic AI Roadmap
          </h2>
          <p className="text-muted-foreground mb-6">
            The roadmap is about capabilities, not just technology. A simple three-horizon view:
          </p>

          <div className="space-y-6">
            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">0-1</div>
                    Year 0-1: Intelligent Assistants
                  </CardTitle>
                  <Badge className="bg-orange-500/20 text-orange-300">Augment People</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4"><strong>Focus:</strong> Augment people with task-level and question-level support.</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Capabilities</h4>
                    <FeatureList features={[
                      "RAG-based knowledge assistants for internal documents and policies",
                      "Embedded copilots in existing tools (CRM, ITSM, analytics, IDEs)",
                      "Light automation: drafting emails, summaries, and reports"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Platform Work</h4>
                    <FeatureList features={[
                      "Build initial knowledge bases",
                      "Secure data access",
                      "Basic evaluation"
                    ]} />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4 italic">
                  Goal: Higher productivity and better answers, with humans still making final decisions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-sm">1-2</div>
                    Year 1-2: Workflow-Orchestrating Agents
                  </CardTitle>
                  <Badge className="bg-purple-500/20 text-purple-300">Multi-Step Workflows</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4"><strong>Focus:</strong> Multi-step workflows and cross-system processes.</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Capabilities</h4>
                    <FeatureList features={[
                      "Agents that own flows like case resolution, onboarding, triage, and analytics tasks",
                      "Hybrid data access across documents (RAG), SQL/analytics, and APIs",
                      "Early multi-agent patterns (planner, specialist executors, evaluators)"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Platform Work</h4>
                    <FeatureList features={[
                      "Standardized tool interfaces and schemas",
                      "Central logging, evaluation, and shared policies",
                      "Tools and data access governance"
                    ]} />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4 italic">
                  Goal: Measurable reduction in cycle time and manual handoffs on key workflows.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">2-3</div>
                    Year 2-3: Autonomous Agents With Governance
                  </CardTitle>
                  <Badge className="bg-blue-500/20 text-blue-300">Semi-Autonomous</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4"><strong>Focus:</strong> Semi-autonomous agents operating under strong governance.</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Capabilities</h4>
                    <FeatureList features={[
                      "Proactive agents that monitor KPIs, trigger workflows, and propose actions",
                      "Closed-loop learning from historical episodes and outcomes",
                      "Domain-specific ensembles (finance, operations, security) with shared memory and policies"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Governance</h4>
                    <FeatureList features={[
                      "Robust access control, approvals, and auditability",
                      "Formal human-in-the-loop decision gates for high-stakes steps",
                      "Clear safety, compliance, and accountability"
                    ]} />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4 italic">
                  Goal: Agents owning end-to-end slices of operations with clear safety, compliance, and accountability.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Layers className="w-6 h-6 text-purple-400" />
            AWS Ecosystem and Three Pillars
          </h2>
          <p className="text-muted-foreground mb-6">
            AWS provides an end-to-end ecosystem - from foundation models to managed agents and observability - to support this roadmap.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card className="border-red-500/30">
              <CardContent className="pt-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Shield className="w-10 h-10 text-red-400 shrink-0" />
                  <h4 className="font-semibold">Security</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Fine-grained IAM, private network paths, encryption, and policy controls for data and tools.
                </p>
              </CardContent>
            </Card>
            <Card className="border-green-500/30">
              <CardContent className="pt-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Settings className="w-10 h-10 text-green-400 shrink-0" />
                  <h4 className="font-semibold">Operations</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Managed runtimes, autoscaling, CI/CD integration, and lifecycle tools for deploying and updating agents.
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30">
              <CardContent className="pt-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Eye className="w-10 h-10 text-blue-400 shrink-0" />
                  <h4 className="font-semibold">Observability</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Logging, tracing, metrics, and evaluation frameworks to understand and improve agent behavior over time.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-xl font-semibold mb-4 text-foreground">AWS Partner Ecosystem</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Pre-built Agents", desc: "Ready-to-deploy agents for specific functions (e.g., customer service, automation) that run on AWS infrastructure.", examples: "Anthropic copilots, Automation Anywhere, Karini" },
              { title: "Agent Tools", desc: "Specialized services that extend agent capabilities (search, streaming, identity, security).", examples: "Brave Search, Confluent, Saviynt" },
              { title: "Agent Dev Solutions", desc: "Platforms that simplify building and orchestrating agents on AWS.", examples: "Agentforce, Lyzr, SI blueprints" },
              { title: "Professional Services", desc: "Consulting partners that design, govern, and implement complex agent programs.", examples: "Deloitte, Genpact, IBM" },
              { title: "Software Solutions", desc: "Enterprise platforms embedding agentic capabilities, deployed on AWS.", examples: "ServiceNow, Snowflake" },
            ].map((item) => (
              <Card key={item.title} className="border-border/50">
                <CardContent className="pt-4">
                  <h4 className="font-medium mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{item.desc}</p>
                  <p className="text-xs text-purple-400">Examples: {item.examples}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-purple-400" />
            The Challenge: POC to Production
          </h2>
          <p className="text-muted-foreground mb-6">
            Most organizations can build an impressive POC but struggle to turn it into a reliable, governed, and scalable production system. The gap is rarely just about the model; it is about <strong className="text-foreground">performance, scale, security, context, governance, and operations</strong> working together.
          </p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-orange-400" />
                  Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Latency targets: <2 seconds end-to-end for interactive agents",
                  "Throughput and concurrency: handle spikes without degrading quality",
                  "Token and cost optimization: balance quality and spend"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-purple-400" />
                  Scalability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "User growth: support more users and channels without rewrites",
                  "Agent proliferation: manage dozens of specialized agents",
                  "Tool integration: safely connect to expanding APIs and systems"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lock className="w-5 h-5 text-red-400" />
                  Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Data protection: prevent leaks in prompts, outputs, and logs",
                  "Access control: define who can build, deploy, and modify agents",
                  "Prompt-injection and abuse prevention"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileSearch className="w-5 h-5 text-green-400" />
                  Context Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Memory systems: maintain relevant history without overloading context",
                  "Knowledge base integration: connect to authoritative internal sources",
                  "Multi-agent coordination: share context safely between agents"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-400" />
                  Governance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Policy enforcement: embed regulatory and internal policies",
                  "Audit trails: comprehensive logs of prompts, tools, decisions",
                  "Cost management: track spend by agent, use case, and model"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <GitBranch className="w-5 h-5 text-pink-400" />
                  Operations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "DevOps integration: CI/CD for agents, prompts, tools, and config",
                  "Lifecycle management: versioning, rollback, staging vs production",
                  "Continuous improvement: evaluation, A/B testing, feedback loops"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
            <CardContent className="pt-6">
              <p className="text-muted-foreground text-center">
                This platform's vision is explicitly to <strong className="text-foreground">solve the POC-to-production gap</strong> by giving you opinionated patterns, tools, and learning resources along each of these dimensions.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Rocket className="w-6 h-6 text-purple-400" />
            Three Paths to Victory
          </h2>
          <p className="text-muted-foreground mb-6">
            Different organizations will take different routes depending on their skills and ambitions, but they converge on the same destination: production-grade agents with impact.
          </p>
          
          <div className="space-y-4">
            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg">Path 1: The Rapid Path</CardTitle>
                  <Badge className="bg-orange-500/20 text-orange-300">Days to Weeks</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">For business-led teams seeking quick wins and immediate ROI without deep engineering.</p>
                <FeatureList features={[
                  "AWS Quick (formerly Amazon Quick Suite) and Amazon Connect Customer for customer and employee experiences",
                  "Third-party solutions from AWS Marketplace with pre-built agents"
                ]} />
                <p className="text-sm text-muted-foreground mt-3 italic">Ideal for: Pilots, narrow use cases, and organizations testing value quickly.</p>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg">Path 2: The Developer Path</CardTitle>
                  <Badge className="bg-purple-500/20 text-purple-300">Weeks to Months</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">For teams with developers who want custom agents and integration flexibility with production readiness.</p>
                <FeatureList features={[
                  "An agent framework (e.g., Strands Agents framework)",
                  "A serverless agent runtime (e.g., AgentCore)",
                  "Bedrock models, Knowledge Bases, and related services for RAG and tool orchestration"
                ]} />
                <p className="text-sm text-muted-foreground mt-3 italic">Ideal for: Product teams and platform teams building differentiated experiences on AWS.</p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg">Path 3: The Strategic Path</CardTitle>
                  <Badge className="bg-blue-500/20 text-blue-300">Months to Years</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">For organizations making strategic AI investments and seeking competitive advantage via bespoke models and infrastructure.</p>
                <FeatureList features={[
                  "Custom or frontier models (e.g., Nova Forge-style or bespoke foundation models)",
                  "Full lifecycle control with services like SageMaker",
                  "Custom infrastructure including Trainium and Inferentia for training and inference at scale"
                ]} />
                <p className="text-sm text-muted-foreground mt-3 italic">Ideal for: Enterprises and providers building AI as a core product or platform capability.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <ArrowRight className="w-6 h-6 text-purple-400" />
            What to Learn Next
          </h2>
          <p className="text-muted-foreground mb-6">
            This connects the vision (why and where) to a practical learning journey (what to learn now to reach assistants, workflows, and autonomous agents).
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <Link href="/platform/portfolio">
              <Card className="border-purple-500/30 hover-elevate cursor-pointer h-full">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Capability Overview</h3>
                      <p className="text-sm text-muted-foreground">
                        See concrete agent use cases and where they map on the 1-3 year roadmap.
                      </p>
                      <span className="inline-flex items-center mt-2 text-purple-400 text-sm font-medium">
                        Explore capabilities <ArrowRight className="w-4 h-4 ml-1" />
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/platform/paths">
              <Card className="border-blue-500/30 hover-elevate cursor-pointer h-full">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Learning Paths</h3>
                      <p className="text-sm text-muted-foreground">
                        Choose the path (Architect, Engineer, Product/Business) that fits your role and stage, and follow it step-by-step.
                      </p>
                      <span className="inline-flex items-center mt-2 text-blue-400 text-sm font-medium">
                        Start your path <ArrowRight className="w-4 h-4 ml-1" />
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
