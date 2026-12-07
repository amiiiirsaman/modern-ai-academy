import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { CheckCircle, XCircle, Eye, Code, Layout, Bot, Cloud, Zap, BarChart3, Globe, Server, Cpu, FileCode, Layers, PieChart, TrendingUp, Building2, Clock, DollarSign, Users } from "lucide-react";

// Helper function to generate consistent test IDs
const toTestId = (name: string) => name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '');

/** Cards rewritten in the December 2026 refresh (stale model and product names replaced). */
const UPDATED_CARDS = new Set(["Strands Agents", "LangGraph (LangChain)", "Microsoft Agent Framework", "Claude Agent SDK", "OpenAI Agents SDK", "Google ADK 2.x", "AWS CloudWatch + AgentCore Observability", "Multi-Model AI", "AWS Quick Sight (part of AWS Quick)", "Amazon Q Business", "Shared Kiro Crew"]);

const observabilityTools = [
  { 
    name: "LangFuse", 
    description: "Open-source observability platform specifically designed for LLM applications.",
    features: ["Trace visualization", "Prompt management", "Cost tracking", "Evaluations", "Dataset management"],
    pricing: "Open source + Cloud tier",
    bestFor: "Teams wanting open-source with optional managed hosting",
    awsIntegration: "Manual via API",
    considerations: "Requires self-hosting for full control"
  },
  { 
    name: "LangSmith", 
    description: "LangChain's native observability and debugging platform for LLM apps.",
    features: ["LangChain integration", "Trace debugging", "Prompt hub", "Testing", "Evaluations"],
    pricing: "Free tier + paid tiers",
    bestFor: "Teams already using LangChain",
    awsIntegration: "Via LangChain connector",
    considerations: "Tightly coupled with LangChain ecosystem"
  },
  { 
    name: "Arize Phoenix", 
    description: "Open-source ML observability with strong LLM tracing capabilities.",
    features: ["Trace visualization", "Span analysis", "Embeddings analysis", "Evals", "Export to S3"],
    pricing: "Open source",
    bestFor: "Teams with existing ML observability needs",
    awsIntegration: "S3 export, CloudWatch metrics",
    considerations: "Broader ML focus, not LLM-specific"
  },
  { 
    name: "Weights & Biases", 
    description: "MLOps platform with comprehensive experiment tracking and LLM monitoring.",
    features: ["Experiment tracking", "Model registry", "LLM tracing", "Prompts", "Sweeps"],
    pricing: "Per-seat tiers; verify current list price",
    bestFor: "ML teams needing end-to-end MLOps",
    awsIntegration: "SageMaker integration, S3 artifacts",
    considerations: "Full MLOps platform, may be overkill for LLM-only"
  },
  { 
    name: "Datadog LLM Observability", 
    description: "Enterprise observability with dedicated LLM monitoring features.",
    features: ["APM integration", "LLM traces", "Cost tracking", "Error analysis", "Dashboards"],
    pricing: "Per-host plus LLM add-on; verify current list price",
    bestFor: "Enterprise teams already using Datadog",
    awsIntegration: "Native AWS integration, CloudWatch sync",
    considerations: "Best when you're already in Datadog ecosystem"
  },
  { 
    name: "AWS CloudWatch + AgentCore Observability", 
    description: "AgentCore Observability: OpenTelemetry traces into CloudWatch; CloudWatch Observations (preview) adds agent views; fleet cost visibility for chargeback",
    features: ["Distributed tracing", "Metrics", "Logs", "Alarms", "Dashboards"],
    pricing: "Pay per use",
    bestFor: "AWS-native workloads and AgentCore deployments",
    awsIntegration: "Native with AgentCore (OpenTelemetry)",
    considerations: "Default for AWS-native agents; add an eval tool for quality signals"
  }
];

const agenticFrameworks = [
  {
    name: "Strands Agents",
    tagline: "AWS's open-source agent SDK",
    pros: ["AWS-native, deploys to AgentCore", "Python and TypeScript SDKs", "Swarm, Graph, agents-as-tools, A2A"],
    cons: ["Newer ecosystem", "Fewer community examples"],
    learningCurve: "Low",
    productionReady: true,
    awsNative: true
  },
  {
    name: "LangGraph (LangChain)",
    tagline: "Graph-based agent orchestration, 1.x (1.2 added per-call approvals and built-in MCP)",
    pros: ["Large ecosystem", "Explicit state and checkpoints", "Many integrations"],
    cons: ["More code for simple agents", "Graph concepts to learn"],
    learningCurve: "High",
    productionReady: true,
    awsNative: false
  },
  {
    name: "Microsoft Agent Framework",
    tagline: "1.0 GA about April 2026; successor to the legacy AutoGen and Semantic Kernel agents",
    pros: ["Workflows and multi-agent", "Python and .NET", "Entra/Foundry integration"],
    cons: ["Microsoft-centric"],
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "Claude Agent SDK",
    tagline: "Claude Code's agent loop as a library (Python, TypeScript)",
    pros: ["Built-in tools, MCP and sessions", "Subagents", "Permission modes and hooks"],
    cons: ["Single vendor"],
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "OpenAI Agents SDK",
    tagline: "April 2026 update added native sandboxing and a model harness; Responses API is the base",
    pros: ["Native sandboxing", "Handoffs and agents-as-tools", "Responses API"],
    cons: ["Single vendor"],
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "Google ADK 2.x",
    tagline: "2.0 GA for Python, Go and TypeScript; graph-based Workflow Runtime",
    pros: ["Graph workflows", "Python, Go and TypeScript", "Agent Runtime on Gemini Enterprise Agent Platform"],
    cons: ["Google Cloud-centric", "Java still on 1.x"],
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "CrewAI",
    tagline: "Role-based multi-agent orchestration",
    pros: ["Intuitive role-based design", "Good for team workflows", "Clean abstractions"],
    cons: ["Less flexible", "Smaller community"],
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "Haystack",
    tagline: "Pipeline framework for LLM and RAG apps",
    pros: ["Document-focused", "Pipeline architecture", "Good for RAG"],
    cons: ["NLP-focused origins", "Fewer agent-specific features"],
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "LlamaIndex",
    tagline: "Data framework for LLM applications",
    pros: ["Strong for RAG", "Data connectors", "Query engines"],
    cons: ["RAG-focused, less general", "Complex for simple tasks"],
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "Pydantic AI",
    tagline: "Type-safe agent framework from the Pydantic team",
    pros: ["Type-safe", "Validation built-in", "Clean Python API"],
    cons: ["Newer framework", "Smaller community"],
    learningCurve: "Low",
    productionReady: true,
    awsNative: false
  }
];

const frontendTools = [
  {
    name: "Streamlit",
    description: "Python framework for building data apps quickly with minimal frontend code.",
    pros: ["Rapid prototyping", "Python-native", "Built-in widgets", "No JS required", "Hot reload"],
    cons: ["Limited customization", "Performance at scale", "State management quirks", "Not ideal for complex UIs"],
    bestFor: "Data scientists building internal tools and demos",
    deployment: "Streamlit Cloud, Heroku, AWS (EC2, ECS)",
    awsIntegration: "Manual deployment required"
  },
  {
    name: "Gradio",
    description: "Python library for building ML demos with automatic UI generation.",
    pros: ["ML-focused components", "Hugging Face integration", "Easy sharing", "API generation"],
    cons: ["Limited to ML use cases", "Less customizable than Streamlit", "Scaling challenges"],
    bestFor: "ML model demos and Hugging Face integrations",
    deployment: "Hugging Face Spaces, AWS",
    awsIntegration: "Manual deployment required"
  },
  {
    name: "Flask/FastAPI",
    description: "Python web frameworks for building custom APIs and UIs.",
    pros: ["Full control", "Production-ready", "Async support (FastAPI)", "OpenAPI docs"],
    cons: ["Requires frontend knowledge", "More code to write", "HTML/CSS/JS needed for UI"],
    bestFor: "Production APIs and custom web applications",
    deployment: "AWS Lambda, ECS, EC2, App Runner",
    awsIntegration: "Excellent with API Gateway, Lambda"
  },
  {
    name: "React + Vite",
    description: "Modern JavaScript stack for building production web applications.",
    pros: ["Full customization", "Massive ecosystem", "Best performance", "Component reuse"],
    cons: ["Requires JS expertise", "Separate frontend/backend", "More setup required"],
    bestFor: "Production applications with rich user experiences",
    deployment: "S3 + CloudFront, Amplify, Vercel",
    awsIntegration: "Excellent with Amplify, CloudFront, S3"
  },
  {
    name: "Heroku",
    description: "Platform-as-a-Service for deploying apps without infrastructure management.",
    pros: ["Zero DevOps", "Git-based deploys", "Add-ons marketplace", "Easy scaling"],
    cons: ["Higher cost at scale", "Limited customization", "No free tier; dyno costs rise at scale", "Not AWS-native"],
    bestFor: "Startups and small teams wanting managed infrastructure",
    deployment: "Heroku Platform",
    awsIntegration: "Not AWS-native, requires manual data sync"
  },
  {
    name: "Vercel",
    description: "Frontend cloud platform optimized for Next.js and modern web apps.",
    pros: ["Edge functions", "Instant deployments", "Great DX", "Preview deployments"],
    cons: ["Next.js-focused", "Serverless limits", "Can be expensive at scale"],
    bestFor: "Frontend teams building with Next.js or React",
    deployment: "Vercel Edge Network",
    awsIntegration: "Can connect to AWS services via API"
  },
  {
    name: "Netlify",
    description: "JAMstack platform for deploying static sites and serverless functions.",
    pros: ["Easy static hosting", "Forms and auth built-in", "Great free tier", "Deploy previews"],
    cons: ["Limited server-side features", "Function execution limits", "Not ideal for complex backends"],
    bestFor: "Static sites and JAMstack applications",
    deployment: "Netlify CDN",
    awsIntegration: "Can integrate with AWS Lambda via API"
  },
  {
    name: "AWS Amplify",
    description: "Full-stack development platform with hosting, auth, and backend services.",
    pros: ["AWS-native", "Full-stack support", "Built-in auth (Cognito)", "CI/CD included"],
    cons: ["AWS lock-in", "Complex configuration", "Learning curve"],
    bestFor: "AWS-native full-stack applications",
    deployment: "AWS Amplify Hosting",
    awsIntegration: "Native - Cognito, AppSync, Lambda, DynamoDB"
  }
];

const kiroFeatures = [
  { name: "Spec-Driven Development", description: "Converts natural language prompts into detailed specifications with EARS notation and acceptance criteria" },
  { name: "Agentic AI Agents", description: "Autonomous agents that persist beyond sessions, working across multiple repositories and tools" },
  { name: "Agent Hooks", description: "Event-triggered automation for documentation, testing, and code optimization" },
  { name: "Kiro CLI", description: "Terminal-based agent access for building features and analyzing errors" },
  { name: "Property-Based Testing", description: "Automatically tests code against specifications" },
  { name: "Kiro Powers", description: "Domain-specific expertise from Datadog, Netlify, Postman, Supabase, and more" },
  { name: "MCP Support", description: "Model Context Protocol for connecting specialized tools and documentation" },
  { name: "Multi-Model AI", description: "Anthropic Claude models in frontier and fast tiers (see the Kiro docs for the current list)" },
  { name: "Shared Kiro Crew", description: "Team-shared agent workspace with shared memory, skills and schedules (re:Invent 2026)" },
];

const biTools = [
  {
    name: "AWS Quick Sight (part of AWS Quick)",
    tagline: "AWS-native BI inside the AWS Quick workspace (renamed from Amazon QuickSight, a legacy name)",
    aiFeatures: ["Natural language Q&A", "Executive summaries", "Data stories", "Scenario analysis", "Dashboard authoring with NL"],
    pricing: "See AWS Quick pricing (bundled license, Nov 2026)",
    pros: ["AWS-native integration", "Pay-per-session option", "SPICE in-memory engine", "Embedded analytics"],
    cons: ["Smaller visualization library than competitors", "Learning curve for advanced features", "AWS ecosystem lock-in"],
    bestFor: "AWS-native organizations wanting integrated BI"
  },
  {
    name: "Tableau",
    tagline: "Industry-leading data visualization",
    aiFeatures: ["Tableau Agent (Einstein)", "Natural language queries", "Anomaly detection", "Tableau Pulse insights", "Calculation assistant"],
    pricing: "Per-role seat tiers; list price, verify on vendor site",
    pros: ["Best-in-class visualizations", "Strong data prep", "Large community", "Einstein Trust Layer"],
    cons: ["High cost per user", "AI requires Tableau+ tier", "Salesforce ecosystem focus"],
    bestFor: "Data-driven organizations needing advanced visualizations"
  },
  {
    name: "Power BI",
    tagline: "Microsoft's enterprise BI platform",
    aiFeatures: ["Copilot integration", "DAX generation", "Smart narratives", "Q&A natural language", "Report generation"],
    pricing: "Per-user and capacity tiers; Copilot extra; list price, verify on vendor site",
    pros: ["Microsoft 365 integration", "Lower entry cost", "Strong Excel connection", "Copilot ecosystem"],
    cons: ["Premium required for Copilot", "Can be expensive at scale", "Complex licensing"],
    bestFor: "Microsoft-centric organizations"
  },
  {
    name: "Amazon Q Business",
    tagline: "Enterprise AI assistant (reported in maintenance, no new customers; confirm with AWS)",
    aiFeatures: ["40+ data connectors", "Enterprise search", "Document Q&A", "Task automation", "Secure data access"],
    pricing: "Existing customers only",
    pros: ["Existing deployments keep running", "On the HIPAA eligible list"],
    cons: ["Maintenance: no new customers after 2026-07-30 (secondary source)", "Do not start new builds"],
    bestFor: "Existing estates only; new work goes to AWS Quick or Bedrock Managed Knowledge Base"
  },
  {
    name: "Microsoft Copilot",
    tagline: "AI assistant across Microsoft 365",
    aiFeatures: ["Excel analysis", "PowerPoint generation", "Word document creation", "Outlook summarization", "Cross-app intelligence"],
    pricing: "Per-user add-on to Microsoft 365; list price, verify on vendor site",
    pros: ["Deep Office integration", "Familiar interface", "Cross-application context", "Enterprise security"],
    cons: ["Microsoft ecosystem only", "Additional cost on top of M365", "Variable quality by app"],
    bestFor: "Organizations fully committed to Microsoft 365"
  }
];

const enterprisePlatforms = [
  {
    name: "AWS Bedrock + AgentCore",
    category: "Cloud Native",
    description: "Multi-provider model catalog plus AgentCore (Runtime, Gateway, Identity, Policy, Memory, Evaluations, Observability). AgentCore is on the AWS HIPAA list.",
    strengths: ["Policy outside the model (AgentCore Policy, Cedar)", "Broad model catalog", "Serverless scaling"],
    limitations: ["Bedrock Agents Classic is in maintenance: start new builds on AgentCore", "Learning curve for non-AWS teams"]
  },
  {
    name: "Microsoft Foundry (Foundry Agent Service) + Copilot Studio",
    category: "Cloud Native",
    description: "Microsoft's model and agent platform (OpenAI models first-party) with Copilot Studio for low-code agents.",
    strengths: ["Entra Agent ID for agent identities", "Microsoft 365 and Purview integration", "Low-code builder"],
    limitations: ["Foundry Agent Service HIPAA scope: confirm in the Service Trust Portal", "Microsoft ecosystem focus"]
  },
  {
    name: "Google Gemini Enterprise Agent Platform",
    category: "Cloud Native",
    description: "Google's agent platform (formerly Vertex AI) with ADK, Agent Runtime, and Agent Identity, Registry and Gateway.",
    strengths: ["ADK 2.0 graph workflows", "BigQuery integration", "Agent registry and gateway"],
    limitations: ["Pre-GA features excluded from PHI use", "Runtime naming in flux (Agent Engine vs Agent Runtime)"]
  },
  {
    name: "Databricks Agent Bricks",
    category: "Data Platform",
    description: "Agent building on the lakehouse with Model Serving and Unity Catalog governance, next to the claims data many plans already keep there.",
    strengths: ["Unity Catalog governance", "AI Functions (ai_extract, ai_classify) are HIPAA eligible", "Agents run next to the data"],
    limitations: ["HIPAA scope of the full agent platform not confirmed", "Compliance security profile required on PHI workspaces"]
  },
  {
    name: "UiPath AI Platform",
    category: "RPA/Automation",
    description: "Enterprise automation platform with AI-powered process discovery and document processing.",
    strengths: ["Process Mining", "IDP (document processing)", "Large connector library", "Orchestrator control"],
    limitations: ["High cost", "Steep learning curve", "RPA-focused"]
  },
  {
    name: "Pega Platform",
    category: "Enterprise BPM",
    description: "Enterprise case management platform with AI-powered decisioning and workflow automation.",
    strengths: ["Case management", "Decision automation", "Industry solutions", "Enterprise governance"],
    limitations: ["Highest cost", "Longest learning curve", "Complex implementation"]
  },
  {
    name: "Salesforce Agentforce",
    category: "CRM Platform",
    description: "Salesforce's AI agent platform for customer service, sales, and marketing automation.",
    strengths: ["CRM integration", "Pre-built agents (Sales/Service/Marketing)", "Data Cloud", "Einstein AI"],
    limitations: ["Salesforce ecosystem only", "Per-conversation pricing", "Limited customization"]
  },
  {
    name: "n8n",
    category: "Workflow Automation",
    description: "Open-source workflow automation platform with native AI agent nodes and a self-hosting option.",
    strengths: ["Open source option", "Low cost", "Visual workflow builder", "Self-hosting"],
    limitations: ["Enterprise features limited", "Governance and audit are yours to build"]
  }
];


const StatusIcon = ({ value }: { value: boolean | string }) => {
  if (typeof value === "boolean") {
    return value ? 
      <CheckCircle className="w-5 h-5 text-green-400" /> : 
      <XCircle className="w-5 h-5 text-red-400" />;
  }
  return null;
};

export default function ToolsComparison() {
  return (
    <PageLayout>
      <ContentPage
        title="Tools Comparison Guide"
        subtitle="Compare observability platforms, agentic frameworks, frontend tools, and BI solutions for building AI applications."
        badge="Decision Guide"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/tools-comparison" },
          { label: "Tools Comparison", href: "/tools-comparison" },
        ]}
      >
        <TLDRBox points={[
          "For AWS production: Strands + AgentCore + CloudWatch (AgentCore Observability)",
          "For prototyping: Streamlit or Gradio get you moving fast, LangGraph if you need explicit control",
          "For observability: AWS native tools for production, LangFuse for open-source flexibility",
          "For AI development: every major AI IDE now runs agents; Kiro's difference is spec-driven work with an audit trail",
          "For BI: AWS Quick for AWS-native, Power BI for Microsoft, Tableau for visualization depth; avoid new Amazon Q Business builds"
        ]} />

        <Tabs defaultValue="observability" className="mb-8">
          <TabsList className="mb-6 flex-wrap">
            <TabsTrigger value="observability" className="gap-2" data-testid="tab-observability">
              <Eye className="w-4 h-4" />
              Observability
            </TabsTrigger>
            <TabsTrigger value="agentic" className="gap-2" data-testid="tab-agentic">
              <Bot className="w-4 h-4" />
              Agentic Frameworks
            </TabsTrigger>
            <TabsTrigger value="frontend" className="gap-2" data-testid="tab-frontend">
              <Layout className="w-4 h-4" />
              Frontend Tools
            </TabsTrigger>
            <TabsTrigger value="kiro" className="gap-2" data-testid="tab-kiro">
              <FileCode className="w-4 h-4" />
              Kiro IDE
            </TabsTrigger>
            <TabsTrigger value="bi" className="gap-2" data-testid="tab-bi">
              <BarChart3 className="w-4 h-4" />
              BI Tools
            </TabsTrigger>
            <TabsTrigger value="enterprise" className="gap-2" data-testid="tab-enterprise">
              <Building2 className="w-4 h-4" />
              Enterprise Platforms
            </TabsTrigger>
          </TabsList>

          <TabsContent value="observability">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Observability Platform Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Observability is critical for production AI agents. Compare platforms for tracing, debugging, and monitoring LLM applications.
              </p>

              <Card className="border-emerald-500/30 bg-emerald-500/5 mb-6">
                <CardContent className="pt-4 pb-4">
                  <p className="text-sm text-muted-foreground"><strong className="text-emerald-300">For payer clients:</strong> traces hold prompts, retrieved documents and tool results, so treat them as PHI. Keep them in a store covered by the client&apos;s BAA (CloudWatch is on the AWS HIPAA list), match retention to the client&apos;s record policy, and redact member identifiers before anything reaches a SaaS tracer without a BAA. <NewBadge /></p>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                {observabilityTools.map((tool) => (
                  <Card key={tool.name} className="border-border/50" data-testid={`card-tool-${toTestId(tool.name)}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Eye className="w-5 h-5 text-purple-400" />
                          {tool.name}
                        </CardTitle>
                        <Badge variant="outline">{tool.pricing}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-1">Key Features</h4>
                          <div className="flex flex-wrap gap-1">
                            {tool.features.map((feature) => (
                              <Badge key={feature} variant="secondary" className="text-xs">{feature}</Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-1">Best For</h4>
                          <p className="text-sm">{tool.bestFor}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-1">AWS Integration</h4>
                          <p className="text-sm">{tool.awsIntegration}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-green-500/30 bg-green-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Cloud className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-green-300 mb-1">AWS Recommendation <NewBadge kind="updated" /></h4>
                      <p className="text-sm text-muted-foreground">
                        AgentCore Observability emits OpenTelemetry traces to CloudWatch (GenAI observability); add an evaluation tool for quality signals. 
                        Use LangFuse for development and debugging if you need more detailed LLM-specific traces.
                        For enterprise teams already using Datadog, their LLM Observability add-on integrates well with existing APM.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-foreground">Best Practice Tips</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Define Clear Metrics Early</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Track actionable KPIs, not everything. Focus on response quality (accuracy, hallucination rate), 
                      latency (p50, p95, p99), token usage and cost per query, and retrieval relevance for RAG systems.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Adopt OpenTelemetry Standards <NewBadge kind="updated" /></h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Use the GenAI semantic conventions: gen_ai.provider.name, gen_ai.request.model, gen_ai.usage.input_tokens and
                      gen_ai.usage.output_tokens, with agent spans invoke_agent and execute_tool. The conventions are still in
                      Development status, not Stable, so pin the version your tools emit. Nest spans for tool calls, retrieval and generation.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Implement Layered Guardrails</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Map controls to the OWASP Top 10 for LLMs and, for agents, the OWASP Top 10 for Agentic Applications (2026), led by ASI01 goal hijack. 
                      Use confidence thresholds with fallbacks instead of binary blocking to prevent alert fatigue.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Log Smart, Not Everything</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Log prompt_template_version, pinned model ID, effort level, token counts, and cost. 
                      Avoid logging full raw documents - use hashes/snippets and store payloads in secure object storage. Enforce TTL for compaction.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="agentic">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Agentic Framework Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Choose the right framework based on your team's expertise, production requirements, and AWS integration needs.
              </p>

              <Card className="border-emerald-500/30 bg-emerald-500/5 mb-6">
                <CardContent className="pt-4 pb-4">
                  <p className="text-sm text-muted-foreground"><strong className="text-emerald-300">For payer clients:</strong> framework choice follows the client&apos;s cloud (Strands + AgentCore on AWS, Microsoft Agent Framework + Foundry on Azure, ADK on GCP). Use MCP for tools so connectors move between clients, and run PHI only on HIPAA-eligible runtimes. <NewBadge /></p>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {agenticFrameworks.map((framework) => (
                  <Card key={framework.name} className="border-border/50" data-testid={`card-framework-${toTestId(framework.name)}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Bot className="w-5 h-5 text-blue-400" />
                          {framework.name}
                          {UPDATED_CARDS.has(framework.name) && <NewBadge kind="updated" />}
                        </CardTitle>
                      </div>
                      <div className="flex gap-2 flex-wrap mt-1">
                        {framework.awsNative && <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">AWS Native</Badge>}
                        {framework.productionReady && <Badge className="bg-green-500/20 text-green-300 border-green-500/30">Production Ready</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{framework.tagline}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 mb-4">
                        <div className="text-sm">
                          <span className="text-muted-foreground">Learning Curve:</span>
                          <span className={`ml-2 font-medium ${
                            framework.learningCurve === "Low" ? "text-green-400" :
                            framework.learningCurve === "Medium" ? "text-yellow-400" : "text-red-400"
                          }`}>{framework.learningCurve}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-medium text-green-400 uppercase mb-2">Pros</h4>
                          <ul className="text-sm space-y-1">
                            {framework.pros.slice(0, 3).map((pro) => (
                              <li key={pro} className="flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                                <span className="text-muted-foreground text-xs">{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium text-red-400 uppercase mb-2">Cons</h4>
                          <ul className="text-sm space-y-1">
                            {framework.cons.slice(0, 2).map((con) => (
                              <li key={con} className="flex items-center gap-2">
                                <XCircle className="w-3 h-3 text-red-400 flex-shrink-0" />
                                <span className="text-muted-foreground text-xs">{con}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">Legacy: AutoGen (archived, reported 2026-11-20) and Semantic Kernel agents (fixes only) are superseded by Microsoft Agent Framework.</p>

              <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Zap className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-purple-300 mb-1">When to Choose Strands</h4>
                      <p className="text-sm text-muted-foreground">
                        If you build on AWS and deploy to AgentCore, Strands is the shortest path. If you are committed to one model vendor,
                        that vendor's SDK (Claude Agent SDK, OpenAI Agents SDK, Google ADK) may fit better. For RAG-heavy applications,
                        LlamaIndex can handle indexing.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-foreground">Best Practice Tips</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-blue-300 mb-2">Start Simple, Add Complexity When Needed</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Begin with direct LLM API calls before frameworks - many patterns need just a few lines of code.
                      Use workflows (predefined code paths) for predictable tasks; agents (dynamic decision-making) for flexibility.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-blue-300 mb-2">Implement Human-in-the-Loop</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Switch easily between fully autonomous and supervised systems. Allow human input during specific steps for critical decisions.
                      Implement clear approval gates for high-stakes actions.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-blue-300 mb-2">Define Agent Governance</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Define agent autonomy levels and decision boundaries. Implement behavior monitoring and audit mechanisms.
                      Prevent agent sprawl through formal deployment policies.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-blue-300 mb-2">Optimize for Cost and Speed <NewBadge kind="updated" /></h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Use structured outputs or strict tool use (GA on Claude API, Bedrock, Google Cloud, Foundry), route sub-tasks to
                      small-tier models, cache the stable prompt prefix (cache reads 2.5-10% of input price), and measure cost per successful task.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="frontend">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Frontend & Deployment Tool Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Choose the right frontend approach and deployment platform based on your team's skills, timeline, and production requirements.
              </p>

              <Card className="border-emerald-500/30 bg-emerald-500/5 mb-6">
                <CardContent className="pt-4 pb-4">
                  <p className="text-sm text-muted-foreground"><strong className="text-emerald-300">For payer clients:</strong> Python UI kits are fine for internal pilots inside the client&apos;s cloud account. Anything members or providers use needs a production stack, SSO and an accessibility review, and any host that touches PHI must be under a BAA. <NewBadge /></p>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                {frontendTools.map((tool) => (
                  <Card key={tool.name} className="border-border/50" data-testid={`card-frontend-${toTestId(tool.name)}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Layout className="w-5 h-5 text-cyan-400" />
                        {tool.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="text-xs font-medium text-green-400 uppercase mb-2">Pros</h4>
                          <ul className="text-sm space-y-1">
                            {tool.pros.slice(0, 3).map((pro) => (
                              <li key={pro} className="flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                                <span className="text-muted-foreground text-xs">{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium text-red-400 uppercase mb-2">Cons</h4>
                          <ul className="text-sm space-y-1">
                            {tool.cons.slice(0, 3).map((con) => (
                              <li key={con} className="flex items-center gap-2">
                                <XCircle className="w-3 h-3 text-red-400 flex-shrink-0" />
                                <span className="text-muted-foreground text-xs">{con}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Best For:</span>
                          <span className="ml-2 text-xs">{tool.bestFor}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">AWS:</span>
                          <span className="ml-2 text-xs">{tool.awsIntegration}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Globe className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-cyan-300 mb-1">Choosing the Right Tool</h4>
                      <p className="text-sm text-muted-foreground">
                        For rapid AI prototyping, start with Streamlit or Gradio. For production applications with rich UX,
                        React + Vite or Flask/FastAPI with a frontend gives you full control. For AWS-native full-stack apps,
                        AWS Amplify provides the most integrated experience with built-in auth, APIs, and hosting.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-foreground">Best Practice Tips</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-cyan-300 mb-2">Enable Streaming Responses</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Token-by-token display dramatically improves UX. Use st.write_stream() for Streamlit, 
                      built-in ChatInterface for Gradio, and cl.Message with stream_token for Chainlit.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-cyan-300 mb-2">Manage Session State Properly</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Streamlit: Use st.session_state to persist chat history across reruns.
                      Gradio: ChatInterface auto-handles history. Chainlit: Built-in message history and streaming.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-cyan-300 mb-2">Quick Decision Tree</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Need multimedia widgets? Gradio. Building LangChain/RAG app? Chainlit. 
                      Need dashboards + data viz? Streamlit. Fastest demo (less than 10 lines)? Gradio.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-cyan-300 mb-2">Never Hardcode API Keys</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Use .streamlit/secrets.toml for Streamlit, environment variables for Gradio,
                      and proper secret management for production. Add rate limiting to prevent API abuse.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="kiro">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Kiro: AWS's Agentic AI IDE <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">
                Kiro is AWS's spec-driven agentic IDE and CLI. GA since November 2025 and HIPAA eligible (excludes Kiro Web); Shared Kiro Crew (re:Invent 2026) adds a team agent workspace. Enterprise subscriptions are billed through AWS.
              </p>

              <Card className="border-emerald-500/30 bg-emerald-500/5 mb-6">
                <CardContent className="pt-4 pb-4">
                  <p className="text-sm text-muted-foreground"><strong className="text-emerald-300">For payer clients:</strong> use the IDE or CLI (not Kiro Web) near PHI, keep client repos in supervised mode, and keep spec files as requirement-to-code evidence for audits. <NewBadge /></p>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-blue-500/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileCode className="w-5 h-5 text-purple-400" />
                      Key Innovation: Spec-Driven Development
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Kiro converts natural language into specifications (requirements in EARS notation, design, tasks) before writing code, so each change traces to a written requirement.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-sm">Complete traceability for compliance and audit</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-sm">Architecture and tech stack recommendations</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-sm">Implementation plans with sequenced tasks</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-yellow-500/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-orange-400" />
                      Measuring impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Amazon has published large internal productivity gains (Amazon-reported, illustrative; not independently verified). Measure your own: cycle time per story, escaped defects, and reviewer time per merged change, against a baseline team.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h3 className="text-xl font-bold mb-4">Core Features</h3>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 mb-8">
                {kiroFeatures.map((feature) => (
                  <Card key={feature.name} className="border-border/50">
                    <CardContent className="pt-4">
                      <h4 className="font-semibold text-sm mb-1">{feature.name}{UPDATED_CARDS.has(feature.name) && <> <NewBadge kind="updated" /></>}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <h3 className="text-xl font-bold mb-4">Pricing</h3>
              <Card className="border-border/50 mb-8">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground">Subscription tiers with usage limits; enterprise billing runs through AWS. Check kiro.dev for current tiers rather than relying on a copied price table.</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 bg-blue-500/5">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Cpu className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-1">Kiro vs Other AI IDEs</h4>
                      <p className="text-sm text-muted-foreground">
                        All major AI IDEs now run agents (Claude Code, OpenAI Codex, GitHub Copilot with MAI Code 2, Google Antigravity, Cursor). Kiro's difference is spec-driven work (requirements, design, tasks) that leaves an audit trail. Kiro is GA and HIPAA eligible (excludes Kiro Web); Shared Kiro Crew (re:Invent 2026) adds a team agent workspace.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-foreground">Best Practice Tips</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Start with Clear Requirements</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Write 4-6 lines describing your feature in natural language. Let Kiro expand them into detailed user stories with EARS notation 
                      (WHEN user does X THEN system SHALL do Y). Review and refine specs before any coding.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Use Steering Files and Hooks</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Steering documents automatically guide all AI interactions with project-specific best practices. 
                      Agent hooks automate repetitive tasks (run tests on save, add license headers, update docs).
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Break Down Complex Tasks</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Keep debugging and implementation tasks small and discrete. Maintain an issue-log.md file to track bugs with context 
                      (what happened, expected behavior, stack trace). Address issues one at a time.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Use Autopilot Strategically</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Autopilot mode implements tasks autonomously without approval prompts. Use for trusted, well-defined tasks. 
                      Avoid for critical security-sensitive code or exploratory work. Clear context (/clear) if AI gets confused.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="bi">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Business Intelligence & AI Analytics Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Compare AWS Quick Sight (formerly Amazon QuickSight, renamed) with other BI platforms and AI assistants. Vendor prices change often: treat any list price as "verify on the vendor site".
              </p>

              <Card className="border-emerald-500/30 bg-emerald-500/5 mb-6">
                <CardContent className="pt-4 pb-4">
                  <p className="text-sm text-muted-foreground"><strong className="text-emerald-300">For payer clients:</strong> natural-language Q&amp;A over claims dashboards needs row-level security that matches line-of-business and member access, and each answer should name the governed dataset it came from. <NewBadge /></p>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
                {biTools.map((tool) => (
                  <Card key={tool.name} className="border-border/50" data-testid={`card-bi-${toTestId(tool.name)}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <BarChart3 className="w-5 h-5 text-cyan-400" />
                          {tool.name}
                        </CardTitle>
                      </div>
                      <p className="text-sm text-muted-foreground">{tool.tagline}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-2">AI Features</h4>
                          <div className="flex flex-wrap gap-1">
                            {tool.aiFeatures.slice(0, 4).map((feature) => (
                              <Badge key={feature} variant="secondary" className="text-xs">{feature}</Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-1">Pricing</h4>
                          <p className="text-xs">{tool.pricing}</p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <h4 className="text-xs font-medium text-green-400 uppercase mb-1">Pros</h4>
                            <ul className="text-xs space-y-0.5">
                              {tool.pros.slice(0, 2).map((pro) => (
                                <li key={pro} className="flex items-start gap-1">
                                  <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0 mt-0.5" />
                                  <span className="text-muted-foreground">{pro}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-red-400 uppercase mb-1">Cons</h4>
                            <ul className="text-xs space-y-0.5">
                              {tool.cons.slice(0, 2).map((con) => (
                                <li key={con} className="flex items-start gap-1">
                                  <XCircle className="w-3 h-3 text-red-400 flex-shrink-0 mt-0.5" />
                                  <span className="text-muted-foreground">{con}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-1">Best For</h4>
                          <p className="text-xs text-muted-foreground">{tool.bestFor}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <h3 className="text-xl font-bold mb-4">Feature Comparison Matrix</h3>
              <Card className="border-border/50 overflow-x-auto mb-8">
                <CardContent className="pt-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 font-medium">Feature</th>
                        <th className="text-center py-2 px-3 font-medium">AWS Quick Sight</th>
                        <th className="text-center py-2 px-3 font-medium">Tableau</th>
                        <th className="text-center py-2 px-3 font-medium">Power BI</th>
                        <th className="text-center py-2 px-3 font-medium">Q Business (maintenance)</th>
                        <th className="text-center py-2 px-3 font-medium">MS Copilot</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-3">Natural Language Q&A</td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-3">Dashboard Authoring</td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-3">Scenario Analysis</td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-3">AWS Native</td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-3">Pay-Per-Session</td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-3">Embedded Analytics</td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3">Enterprise Search</td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><XCircle className="w-4 h-4 text-red-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                        <td className="py-3 px-3 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                      </tr>
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              <Card className="border-orange-500/30 bg-orange-500/5">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <PieChart className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-orange-300 mb-1">Choosing the Right BI Solution</h4>
                      <p className="text-sm text-muted-foreground">
                        <strong>AWS Quick</strong> for AI-assisted BI and documents on AWS.
                        <strong> Tableau</strong> for best-in-class visualizations and data exploration.
                        <strong> Power BI</strong> for Microsoft-centric organizations with existing Office 365 investments.
                        Avoid starting new builds on <strong>Amazon Q Business</strong>, which is reported in maintenance; use AWS Quick or Bedrock Managed Knowledge Base.
                        <strong> Microsoft Copilot</strong> for deep integration with Microsoft 365 apps.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-foreground">Best Practice Tips</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-cyan-300 mb-2">AWS Quick Sight: Use SPICE for Performance</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      SPICE (Super-fast, Parallel, In-memory Calculation Engine) is faster than direct queries and reduces database load. 
                      Move calculations to data prep stage to materialize in SPICE. Prefer incremental refresh over full refresh.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-cyan-300 mb-2">Tableau: Leverage "Show Me" and What-If</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Use Show Me tab for rapid chart type selection. Leverage What-If feature for scenario modeling and forecasting.
                      Pre-aggregate data when possible for faster dashboard loads.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-cyan-300 mb-2">Power BI: Deploy Within Azure</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Deploy within the Azure estate to use existing identity and data integration. Leverage Excel/SharePoint familiarity for faster adoption.
                      Use natural language Q&A for executive dashboards. Keep datasets manageable for concurrency.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-cyan-300 mb-2">Security Best Practices</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Enable MFA for all users. Use row-level security (RLS) for data access control.
                      Enable data encryption in transit and at rest. For embedded dashboards, use session tags for RLS with anonymous identity.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="enterprise">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Enterprise AI Platforms Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Compare enterprise platforms for building and deploying AI agents, from cloud-native to RPA. Cost is consumption-based for most of them: model per-outcome cost from a pilot rather than trusting a list range. <NewBadge kind="updated" />
              </p>

              <Card className="border-emerald-500/30 bg-emerald-500/5 mb-6">
                <CardContent className="pt-4 pb-4">
                  <p className="text-sm text-muted-foreground"><strong className="text-emerald-300">For payer clients:</strong> start from the platform the client already runs, and confirm each agent service is on that provider&apos;s HIPAA list before PHI touches it. Previews are out of scope. <NewBadge /></p>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {enterprisePlatforms.map((platform) => (
                  <Card key={platform.name} className="border-border/50" data-testid={`card-platform-${toTestId(platform.name)}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Building2 className="w-5 h-5 text-purple-400" />
                          {platform.name}
                        </CardTitle>
                      </div>
                      <Badge variant="outline" className="w-fit">{platform.category}</Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{platform.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-medium text-green-400 uppercase mb-2">Strengths</h4>
                          <ul className="text-xs space-y-1">
                            {platform.strengths.slice(0, 3).map((s) => (
                              <li key={s} className="flex items-start gap-1">
                                <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0 mt-0.5" />
                                <span className="text-muted-foreground">{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium text-red-400 uppercase mb-2">Limitations</h4>
                          <ul className="text-xs space-y-1">
                            {platform.limitations.map((l) => (
                              <li key={l} className="flex items-start gap-1">
                                <XCircle className="w-3 h-3 text-red-400 flex-shrink-0 mt-0.5" />
                                <span className="text-muted-foreground">{l}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-border/50 mt-8">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-bold mb-2 flex flex-wrap items-center gap-2">What to measure in a pilot <NewBadge /></h3>
                  <p className="text-sm text-muted-foreground">
                    Deflection and straight-through rates vary too much by process and data quality to quote. Measure against your own pre-pilot baseline: resolution rate without a human, cost per resolved case, reviewer override rate, and time to completion.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-orange-500/30 bg-orange-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Building2 className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-orange-300 mb-1">Platform Selection Strategy</h4>
                      <p className="text-sm text-muted-foreground">
                        Follow the client&apos;s estate: <strong>AWS Bedrock + AgentCore</strong> on AWS,
                        <strong> Microsoft Foundry + Copilot Studio</strong> in Microsoft shops,
                        <strong> Gemini Enterprise Agent Platform</strong> on GCP, <strong> Databricks Agent Bricks</strong> where the data already sits in Databricks.
                        <strong> UiPath</strong> for document processing and process automation at scale.
                        <strong> n8n</strong> for cost-conscious teams wanting open-source flexibility.
                        Consider a <strong>hybrid approach</strong>: no-code for simple use cases, low-code for moderate complexity, code for maximum control.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-foreground">Best Practice Tips</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Start Small and Scale</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Pilot with one platform, prove value, then expand to additional use cases.
                      Add platforms as needed rather than standardizing on everything upfront.
                      Target 1-3 platforms maximum to avoid tool sprawl.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Invest in Skill Development</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Training time varies widely by platform: low-code builders take days, code-first cloud stacks and BPM suites take weeks.
                      Factor training investment into total cost of ownership calculations.
                      Build proficiency levels: basic, intermediate, advanced.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Establish Governance Early</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Define platform standards and development guidelines before scaling.
                      Implement security policies, cost management controls, and audit trails.
                      Prevent agent sprawl through formal deployment policies.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Plan for Integration</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Vendor connector counts are marketing numbers. Check coverage for your actual systems (claims platform,
                      care management, document repositories) and prefer MCP-based tools so connectors move between platforms.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>
        </Tabs>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Decision Matrix</h2>
          
          <Card className="border-border/50 overflow-x-auto">
            <CardContent className="pt-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 font-medium">Scenario</th>
                    <th className="text-left py-2 px-3 font-medium">Recommended Stack</th>
                    <th className="text-left py-2 px-3 font-medium">Why</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">AWS Production Deployment</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Strands</Badge>
                        <Badge variant="secondary">AgentCore</Badge>
                        <Badge variant="secondary">CloudWatch</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Native integration, OpenTelemetry traces into CloudWatch, AgentCore Policy</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">Spec-Driven Development</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Kiro IDE</Badge>
                        <Badge variant="secondary">Strands</Badge>
                        <Badge variant="secondary">AgentCore</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Requirements-to-code traceability; HIPAA eligible (excludes Kiro Web)</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">Rapid Prototyping</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Streamlit</Badge>
                        <Badge variant="secondary">LangChain</Badge>
                        <Badge variant="secondary">LangFuse</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Fast iteration, rich ecosystem, detailed debugging</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">Multi-Agent System</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Strands + MCP</Badge>
                        <Badge variant="secondary">AgentCore</Badge>
                        <Badge variant="secondary">X-Ray</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Orchestration patterns, distributed tracing, tool sharing</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">AWS-Native BI</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">AWS Quick</Badge>
                        <Badge variant="secondary">Athena</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Integrated analytics and documents under one license</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">Microsoft Ecosystem</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Power BI</Badge>
                        <Badge variant="secondary">Copilot</Badge>
                        <Badge variant="secondary">Azure</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Office integration, familiar interface, unified licensing</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3">Enterprise SaaS Product</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">React</Badge>
                        <Badge variant="secondary">FastAPI</Badge>
                        <Badge variant="secondary">Strands</Badge>
                        <Badge variant="secondary">CloudWatch</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Full customization, production-grade, scalable architecture</td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
