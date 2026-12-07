import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { 
  Cpu, Database, Brain, Eye, Shield, Globe, Server, 
  Code, Zap, Cloud, Key, BarChart3, FileText, 
  Search, MessageSquare, Users, ArrowRight, CheckCircle, XCircle, Minus
} from "lucide-react";
import { SiAmazon } from "react-icons/si";
import TLDRBox from "@/components/TLDRBox";
import { useState } from "react";

interface Service {
  name: string;
  description: string;
  icon: typeof Brain;
  color: string;
  link: string;
  features: string[];
  /** HIPAA status. AWS: per the AWS HIPAA eligible services list (updated 2026-11-16). Azure: check the Service Trust Portal appendix. */
  hipaa?: "listed" | "feature" | "not-listed" | "check" | "no-phi";
}

const HIPAA_LABEL: Record<NonNullable<Service["hipaa"]>, { text: string; cls: string }> = {
  "listed": { text: "HIPAA eligible (AWS list, 2026-11-16)", cls: "bg-emerald-500/20 text-emerald-300" },
  "feature": { text: "Bedrock feature, not listed separately: confirm with AWS", cls: "bg-amber-500/20 text-amber-300" },
  "not-listed": { text: "Not on HIPAA list: no PHI", cls: "bg-red-500/20 text-red-300" },
  "check": { text: "HIPAA: check the Service Trust Portal appendix", cls: "bg-slate-500/20 text-slate-300" },
  "no-phi": { text: "Access control only; holds no PHI", cls: "bg-slate-500/20 text-slate-300" },
};

interface ServiceCategory {
  category: string;
  items: Service[];
}

const awsServices: ServiceCategory[] = [
  {
    category: "Foundation Models & AI Platform",
    items: [
      {
        name: "Amazon Bedrock",
        description: "Managed multi-provider model catalog: Amazon, Anthropic, OpenAI, Meta, Mistral, xAI and others behind one API and the AWS BAA.",
        icon: Brain,
        color: "purple",
        link: "/services/bedrock",
        features: ["Claude, OpenAI GPT-6.2 Astra and Sol, Amazon Nova 2 and Ergo, Meta, Mistral, xAI", "Knowledge Bases and Managed Knowledge Base", "Guardrails", "Fine-tuning"],
        hipaa: "listed"
      },
      {
        name: "Amazon Nova and Ergo",
        description: "Amazon's own models after the 2026 Nova wind-down: retained Nova products plus Ergo, Amazon's first open-weight model. Served through Bedrock. Nova Act is HIPAA eligible; confirm Ergo coverage with your AWS account team before PHI use.",
        icon: Zap,
        color: "blue",
        link: "/services/nova",
        features: ["Nova 2 Lite (high volume)", "Nova 2.5 Sonic (speech-to-speech)", "Nova Act (UI automation, HIPAA eligible)", "Amazon Ergo ($1 / $3 per 1M tokens)"],
        hipaa: "feature"
      },
      {
        name: "Amazon SageMaker AI",
        description: "Managed ML service for training and hosting custom models. Several features (Clarify, Model Monitor, Ground Truth) are reported in maintenance for new customers; verify before designing on them.",
        icon: Cpu,
        color: "orange",
        link: "/architecture/foundation",
        features: ["Custom model training", "Hyperpod clusters", "Model registry", "MLOps pipelines"],
        hipaa: "listed"
      },
      {
        name: "Reinforcement Fine-tuning",
        description: "Reward-based fine-tuning in Bedrock for narrow tasks; use only after a golden set shows prompting and retrieval fall short. Legacy-state models cannot start new fine-tuning jobs.",
        icon: Zap,
        color: "green",
        link: "/advanced/customization",
        features: ["Reward-based tuning", "Narrow, high-volume tasks", "Golden set first", "Check model lifecycle"],
        hipaa: "feature"
      }
    ]
  },
  {
    category: "Agent Runtime & Operations",
    items: [
      {
        name: "Amazon Bedrock AgentCore",
        description: "Managed platform for running and governing agents: Runtime, Memory, Gateway, Identity, Policy, Evaluations, Observability. HIPAA eligible.",
        icon: Server,
        color: "purple",
        link: "/services/agentcore",
        features: ["Runtime and harness", "Policy (Cedar, GA)", "Evaluations (GA)", "IAM for agents (preview)"],
        hipaa: "listed"
      },
      {
        name: "Strands Agents",
        description: "AWS's open-source agent SDK (Python and TypeScript), model-agnostic, built to deploy on AgentCore.",
        icon: Code,
        color: "green",
        link: "/services/strands",
        features: ["Python and TypeScript", "Swarm, Graph, A2A", "Strands Evals", "AgentCore deployment"]
      },
      {
        name: "AgentCore Memory",
        description: "Managed agent memory: short-term session events, long-term extracted memories, episodic memory, and Cedar-governed, tenant-partitioned access (2026-08-28).",
        icon: Database,
        color: "cyan",
        link: "/advanced/memory",
        features: ["Short-term", "Long-term", "Episodic", "Fine-grained access"],
        hipaa: "listed"
      }
    ]
  },
  {
    category: "Data & Knowledge",
    items: [
      {
        name: "Bedrock Managed Knowledge Base",
        description: "Fully managed RAG (GA 2026-06-17): six connectors, managed vector storage, Agentic Retriever, auto sync scheduling. Start here before assembling your own.",
        icon: FileText,
        color: "blue",
        link: "/advanced/rag",
        features: ["6 connectors", "Managed vectors", "Agentic Retriever", "Smart Parsing"],
        hipaa: "feature"
      },
      {
        name: "Knowledge Bases for Bedrock",
        description: "Configurable RAG when you need to choose chunking, embeddings and the vector store yourself.",
        icon: FileText,
        color: "blue",
        link: "/advanced/rag",
        features: ["Custom chunking", "Choice of vector store", "Metadata filters", "Citations"],
        hipaa: "feature"
      },
      {
        name: "Amazon S3 Vectors",
        description: "Vector storage in S3 (GA 2025-12, 14 Regions). Lowest-cost option at large scale when latency can be relaxed; integrates with Knowledge Bases. S3 is listed; S3 Vectors is not listed separately.",
        icon: Database,
        color: "cyan",
        link: "/advanced/rag",
        features: ["Large scale", "Low cost", "Relaxed latency", "Knowledge Bases integration"],
        hipaa: "feature"
      },
      {
        name: "Knowledge Graphs (GraphRAG)",
        description: "Graph-based retrieval for explainable AI with complex entity relationships and context engineering.",
        icon: Globe,
        color: "purple",
        link: "/advanced/knowledge-graphs",
        features: ["Context engineering", "GraphRAG patterns", "Explainable AI", "Complex relationships"]
      }
    ]
  },
  {
    category: "Document AI and Health Services",
    items: [
      {
        name: "Amazon Textract",
        description: "OCR, forms and tables with deterministic output. The default for claims forms, EOBs and faxed prior authorization requests.",
        icon: FileText,
        color: "orange",
        link: "/genai/healthcare",
        features: ["OCR", "Forms and tables", "Queries", "Deterministic output"],
        hipaa: "listed"
      },
      {
        name: "Bedrock Data Automation",
        description: "Documents, images, audio and video to schema-defined output (GA 2025-03-03). Use for mixed formats; build a labeled golden set before choosing it over Textract.",
        icon: FileText,
        color: "purple",
        link: "/services/bedrock",
        features: ["Multimodal", "Schema-defined output", "Mixed formats", "Golden set first"],
        hipaa: "feature"
      },
      {
        name: "Amazon Comprehend Medical",
        description: "Extracts medical entities (conditions, medications, procedures) and links them to ICD-10-CM and RxNorm codes.",
        icon: Brain,
        color: "cyan",
        link: "/genai/healthcare",
        features: ["Medical entities", "ICD-10-CM linking", "RxNorm linking", "PHI detection"],
        hipaa: "listed"
      },
      {
        name: "AWS Transcribe and HealthScribe",
        description: "Speech to text; HealthScribe adds clinical conversation notes. Listed as \"AWS Transcribe\" on the HIPAA list.",
        icon: MessageSquare,
        color: "blue",
        link: "/genai/healthcare",
        features: ["Call transcription", "Clinical notes", "Speaker labels", "Custom vocabulary"],
        hipaa: "listed"
      },
      {
        name: "AWS HealthLake",
        description: "FHIR data store for clinical and claims-adjacent data, for interoperability and analytics.",
        icon: Database,
        color: "green",
        link: "/genai/healthcare",
        features: ["FHIR R4", "Interoperability", "Analytics export", "Medical NLP"],
        hipaa: "listed"
      },
      {
        name: "Amazon Connect Customer",
        description: "Contact center with agentic AI: predicts needs, resolves across teams, flags human handoff, and scores self-service AI agents.",
        icon: Users,
        color: "yellow",
        link: "/genai/healthcare",
        features: ["Member service", "Human handoff", "Self-service AI scoring", "Call analytics"],
        hipaa: "listed"
      }
    ]
  },
  {
    category: "Security & Governance",
    items: [
      {
        name: "AWS IAM",
        description: "Identity and access management for fine-grained control over agent permissions and resource access.",
        icon: Key,
        color: "yellow",
        link: "/architecture/foundation",
        features: ["Role-based access", "Least privilege", "Service accounts", "Temporary credentials"],
        hipaa: "no-phi"
      },
      {
        name: "Bedrock Guardrails",
        description: "Content filters, PII masking, denied topics, grounding and Automated Reasoning checks. Integrated into AgentCore policy (2026-06-17).",
        icon: Shield,
        color: "red",
        link: "/services/bedrock",
        features: ["Content filtering", "PII detection", "Denied topics", "Automated Reasoning checks"],
        hipaa: "feature"
      },
      {
        name: "AWS Secrets Manager",
        description: "Secure storage and automatic rotation of API keys and credentials for external services.",
        icon: Key,
        color: "green",
        link: "/architecture/foundation",
        features: ["Automatic rotation", "Encrypted storage", "Audit logging", "Cross-account access"],
        hipaa: "no-phi"
      },
      {
        name: "AgentCore Policy",
        description: "Cedar-based policy engine outside agent code (GA 2026-03-03): decides which tool calls each agent may make, and logs every decision.",
        icon: Shield,
        color: "purple",
        link: "/services/agentcore",
        features: ["Cedar policies", "Enforced on tool calls", "Decision logs", "Guardrails integrated"],
        hipaa: "listed"
      },
      {
        name: "AWS IAM for agents",
        description: "Each agent or workload gets its own verifiable identity in IAM policies and CloudTrail (preview, 2026-12-01). Works with AgentCore Runtime, Gateway and EKS.",
        icon: Key,
        color: "yellow",
        link: "/services/agentcore",
        features: ["Per-agent identity", "CloudTrail", "IAM Credential Broker (preview)", "Preview"],
        hipaa: "not-listed"
      },
      {
        name: "AWS Greenlight",
        description: "Automated reasoning service (preview): natural-language rules compiled to deterministic rules and enforced outside the agent.",
        icon: Shield,
        color: "green",
        link: "/services/agentcore",
        features: ["Deterministic rules", "Enforced outside the agent", "Rule proposals", "Preview"],
        hipaa: "not-listed"
      },
      {
        name: "AWS Continuum",
        description: "AWS security service that absorbed AWS Security Agent: agent discovery (gated preview), threats, supply chain and continuous pentest.",
        icon: Eye,
        color: "red",
        link: "/executive/tech/security",
        features: ["Shadow-agent discovery", "Continuous pentest", "Supply chain (preview)", "Threats (gated preview)"],
        hipaa: "not-listed"
      }
    ]
  },
  {
    category: "Observability & Monitoring",
    items: [
      {
        name: "Amazon CloudWatch",
        description: "Comprehensive monitoring with metrics, logs, and alarms for agent performance and health.",
        icon: BarChart3,
        color: "blue",
        link: "/operations/observability",
        features: ["Custom metrics", "Log insights", "Dashboards", "Automated alerts"],
        hipaa: "listed"
      },
      {
        name: "AWS Distro for OpenTelemetry + CloudWatch",
        description: "Distributed tracing through OpenTelemetry into CloudWatch. AgentCore Observability already emits OpenTelemetry. CloudWatch is HIPAA listed; ADOT is an open-source collector you run inside your own controls. The X-Ray SDKs and Daemon are in maintenance (since 2026-02-25) and reach end of support on 2027-02-25.",
        icon: Eye,
        color: "purple",
        link: "/operations/observability",
        features: ["OpenTelemetry", "Agent traces", "Service maps", "X-Ray SDKs end of support 2027-02-25"],
        hipaa: "listed"
      },
      {
        name: "AgentCore Evaluations",
        description: "Managed agent evaluation (GA 2026-03-31): run offline on your golden set and online on sampled production traces. Validate any LLM judge against human labels first.",
        icon: MessageSquare,
        color: "cyan",
        link: "/operations/observability",
        features: ["Offline and online", "Built-in and custom evaluators", "A/B testing", "Golden set first"],
        hipaa: "listed"
      }
    ]
  }
];

/** AWS and Azure service cards added or rewritten in the December 2026 refresh. */
const UPDATED_SERVICES = new Set([
  "Amazon Bedrock", "Amazon Nova and Ergo", "Amazon SageMaker AI", "Reinforcement Fine-tuning", "Amazon Bedrock AgentCore", "Strands Agents", "AgentCore Memory",
  "Bedrock Managed Knowledge Base", "Amazon S3 Vectors", "AgentCore Evaluations", "Bedrock Guardrails",
  "Amazon Textract", "Bedrock Data Automation", "Amazon Comprehend Medical", "AWS Transcribe and HealthScribe", "AWS HealthLake", "Amazon Connect Customer",
  "AgentCore Policy", "AWS IAM for agents", "AWS Greenlight", "AWS Continuum", "AWS Distro for OpenTelemetry + CloudWatch",
  "Azure Document Intelligence", "Azure Content Understanding",
  "Foundry Models", "Microsoft Foundry", "Foundry Managed Training", "Foundry Agent Service", "Microsoft Agent Framework", "Foundry IQ",
  "Microsoft Entra Agent ID", "Foundry Tracing and Evaluations",
]);

const azureServices: ServiceCategory[] = [
  {
    category: "Foundation Models & AI Platform",
    items: [
      {
        name: "Foundry Models",
        description: "Microsoft Foundry's model catalog (11,000+ models): OpenAI models first-party, Anthropic Claude, Microsoft MAI models, and open models, with a model router.",
        icon: Brain,
        color: "blue",
        link: "/services/azure-openai",
        features: ["OpenAI (first-party)", "Claude", "MAI models", "Model router"]
      },
      {
        name: "Microsoft Foundry",
        description: "Unified platform for building, evaluating, and deploying generative AI applications.",
        icon: Zap,
        color: "purple",
        link: "/services/ai-foundry",
        features: ["Foundry Models", "Foundry Agent Service", "Evaluations and tracing", "Foundry Tools"]
      },
      {
        name: "Azure Machine Learning",
        description: "End-to-end MLOps platform for training, deploying, and managing custom models.",
        icon: Cpu,
        color: "cyan",
        link: "/services/azure-ml",
        features: ["AutoML", "Managed endpoints", "Model registry", "Feature store"]
      },
      {
        name: "Foundry Managed Training",
        description: "Managed Training and Programmed Training: SFT and RL on supported open-weight models (preview, Ignite 2026).",
        icon: Zap,
        color: "green",
        link: "/services/azure-finetune",
        features: ["SFT", "Reinforcement learning", "Open-weight models", "Preview"]
      }
    ]
  },
  {
    category: "Agent Runtime & Operations",
    items: [
      {
        name: "Foundry Agent Service",
        description: "GA managed agent runtime with identity and authorization (formerly Azure AI Agent Service, a legacy name).",
        icon: Server,
        color: "blue",
        link: "/services/azure-agents",
        features: ["Managed runtime", "Entra Agent ID", "Tool calling", "Foundry on AKS (preview)"]
      },
      {
        name: "Microsoft Agent Framework",
        description: "Microsoft's agent framework for orchestration and agents. It superseded Semantic Kernel (now fixes only) and AutoGen (archived) for agent work.",
        icon: Code,
        color: "purple",
        link: "/services/semantic-kernel",
        features: ["Agent orchestration", "Tool and plugin system", "Multi-agent patterns", "Migration path from legacy SDKs"]
      },
      {
        name: "Azure AI Search",
        description: "Index service under Foundry IQ for vector, keyword and hybrid retrieval. Current product name unverified; check the Azure portal.",
        icon: Search,
        color: "cyan",
        link: "/services/azure-search",
        features: ["Vector search", "Semantic ranking", "Knowledge mining", "Integrated vectorization"]
      }
    ]
  },
  {
    category: "Data & Knowledge",
    items: [
      {
        name: "Foundry IQ",
        description: "Knowledge layer for agents: SharePoint indexed source (GA), knowledge graphs (preview), Microsoft-Retriever-1 (preview).",
        icon: FileText,
        color: "blue",
        link: "/services/azure-rag",
        features: ["SharePoint source (GA)", "Knowledge graphs (preview)", "Retriever (preview)", "Citations"]
      },
      {
        name: "Microsoft Graph",
        description: "Access organizational data from Microsoft 365 for context-rich AI applications.",
        icon: Globe,
        color: "purple",
        link: "/services/ms-graph",
        features: ["Microsoft 365 data", "User context", "Organizational insights", "Secure access"]
      }
    ]
  },
  {
    category: "Document AI",
    items: [
      {
        name: "Azure Document Intelligence",
        description: "OCR, key-value pairs and tables from forms and documents (Foundry Tools). The Azure counterpart to Textract.",
        icon: FileText,
        color: "orange",
        link: "/genai/healthcare",
        features: ["OCR", "Key-value pairs", "Tables", "Custom models"]
      },
      {
        name: "Azure Content Understanding",
        description: "Documents, images and video to structured data (Foundry Tools). The Azure counterpart to Bedrock Data Automation.",
        icon: FileText,
        color: "purple",
        link: "/genai/healthcare",
        features: ["Multimodal", "Structured output", "Mixed formats", "Golden set first"]
      }
    ]
  },
  {
    category: "Security & Governance",
    items: [
      {
        name: "Microsoft Entra ID",
        description: "Identity and access management for securing AI applications and data access.",
        icon: Key,
        color: "blue",
        link: "/services/entra-id",
        features: ["Managed identities", "Conditional access", "Token management", "B2B/B2C"]
      },
      {
        name: "Microsoft Entra Agent ID",
        description: "Each agent gets its own directory identity; governance features need an Agent 365 license.",
        icon: Key,
        color: "purple",
        link: "/services/entra-id",
        features: ["Per-agent identity", "Revocable", "Agent 365 governance", "Audit"]
      },
      {
        name: "Azure AI Content Safety",
        description: "Content filtering for text, images and prompts; Foundry also applies guardrails at agent level. Current product name unverified.",
        icon: Shield,
        color: "red",
        link: "/services/content-safety",
        features: ["Text moderation", "Image moderation", "Prompt shields", "Groundedness check"]
      },
      {
        name: "Azure Key Vault",
        description: "Secure storage for secrets, keys, and certificates used by AI applications.",
        icon: Key,
        color: "green",
        link: "/services/key-vault",
        features: ["Secret management", "Key encryption", "Certificate management", "HSM-backed"]
      }
    ]
  },
  {
    category: "Observability & Monitoring",
    items: [
      {
        name: "Azure Monitor",
        description: "Full-stack monitoring with metrics, logs, and distributed tracing.",
        icon: BarChart3,
        color: "blue",
        link: "/services/azure-monitor",
        features: ["Application Insights", "Log Analytics", "Metrics explorer", "Alerts"]
      },
      {
        name: "Foundry Tracing and Evaluations",
        description: "Integrated tracing, evaluations and safety controls (GA); multi-turn evaluation and Agent Optimizer (GA) in the continuous improvement loop.",
        icon: Eye,
        color: "purple",
        link: "/services/foundry-tracing",
        features: ["Agent tracing", "Multi-turn evaluation", "Safety evaluation (preview)", "Agent Optimizer"]
      }
    ]
  }
];

interface ComparisonRow {
  category: string;
  capability: string;
  aws: { service: string; rating: "best" | "good" | "fair" | "none" };
  azure: { service: string; rating: "best" | "good" | "fair" | "none" };
  notes: string;
}

const comparisonData: ComparisonRow[] = [
  { category: "Models", capability: "First-party models", aws: { service: "Nova 2 Lite, Amazon Ergo (open weights)", rating: "good" }, azure: { service: "Microsoft MAI models", rating: "good" }, notes: "Both clouds now ship first-party models" },
  { category: "Models", capability: "OpenAI models", aws: { service: "Bedrock (GPT-6.2 Astra and Sol listed; Daybreak variants for eligible customers; gpt-oss)", rating: "good" }, azure: { service: "Foundry Models (first-party)", rating: "best" }, notes: "OpenAI models are first-party on Foundry and now in the Bedrock catalog; check model-by-model availability" },
  { category: "Models", capability: "Claude models", aws: { service: "Bedrock; on-premises via AWS AI Factories", rating: "best" }, azure: { service: "Foundry Models", rating: "good" }, notes: "Claude is on both; on-premises Claude is AWS only (HIPAA status not determined)" },
  { category: "Models", capability: "Model breadth", aws: { service: "19 providers incl. Anthropic, OpenAI, xAI", rating: "good" }, azure: { service: "11,000+ models (Foundry Models)", rating: "good" }, notes: "Check per-model, per-Region availability, not counts" },
  { category: "Agents", capability: "Agent runtime", aws: { service: "AgentCore", rating: "good" }, azure: { service: "Foundry Agent Service", rating: "good" }, notes: "Both GA; Bedrock Agents Classic is reported in maintenance" },
  { category: "Agents", capability: "Agent SDK", aws: { service: "Strands (Python, TypeScript)", rating: "good" }, azure: { service: "Microsoft Agent Framework", rating: "good" }, notes: "Microsoft Agent Framework superseded Semantic Kernel and AutoGen (both legacy) for agents; Strands ships Python and TypeScript SDKs" },
  { category: "Agents", capability: "Agent identity", aws: { service: "AgentCore Identity; IAM for agents (preview)", rating: "good" }, azure: { service: "Entra Agent ID", rating: "good" }, notes: "Each agent should act under its own revocable identity" },
  { category: "Agents", capability: "Policy outside the model", aws: { service: "AgentCore Policy (GA); Greenlight (preview)", rating: "best" }, azure: { service: "Foundry agent-level guardrails; Agent 365", rating: "good" }, notes: "AWS has a GA Cedar policy engine on tool calls" },
  { category: "RAG", capability: "Managed RAG", aws: { service: "Bedrock Managed Knowledge Base (GA) / Knowledge Bases", rating: "good" }, azure: { service: "Foundry IQ", rating: "good" }, notes: "Managed KB for S3, SharePoint, Confluence; Foundry IQ for Microsoft 365-centric estates" },
  { category: "RAG", capability: "Vector storage", aws: { service: "S3 Vectors, OpenSearch", rating: "good" }, azure: { service: "Azure AI Search (name unverified)", rating: "good" }, notes: "S3 Vectors for low cost at scale; OpenSearch for high QPS or hybrid search" },
  { category: "Document AI", capability: "OCR and document extraction", aws: { service: "Textract; Bedrock Data Automation", rating: "good" }, azure: { service: "Document Intelligence; Content Understanding", rating: "good" }, notes: "Core payer workload (claims, faxes, EOBs). Pick on a labeled golden set, not on demos" },
  { category: "Safety", capability: "Content filtering", aws: { service: "Bedrock Guardrails", rating: "good" }, azure: { service: "Content Safety (name unverified)", rating: "good" }, notes: "Filters reduce risk; they do not stop indirect prompt injection" },
  { category: "Ops", capability: "Evaluation", aws: { service: "AgentCore Evaluations (GA)", rating: "good" }, azure: { service: "Foundry evaluations (GA)", rating: "good" }, notes: "Validate any LLM judge against human labels" },
  { category: "Ops", capability: "Spend control", aws: { service: "Bedrock Gateway (gated preview)", rating: "fair" }, azure: { service: "Agent 365 cost management (preview)", rating: "fair" }, notes: "Both in preview; keep PHI off preview features" },
  { category: "Enterprise", capability: "Microsoft 365 integration", aws: { service: "Via connectors", rating: "fair" }, azure: { service: "Native Graph API, Foundry IQ", rating: "best" }, notes: "Azure has native Microsoft 365 integration" },
  { category: "Enterprise", capability: "HIPAA mechanics", aws: { service: "BAA via AWS Artifact; eligible list", rating: "good" }, azure: { service: "BAA in Product Terms by default", rating: "good" }, notes: "A BAA covers only listed services; preview features are generally out of scope" },
];

function RatingBadge({ rating, testId }: { rating: "best" | "good" | "fair" | "none"; testId?: string }) {
  const colors = {
    best: "bg-green-500/20 text-green-300",
    good: "bg-yellow-500/20 text-yellow-300",
    fair: "bg-orange-500/20 text-orange-300",
    none: "bg-red-500/20 text-red-300"
  };
  const icons = {
    best: CheckCircle,
    good: CheckCircle,
    fair: Minus,
    none: XCircle
  };
  const Icon = icons[rating];
  return (
    <Badge className={`${colors[rating]} text-xs`} data-testid={testId}>
      <Icon className="w-3 h-3 mr-1" />
      {rating.charAt(0).toUpperCase() + rating.slice(1)}
    </Badge>
  );
}

function ServiceGrid({ services, vendor }: { services: ServiceCategory[]; vendor: "aws" | "azure" }) {
  const colorClasses: Record<string, string> = {
    purple: "border-purple-500/30 bg-purple-500/5",
    blue: "border-blue-500/30 bg-blue-500/5",
    green: "border-green-500/30 bg-green-500/5",
    orange: "border-orange-500/30 bg-orange-500/5",
    red: "border-red-500/30 bg-red-500/5",
    cyan: "border-cyan-500/30 bg-cyan-500/5",
    yellow: "border-yellow-500/30 bg-yellow-500/5"
  };
  const iconColors: Record<string, string> = {
    purple: "text-purple-400",
    blue: "text-blue-400",
    green: "text-green-400",
    orange: "text-orange-400",
    red: "text-red-400",
    cyan: "text-cyan-400",
    yellow: "text-yellow-400"
  };

  return (
    <div className="space-y-12">
      {services.map((category) => (
        <section key={category.category}>
          <h2 className="text-2xl font-bold mb-6 text-foreground">{category.category}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {category.items.map((service) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={service.name} 
                  className={`${colorClasses[service.color]} hover-elevate`}
                  data-testid={`card-service-${vendor}-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <Icon className={`w-6 h-6 ${iconColors[service.color]}`} />
                      <CardTitle className="text-lg">{service.name}{UPDATED_SERVICES.has(service.name) && <> <NewBadge kind="updated" /></>}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                    {(() => {
                      const h = service.hipaa ?? (vendor === "azure" ? "check" : undefined);
                      return h ? (
                        <Badge className={`${HIPAA_LABEL[h].cls} text-[10px] mb-3`} data-testid={`badge-hipaa-${vendor}-${service.name.toLowerCase().replace(/\s+/g, '-')}`}>
                          {HIPAA_LABEL[h].text}
                        </Badge>
                      ) : null;
                    })()}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <Badge 
                          key={feature} 
                          variant="outline" 
                          className="text-xs"
                          data-testid={`badge-feature-${vendor}-${service.name.toLowerCase().replace(/\s+/g, '-')}-${idx}`}
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <Link 
                      href={service.link} 
                      className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1"
                      data-testid={`link-${vendor}-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      Learn more <ArrowRight className="w-3 h-3" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function ServicesCatalog() {
  const [activeTab, setActiveTab] = useState("aws");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const categories = Array.from(new Set(comparisonData.map(r => r.category)));
  const filteredComparison = filterCategory === "all" 
    ? comparisonData 
    : comparisonData.filter(r => r.category === filterCategory);

  return (
    <PageLayout>
      <ContentPage
        title="Cloud AI Services Catalog"
        subtitle="AWS and Azure services for building, deploying and operating enterprise AI agents (December 2026). For GCP and Databricks, see the Cloud Services Guide."
        badge="Multi-Cloud Reference"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/catalog" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Rewritten against the December 2026 cloud dossier. <Link href="/executive/tech/cloud" className="text-purple-400 hover:text-purple-300">Cloud Services Guide (AWS, Azure, GCP, Databricks)</Link></span>
        </div>
        <TLDRBox points={[
          "Both clouds now host OpenAI and Claude models and ship first-party models (Nova 2 and Ergo; MAI)",
          "AWS: AgentCore with GA Policy and Evaluations, Managed Knowledge Base, S3 Vectors, Textract and Bedrock Data Automation for documents",
          "Each AWS card shows its status on the AWS HIPAA eligible list (2026-11-16); new and preview services are not listed, so keep PHI off them",
          "Azure: Foundry Agent Service, Entra Agent ID, Foundry IQ and native Microsoft 365 integration",
          "Choose by where your data, identity and BAA already live, then check per-model, per-Region availability"
        ]} />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8" data-testid="services-tabs">
          <TabsList className="grid w-full grid-cols-3 h-auto gap-1 mb-8">
            <TabsTrigger value="aws" className="flex items-center gap-2" data-testid="tab-aws">
              <SiAmazon className="w-4 h-4" />
              AWS Services
            </TabsTrigger>
            <TabsTrigger value="azure" className="flex items-center gap-2" data-testid="tab-azure">
              <Cloud className="w-4 h-4" />
              Azure Services
            </TabsTrigger>
            <TabsTrigger value="compare" className="flex items-center gap-2" data-testid="tab-compare">
              <BarChart3 className="w-4 h-4" />
              Comparison
            </TabsTrigger>
          </TabsList>

          <TabsContent value="aws">
            <div className="mb-6 p-4 rounded-lg border border-orange-500/30 bg-orange-500/5" data-testid="callout-aws-summary">
              <div className="flex items-center gap-2 mb-2">
                <SiAmazon className="w-5 h-5 text-orange-400" />
                <span className="font-semibold text-orange-300" data-testid="text-aws-title">Amazon Web Services</span>
              </div>
              <p className="text-sm text-muted-foreground" data-testid="text-aws-summary">
                Bedrock (19 model providers), AgentCore for agents, Managed Knowledge Base for RAG. Best for organizations whose data and BAA are already on AWS.
              </p>
            </div>
            <ServiceGrid services={awsServices} vendor="aws" />
          </TabsContent>

          <TabsContent value="azure">
            <div className="mb-6 p-4 rounded-lg border border-blue-500/30 bg-blue-500/5" data-testid="callout-azure-summary">
              <div className="flex items-center gap-2 mb-2">
                <Cloud className="w-5 h-5 text-blue-400" />
                <span className="font-semibold text-blue-300" data-testid="text-azure-title">Microsoft Azure</span>
              </div>
              <p className="text-sm text-muted-foreground" data-testid="text-azure-summary">
                Microsoft Foundry with first-party OpenAI models, Foundry Agent Service and Entra Agent ID. Best for Microsoft 365, Entra and Fabric-centric enterprises.
              </p>
            </div>
            <ServiceGrid services={azureServices} vendor="azure" />
          </TabsContent>

          <TabsContent value="compare">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">AWS vs Azure: Feature Comparison <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-4">
                Ratings are a judgment of fit, not a benchmark. Filter by category.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge 
                  variant={filterCategory === "all" ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setFilterCategory("all")}
                  data-testid="filter-all"
                >
                  All
                </Badge>
                {categories.map(cat => (
                  <Badge 
                    key={cat}
                    variant={filterCategory === cat ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => setFilterCategory(cat)}
                    data-testid={`filter-${cat.toLowerCase()}`}
                  >
                    {cat}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm" data-testid="comparison-table">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Capability</th>
                    <th className="text-left py-3 px-4 font-medium text-orange-400">
                      <div className="flex items-center gap-2">
                        <SiAmazon className="w-4 h-4" /> AWS
                      </div>
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-blue-400">
                      <div className="flex items-center gap-2">
                        <Cloud className="w-4 h-4" /> Azure
                      </div>
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredComparison.map((row, idx) => (
                    <tr 
                      key={idx} 
                      className="border-b border-border/30 hover:bg-muted/30"
                      data-testid={`comparison-row-${idx}`}
                    >
                      <td className="py-3 px-4">
                        <div className="font-medium" data-testid={`text-capability-${idx}`}>{row.capability}</div>
                        <Badge variant="outline" className="text-[10px] mt-1" data-testid={`badge-category-${idx}`}>{row.category}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          <div className="text-foreground" data-testid={`text-aws-service-${idx}`}>{row.aws.service}</div>
                          <RatingBadge rating={row.aws.rating} testId={`badge-aws-rating-${idx}`} />
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          <div className="text-foreground" data-testid={`text-azure-service-${idx}`}>{row.azure.service}</div>
                          <RatingBadge rating={row.azure.rating} testId={`badge-azure-rating-${idx}`} />
                        </div>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground text-xs" data-testid={`text-notes-${idx}`}>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Card className="border-orange-500/30 bg-orange-500/5" data-testid="card-choose-aws">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <SiAmazon className="w-5 h-5 text-orange-400" />
                    Choose AWS When
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2" data-testid="item-aws-reason-0">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Your data, identity and BAA are already on AWS</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-aws-reason-1">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>You want GA policy enforcement outside the model (AgentCore Policy)</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-aws-reason-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Simple enterprise RAG via Managed Knowledge Base</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-aws-reason-3">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>You need Claude on-premises (AI Factories) or Ergo open weights</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 bg-blue-500/5" data-testid="card-choose-azure">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-blue-400" />
                    Choose Azure When
                   <NewBadge kind="updated" /></CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2" data-testid="item-azure-reason-0">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>You want OpenAI models first-party, with Entra Agent ID</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-azure-reason-1">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Deep Microsoft 365 integration via Graph API</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-azure-reason-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Fabric and OneLake are the client's data platform, so agents sit next to the data</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-azure-reason-3">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Existing enterprise Microsoft licensing and compliance</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Integration Patterns</h2>
          <p className="text-muted-foreground mb-6">
            Common architecture patterns for building agentic AI applications on each platform.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50" data-testid="card-pattern-aws-basic">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <SiAmazon className="w-4 h-4 text-orange-400" />
                  AWS Basic Agent Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4" data-testid="text-pattern-aws-basic-desc">
                  Minimal setup for production agents on AWS
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-purple-500/20 text-purple-300" data-testid="badge-stack-aws-basic-0">Bedrock</Badge>
                  <Badge className="bg-green-500/20 text-green-300" data-testid="badge-stack-aws-basic-1">Strands</Badge>
                  <Badge className="bg-rose-500/20 text-rose-300">AgentCore Policy</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300" data-testid="badge-stack-aws-basic-2">AgentCore</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300" data-testid="badge-stack-aws-basic-3">CloudWatch</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border/50" data-testid="card-pattern-azure-basic">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-blue-400" />
                  Azure Basic Agent Stack
                 <NewBadge kind="updated" /></CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4" data-testid="text-pattern-azure-basic-desc">
                  Minimal setup for production agents on Azure
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-blue-500/20 text-blue-300" data-testid="badge-stack-azure-basic-0">Foundry Models</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300" data-testid="badge-stack-azure-basic-1">Microsoft Agent Framework</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300" data-testid="badge-stack-azure-basic-2">Foundry Agent Service</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300" data-testid="badge-stack-azure-basic-3">Monitor</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border/50" data-testid="card-pattern-aws-rag">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <SiAmazon className="w-4 h-4 text-orange-400" />
                  AWS Enterprise RAG Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4" data-testid="text-pattern-aws-rag-desc">
                  Document-grounded agents with governance
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-purple-500/20 text-purple-300" data-testid="badge-stack-aws-rag-0">Managed Knowledge Base</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300" data-testid="badge-stack-aws-rag-1">S3 Vectors or OpenSearch</Badge>
                  <Badge className="bg-red-500/20 text-red-300" data-testid="badge-stack-aws-rag-2">Guardrails</Badge>
                  <Badge className="bg-yellow-500/20 text-yellow-300" data-testid="badge-stack-aws-rag-3">IAM</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border/50" data-testid="card-pattern-azure-rag">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-blue-400" />
                  Azure Enterprise RAG Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4" data-testid="text-pattern-azure-rag-desc">
                  Document-grounded agents with M365 integration
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-blue-500/20 text-blue-300" data-testid="badge-stack-azure-rag-0">Foundry Models</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300" data-testid="badge-stack-azure-rag-1">Foundry IQ</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300" data-testid="badge-stack-azure-rag-2">Graph API</Badge>
                  <Badge className="bg-red-500/20 text-red-300" data-testid="badge-stack-azure-rag-3">Content Safety</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
