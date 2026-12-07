import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Server, Cloud, Briefcase, GitBranch, FileSearch, Users,
  Presentation, Rocket, RefreshCw, Database, Lightbulb, Network,
  CheckCircle2, Sparkles, ArrowRight, Quote, ListOrdered,
  Building2, Target, Globe, Handshake, MessageSquare, Layers, Code, Shield, FileText
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

export default function ExecutiveBook3() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 3 of 5"
        title="Consulting & Architecture Excellence"
        description="Chapters 31-45: Master enterprise AI architecture, consulting methodologies from top firms, business development, and thought leadership."
        gradientColors="from-violet-500 to-purple-500"
      >
        <div className="mb-10">
          <Link href="/executive/book3/cases">
            <Button 
              size="lg" 
              className="h-auto w-full whitespace-normal py-4 text-base leading-snug sm:py-6 sm:text-lg bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white gap-3" 
              data-testid="link-case-studies"
            >
              <Target className="w-6 h-6" />
              Start with Practical Application: Case Studies & Exercises
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Architecture & Consulting Mastery"
            events={[
              { year: "Phase 1", title: "Architecture (Ch 31-32)", description: "GenAI and agent architecture, multi-cloud, PHI boundaries" },
              { year: "Phase 2", title: "Consulting (Ch 33-36)", description: "Methodologies, problem-solving, strategy" },
              { year: "Phase 3", title: "Development (Ch 37-40)", description: "Business development, transformation" },
              { year: "Phase 4", title: "Analytics (Ch 41-42)", description: "Data strategy, innovation management" },
              { year: "Phase 5", title: "Leadership (Ch 43-45)", description: "Client excellence, thought leadership" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 3"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-violet-400", "text-purple-400"]}
            items={[
              { label: "McKinsey 7S", values: ["Strategy, Structure, Systems", "Ch 33, 40"] },
              { label: "AI Problem Framing", values: ["Framing, Sizing, Pricing", "Ch 34, 35"] },
              { label: "AWS/Azure/GCP", values: ["Multi-Cloud Architecture", "Ch 31, 32"] },
              { label: "TOGAF", values: ["Enterprise Architecture", "Ch 31"] },
              { label: "Thought Leadership", values: ["Positioning & Influence", "Ch 44, 45"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 3 Excellence Stack"
          layers={[
            { title: "Executive Influence", subtitle: "Chapters 43-45", color: "from-amber-500/20 to-amber-600/20", items: ["Client Excellence", "Thought Leadership", "Networking"] },
            { title: "Analytics & Innovation", subtitle: "Chapters 41-42", color: "from-purple-500/20 to-purple-600/20", items: ["Data Strategy", "Innovation Mgmt", "Tech Leadership"] },
            { title: "Business Development", subtitle: "Chapters 37-40", color: "from-blue-500/20 to-blue-600/20", items: ["Sales Excellence", "Proposals", "Transformation"] },
            { title: "Consulting Excellence", subtitle: "Chapters 33-36", color: "from-green-500/20 to-green-600/20", items: ["Methodology", "Problem-Solving", "Client Engagement"] },
            { title: "Enterprise Architecture", subtitle: "Chapters 31-32", color: "from-violet-500/20 to-violet-600/20", items: ["AI Architecture", "Multi-Cloud", "Hybrid Systems"] },
          ]}
        />

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-violet-500/50 text-violet-400">
            Part IV: Chapters 31-45
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Enterprise Architecture & Consulting Excellence</h2>
          <p className="text-muted-foreground">
            Design scalable AI systems and master consulting methodologies from McKinsey, BCG, and top firms.
          </p>
        </div>

        <Card className="mb-8 border-violet-500/20" id="chapter-31" data-testid="chapter-31">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-violet-500/20 to-purple-500/20">
                <Server className="w-5 h-5 text-violet-400" />
              </div>
              <Badge variant="outline" className="border-violet-500/30">Chapter 31</Badge>
              <NewBadge kind="updated" />
            </div>
            <CardTitle className="text-xl">Enterprise GenAI and Agentic Architecture</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              The full solution architecture method (decision and baseline, NFRs, data, compute, AI layer, integration, security, operations, through to the architecture artifact) lives in the Executive Tech section. This chapter is the summary a leader carries into a client conversation.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/executive/tech/architecture">
                <Button variant="outline" className="gap-2" data-testid="link-tech-architecture">
                  <Layers className="w-4 h-4" />
                  Solution architecture: the 13-step frame
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/executive/tech/security">
                <Button variant="outline" className="gap-2" data-testid="link-tech-security">
                  <Shield className="w-4 h-4" />
                  Security and governance
                </Button>
              </Link>
              <Link href="/executive/tech/cloud">
                <Button variant="outline" className="gap-2" data-testid="link-tech-cloud">
                  <Cloud className="w-4 h-4" />
                  Cloud services guide
                </Button>
              </Link>
              <Link href="/executive/tech">
                <Button variant="outline" className="gap-2" data-testid="link-tech-hub">
                  <Server className="w-4 h-4" />
                  Executive Tech hub
                </Button>
              </Link>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-31-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-31-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30">31.1</Badge>
                    <span>The GenAI Layer in Seven Decisions</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-2">
                    <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                      <div><span className="font-medium">1. Model gateway and routing by tier:</span><span className="text-muted-foreground ml-1">All calls go through one gateway (Amazon Bedrock, Microsoft Foundry model router, Model Garden on Gemini Enterprise Agent Platform). Small models ($0.10/$0.50 per 1M tokens) classify and route, workhorse models ($2/$10) extract, frontier models only where the golden set shows the need. Per-team spend limits are arriving (Amazon Bedrock Gateway, gated preview).</span></div>
                    </div>
                    <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                      <div><span className="font-medium">2. Retrieval with citations:</span><span className="text-muted-foreground ml-1">Hybrid search (keyword plus embeddings) with a reranker is the production baseline. Every answer cites the policy or contract passage it used, and groundedness is measured. 1M-token context windows did not replace retrieval in enterprises.</span></div>
                    </div>
                    <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                      <div><span className="font-medium">3. Eval gates and version pinning:</span><span className="text-muted-foreground ml-1">A golden set gates every model, prompt and index change. LLM-as-judge scores count only after calibration against human labels. Each step names a pinned model version; a version change is a release, and vendor retirement dates go on a deprecation calendar.</span></div>
                    </div>
                    <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                      <div><span className="font-medium">4. Guardrails and policy outside the model:</span><span className="text-muted-foreground ml-1">Input and output filters (Bedrock Guardrails, Foundry safety controls), PHI redaction where the task allows, and tool permissions enforced by a policy engine (Bedrock AgentCore Policy, written in Cedar) rather than by the prompt. Human approval on any write to a system of record.</span></div>
                    </div>
                    <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                      <div><span className="font-medium">5. Prompt caching and structured outputs <NewBadge kind="updated" />:</span><span className="text-muted-foreground ml-1">Put stable instructions and policy text first so they cache; cache reads cost 2.5% to 10% of base input (10% on most Claude models, 5% on Opus 5.5 and Sonnet 5.5, 2.5% on Fable 5.2). Schema-constrained JSON output is a standard vendor feature, so extraction feeds downstream systems without fragile parsing.</span></div>
                    </div>
                    <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                      <div><span className="font-medium">6. Agent runtime:</span><span className="text-muted-foreground ml-1">Use the managed runtime on the client's cloud: Amazon Bedrock AgentCore (Runtime, Memory, Gateway, Identity, Policy, Observability), Microsoft Foundry Agent Service with Microsoft Agent Framework, or Agent Runtime on Gemini Enterprise Agent Platform with Google ADK 2.0. Prefer a fixed workflow when the steps are known; use an agent only when the path depends on the case.</span></div>
                    </div>
                    <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                      <div><span className="font-medium">7. Protocols, identity and traces:</span><span className="text-muted-foreground ml-1">MCP (current spec 2026-07-28, governed by the Linux Foundation's Agentic AI Foundation) for tool access; A2A 1.0 for agent-to-agent calls. Each agent gets its own identity (Microsoft Entra Agent ID, AgentCore Identity, Google Agent Identity), and every step emits OpenTelemetry GenAI traces for audit.</span></div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-31-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-31-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30">31.2</Badge>
                    <span>PHI on Managed AI Services: The Control Is the Boundary</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Health plans now run PHI workloads on HIPAA-eligible managed AI services under a BAA. Amazon Bedrock and Bedrock AgentCore are on the AWS HIPAA eligible services list; Gemini Enterprise Agent Platform is on Google Cloud's covered products list; on Azure, confirm each service against the Service Trust Portal scope list. What makes it safe is not location:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>A BAA that names every service in the path; preview features are generally out of scope for PHI.</li>
                    <li>Private networking (no public endpoints), encryption with customer-managed keys.</li>
                    <li>Logging of every model and tool call, with PHI-aware retention rules for prompts, outputs and traces.</li>
                    <li>Provider terms confirming no training on inputs; minimum necessary data per call.</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-31-3" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-31-3">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30">31.3</Badge>
                    <span>Where Classical ML Still Fits</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Tabular prediction on claims (fraud, waste and abuse scoring, overpayment likelihood, risk adjustment) is still classical ML: gradient-boosted models, a feature store, a model registry such as MLflow, batch scoring, drift monitoring. GenAI reads the documents; classical ML scores the claims. Many payer solutions combine both, with the LLM explaining the case to the reviewer.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card className="mb-8 border-blue-500/20" id="chapter-32" data-testid="chapter-32">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                <Cloud className="w-5 h-5 text-blue-400" />
              </div>
              <Badge variant="outline" className="border-blue-500/30">Chapter 32</Badge>
            </div>
            <CardTitle className="text-xl">Multi-Cloud and Hybrid AI Architecture</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Multi-cloud and hybrid architectures provide flexibility, resilience, and best-of-breed capabilities.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-green-500/20 bg-green-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-green-400 mb-3">Multi-Cloud Benefits <NewBadge kind="updated" /></h4>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="font-medium">Best-of-breed services:</span>
                      <span className="text-muted-foreground ml-1">AWS SageMaker AI for training, Microsoft Foundry for OpenAI models, Gemini Enterprise Agent Platform for Gemini: use each cloud's strengths.</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Reduced vendor lock-in:</span>
                      <span className="text-muted-foreground ml-1">No single cloud controls your roadmap, and a credible alternative improves negotiating position. For a consulting firm, the client's cloud usually decides.</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Geographic compliance:</span>
                      <span className="text-muted-foreground ml-1">EU data in EU regions (for example Azure Germany West Central, or within Microsoft's EU Data Boundary), APAC in AWS Singapore: meet GDPR, data sovereignty and local rules. For US health plans, BAA scope matters more than geography.</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Cost optimization:</span>
                      <span className="text-muted-foreground ml-1">Spot or preemptible capacity for batch work, reserved or provisioned throughput where load is steady, and per-team AI spend limits.</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-blue-500/20 bg-blue-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-blue-400 mb-2">Key Patterns</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Abstraction layer (Terraform, K8s)</li>
                    <li>Data fabric across clouds</li>
                    <li>Service mesh (platform team call)</li>
                    <li>Federated learning</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Expanded Key Patterns Section */}
            <div className="mt-6 space-y-4">
              <h4 className="font-semibold text-lg flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-400" />
                Key Patterns Deep Dive
              </h4>
              
              <div className="grid gap-4 md:grid-cols-2">
                {/* Abstraction Layer */}
                <Card className="border-violet-500/20 bg-violet-500/5">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Code className="w-5 h-5 text-violet-400" />
                      <h5 className="font-semibold text-violet-400">Abstraction Layer</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Infrastructure-as-Code (IaC) tools provide cloud-agnostic deployment, reducing vendor lock-in and enabling consistent environments.
                    </p>
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Terraform <NewBadge kind="updated" />:</span>
                        <span className="text-sm text-muted-foreground ml-2">Declarative IaC with providers for AWS, Azure and GCP. State management, drift detection, modular configs.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Kubernetes (K8s):</span>
                        <span className="text-sm text-muted-foreground ml-2">Container orchestration across clouds. Auto-scaling, self-healing, rolling updates for ML workloads.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Pulumi/Crossplane:</span>
                        <span className="text-sm text-muted-foreground ml-2">Alternative IaC using general-purpose languages (Python, TypeScript) for complex logic.</span>
                      </div>
                    </div>
                    <div className="p-2 rounded bg-violet-500/10 border border-violet-500/20">
                      <p className="text-xs text-muted-foreground"><strong>Why it matters:</strong> environments rebuilt from code are reproducible and auditable, which is what a health plan's security review asks to see.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Fabric */}
                <Card className="border-cyan-500/20 bg-cyan-500/5">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Database className="w-5 h-5 text-cyan-400" />
                      <h5 className="font-semibold text-cyan-400">Data Fabric Across Clouds</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Unified data layer that provides consistent access, governance, and lineage across hybrid/multi-cloud environments.
                    </p>
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Data Catalog:</span>
                        <span className="text-sm text-muted-foreground ml-2">Unified metadata management (DataHub, Collibra, Alation). Know where all data lives.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Query Federation:</span>
                        <span className="text-sm text-muted-foreground ml-2">Trino, Presto, Dremio; query across S3, BigQuery, Snowflake without data movement.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Data Mesh:</span>
                        <span className="text-sm text-muted-foreground ml-2">Domain-owned data products with federated governance. Scales with organizational complexity.</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Service Mesh */}
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardContent className="pt-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Network className="w-5 h-5 text-green-400" />
                      <h5 className="font-semibold text-green-400">Service Mesh <NewBadge kind="updated" /></h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      A platform engineering choice, not an executive decision. What matters at your level: mTLS between services that touch PHI, and the ability to send a small share of traffic to a new model version and roll back if eval or latency numbers slip.
                    </p>
                  </CardContent>
                </Card>

                {/* Federated Learning */}
                <Card className="border-amber-500/20 bg-amber-500/5">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-amber-400" />
                      <h5 className="font-semibold text-amber-400">Federated Learning</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Train ML models across decentralized data without centralizing sensitive information; privacy-preserving AI at scale.
                    </p>
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">How it works:</span>
                        <span className="text-sm text-muted-foreground ml-2">Models train locally, only gradients/weights shared. Data never leaves source devices or data centers.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Frameworks:</span>
                        <span className="text-sm text-muted-foreground ml-2">TensorFlow Federated, PySyft, NVIDIA FLARE, Flower. Used in research consortia; niche in payer work.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Use cases:</span>
                        <span className="text-sm text-muted-foreground ml-2">Cross-hospital medical AI, on-device personalization (Apple/Google), multi-bank fraud detection.</span>
                      </div>
                    </div>
                    <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20">
                      <p className="text-xs text-muted-foreground"><strong>Privacy:</strong> Combine with differential privacy (add noise to gradients) for mathematical privacy guarantees (epsilon 1-10).</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mb-8 p-4 rounded-lg bg-gradient-to-r from-violet-500/10 to-blue-500/10 border border-violet-500/20">
          <h4 className="font-semibold text-violet-400 mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Executive Tips: Architecture Excellence (Ch 31-32)
          </h4>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Design for failure:</strong> Assume every component will fail; build redundancy and graceful degradation from day one.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Multi-cloud ≠ complexity:</strong> Use abstraction layers (Terraform, K8s) to manage complexity; don't manually configure each cloud.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Share the platform pieces:</strong> One model gateway, one eval harness, one retrieval service and one trace store across use cases. Each new use case then reuses them instead of rebuilding. <NewBadge className="ml-1" kind="updated" /></span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>PHI goes where the BAA and the boundary are:</strong> Run PHI on HIPAA-eligible managed services (for example Amazon Bedrock) inside the client's account, with private networking, logging and retention rules. The control is the trust boundary, not the building. <NewBadge className="ml-1" kind="updated" /></span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Federated learning is niche:</strong> Consider it only when data legally cannot be pooled. For payer-provider analytics, de-identification (45 CFR 164.514) or clean rooms (AWS Clean Rooms, Snowflake) are the usual answer. <NewBadge className="ml-1" kind="updated" /></span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Data fabric first:</strong> Before building multi-cloud AI, solve data discovery and governance across claims, eligibility and provider data.</span>
            </div>
          </div>
        </div>

        <Card className="mb-8 border-green-500/20" id="chapter-33" data-testid="chapter-33">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                <Briefcase className="w-5 h-5 text-green-400" />
              </div>
              <Badge variant="outline" className="border-green-500/30">Chapter 33</Badge>
            </div>
            <CardTitle className="text-xl">Consulting Excellence & Methodology Mastery</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Consulting excellence draws from methodologies developed by McKinsey, BCG, Bain, and top firms.
            </p>

            <div className="p-4 rounded-lg border border-green-500/20 bg-gradient-to-r from-green-500/5 to-emerald-500/5">
              <div className="flex items-start gap-3">
                <Quote className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                <blockquote className="text-muted-foreground italic">
                  "The consulting approach emphasizes hypothesis-driven analysis, structured communication, 
                  and client-centric value creation; principles that apply to any executive role."
                </blockquote>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <h4 className="font-semibold text-green-400">Structured Problem-Solving</h4>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">MECE Principle:</span>
                    <span className="text-muted-foreground ml-1">Categories must be Mutually Exclusive (no overlaps) and Collectively Exhaustive (no gaps); the foundation of clear thinking.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Issue trees:</span>
                    <span className="text-muted-foreground ml-1">Break complex problems into 3-5 sub-issues, then break those down recursively until each node is testable.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">80/20 analysis:</span>
                    <span className="text-muted-foreground ml-1">Focus on the 20% of factors driving 80% of impact; don't waste time on low-value analysis.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Synthesis:</span>
                    <span className="text-muted-foreground ml-1">Answer "So what?" (insight) and "Now what?" (action); every analysis must lead to actionable recommendations.</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-green-400">Client Engagement</h4>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">Stakeholder mapping:</span>
                    <span className="text-muted-foreground ml-1">Identify decision-makers, influencers, blockers; tailor messaging to each audience's priorities and concerns.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Executive communication:</span>
                    <span className="text-muted-foreground ml-1">Pyramid principle; lead with the answer, support with evidence. Executives have 5-10 minutes, not 60.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Change management:</span>
                    <span className="text-muted-foreground ml-1">Use ADKAR (see Ch 39-40). The business owns adoption; the consultant facilitates it.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Value tracking:</span>
                    <span className="text-muted-foreground ml-1">Define leading indicators (adoption, NPS) and lagging indicators (revenue, cost savings); review quarterly.</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-amber-500/20" id="chapter-34" data-testid="chapter-34">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <GitBranch className="w-5 h-5 text-amber-400" />
                <Badge variant="outline" className="border-amber-500/30">Ch 34</Badge>
              </div>
              <CardTitle className="text-lg">Framing an AI Problem <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Four questions to answer before anyone picks a model. Method (MECE, issue trees, synthesis) is in Ch 33 above.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span><strong>Decision:</strong> Which step, and who acts on the output (auto-action, queue, or human review)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span><strong>Baseline:</strong> Today's volume, error rate, cycle time and cost per case, measured</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span><strong>Error cost:</strong> Is a false approve or a false deny worse? That sets the review threshold</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span><strong>Shape:</strong> Fixed workflow if the path is known; agent only if the path depends on the case</span>
                </div>
              </div>
              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Test:</strong> If the team cannot name the baseline and the golden set, it is not ready to build.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/20" id="chapter-35" data-testid="chapter-35">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <FileSearch className="w-5 h-5 text-cyan-400" />
                <Badge variant="outline" className="border-cyan-500/30">Ch 35</Badge>
              </div>
              <CardTitle className="text-lg">Worked AI Case: Claims Pends <NewBadge /></CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Size the opportunity from the client's own data, then price it on outcomes.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span><strong>Pool:</strong> Claim volume x pend rate x cost per pend (staff time plus interest and late-pay penalties)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span><strong>Addressable:</strong> Share of pends by reason code that AI can resolve or pre-work</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span><strong>Net:</strong> Addressable pool minus run cost (tokens, OCR, human review rate, platform)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span><strong>Price:</strong> Cost per resolved pend, with a fixed-fee pilot that proves the rate on a golden set</span>
                </div>
              </div>
              <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Watch:</strong> The human-review rate is the biggest lever on net value. Use measured rates, not vendor claims.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" id="chapter-36" data-testid="chapter-36">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 36</Badge>
              </div>
              <CardTitle className="text-lg">AI Strategy Consulting</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Develop AI strategies that align with business objectives and deliver measurable value.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span><strong>Opportunity scan:</strong> Identify 20-30 use cases, shortlist 5-7</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span><strong>Prioritization:</strong> Value × Feasibility × Strategic fit matrix</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span><strong>Roadmap:</strong> 90-day, 1-year, 3-year horizons</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span><strong>Value tracking:</strong> Leading & lagging KPIs per use case</span>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Pro tip:</strong> Shortlist only use cases with a measurable baseline and data you have actually seen.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8 border-purple-500/30" id="chapter-36-ai-engagements" data-testid="chapter-36-ai-engagements">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-violet-500/20">
                <Target className="w-5 h-5 text-purple-400" />
              </div>
              <Badge variant="outline" className="border-purple-500/30">Chapter 36 Extended</Badge>
              <NewBadge />
            </div>
            <CardTitle className="text-xl">Three Decisions Specific to AI Engagements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-purple-400 mb-2">1. Scope and price a fixed fee</h4>
                <p className="text-sm text-muted-foreground">
                  Fix the NFRs first: volume, latency, accuracy target on a named golden set, PHI boundary, integrations. Estimate cost per outcome (tokens, OCR, human review, platform). Write the acceptance test into the SOW. If the data has not been seen, sell a short paid discovery instead.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-purple-400 mb-2">2. Reuse accelerators across health plans</h4>
                <p className="text-sm text-muted-foreground">
                  Build each engine to be reconfigured, not rebuilt: a policy extraction pipeline becomes a benefits engine, a document agent covers new document types. Keep client PHI and configuration out of the reusable core, and state the IP split in the contract.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-purple-400 mb-2">3. Who owns model risk after handoff</h4>
                <p className="text-sm text-muted-foreground">
                  Name the owner who re-runs the golden set, approves model version changes, and responds to accuracy drops and vendor retirements. Put it in the transition plan, with a run-support option priced separately.
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Pricing models and a worked cost per outcome: Book 2, Chapter 22 Extended.
            </p>
          </CardContent>
        </Card>

        <div className="mb-8 p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/20">
          <h4 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Executive Tips: Consulting Excellence (Ch 33-36)
          </h4>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Hypothesis-first:</strong> Start with an answer, then test it on the client's data; don't boil the ocean.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Baseline before build:</strong> No AI claim without a measured pre-AI number and a golden set the client agrees to. <NewBadge className="ml-1" kind="updated" /></span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <Badge variant="outline" className="mb-4 border-blue-500/50 text-blue-400">
            Chapters 37-40: Business Development & Transformation
          </Badge>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/20" id="chapter-37" data-testid="chapter-37">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Rocket className="w-5 h-5 text-blue-400" />
                  <Badge variant="outline" className="border-blue-500/30">Ch 37-38</Badge>
                </div>
                <CardTitle className="text-lg">Business Development & Proposals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Build a systematic approach to winning AI engagements and growing client relationships.</p>
                <div className="grid gap-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Pipeline:</span>
                    <span className="text-sm text-muted-foreground ml-2">Qualify with BANT (Budget, Authority, Need, Timeline)</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Proposals:</span>
                    <span className="text-sm text-muted-foreground ml-2">Executive summary + 3-5 win themes + pricing options</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Value Props:</span>
                    <span className="text-sm text-muted-foreground ml-2">Quantified ROI with case studies and references</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Pricing:</span>
                    <span className="text-sm text-muted-foreground ml-2">T&M for discovery, fixed fee on NFRs and cost per outcome, shared savings on an agreed baseline</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Key metric:</strong> Track win rate by offering and by reason lost; set targets from your own history, not a benchmark.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-500/20" id="chapter-39" data-testid="chapter-39">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <RefreshCw className="w-5 h-5 text-purple-400" />
                  <Badge variant="outline" className="border-purple-500/30">Ch 39-40</Badge>
                </div>
                <CardTitle className="text-lg">Digital Transformation Leadership</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Lead enterprise-wide AI transformations with proven change management frameworks.</p>
                <div className="grid gap-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Vision:</span>
                    <span className="text-sm text-muted-foreground ml-2">Define 3-year north star with quarterly milestones</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Governance:</span>
                    <span className="text-sm text-muted-foreground ml-2">Steering committee, stage-gates, kill criteria</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Change Mgmt:</span>
                    <span className="text-sm text-muted-foreground ml-2">ADKAR model: Awareness, Desire, Knowledge, Ability, Reinforcement</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Enablement:</span>
                    <span className="text-sm text-muted-foreground ml-2">Champions network, training academy, self-service tools</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                  <p className="text-xs text-muted-foreground"><strong>What decides it:</strong> a business owner for adoption, a baseline before go-live, and early results shown on the client's own work.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
            <h4 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Executive Tips: Business Development (Ch 37-40)
            </h4>
            <div className="grid gap-2 md:grid-cols-2">
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Sell the problem, not the solution:</strong> Clients buy when they feel the pain; quantify the cost of inaction.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>3-5 win themes per proposal:</strong> More than 5 themes dilutes your message; fewer feels incomplete.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Quick wins in first 90 days:</strong> Transformation success depends on early visible victories; build momentum.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Stage-gate governance:</strong> Don't commit resources until each phase proves value; kill early, kill often.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <Badge variant="outline" className="mb-4 border-amber-500/50 text-amber-400">
            Chapters 41-45: Analytics & Executive Leadership
          </Badge>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-teal-500/20" id="chapter-41" data-testid="chapter-41">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Database className="w-5 h-5 text-teal-400" />
                  <Badge variant="outline" className="border-teal-500/30">Ch 41</Badge>
                </div>
                <CardTitle className="text-lg">Data Strategy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">Build the data foundation that enables AI success.</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <span><strong>Governance:</strong> Assign data stewards per domain. Set quality and freshness thresholds per data product from the use case NFRs, and check them at ingestion; monthly provider rosters and 835 remits follow payment cycles, not daily refresh. Track lineage from source to model. <NewBadge className="ml-1" kind="updated" /></span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <span><strong>Architecture:</strong> Lakehouse combines data lake flexibility with warehouse performance; pair with data mesh for domain ownership and data catalog for discovery.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <span><strong>Data products:</strong> Self-service BI (Tableau, Looker), curated datasets with SLAs, feature stores for ML; treat data as a product with consumers and quality guarantees.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <span><strong>Quality dimensions:</strong> Accuracy (correct values), completeness (no missing fields), timeliness (fresh data), consistency (no conflicts across systems).</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-teal-500/10 border border-teal-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Gartner (2020):</strong> poor data quality costs organizations an estimated $12.9M a year on average. In AI work it also shows up as golden sets nobody trusts.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-500/20" id="chapter-42" data-testid="chapter-42">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Lightbulb className="w-5 h-5 text-orange-400" />
                  <Badge variant="outline" className="border-orange-500/30">Ch 42</Badge>
                </div>
                <CardTitle className="text-lg">Innovation Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">Systematically identify, evaluate, and scale AI innovations.</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span><strong>Three horizons:</strong> H1 core business: optimize existing. H2 adjacent: extend capabilities. H3 transformational: small, time-boxed bets.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span><strong>Technology scouting:</strong> Track vendor release notes, model retirement calendars and regulator dockets; test new models against your golden sets before recommending them.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span><strong>Rapid pilots:</strong> 4-8 week PoCs with defined success criteria (accuracy, latency, cost); kill fast if metrics don't hit, scale if they do.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span><strong>Industrialization:</strong> Budget production hardening (security review, eval gates, monitoring, runbooks) as a separate phase; it usually takes longer than the PoC. <NewBadge className="ml-1" kind="updated" /></span>
                  </div>
                </div>
                <div className="p-2 rounded bg-orange-500/10 border border-orange-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Rule:</strong> every pilot has a stop date and a success threshold agreed before it starts.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-pink-500/20" id="chapter-43" data-testid="chapter-43">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Handshake className="w-5 h-5 text-pink-400" />
                  <Badge variant="outline" className="border-pink-500/30">Ch 43</Badge>
                </div>
                <CardTitle className="text-lg">Client Excellence</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">Build lasting relationships that drive repeat business and referrals.</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                    <span><strong>Trusted advisor:</strong> Move beyond vendor transactions; proactively share industry insights, anticipate client needs, tell hard truths when necessary.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                    <span><strong>Account tiering:</strong> Strategic (largest accounts): partner-level attention. Growth (next 30); expansion focus. Maintenance; efficient service, upsell potential.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                    <span><strong>Executive sponsors:</strong> Cultivate C-level champions per strategic account (at a health plan, often the COO, CMO or CFO next to the CIO); they fight for budget, remove blockers, and provide references.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                    <span><strong>QBRs:</strong> Quarterly Business Reviews; show value delivered vs promised, review satisfaction, plan next quarter initiatives together.</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-pink-500/10 border border-pink-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Key metric:</strong> Track CSAT after each engagement and follow-on and renewal rate by client; set targets from your own history, not generic benchmarks.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-1 mt-4">
            <Card className="border-amber-500/20" id="chapter-44" data-testid="chapter-44">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <MessageSquare className="w-5 h-5 text-amber-400" />
                  <Badge variant="outline" className="border-amber-500/30">Ch 44-45</Badge>
                  <NewBadge kind="updated" />
                </div>
                <CardTitle className="text-lg">Thought Leadership and Networking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2" id="chapter-45" data-testid="chapter-45">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <span><strong>Publish what you have built:</strong> a short point of view each quarter on a payer problem (prior authorization, payment integrity, policy) with real lessons from delivery, cleared with the client.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  <span><strong>Network where buyers are:</strong> health plan operations, payment integrity and CIO forums, plus the cloud partner teams that bring you into accounts.</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-amber-500/10 to-indigo-500/10 border border-amber-500/20">
            <h4 className="font-semibold text-amber-400 mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Executive Tips: Analytics & Leadership (Ch 41-45)
            </h4>
            <div className="grid gap-2 md:grid-cols-2">
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Data access before model choice:</strong> Most stalled AI pilots stall on data access and quality, not on the model. Settle PHI access, BAAs and minimum-necessary scope before the build starts.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Innovation portfolio:</strong> Balance horizon 1 (core), horizon 2 (adjacent), horizon 3 (transformational) at roughly 70-20-10 (a rule of thumb, not a target).</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Thought leadership builds pipeline:</strong> 1 article/talk per quarter positions you as the expert clients seek out.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 rounded-lg border border-violet-500/20 bg-gradient-to-r from-violet-500/5 to-purple-500/5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-semibold text-lg">Continue Your Journey</h3>
              <p className="text-muted-foreground">
                Next: Book 4 - Financial & Organizational Leadership (Chapters 46-60)
              </p>
            </div>
            <a href="/executive/book4" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-500/20 text-violet-400 hover:bg-violet-500/30 transition-colors" data-testid="link-book-4">
              Continue to Book 4
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
