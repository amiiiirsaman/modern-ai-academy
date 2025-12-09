import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Link } from "wouter";
import { 
  Cpu, Database, Brain, Eye, Shield, Globe, Server, 
  Code, Zap, Cloud, Key, BarChart3, FileText, 
  Search, MessageSquare, Users, Lightbulb, ArrowRight
} from "lucide-react";

const services = [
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
        link: "/services/sagemaker",
        features: ["Custom model training", "Hyperparameter tuning", "Model registry", "MLOps pipelines"]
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
        name: "Amazon Neptune",
        description: "Fully managed graph database for building knowledge graphs and enabling GraphRAG patterns.",
        icon: Globe,
        color: "purple",
        link: "/advanced/knowledge-graphs",
        features: ["Knowledge graphs", "GraphRAG", "Explainable AI", "Complex relationships"]
      },
      {
        name: "Amazon Aurora",
        description: "High-performance relational database with Serverless v2 for text-to-SQL agent capabilities.",
        icon: Database,
        color: "orange",
        link: "/services/aurora",
        features: ["PostgreSQL/MySQL compatible", "Serverless scaling", "RDS Data API", "Text-to-SQL agents"]
      },
      {
        name: "Amazon OpenSearch",
        description: "Managed search and analytics service for semantic search and vector-based retrieval.",
        icon: Search,
        color: "blue",
        link: "/services/opensearch",
        features: ["Vector search", "Semantic search", "Hybrid retrieval", "Real-time analytics"]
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
        link: "/services/secrets-manager",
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
  },
  {
    category: "Enterprise Applications",
    items: [
      {
        name: "Amazon Q Business",
        description: "Generative AI assistant for enterprise knowledge work, connected to your company data.",
        icon: MessageSquare,
        color: "purple",
        link: "/applications",
        features: ["Enterprise search", "Document Q&A", "Workflow automation", "Connector library"]
      },
      {
        name: "Amazon Q Developer",
        description: "AI-powered coding assistant for developers with code generation and transformation.",
        icon: Code,
        color: "blue",
        link: "/applications",
        features: ["Code completion", "Code transformation", "Security scanning", "CLI integration"]
      },
      {
        name: "Amazon Connect",
        description: "Cloud contact center with AI-powered customer service agents and analytics.",
        icon: Users,
        color: "orange",
        link: "/applications",
        features: ["Voice & chat bots", "Agent assist", "Real-time analytics", "Workforce management"]
      },
      {
        name: "AWS Transform",
        description: "AI-powered application modernization for legacy Windows and mainframe applications.",
        icon: Zap,
        color: "green",
        link: "/applications",
        features: [".NET modernization", "Database migration", "Code analysis", "Automated refactoring"]
      }
    ]
  }
];

export default function ServicesCatalog() {
  return (
    <PageLayout>
      <ContentPage
        title="AWS Services Catalog"
        subtitle="Complete guide to 20+ AWS services for building, deploying, and operating enterprise AI agents."
        badge="Full Service Reference"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/catalog" },
        ]}
      >
        <Card className="border-amber-500/30 bg-amber-500/5 mb-12">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                <p className="text-muted-foreground">
                  The AWS Agentic AI portfolio is designed as an integrated stack. Rather than evaluating services in isolation, focus on how they work together: Bedrock for models, AgentCore for runtime, Neptune for knowledge graphs, CloudWatch for observability. This integrated approach dramatically reduces operational overhead.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {services.map((category) => (
          <section key={category.category} className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-foreground">{category.category}</h2>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {category.items.map((service) => {
                const Icon = service.icon;
                const colorClasses = {
                  purple: "border-purple-500/30 bg-purple-500/5",
                  blue: "border-blue-500/30 bg-blue-500/5",
                  green: "border-green-500/30 bg-green-500/5",
                  orange: "border-orange-500/30 bg-orange-500/5",
                  red: "border-red-500/30 bg-red-500/5",
                  cyan: "border-cyan-500/30 bg-cyan-500/5",
                  yellow: "border-yellow-500/30 bg-yellow-500/5"
                };
                const iconColors = {
                  purple: "text-purple-400",
                  blue: "text-blue-400",
                  green: "text-green-400",
                  orange: "text-orange-400",
                  red: "text-red-400",
                  cyan: "text-cyan-400",
                  yellow: "text-yellow-400"
                };
                
                return (
                  <Card key={service.name} className={`${colorClasses[service.color as keyof typeof colorClasses]} hover-elevate`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <Icon className={`w-6 h-6 ${iconColors[service.color as keyof typeof iconColors]}`} />
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.features.map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Link href={service.link} className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1" data-testid={`link-${service.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        Learn more <ArrowRight className="w-3 h-3" />
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        ))}

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Integration Patterns</h2>
          <p className="text-muted-foreground mb-6">
            These services are designed to work together seamlessly. Here are the most common integration patterns:
          </p>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Basic Agent Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Minimal setup for production agents
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-purple-500/20 text-purple-300">Bedrock</Badge>
                  <Badge className="bg-green-500/20 text-green-300">Strands</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300">AgentCore</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300">CloudWatch</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Enterprise RAG Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Document-grounded agents with governance
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-purple-500/20 text-purple-300">Bedrock + KB</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300">OpenSearch</Badge>
                  <Badge className="bg-red-500/20 text-red-300">Guardrails</Badge>
                  <Badge className="bg-yellow-500/20 text-yellow-300">IAM</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Knowledge Graph Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Explainable AI with complex relationships
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-purple-500/20 text-purple-300">Bedrock</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300">Neptune</Badge>
                  <Badge className="bg-orange-500/20 text-orange-300">Aurora</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300">Memory</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Multi-Agent Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Collaborative specialist agents
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-green-500/20 text-green-300">Strands Swarm</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300">AgentCore</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300">A2A Gateway</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300">X-Ray</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
