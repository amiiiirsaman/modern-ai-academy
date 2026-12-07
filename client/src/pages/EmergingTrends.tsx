import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
import { Link } from "wouter";
import { TrendingUp, Eye, Mic, Video, Brain, Network, Zap, Globe, Layers, Users, Cpu, Server, Smartphone, AlertTriangle, CheckCircle, FileText, Scissors, Filter, HeartPulse } from "lucide-react";

const multiModalCapabilities = [
  {
    modality: "Vision",
    capabilities: ["Document understanding", "Visual inspection", "Visual Q&A"],
    models: ["Claude Opus 5.5", "GPT-6.2 Sol", "Gemini 4 Carbon / Neon / Hydrogen"],
    useCases: "Manufacturing QC, document processing, retail analytics"
  },
  {
    modality: "Audio",
    capabilities: ["Real-time speech-to-speech", "Transcription", "Voice assistants"],
    models: ["GPT-Realtime-2.1", "Gemini 4 Live", "Nova 2 Sonic", "grok-voice-3.0", "MAI Realtime 1"],
    useCases: "Call centers, accessibility, content creation"
  },
  {
    modality: "Video",
    capabilities: ["Content moderation", "Sports analytics", "Surveillance"],
    models: ["Gemini 4 (video input)", "Gemini Omni Flash (generation and editing)", "TwelveLabs (on Bedrock)", "Amazon Rekognition"],
    useCases: "Security, media, entertainment, retail"
  }
];

const scalePatterns = [
  {
    scale: "Single Agent",
    agents: "One agent, many tools",
    coordination: "Model chooses tools in a loop",
    challenges: "Tool sprawl, context growth"
  },
  {
    scale: "Orchestrator and Subagents",
    agents: "Dominant 2026 pattern",
    coordination: "Claude Agent SDK subagents, ADK 2.0 graphs, LangGraph, Microsoft Agent Framework workflows",
    challenges: "Token cost multiplies with each agent; set hop limits"
  },
  {
    scale: "Cross-Team Agents",
    agents: "Across team or vendor boundaries",
    coordination: "A2A 1.0 with signed Agent Cards",
    challenges: "Identity, trust and audit across owners"
  }
];

const communicationProtocols = [
  { protocol: "MCP", focus: "Tool and context access. Spec 2026-07-28 is stateless (server/discover, version per request)", adopters: "Governed by the Agentic AI Foundation (Linux Foundation) since Dec 2025" },
  { protocol: "A2A", focus: "Agent-to-agent tasks. 1.0 (Mar 2026): signed Agent Cards, multi-tenancy, multiple transports", adopters: "Joined the Agentic AI Foundation Aug 2026; 150+ organizations (project-reported)" },
  { protocol: "ACP (legacy)", focus: "Agent messaging; merged into A2A in Aug 2025", adopters: "Use A2A for new work" }
];

const agentTrends2026 = [
  { title: "Reasoning is a dial, not a model", body: "Thinking is built into every flagship and steered by an effort setting. Manual thinking budgets are deprecated; separate reasoning-model families are gone." },
  { title: "1M context and 128K output are standard", body: "Every Anthropic, OpenAI and Gemini 4 flagship lists about 1M tokens. Agents can hold far more working state, but cost per loop grows with it." },
  { title: "Computer use passed the human baseline", body: "OSWorld's human baseline (about 72%) was passed early in 2026. Claude Opus 5.5 reports 81.8% on OSWorld 2.1 (partial, vendor-reported). Claude in Chrome went GA in August 2026." },
  { title: "Coding agents are the lead commercial use", body: "Claude Code, Codex, GitHub Copilot, Google Antigravity and Muse Code. Launches now headline agentic benchmarks such as Terminal-Bench rather than SWE-bench Verified." },
  { title: "Protocols settled", body: "MCP 2026-07-28 made the protocol stateless; MCP and A2A 1.0 both sit in the Linux Foundation's Agentic AI Foundation." },
  { title: "Frameworks consolidated", body: "Microsoft Agent Framework replaced AutoGen (legacy) and Semantic Kernel agents; Google ADK 2.0 went GA; the OpenAI Assistants API (retired) shut down August 26, 2026." },
  { title: "Agents got identities and policy engines", body: "Microsoft Entra Agent ID, AgentCore Identity and Policy, Google Agent Identity, and AWS IAM for agents (preview, re:Invent 2026)." },
  { title: "Managed memory became a platform feature", body: "AgentCore Memory adds episodic memory and fine-grained, tenant-partitioned access. Retention and privacy rules now belong in the design review." },
  { title: "Open weights reached trillion scale", body: "Kimi K3.1 Pro leads open models. Amazon Ergo (Dec 1, 2026) is an open-weight model aimed at software engineering and agentic work, also served on Bedrock." },
  { title: "Restricted-access variants for dual-use work", body: "Claude Mythos, GPT-6 Cyber and GPT-Rosalind are offered only to vetted or approved organizations." },
  { title: "Agent success rates rose sharply", body: "Stanford's 2026 AI Index reports agent success on real-world tasks rising from 20% (2025) to 77.3% (single source). Treat it as direction, not a target for your use case." },
  { title: "Long-running, durable agents", body: "Agents now run for hours or wait days for a human, so they checkpoint and resume: LangGraph 1.2 strict resume, Google ADK 2.0 Workflow Runtime, A2A input-required and auth-required task states, Claude Managed Agents for long-running tasks. The design question moves from 'which model' to 'where is run state stored, and under which BAA'.", isNew: true },
  { title: "Agent governance and shadow-agent discovery", body: "Enterprises now inventory and govern agents like any other workload: AWS Continuum for agents (gated preview) discovers agents in an AWS estate; Microsoft Agent 365 adds agent governance and cost management (cost management in preview). The OWASP Top 10 for Agentic Applications (2026) ranks ASI01 Agent Goal Hijack (indirect prompt injection through email, documents and tickets) first. Model hardening alone does not stop it: least-privilege tools, policy outside the model and human approval for high-risk actions do.", isNew: true },
];

const healthPlanImplications = [
  { title: "CMS-0057-F APIs due 2027-01-01", body: "Medicare Advantage, Medicaid, CHIP and QHP issuers must run FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs. These are machine-readable interfaces an agent can call, so prior authorization and data-exchange agents get a standard integration point." },
  { title: "CMS WISeR model (2026 to 2031)", body: "A voluntary CMMI model testing technology-assisted prior authorization, including AI, in Original Medicare from 2026-01-01 to 2031-12-31 in six states. Expect scrutiny of how AI recommendations are reviewed and appealed." },
  { title: "Agent writes need policy plus clinician review", body: "Any agent that writes to claims or UM systems needs a policy engine outside the model and clinician review of adverse decisions. California SB 1120 (effective 2025-01-01) requires that medical-necessity denials, delays or modifications be made by a licensed physician or qualified clinician; AI may not supplant that judgment." },
];

const edgeDeployment = {
  fundamentals: [
    { name: "On-Device Inference", desc: "Small open models now run on the device: Gemma 4 E2B and E4B (Apache 2.0) run in about 5 GB RAM at 4-bit", benefit: "No network round trip, data stays local" }
  ],
  design: [
    { name: "Tiered Inference", desc: "Small model on the device or in your VPC for routine requests; escalate hard or high-stakes requests to a frontier model in the cloud", tradeoff: "Latency and cost vs. capability" }
  ]
};

const contextEngineering = {
  windowStrategies: [
    { name: "Sliding Window", desc: "Keep most recent N tokens, drop oldest", useCase: "Long conversations" },
    { name: "Summary Compression", desc: "Periodically summarize and compress old context", useCase: "Extended sessions" },
    { name: "Hierarchical Chunking", desc: "Organize context by importance and recency", useCase: "Complex documents" },
    { name: "Retrieval Augmentation", desc: "Store context externally, retrieve as needed", useCase: "Large knowledge bases" }
  ],
  pruning: [
    { technique: "Compaction", desc: "Summarize older turns when context grows; keep decisions, open tasks and key facts", efficiency: "Cuts tokens per turn" },
    { technique: "Prompt Caching", desc: "Put the stable prefix first; cache reads cost 2.5-10% of input price on current Claude models", efficiency: "Cuts input cost" },
    { technique: "Tool-Result Trimming", desc: "Return only the fields the next step needs, not whole API payloads", efficiency: "Cuts noise and cost" }
  ],
  hierarchical: [
    { level: "System", desc: "Persistent instructions and persona", priority: "Always retained" },
    { level: "Session", desc: "Current conversation goals and state", priority: "High retention" },
    { level: "Working", desc: "Active task context and intermediate results", priority: "Medium retention" },
    { level: "Reference", desc: "Supporting documents and examples", priority: "Retrieved on demand" }
  ]
};

export default function EmergingTrends() {
  return (
    <PageLayout>
      <ContentPage
        title="Emerging Trends in Agentic AI"
        subtitle="What changed for agents in 2026, and which older ideas still matter for a build decision."
        badge="Chapter 19"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced" },
          { label: "Emerging Trends", href: "/advanced/trends" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Trends refreshed to December 6, 2026.</span>
        </div>
        <TLDRBox points={[
          "2026 shifts: effort-controlled reasoning, 1M context, computer use past the human baseline, coding agents as the lead use case",
          "Multi-modal: vision in every flagship (Claude Opus 5.5, GPT-6.2 Sol, Gemini 4); dedicated real-time voice models from every major lab",
          "Edge: small open models (Gemma 4 E2B/E4B) run on-device in about 5 GB RAM at 4-bit",
          "Context engineering: compaction, prompt caching (cache reads 2.5-10% of input price on current Claude models) and tool-result trimming",
          "Protocols: MCP (tools, spec 2026-07-28) and A2A 1.0 (agent-to-agent), both under the Agentic AI Foundation"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
            What Changed for Agents in 2026 <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {agentTrends2026.map((t) => (
              <Card key={t.title} className="border-emerald-500/30">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-sm mb-1 flex flex-wrap items-center gap-2">
                    {t.title} {"isNew" in t && t.isNew ? <NewBadge /> : null}
                  </h3>
                  <p className="text-sm text-muted-foreground">{t.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="border-blue-500/30 bg-blue-500/5 mt-4" data-testid="card-health-plan-implications">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <HeartPulse className="w-5 h-5 text-blue-400" />
                What this means for health plans <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {healthPlanImplications.map((h) => (
                  <div key={h.title}>
                    <p className="font-semibold text-sm mb-1">{h.title}</p>
                    <p className="text-sm text-muted-foreground">{h.body}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Sources: CMS-0057-F fact sheet (2024-01-17) and Federal Register (2024-02-08); CMS WISeR model coverage (DLA Piper, 2026-01); SB 1120 press release, sd13.senate.ca.gov.
              </p>
            </CardContent>
          </Card>
          <p className="text-sm text-muted-foreground mt-4">
            This page is the forward-looking view. For framework, platform and protocol status tables, see{" "}
            <Link href="/agentic/whats-new" className="text-primary underline">Agentic AI: What's New</Link>.
          </p>
        </section>

        <Tabs defaultValue="multimodal" className="mb-12">
          <div className="space-y-2 mb-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="multimodal" data-testid="tab-multimodal">Multi-Modal</TabsTrigger>
              <TabsTrigger value="learning" data-testid="tab-learning">Learning</TabsTrigger>
              <TabsTrigger value="scale" data-testid="tab-scale">Scale</TabsTrigger>
            </TabsList>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="protocols" data-testid="tab-protocols">Protocols</TabsTrigger>
              <TabsTrigger value="edge" data-testid="tab-edge">Edge Deployment</TabsTrigger>
              <TabsTrigger value="context" data-testid="tab-context">Context Engineering</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="multimodal" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Eye className="w-6 h-6 text-purple-400" />
                Multi-Modal Agents <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                Every 2026 flagship takes image input; real-time voice is a separate model class from each major lab.
              </p>
              
              <div className="grid gap-6 md:grid-cols-3">
                {multiModalCapabilities.map((mod) => (
                  <Card key={mod.modality} className="border-border/50" data-testid={`card-modality-${mod.modality.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {mod.modality === "Vision" && <Eye className="w-5 h-5 text-purple-400" />}
                        {mod.modality === "Audio" && <Mic className="w-5 h-5 text-cyan-400" />}
                        {mod.modality === "Video" && <Video className="w-5 h-5 text-green-400" />}
                        {mod.modality}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-semibold mb-1">Capabilities</h4>
                          <div className="flex flex-wrap gap-1">
                            {mod.capabilities.map((c) => (
                              <Badge key={c} variant="outline" className="text-xs">{c}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold mb-1">Key Models</h4>
                          <p className="text-xs text-muted-foreground">{mod.models.join(", ")}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold mb-1">Use Cases</h4>
                          <p className="text-xs text-cyan-400">{mod.useCases}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Layers className="w-5 h-5 text-purple-400" />
                    Cross-Modal Reasoning
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Most payer value is in document understanding: faxes, PDFs and scanned records with tables and handwriting.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <p className="font-semibold text-sm">Video + Text</p>
                      <p className="text-xs text-muted-foreground">Analyze video content with text queries</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <p className="font-semibold text-sm">Audio + Vision</p>
                      <p className="text-xs text-muted-foreground">Meeting analysis with slides + speech</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <p className="font-semibold text-sm">Document Understanding</p>
                      <p className="text-xs text-muted-foreground">Charts, tables, images in documents</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="learning" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Brain className="w-6 h-6 text-green-400" />
                Autonomous Learning
              </h2>
              <p className="text-muted-foreground">
                <NewBadge kind="updated" className="mr-2" />Agents do not learn between runs unless memory is designed in. Treat every "self-improving" claim as a hypothesis to measure on your golden set.
              </p>

            </section>
          </TabsContent>
          
          <TabsContent value="scale" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Network className="w-6 h-6 text-cyan-400" />
                Scaling Agent Systems <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                Each agent re-reads its own context, so multi-agent runs multiply tokens. Add agents only when one agent with good tools fails your golden set.
              </p>
              
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                {scalePatterns.map((pattern) => (
                  <Card key={pattern.scale} className="border-border/50" data-testid={`card-scale-${pattern.scale.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{pattern.scale}</CardTitle>
                        <Badge variant="outline" className="text-cyan-400">{pattern.agents}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs font-semibold">Coordination</p>
                          <p className="text-sm text-muted-foreground">{pattern.coordination}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold">Challenges</p>
                          <p className="text-sm text-orange-400">{pattern.challenges}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                    <Users className="w-5 h-5 text-cyan-400" />
                    Multi-Agent Risks to Test For <NewBadge kind="updated" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><strong className="text-foreground">Feedback loops:</strong> agents calling each other without end. Set hop limits and per-task spend caps.</li>
                    <li><strong className="text-foreground">Goal drift and hijack:</strong> an injected instruction in one agent's input propagates to others (OWASP ASI01). Enforce policy at each tool call, not once at the entry point.</li>
                    <li><strong className="text-foreground">Conflicting writes:</strong> two agents updating the same record. Give each system of record one owning agent or a workflow lock.</li>
                  </ul>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="protocols" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Globe className="w-6 h-6 text-purple-400" />
                Standardized Communication Protocols <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                By late 2026 the protocol question has largely settled: MCP for tools, A2A for agent-to-agent calls, both governed by the Linux Foundation's Agentic AI Foundation.
              </p>
              
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                {communicationProtocols.map((proto) => (
                  <Card key={proto.protocol} className="border-border/50" data-testid={`card-protocol-${proto.protocol.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{proto.protocol}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs font-semibold">Focus</p>
                          <p className="text-sm text-muted-foreground">{proto.focus}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold">Adopters</p>
                          <p className="text-sm text-cyan-400">{proto.adopters}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-purple-500/30 bg-purple-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Speculative: Agent Marketplaces</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Unified marketplaces where agents from different vendors discover and collaborate through standardized protocols.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <Zap className="w-6 h-6 mx-auto text-purple-400 mb-2" />
                      <p className="font-semibold text-sm">Dynamic Discovery</p>
                      <p className="text-xs text-muted-foreground">Agents find and negotiate collaboration</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <Network className="w-6 h-6 mx-auto text-purple-400 mb-2" />
                      <p className="font-semibold text-sm">Cross-Vendor</p>
                      <p className="text-xs text-muted-foreground">LangGraph, Microsoft Agent Framework and CrewAI agents collaborate over A2A</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <Globe className="w-6 h-6 mx-auto text-purple-400 mb-2" />
                      <p className="font-semibold text-sm">Global Networks</p>
                      <p className="text-xs text-muted-foreground">Internet-scale agent ecosystems</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="edge" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Cpu className="w-6 h-6 text-orange-400" />
                Edge Deployment <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                Two facts matter for an agent build decision; the rest of edge AI rarely applies to payer workloads.
              </p>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-orange-400" />
                    Edge Fundamentals
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {edgeDeployment.fundamentals.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-edge-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-orange-400">{item.benefit}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Server className="w-5 h-5 text-cyan-400" />
                    Edge Design Patterns
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {edgeDeployment.design.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-edge-design-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-cyan-400">{item.tradeoff}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="context" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-400" />
                Context Engineering
              </h2>
              <p className="text-muted-foreground mb-6">
                With 1M-token windows, the constraint is cost per turn, not space. These levers decide what stays in context.
              </p>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-400" />
                    Context Window Strategies
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {contextEngineering.windowStrategies.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-context-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-blue-400">{item.useCase}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Scissors className="w-5 h-5 text-purple-400" />
                    Context Cost Levers <NewBadge kind="updated" />
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {contextEngineering.pruning.map((item) => (
                      <Card key={item.technique} className="border-border/50" data-testid={`card-pruning-${item.technique.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.technique}</CardTitle>
                            <Badge variant="outline" className="text-purple-400">{item.efficiency}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Filter className="w-5 h-5 text-blue-400" />
                      Hierarchical Context Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Organize context into layers with different retention policies for optimal token utilization.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {contextEngineering.hierarchical.map((item) => (
                        <div key={item.level} className="p-3 bg-muted/30 rounded-md">
                          <p className="font-semibold text-sm text-blue-400">{item.level}</p>
                          <p className="text-xs text-muted-foreground mb-2">{item.desc}</p>
                          <Badge variant="outline" className="text-xs">{item.priority}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
