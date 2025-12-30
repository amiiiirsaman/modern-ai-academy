import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Database, 
  Code, 
  Globe, 
  Brain, 
  Settings, 
  FileText,
  Calculator,
  Link,
  Bot,
  Shield,
  Clock,
  HardDrive,
  Cloud,
  Cpu
} from "lucide-react";
import { SiAmazon, SiGooglecloud } from "react-icons/si";

interface ToolCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  subcategories: {
    name: string;
    aws: string[];
    azure: string[];
    gcp: string[];
  }[];
}

const toolCategories: ToolCategory[] = [
  {
    id: "data-access",
    title: "Data Access & Retrieval",
    icon: <Database className="w-5 h-5" />,
    description: "Tools for knowledge bases, RAG, datastores, and document processing",
    subcategories: [
      {
        name: "Knowledge Bases / RAG",
        aws: ["Amazon Bedrock Knowledge Bases", "OpenSearch Serverless", "Aurora PG + pgvector"],
        azure: ["Azure AI Search (Cognitive Search)", "Cosmos DB + vector search", "Fabric OneLake"],
        gcp: ["Vertex AI Search & Conversation", "AlloyDB / Cloud SQL + pgvector", "BigQuery vector search"]
      },
      {
        name: "Datastores / Queries",
        aws: ["RDS", "Aurora", "DynamoDB", "Redshift", "Athena", "OpenSearch", "Timestream"],
        azure: ["Azure SQL Database", "Cosmos DB", "Synapse Analytics", "Azure Data Explorer"],
        gcp: ["Cloud SQL", "AlloyDB", "BigQuery", "Spanner", "Bigtable"]
      },
      {
        name: "File I/O / Documents",
        aws: ["S3", "EFS", "FSx", "Textract", "Rekognition", "Comprehend"],
        azure: ["Blob Storage", "Data Lake Storage Gen2", "Form Recognizer", "Document Intelligence"],
        gcp: ["Cloud Storage", "Document AI", "Vision API"]
      }
    ]
  },
  {
    id: "computation",
    title: "Computation & Transformation",
    icon: <Calculator className="w-5 h-5" />,
    description: "Serverless compute, code execution, and data processing tools",
    subcategories: [
      {
        name: "Math / Calculator (Serverless)",
        aws: ["Lambda", "Step Functions"],
        azure: ["Azure Functions", "Logic Apps"],
        gcp: ["Cloud Functions", "Cloud Run jobs"]
      },
      {
        name: "Code Execution / Data Processing",
        aws: ["SageMaker Notebooks/Processing", "EMR", "Glue", "Lambda", "ECS/EKS"],
        azure: ["Azure Machine Learning", "Synapse Spark", "Databricks", "Functions", "Container Apps"],
        gcp: ["Vertex AI Workbench / Pipelines", "Dataproc", "Dataflow", "Cloud Run"]
      },
      {
        name: "Parsing & Formatting (JSON, CSV, dates)",
        aws: ["Lambda/SageMaker code", "Glue for ETL"],
        azure: ["Functions/Synapse/AML code", "Data Factory for ETL"],
        gcp: ["Cloud Functions/Run", "Dataflow for ETL"]
      }
    ]
  },
  {
    id: "external-systems",
    title: "External Systems & APIs",
    icon: <Globe className="w-5 h-5" />,
    description: "HTTP callers, business app connectors, and automation tools",
    subcategories: [
      {
        name: "HTTP / API Caller",
        aws: ["Lambda", "API Gateway", "Bedrock Agents tool calling Lambda/HTTPS"],
        azure: ["Logic Apps", "Functions", "API Management", "Azure OpenAI + Functions"],
        gcp: ["Cloud Functions", "Cloud Run", "API Gateway", "Vertex AI Extensions"]
      },
      {
        name: "Business Apps (Connectors)",
        aws: ["AppFlow (Salesforce, Slack, etc.)", "Step Functions + Lambda integrations", "Bedrock Agent tools via Lambda"],
        azure: ["Logic Apps + 100s of connectors", "Office 365, Dynamics, ServiceNow integrations"],
        gcp: ["Workflows + connectors", "AppSheet/Apps Script", "Vertex AI Extensions (Workspace, BigQuery)"]
      },
      {
        name: "Automation / RPA / Browser Control",
        aws: ["Lambda/ECS/EKS with Playwright/Puppeteer", "Systems Manager"],
        azure: ["Power Automate Desktop / Cloud Flows", "Functions with Playwright"],
        gcp: ["Cloud Run/Functions with Playwright", "Workflows orchestration"]
      }
    ]
  },
  {
    id: "model-ml",
    title: "Model & ML Tools",
    icon: <Brain className="w-5 h-5" />,
    description: "LLM invocation, vision, speech, training, and fine-tuning",
    subcategories: [
      {
        name: "Model Invocation (LLMs, Vision, Speech)",
        aws: ["Amazon Bedrock (Claude, Llama, Nova)", "Comprehend", "Transcribe", "Translate", "Rekognition", "SageMaker endpoints"],
        azure: ["Azure OpenAI Service (GPT-4.x, Phi)", "Azure AI Vision", "Speech", "Language", "ML endpoints"],
        gcp: ["Vertex AI Gen AI (Gemini, Codey)", "Vision", "Speech-to-Text", "Natural Language", "custom endpoints"]
      },
      {
        name: "Training / Fine-tuning / Batch Inference",
        aws: ["SageMaker Training & Batch Transform", "SageMaker Pipelines", "Trainium/Inferentia", "Bedrock model customization"],
        azure: ["Azure Machine Learning pipelines", "Azure OpenAI fine-tuning", "Azure Databricks ML"],
        gcp: ["Vertex AI Training", "custom jobs", "AutoML", "Vertex AI Pipelines", "Gemini fine-tuning"]
      }
    ]
  },
  {
    id: "utility",
    title: "Utility & Orchestration",
    icon: <Settings className="w-5 h-5" />,
    description: "Memory, state management, scheduling, workflows, and security",
    subcategories: [
      {
        name: "Memory / State (Session & Long-term)",
        aws: ["DynamoDB", "ElastiCache (Redis)", "RDS/Aurora", "Bedrock Agents Memory"],
        azure: ["Cosmos DB", "Azure Cache for Redis", "Azure SQL"],
        gcp: ["Firestore", "Memorystore (Redis)", "Cloud SQL"]
      },
      {
        name: "Scheduling & Workflow",
        aws: ["Step Functions", "EventBridge Scheduler", "Batch", "MWAA (Airflow)"],
        azure: ["Logic Apps", "Data Factory triggers", "Functions timers", "Azure Batch"],
        gcp: ["Cloud Workflows", "Cloud Scheduler", "Composer (Airflow)", "Batch"]
      },
      {
        name: "Security & Identity",
        aws: ["IAM", "Cognito", "STS", "Secrets Manager", "KMS", "Bedrock Guardrails"],
        azure: ["Entra ID (Azure AD)", "Managed Identities", "Key Vault", "RBAC", "Azure AI Content Safety"],
        gcp: ["Cloud IAM", "Workload Identity", "Secret Manager", "KMS", "Vertex AI Safety filters"]
      }
    ]
  }
];

function CloudIcon({ cloud }: { cloud: "aws" | "azure" | "gcp" }) {
  const icons = {
    aws: <SiAmazon className="w-4 h-4" />,
    azure: <Cloud className="w-4 h-4" />,
    gcp: <SiGooglecloud className="w-4 h-4" />
  };
  const colors = {
    aws: "text-orange-500",
    azure: "text-blue-500",
    gcp: "text-red-500"
  };
  return <span className={colors[cloud]}>{icons[cloud]}</span>;
}

function ServiceBadge({ service }: { service: string }) {
  return (
    <Badge variant="secondary" className="text-xs font-normal whitespace-nowrap">
      {service}
    </Badge>
  );
}

function ToolCategoryCard({ category }: { category: ToolCategory }) {
  return (
    <Card className="mb-6" data-testid={`card-tool-${category.id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-purple-400">
            {category.icon}
          </div>
          <div>
            <CardTitle className="text-lg">{category.title}</CardTitle>
            <p className="text-sm text-muted-foreground">{category.description}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid={`table-${category.id}`}>
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-semibold text-muted-foreground w-1/4">Subcategory</th>
                <th className="text-left py-3 px-2 w-1/4">
                  <div className="flex items-center gap-2">
                    <CloudIcon cloud="aws" />
                    <span className="font-semibold text-orange-500">AWS</span>
                  </div>
                </th>
                <th className="text-left py-3 px-2 w-1/4">
                  <div className="flex items-center gap-2">
                    <CloudIcon cloud="azure" />
                    <span className="font-semibold text-blue-500">Azure</span>
                  </div>
                </th>
                <th className="text-left py-3 px-2 w-1/4">
                  <div className="flex items-center gap-2">
                    <CloudIcon cloud="gcp" />
                    <span className="font-semibold text-red-500">GCP</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {category.subcategories.map((sub, idx) => (
                <tr key={sub.name} className={idx < category.subcategories.length - 1 ? "border-b border-border/50" : ""}>
                  <td className="py-3 px-2 font-medium text-foreground align-top">{sub.name}</td>
                  <td className="py-3 px-2 align-top">
                    <div className="flex flex-wrap gap-1">
                      {sub.aws.map((service) => (
                        <ServiceBadge key={service} service={service} />
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-2 align-top">
                    <div className="flex flex-wrap gap-1">
                      {sub.azure.map((service) => (
                        <ServiceBadge key={service} service={service} />
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-2 align-top">
                    <div className="flex flex-wrap gap-1">
                      {sub.gcp.map((service) => (
                        <ServiceBadge key={service} service={service} />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function ComparisonSummary() {
  const summaryData = [
    {
      category: "RAG & Vector Search",
      aws: "Bedrock Knowledge Bases",
      azure: "Azure AI Search",
      gcp: "Vertex AI Search",
      icon: <Database className="w-4 h-4" />
    },
    {
      category: "Serverless Compute",
      aws: "Lambda",
      azure: "Azure Functions",
      gcp: "Cloud Functions",
      icon: <Cpu className="w-4 h-4" />
    },
    {
      category: "LLM Platform",
      aws: "Amazon Bedrock",
      azure: "Azure OpenAI",
      gcp: "Vertex AI",
      icon: <Brain className="w-4 h-4" />
    },
    {
      category: "Workflow Orchestration",
      aws: "Step Functions",
      azure: "Logic Apps",
      gcp: "Cloud Workflows",
      icon: <Settings className="w-4 h-4" />
    },
    {
      category: "Document Processing",
      aws: "Textract",
      azure: "Document Intelligence",
      gcp: "Document AI",
      icon: <FileText className="w-4 h-4" />
    },
    {
      category: "Memory / State",
      aws: "DynamoDB + ElastiCache",
      azure: "Cosmos DB + Redis",
      gcp: "Firestore + Memorystore",
      icon: <HardDrive className="w-4 h-4" />
    },
    {
      category: "API Gateway",
      aws: "API Gateway",
      azure: "API Management",
      gcp: "API Gateway",
      icon: <Link className="w-4 h-4" />
    },
    {
      category: "Security & Identity",
      aws: "IAM + Cognito + KMS",
      azure: "Entra ID + Key Vault",
      gcp: "Cloud IAM + Secret Manager",
      icon: <Shield className="w-4 h-4" />
    }
  ];

  return (
    <Card className="mb-8" data-testid="card-comparison-summary">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cloud className="w-5 h-5 text-cyan-400" />
          Quick Cloud Comparison
        </CardTitle>
        <p className="text-sm text-muted-foreground">Key services for agentic AI across major cloud providers</p>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-comparison-summary">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-semibold text-muted-foreground">Category</th>
                <th className="text-left py-3 px-2">
                  <div className="flex items-center gap-2">
                    <CloudIcon cloud="aws" />
                    <span className="font-semibold text-orange-500">AWS</span>
                  </div>
                </th>
                <th className="text-left py-3 px-2">
                  <div className="flex items-center gap-2">
                    <CloudIcon cloud="azure" />
                    <span className="font-semibold text-blue-500">Azure</span>
                  </div>
                </th>
                <th className="text-left py-3 px-2">
                  <div className="flex items-center gap-2">
                    <CloudIcon cloud="gcp" />
                    <span className="font-semibold text-red-500">GCP</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {summaryData.map((row, idx) => (
                <tr key={row.category} className={idx < summaryData.length - 1 ? "border-b border-border/50" : ""}>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <span className="text-cyan-400">{row.icon}</span>
                      <span className="font-medium">{row.category}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-orange-400/80">{row.aws}</td>
                  <td className="py-3 px-2 text-blue-400/80">{row.azure}</td>
                  <td className="py-3 px-2 text-red-400/80">{row.gcp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AgentTools() {
  return (
    <div className="min-h-screen bg-background" data-testid="page-agent-tools">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-background to-blue-900/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent" />
        
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-4 border-cyan-500/50 text-cyan-400">
              <Bot className="w-3 h-3 mr-1" />
              Agent Tools
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
              Agent Tool Categories
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
              A comprehensive mapping of tool categories to cloud services for designing agents and agentic systems on AWS, Azure, and GCP.
            </p>
            
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                <SiAmazon className="w-3 h-3 mr-1" />
                AWS
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                <Cloud className="w-3 h-3 mr-1" />
                Azure
              </Badge>
              <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                <SiGooglecloud className="w-3 h-3 mr-1" />
                GCP
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-6 pb-16">
        {/* Quick Summary */}
        <ComparisonSummary />

        {/* Category Navigation */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-left">Detailed Tool Categories</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {toolCategories.map((cat) => (
              <a 
                key={cat.id} 
                href={`#${cat.id}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-card border border-border text-sm hover-elevate"
                data-testid={`link-category-${cat.id}`}
              >
                {cat.icon}
                <span>{cat.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Detailed Categories */}
        {toolCategories.map((category) => (
          <div key={category.id} id={category.id}>
            <ToolCategoryCard category={category} />
          </div>
        ))}

        {/* Design Principles */}
        <Card className="mt-8" data-testid="card-design-principles">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-purple-400" />
              Agent Tool Design Principles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Tool Selection Criteria</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">1.</span>
                    <span><strong className="text-foreground">Latency Requirements</strong> - Choose serverless for quick tasks, containers for complex processing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">2.</span>
                    <span><strong className="text-foreground">Data Locality</strong> - Keep tools close to data sources to minimize transfer costs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">3.</span>
                    <span><strong className="text-foreground">State Management</strong> - Use managed services for session and long-term memory</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">4.</span>
                    <span><strong className="text-foreground">Cost Optimization</strong> - Balance managed services vs. custom implementations</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Multi-Cloud Considerations</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">1.</span>
                    <span><strong className="text-foreground">Abstraction Layers</strong> - Use framework abstractions (LangChain, etc.) for portability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">2.</span>
                    <span><strong className="text-foreground">API Standardization</strong> - Prefer OpenAI-compatible APIs where available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">3.</span>
                    <span><strong className="text-foreground">Vendor Lock-in</strong> - Evaluate switching costs for each tool category</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">4.</span>
                    <span><strong className="text-foreground">Regional Availability</strong> - Check service availability in target regions</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
