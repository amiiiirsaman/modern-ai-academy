import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { CheckCircle, XCircle, Eye, Code, Layout, Bot, Cloud, Zap, BarChart3, Globe, Server, Cpu, FileCode, Layers, PieChart, TrendingUp, Building2, Clock, DollarSign, Users } from "lucide-react";

// Helper function to generate consistent test IDs
const toTestId = (name: string) => name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '');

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
    pricing: "$50/user/month (Teams)",
    bestFor: "ML teams needing end-to-end MLOps",
    awsIntegration: "SageMaker integration, S3 artifacts",
    considerations: "Full MLOps platform, may be overkill for LLM-only"
  },
  { 
    name: "Datadog LLM Observability", 
    description: "Enterprise observability with dedicated LLM monitoring features.",
    features: ["APM integration", "LLM traces", "Cost tracking", "Error analysis", "Dashboards"],
    pricing: "Starting $31/host/month + LLM add-on",
    bestFor: "Enterprise teams already using Datadog",
    awsIntegration: "Native AWS integration, CloudWatch sync",
    considerations: "Best when you're already in Datadog ecosystem"
  },
  { 
    name: "AWS CloudWatch + X-Ray", 
    description: "Native AWS observability with built-in Bedrock AgentCore integration.",
    features: ["Distributed tracing", "Metrics", "Logs", "Alarms", "Dashboards"],
    pricing: "Pay per use",
    bestFor: "AWS-native workloads and AgentCore deployments",
    awsIntegration: "Native, zero-config with AgentCore",
    considerations: "Best choice for production AWS deployments"
  }
];

const agenticFrameworks = [
  {
    name: "Strands Agents",
    tagline: "AWS's lightweight production framework",
    pros: ["Minimal boilerplate", "Native AWS integration", "Production-ready", "Type-safe", "Built-in streaming"],
    cons: ["Newer ecosystem", "Fewer community examples"],
    codeLines: "5-10 lines for basic agent",
    learningCurve: "Low",
    productionReady: true,
    awsNative: true
  },
  {
    name: "LangChain",
    tagline: "Comprehensive but complex framework",
    pros: ["Large ecosystem", "Extensive documentation", "Many integrations", "Active community"],
    cons: ["High learning curve", "Verbose abstractions", "Breaking changes", "Over-engineered for simple tasks"],
    codeLines: "50-100+ lines for basic agent",
    learningCurve: "High",
    productionReady: true,
    awsNative: false
  },
  {
    name: "AutoGen",
    tagline: "Microsoft's multi-agent conversation framework",
    pros: ["Multi-agent focus", "Conversation patterns", "Human-in-the-loop"],
    cons: ["Limited production tooling", "Azure-focused", "Less AWS integration"],
    codeLines: "30-50 lines for basic agent",
    learningCurve: "Medium",
    productionReady: false,
    awsNative: false
  },
  {
    name: "CrewAI",
    tagline: "Role-based multi-agent orchestration",
    pros: ["Intuitive role-based design", "Good for team workflows", "Clean abstractions"],
    cons: ["Less flexible", "Limited tool ecosystem", "Smaller community"],
    codeLines: "20-40 lines for basic agent",
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "Semantic Kernel",
    tagline: "Microsoft's enterprise AI orchestration SDK",
    pros: ["Enterprise focus", "Strong C#/.NET support", "Plugin architecture", "Memory management"],
    cons: ["Microsoft-centric", "Steeper learning for Python devs", "Less community than LangChain"],
    codeLines: "25-50 lines for basic agent",
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "Haystack",
    tagline: "Production-ready NLP/LLM framework",
    pros: ["Document-focused", "Pipeline architecture", "Good for RAG", "Strong typing"],
    cons: ["NLP-focused origins", "Less agent-specific features", "Smaller agent community"],
    codeLines: "30-60 lines for basic agent",
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "LlamaIndex",
    tagline: "Data framework for LLM applications",
    pros: ["Best for RAG", "Data connectors", "Query engines", "Strong indexing"],
    cons: ["RAG-focused, less general", "Complex for simple tasks", "Performance tuning needed"],
    codeLines: "20-40 lines for RAG agent",
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  },
  {
    name: "Pydantic AI",
    tagline: "Type-safe agent framework from Pydantic team",
    pros: ["Type-safe", "Validation built-in", "Clean Python API", "Dependency injection"],
    cons: ["Newer framework", "Smaller community", "Limited integrations"],
    codeLines: "15-30 lines for basic agent",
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
    cons: ["Higher cost at scale", "Limited customization", "Cold starts on free tier", "Not AWS-native"],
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
  { name: "Multi-Model AI", description: "Claude Sonnet 4.0 (primary), Claude 3.7 (fallback), Anthropic Opus 4.5" },
];

const biTools = [
  {
    name: "Amazon QuickSight",
    tagline: "AWS-native AI-powered BI",
    aiFeatures: ["Natural language Q&A", "Executive summaries", "Data stories", "Scenario analysis", "Dashboard authoring with NL"],
    pricing: "Reader $3/mo, Author $24/mo, Pro $50/mo + $250/mo enablement",
    pros: ["AWS-native integration", "Pay-per-session option", "SPICE in-memory engine", "Embedded analytics"],
    cons: ["Smaller visualization library than competitors", "Learning curve for advanced features", "AWS ecosystem lock-in"],
    bestFor: "AWS-native organizations wanting integrated BI"
  },
  {
    name: "Tableau",
    tagline: "Industry-leading data visualization",
    aiFeatures: ["Tableau Agent (Einstein)", "Natural language queries", "Anomaly detection", "Tableau Pulse insights", "Calculation assistant"],
    pricing: "Creator $75/mo, Explorer $42/mo, Viewer $15/mo + Tableau+",
    pros: ["Best-in-class visualizations", "Strong data prep", "Large community", "Einstein Trust Layer"],
    cons: ["High cost per user", "AI requires Tableau+ tier", "Salesforce ecosystem focus"],
    bestFor: "Data-driven organizations needing advanced visualizations"
  },
  {
    name: "Power BI",
    tagline: "Microsoft's enterprise BI platform",
    aiFeatures: ["Copilot integration", "DAX generation", "Smart narratives", "Q&A natural language", "Report generation"],
    pricing: "Pro $10/mo, Premium $20/mo, Capacity $4,995/mo, +$30/mo Copilot",
    pros: ["Microsoft 365 integration", "Lower entry cost", "Strong Excel connection", "Copilot ecosystem"],
    cons: ["Premium required for Copilot", "Can be expensive at scale", "Complex licensing"],
    bestFor: "Microsoft-centric organizations"
  },
  {
    name: "Amazon Q Business",
    tagline: "Enterprise AI assistant for work",
    aiFeatures: ["40+ data connectors", "Enterprise search", "Document Q&A", "Task automation", "Secure data access"],
    pricing: "Lite $3/user/mo, Pro $20/user/mo",
    pros: ["Works across enterprise data", "Strong security/compliance", "AWS integration", "Generative responses"],
    cons: ["Broader focus than pure BI", "Newer product", "Requires IAM Identity Center"],
    bestFor: "Enterprise knowledge management and search"
  },
  {
    name: "Microsoft Copilot",
    tagline: "AI assistant across Microsoft 365",
    aiFeatures: ["Excel analysis", "PowerPoint generation", "Word document creation", "Outlook summarization", "Cross-app intelligence"],
    pricing: "$30/user/month (requires M365 license)",
    pros: ["Deep Office integration", "Familiar interface", "Cross-application context", "Enterprise security"],
    cons: ["Microsoft ecosystem only", "Additional cost on top of M365", "Variable quality by app"],
    bestFor: "Organizations fully committed to Microsoft 365"
  }
];

const enterprisePlatforms = [
  {
    name: "AWS Bedrock + AgentCore",
    category: "Cloud Native",
    description: "AWS's managed foundation model service with production-grade agent deployment framework.",
    timeToFirstAgent: "1-3 weeks",
    trainingTime: "2-4 weeks",
    costRange: "$500-$5,000/mo",
    integrations: "200+ AWS services",
    latency: "300ms-1.5s",
    throughput: "1000s req/sec",
    strengths: ["Native AWS integration", "Enterprise security", "Serverless scaling", "Model variety"],
    limitations: ["AWS ecosystem lock-in", "Learning curve for non-AWS teams"]
  },
  {
    name: "Azure AI + Copilot Studio",
    category: "Cloud Native",
    description: "Microsoft's AI platform with low-code agent builder for rapid deployment.",
    timeToFirstAgent: "1-2 days",
    trainingTime: "1-2 days",
    costRange: "$200/mo (Copilot Studio)",
    integrations: "150+ Azure services",
    latency: "400ms-2s",
    throughput: "1000s req/sec",
    strengths: ["Fastest time-to-value", "Microsoft 365 integration", "Low-code builder", "Pre-built templates"],
    limitations: ["Limited customization", "Microsoft ecosystem focus", "Premium features cost extra"]
  },
  {
    name: "UiPath AI Platform",
    category: "RPA/Automation",
    description: "Enterprise automation platform with AI-powered process discovery and document processing.",
    timeToFirstAgent: "2-6 weeks",
    trainingTime: "4-8 weeks",
    costRange: "$2,000-$20,000/mo",
    integrations: "500+ connectors",
    latency: "1-5s (document processing)",
    throughput: "Enterprise scale",
    strengths: ["Process Mining", "IDP (document processing)", "500+ connectors", "Orchestrator control"],
    limitations: ["High cost", "Steep learning curve", "RPA-focused"]
  },
  {
    name: "Pega Platform",
    category: "Enterprise BPM",
    description: "Enterprise case management platform with AI-powered decisioning and workflow automation.",
    timeToFirstAgent: "4-12 weeks",
    trainingTime: "12-24 weeks",
    costRange: "$5,000-$50,000/mo",
    integrations: "400+ connectors",
    latency: "100ms-500ms (decisioning)",
    throughput: "Enterprise scale",
    strengths: ["Case management", "Decision automation", "Industry solutions", "Enterprise governance"],
    limitations: ["Highest cost", "Longest learning curve", "Complex implementation"]
  },
  {
    name: "Salesforce Agentforce",
    category: "CRM Platform",
    description: "Salesforce's AI agent platform for customer service, sales, and marketing automation.",
    timeToFirstAgent: "1-3 weeks",
    trainingTime: "2-4 weeks",
    costRange: "$1,000-$10,000/mo",
    integrations: "100+ actions",
    latency: "500ms-2s",
    throughput: "Enterprise scale",
    strengths: ["CRM integration", "Pre-built agents (Sales/Service/Marketing)", "Data Cloud", "Einstein AI"],
    limitations: ["Salesforce ecosystem only", "Per-conversation pricing", "Limited customization"]
  },
  {
    name: "n8n",
    category: "Workflow Automation",
    description: "Open-source workflow automation platform with 400+ integrations and self-hosting option.",
    timeToFirstAgent: "3-7 days",
    trainingTime: "1-2 weeks",
    costRange: "$0-$200/mo",
    integrations: "400+ nodes",
    latency: "200ms-1s",
    throughput: "100s req/sec",
    strengths: ["Open source option", "Low cost", "Visual workflow builder", "Self-hosting"],
    limitations: ["Smaller community", "Enterprise features limited", "Manual AI integration"]
  }
];

const platformMetrics = {
  deflectionRates: [
    { useCase: "Customer Service", rate: "60-80%" },
    { useCase: "HR Queries", rate: "70-90%" },
    { useCase: "IT Support", rate: "50-70%" },
    { useCase: "Sales Admin", rate: "30-50%" }
  ],
  straightThroughProcessing: [
    { process: "Invoice Processing", rate: "70-90%" },
    { process: "Claims Processing", rate: "50-70%" },
    { process: "Loan Processing", rate: "40-60%" }
  ]
};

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
          "For AWS production: Use Strands + AgentCore + CloudWatch/X-Ray for best integration",
          "For prototyping: Streamlit or Gradio get you moving fast, LangChain if you need flexibility",
          "For observability: AWS native tools for production, LangFuse for open-source flexibility",
          "For AI development: Kiro provides spec-driven development with autonomous agents",
          "For BI: QuickSight for AWS-native, Power BI for Microsoft, Tableau for best visualizations"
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
                      <h4 className="font-semibold text-green-300 mb-1">AWS Recommendation</h4>
                      <p className="text-sm text-muted-foreground">
                        For production AWS deployments, CloudWatch + X-Ray provides zero-config observability with AgentCore. 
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
                    <h4 className="font-semibold text-purple-300 mb-2">Adopt OpenTelemetry Standards</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Use GenAI semantic conventions (gen_ai.system, gen_ai.request.model, gen_ai.usage.prompt_tokens). 
                      Keep spans short and specific - nest spans for tool calls, retrieval, and generation separately.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Implement Layered Guardrails</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Map controls to OWASP Top 10 for LLMs 2025 (prompt injection, data leakage, toxicity). 
                      Use confidence thresholds with fallbacks instead of binary blocking to prevent alert fatigue.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-purple-300 mb-2">Log Smart, Not Everything</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Log prompt_template_version, model, temperature, token counts, and cost. 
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

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {agenticFrameworks.map((framework) => (
                  <Card key={framework.name} className="border-border/50" data-testid={`card-framework-${toTestId(framework.name)}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Bot className="w-5 h-5 text-blue-400" />
                          {framework.name}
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
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Learning Curve:</span>
                            <span className={`ml-2 font-medium ${
                              framework.learningCurve === "Low" ? "text-green-400" :
                              framework.learningCurve === "Medium" ? "text-yellow-400" : "text-red-400"
                            }`}>{framework.learningCurve}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Basic Agent:</span>
                            <span className="ml-2 font-medium text-xs">{framework.codeLines}</span>
                          </div>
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

              <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Zap className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-purple-300 mb-1">When to Choose Strands</h4>
                      <p className="text-sm text-muted-foreground">
                        If you're building on AWS and want the fastest path to production, Strands + AgentCore is the recommended stack.
                        It provides native integration with Bedrock models, built-in observability, and enterprise-grade security out of the box.
                        For RAG-heavy applications, consider combining with LlamaIndex for indexing.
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
                    <h4 className="font-semibold text-blue-300 mb-2">Optimize for Cost and Speed</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Plan-and-execute agents are 15% faster and cheaper than ReAct-style. Use smaller, domain-specific models for sub-tasks.
                      Force JSON mode outputs (23% smaller payloads vs text) and compress history with msgpack.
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
              <h2 className="text-2xl font-bold mb-4 text-foreground">Kiro: AWS's Agentic AI IDE</h2>
              <p className="text-muted-foreground mb-6">
                Kiro is AWS's spec-driven AI development environment that transforms how developers build software from prototype to production.
                Launched in July 2025 and reaching general availability in November 2025.
              </p>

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
                      Unlike "vibe coding" in other AI IDEs, Kiro converts natural language into detailed specifications
                      using EARS notation with requirements and acceptance criteria. Every line of code traces back to its originating requirement.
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
                      Performance Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Real-world results from AWS internal adoption show dramatic efficiency gains:
                    </p>
                    <div className="space-y-3">
                      <div className="p-3 rounded-md bg-background/50">
                        <p className="text-sm font-medium text-orange-300">Internal Amazon Project</p>
                        <p className="text-xs text-muted-foreground">30 developers, 18 months (traditional)</p>
                        <p className="text-xs text-muted-foreground">6 developers, 76 days (with Kiro) - 81% reduction</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-orange-500/20 text-orange-300">70% faster development cycles</Badge>
                        <Badge className="bg-green-500/20 text-green-300">95% accuracy with Claude 4</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <h3 className="text-xl font-bold mb-4">Core Features</h3>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 mb-8">
                {kiroFeatures.map((feature) => (
                  <Card key={feature.name} className="border-border/50">
                    <CardContent className="pt-4">
                      <h4 className="font-semibold text-sm mb-1">{feature.name}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <h3 className="text-xl font-bold mb-4">Pricing</h3>
              <Card className="border-border/50 mb-8">
                <CardContent className="pt-6">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="p-4 rounded-md bg-muted/30">
                      <h4 className="font-semibold mb-2">Free Tier</h4>
                      <p className="text-2xl font-bold text-green-400">$0</p>
                      <p className="text-sm text-muted-foreground">50 agentic interactions/month</p>
                    </div>
                    <div className="p-4 rounded-md bg-muted/30 border-purple-500/30 border">
                      <h4 className="font-semibold mb-2">Pro</h4>
                      <p className="text-2xl font-bold text-purple-400">$19<span className="text-sm font-normal">/user/mo</span></p>
                      <p className="text-sm text-muted-foreground">1,000 interactions/month</p>
                    </div>
                    <div className="p-4 rounded-md bg-muted/30">
                      <h4 className="font-semibold mb-2">Pro+</h4>
                      <p className="text-2xl font-bold text-blue-400">$39<span className="text-sm font-normal">/user/mo</span></p>
                      <p className="text-sm text-muted-foreground">3,000 interactions/month</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    Note: An "interaction" includes any AI agent execution. Creating a full project spec typically consumes 15-25 interactions.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 bg-blue-500/5">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Cpu className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-1">Kiro vs Other AI IDEs</h4>
                      <p className="text-sm text-muted-foreground">
                        Unlike Cursor, Windsurf, or GitHub Copilot which focus on code completion, Kiro's spec-driven approach
                        produces production-ready code with comprehensive tests and documentation. It works across multiple
                        repositories and integrates with Jira and GitHub for enterprise workflows. Amazon has standardized all
                        internal developers on Kiro as of late 2025.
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
                Compare Amazon QuickSight with other leading BI platforms and AI assistants for enterprise analytics.
              </p>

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
                        <th className="text-center py-2 px-3 font-medium">QuickSight</th>
                        <th className="text-center py-2 px-3 font-medium">Tableau</th>
                        <th className="text-center py-2 px-3 font-medium">Power BI</th>
                        <th className="text-center py-2 px-3 font-medium">Q Business</th>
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
                        <strong>QuickSight</strong> for AWS-native organizations wanting integrated BI with pay-per-session pricing.
                        <strong> Tableau</strong> for best-in-class visualizations and data exploration.
                        <strong> Power BI</strong> for Microsoft-centric organizations with existing Office 365 investments.
                        <strong> Amazon Q Business</strong> for enterprise knowledge management across 40+ data sources.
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
                    <h4 className="font-semibold text-cyan-300 mb-2">QuickSight: Use SPICE for Performance</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      SPICE (Super-fast, Parallel, In-memory Calculation Engine) is faster than direct queries and reduces database load. 
                      Move calculations to data prep stage to materialize in SPICE. Use incremental refresh (100x/24hrs vs 32 full/24hrs).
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
                      Deploy within Azure ecosystem for seamless integration. Leverage Excel/SharePoint familiarity for faster adoption.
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
                Compare enterprise-grade platforms for building and deploying AI agents, from cloud-native solutions to RPA automation.
              </p>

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
                      
                      <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                        <div className="flex gap-2">
                          <Clock className="w-3 h-3 text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="text-muted-foreground block">Time to First Agent</span>
                            <span className="font-medium">{platform.timeToFirstAgent}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Users className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="text-muted-foreground block">Training Time</span>
                            <span className="font-medium">{platform.trainingTime}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <DollarSign className="w-3 h-3 text-yellow-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="text-muted-foreground block">Cost Range</span>
                            <span className="font-medium">{platform.costRange}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Layers className="w-3 h-3 text-purple-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="text-muted-foreground block">Integrations</span>
                            <span className="font-medium">{platform.integrations}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                        <div>
                          <span className="text-muted-foreground">Latency:</span>
                          <span className="ml-1 font-medium">{platform.latency}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Throughput:</span>
                          <span className="ml-1 font-medium">{platform.throughput}</span>
                        </div>
                      </div>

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

              <h3 className="text-xl font-bold mt-8 mb-4">Automation Impact Metrics</h3>
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-400" />
                      Deflection Rates by Use Case
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Percentage of queries handled without human intervention across different use cases.
                    </p>
                    <div className="space-y-3">
                      {platformMetrics.deflectionRates.map((item) => (
                        <div key={item.useCase} className="flex justify-between items-center">
                          <span className="text-sm">{item.useCase}</span>
                          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">{item.rate}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="w-5 h-5 text-green-400" />
                      Straight-Through Processing
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      End-to-end automation rates without human touchpoints for common processes.
                    </p>
                    <div className="space-y-3">
                      {platformMetrics.straightThroughProcessing.map((item) => (
                        <div key={item.process} className="flex justify-between items-center">
                          <span className="text-sm">{item.process}</span>
                          <Badge className="bg-green-500/20 text-green-300 border-green-500/30">{item.rate}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-orange-500/30 bg-orange-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Building2 className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-orange-300 mb-1">Platform Selection Strategy</h4>
                      <p className="text-sm text-muted-foreground">
                        <strong>AWS Bedrock + AgentCore</strong> for cloud-native AI workloads with enterprise security needs.
                        <strong> Copilot Studio</strong> for fastest time-to-value and Microsoft ecosystem integration.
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
                      Training times vary significantly: Copilot Studio (1-2 days), AWS/Azure (2-4 weeks), Pega (12-24 weeks).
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
                      Integration counts vary: UiPath (500+), n8n (400+), AWS (200+), Agentforce (100+).
                      Custom integration effort ranges from 1-2 days (n8n) to 5-10 days (UiPath/Pega).
                      Evaluate existing connector coverage before committing.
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
                    <td className="py-3 px-3 text-muted-foreground">Native integration, zero-config observability, enterprise security</td>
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
                    <td className="py-3 px-3 text-muted-foreground">Full traceability, autonomous agents, production-ready code</td>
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
                        <Badge variant="secondary">QuickSight</Badge>
                        <Badge variant="secondary">Amazon Q</Badge>
                        <Badge variant="secondary">Athena</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Integrated analytics, AI-powered insights, pay-per-session</td>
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
