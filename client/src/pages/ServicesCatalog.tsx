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
}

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
        description: "Unified API to access foundation models from Amazon, Anthropic, Meta, Cohere, and others. The AI engine powering the agentic ecosystem.",
        icon: Brain,
        color: "purple",
        link: "/services/bedrock",
        features: ["Claude, Llama, Titan, Nova models", "Knowledge Bases for RAG", "Guardrails", "Fine-tuning"]
      },
      {
        name: "Amazon Nova 2",
        description: "AWS's flagship foundation model family optimized for agentic workloads with best-in-class tool orchestration.",
        icon: Zap,
        color: "blue",
        link: "/services/nova",
        features: ["Nova 2 Pro (complex reasoning)", "Nova 2 Lite (high-volume)", "Nova 2 Sonic (real-time voice)", "Nova 2 Omni (multimodal)"]
      },
      {
        name: "Amazon SageMaker",
        description: "Fully managed machine learning service for building, training, and deploying custom models at scale.",
        icon: Cpu,
        color: "orange",
        link: "/architecture/foundation",
        features: ["Custom model training", "Hyperpod clusters", "Model registry", "MLOps pipelines"]
      },
      {
        name: "Reinforcement Fine-tuning",
        description: "Automated RLHF/RLAIF in Amazon Bedrock for 66% average accuracy gains over base models.",
        icon: Zap,
        color: "green",
        link: "/advanced/customization",
        features: ["RLHF automation", "Behavioral tuning", "Custom workflows", "Decision optimization"]
      }
    ]
  },
  {
    category: "Agent Runtime & Operations",
    items: [
      {
        name: "Amazon Bedrock AgentCore",
        description: "Fully managed, serverless platform for running, operating, and governing AI agents in production.",
        icon: Server,
        color: "purple",
        link: "/services/agentcore",
        features: ["Serverless Runtime", "Memory & Identity", "Observability", "Policy Enforcement"]
      },
      {
        name: "Strands Agents",
        description: "Open-source Python SDK for building autonomous AI agents with AWS integration.",
        icon: Code,
        color: "green",
        link: "/services/strands",
        features: ["Model-agnostic", "Tool integration", "Multi-agent (Swarm)", "AgentCore deployment"]
      },
      {
        name: "AgentCore Memory",
        description: "Fully managed memory service with short-term and long-term storage for personalized agent experiences.",
        icon: Database,
        color: "cyan",
        link: "/advanced/memory",
        features: ["Short-term memory", "Long-term semantic memory", "User preferences", "Privacy controls"]
      }
    ]
  },
  {
    category: "Data & Knowledge",
    items: [
      {
        name: "Knowledge Bases for Bedrock",
        description: "Managed RAG service that connects agents to your enterprise documents for grounded responses.",
        icon: FileText,
        color: "blue",
        link: "/advanced/rag",
        features: ["Automatic chunking", "Vector embeddings", "S3 integration", "Automatic citations"]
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
    category: "Security & Governance",
    items: [
      {
        name: "AWS IAM",
        description: "Identity and access management for fine-grained control over agent permissions and resource access.",
        icon: Key,
        color: "yellow",
        link: "/architecture/foundation",
        features: ["Role-based access", "Least privilege", "Service accounts", "Temporary credentials"]
      },
      {
        name: "Bedrock Guardrails",
        description: "Content filtering and safety controls to prevent harmful outputs and enforce responsible AI.",
        icon: Shield,
        color: "red",
        link: "/architecture/foundation",
        features: ["Content filtering", "PII detection", "Topic restrictions", "Custom policies"]
      },
      {
        name: "AWS Secrets Manager",
        description: "Secure storage and automatic rotation of API keys and credentials for external services.",
        icon: Key,
        color: "green",
        link: "/architecture/foundation",
        features: ["Automatic rotation", "Encrypted storage", "Audit logging", "Cross-account access"]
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
        features: ["Custom metrics", "Log insights", "Dashboards", "Automated alerts"]
      },
      {
        name: "AWS X-Ray",
        description: "Distributed tracing for analyzing agent execution paths and debugging latency issues.",
        icon: Eye,
        color: "purple",
        link: "/operations/observability",
        features: ["Request tracing", "Service maps", "Latency analysis", "Error tracking"]
      },
      {
        name: "AgentCore Evaluators",
        description: "13 pre-built LLM-as-judge evaluators for quality assessment of agent responses.",
        icon: MessageSquare,
        color: "cyan",
        link: "/operations/observability",
        features: ["Accuracy evaluation", "Hallucination detection", "Relevance scoring", "Custom evaluators"]
      }
    ]
  }
];

const azureServices: ServiceCategory[] = [
  {
    category: "Foundation Models & AI Platform",
    items: [
      {
        name: "Azure OpenAI Service",
        description: "Enterprise-grade access to OpenAI models including GPT-4o, o1, and o3 with Azure security and compliance.",
        icon: Brain,
        color: "blue",
        link: "/services/azure-openai",
        features: ["GPT-4o, o1, o3 models", "Content Safety", "Private endpoints", "Enterprise SLAs"]
      },
      {
        name: "Azure AI Foundry",
        description: "Unified platform for building, evaluating, and deploying generative AI applications.",
        icon: Zap,
        color: "purple",
        link: "/services/ai-foundry",
        features: ["Model catalog", "Prompt flow", "Evaluation tools", "Responsible AI"]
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
        name: "Fine-tuning & Customization",
        description: "Fine-tune OpenAI models on your data with Azure's managed infrastructure.",
        icon: Zap,
        color: "green",
        link: "/services/azure-finetune",
        features: ["GPT-4 fine-tuning", "Distillation", "Provisioned throughput", "Custom models"]
      }
    ]
  },
  {
    category: "Agent Runtime & Operations",
    items: [
      {
        name: "Azure AI Agent Service",
        description: "Managed service for building and deploying AI agents with built-in orchestration.",
        icon: Server,
        color: "blue",
        link: "/services/azure-agents",
        features: ["Agent orchestration", "Tool calling", "Code interpreter", "File search"]
      },
      {
        name: "Semantic Kernel",
        description: "Open-source SDK for building AI orchestration and agents with .NET, Python, and Java.",
        icon: Code,
        color: "purple",
        link: "/services/semantic-kernel",
        features: ["Multi-language SDK", "Plugin system", "Memory connectors", "Planners"]
      },
      {
        name: "Azure AI Search",
        description: "Enterprise search with vector, keyword, and hybrid retrieval for RAG applications.",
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
        name: "Azure AI Search (RAG)",
        description: "Built-in RAG capabilities with automatic chunking, vectorization, and retrieval.",
        icon: FileText,
        color: "blue",
        link: "/services/azure-rag",
        features: ["On Your Data", "Integrated vectorization", "Semantic chunking", "Citation support"]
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
        name: "Azure AI Content Safety",
        description: "Multi-modal content filtering for text, images, and prompts.",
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
        name: "Azure AI Foundry Tracing",
        description: "Built-in tracing for prompt flow and agent execution with OpenTelemetry.",
        icon: Eye,
        color: "purple",
        link: "/services/foundry-tracing",
        features: ["LLM tracing", "Token tracking", "Latency analysis", "Span visualization"]
      },
      {
        name: "Azure AI Evaluation",
        description: "Built-in evaluators for quality, safety, and performance assessment.",
        icon: MessageSquare,
        color: "cyan",
        link: "/services/azure-eval",
        features: ["Quality metrics", "Safety evaluation", "Groundedness", "Custom evaluators"]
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
  { category: "Models", capability: "First-party models", aws: { service: "Nova 2, Titan", rating: "good" }, azure: { service: "None (partner only)", rating: "none" }, notes: "AWS has proprietary models; Azure relies on OpenAI partnership" },
  { category: "Models", capability: "OpenAI models", aws: { service: "Via API Gateway", rating: "fair" }, azure: { service: "Azure OpenAI", rating: "best" }, notes: "Azure has exclusive enterprise access to latest OpenAI models" },
  { category: "Models", capability: "Open source models", aws: { service: "Llama, Mistral, Cohere", rating: "best" }, azure: { service: "Meta, Mistral (catalog)", rating: "good" }, notes: "Bedrock has broader OSS model selection" },
  { category: "Models", capability: "Model variety", aws: { service: "30+ models", rating: "best" }, azure: { service: "15+ models", rating: "good" }, notes: "Bedrock offers more model providers" },
  { category: "Agents", capability: "Agent runtime", aws: { service: "AgentCore", rating: "best" }, azure: { service: "AI Agent Service", rating: "good" }, notes: "AgentCore is more mature with memory & governance" },
  { category: "Agents", capability: "Agent SDK", aws: { service: "Strands (Python)", rating: "good" }, azure: { service: "Semantic Kernel (multi-lang)", rating: "best" }, notes: "SK supports .NET, Python, Java; Strands is Python-only" },
  { category: "Agents", capability: "Multi-agent orchestration", aws: { service: "Strands Swarm", rating: "good" }, azure: { service: "AutoGen integration", rating: "good" }, notes: "Both support multi-agent patterns" },
  { category: "RAG", capability: "Managed RAG", aws: { service: "Knowledge Bases", rating: "best" }, azure: { service: "On Your Data", rating: "good" }, notes: "AWS KB has more advanced chunking strategies" },
  { category: "RAG", capability: "Vector search", aws: { service: "OpenSearch, Aurora", rating: "good" }, azure: { service: "AI Search", rating: "best" }, notes: "Azure AI Search has superior hybrid search" },
  { category: "RAG", capability: "GraphRAG", aws: { service: "Neptune, Bedrock KB", rating: "best" }, azure: { service: "Cosmos DB, GraphRAG", rating: "good" }, notes: "AWS has deeper graph integration with KB" },
  { category: "Safety", capability: "Content filtering", aws: { service: "Bedrock Guardrails", rating: "best" }, azure: { service: "Content Safety", rating: "best" }, notes: "Both offer comprehensive content filtering" },
  { category: "Safety", capability: "PII detection", aws: { service: "Guardrails + Comprehend", rating: "best" }, azure: { service: "Content Safety", rating: "good" }, notes: "AWS has more granular PII controls" },
  { category: "Safety", capability: "Prompt injection defense", aws: { service: "Guardrails", rating: "good" }, azure: { service: "Prompt Shields", rating: "best" }, notes: "Azure Prompt Shields is more specialized" },
  { category: "Ops", capability: "LLM tracing", aws: { service: "X-Ray + AgentCore", rating: "good" }, azure: { service: "Foundry Tracing", rating: "best" }, notes: "Foundry has purpose-built LLM traces" },
  { category: "Ops", capability: "Evaluation", aws: { service: "AgentCore Evaluators", rating: "best" }, azure: { service: "AI Evaluation", rating: "good" }, notes: "AgentCore has more built-in evaluators" },
  { category: "Enterprise", capability: "M365 integration", aws: { service: "Via connectors", rating: "fair" }, azure: { service: "Native Graph API", rating: "best" }, notes: "Azure has native Microsoft 365 integration" },
  { category: "Enterprise", capability: "Fine-tuning", aws: { service: "RFT, Distillation", rating: "best" }, azure: { service: "GPT fine-tuning", rating: "good" }, notes: "AWS RFT offers automated RLHF" },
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
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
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
        subtitle="Complete guide to AWS and Azure services for building, deploying, and operating enterprise AI agents."
        badge="Multi-Cloud Reference"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/catalog" },
        ]}
      >
        <TLDRBox points={[
          "AWS excels in model variety (30+), managed agent runtime (AgentCore), and advanced RAG (Knowledge Bases)",
          "Azure leads in OpenAI access, Microsoft 365 integration, and enterprise ecosystem",
          "Both offer strong safety controls: Bedrock Guardrails vs Content Safety",
          "Choose based on existing cloud investment and specific capability needs"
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
                AWS offers the most comprehensive agentic AI stack with Amazon Bedrock, AgentCore, and 30+ foundation models. 
                Best for organizations wanting model flexibility and deep AWS integration.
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
                Azure provides tight integration with Microsoft 365 and exclusive access to the latest OpenAI models. 
                Best for enterprises invested in the Microsoft ecosystem.
              </p>
            </div>
            <ServiceGrid services={azureServices} vendor="azure" />
          </TabsContent>

          <TabsContent value="compare">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">AWS vs Azure: Feature Comparison</h2>
              <p className="text-muted-foreground mb-4">
                Detailed comparison of AI capabilities across both cloud platforms. Filter by category to focus on specific areas.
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
                      <span>You need access to 30+ foundation models from multiple providers</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-aws-reason-1">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Enterprise-grade agent runtime with memory and governance (AgentCore)</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-aws-reason-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Advanced RAG with Knowledge Bases and GraphRAG patterns</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-aws-reason-3">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Automated RLHF with Reinforcement Fine-tuning</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 bg-blue-500/5" data-testid="card-choose-azure">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-blue-400" />
                    Choose Azure When
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2" data-testid="item-azure-reason-0">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>You need exclusive access to latest OpenAI models (o1, o3)</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-azure-reason-1">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Deep Microsoft 365 integration via Graph API</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="item-azure-reason-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>Multi-language SDK support (.NET, Java, Python)</span>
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
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4" data-testid="text-pattern-azure-basic-desc">
                  Minimal setup for production agents on Azure
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-blue-500/20 text-blue-300" data-testid="badge-stack-azure-basic-0">Azure OpenAI</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300" data-testid="badge-stack-azure-basic-1">Semantic Kernel</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300" data-testid="badge-stack-azure-basic-2">AI Search</Badge>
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
                  <Badge className="bg-purple-500/20 text-purple-300" data-testid="badge-stack-aws-rag-0">Bedrock + KB</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300" data-testid="badge-stack-aws-rag-1">OpenSearch</Badge>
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
                  <Badge className="bg-blue-500/20 text-blue-300" data-testid="badge-stack-azure-rag-0">Azure OpenAI</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300" data-testid="badge-stack-azure-rag-1">AI Search</Badge>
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
