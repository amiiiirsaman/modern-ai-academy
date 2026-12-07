/**
 * Cloud services guide data for /executive/tech/cloud.
 *
 * Source: docs/investigations/cloud-services-2026-12.md (as of 2026-12-06).
 * Every name and number here comes from that dossier. Items the dossier
 * marks UNVERIFIED are either left out or carry `unverified: true`.
 * `isNew` marks re:Invent 2026 and other late-2026 (Nov to Dec) items.
 * The "Private networking", "Resilience / DR", "Managed containers",
 * "Queues and events", "API gateway" and "Keys and secrets" rows, and the
 * GCP "Cost tools" cell, use long-standing
 * vendor product names from vendor docs, not the dossier; `updated` marks
 * rows added or corrected in the December 2026 SME review.
 */

export type CloudKey = "aws" | "azure" | "gcp" | "databricks";

export const CLOUD_ORDER: CloudKey[] = ["aws", "azure", "gcp", "databricks"];

export const CLOUD_NAMES: Record<CloudKey, string> = {
  aws: "AWS",
  azure: "Azure",
  gcp: "GCP",
  databricks: "Databricks",
};

export interface ServiceItem {
  name: string;
  detail?: string;
  status?: string;
  isNew?: boolean;
  unverified?: boolean;
}

export interface RosettaRow {
  capability: string;
  /** Row added or corrected in the December 2026 SME review. */
  updated?: boolean;
  /** An empty list renders as "Not covered in source". */
  cells: Record<CloudKey, ServiceItem[]>;
}

export const SOURCE_AS_OF = "2026-12-06";

export const rosettaRows: RosettaRow[] = [
  {
    capability: "Foundation model access",
    cells: {
      aws: [
        { name: "Amazon Bedrock" },
        { name: "Claude on-premises (AWS AI Factories)", isNew: true },
      ],
      azure: [{ name: "Microsoft Foundry (Foundry Models)" }],
      gcp: [{ name: "Model Garden (Gemini Enterprise Agent Platform)" }],
      databricks: [{ name: "Model Serving (pay-per-token Foundation Models)" }],
    },
  },
  {
    capability: "Agent runtime / agent builder",
    cells: {
      aws: [
        { name: "Amazon Bedrock AgentCore", status: "GA" },
        { name: "Claude Managed Agents for Bedrock", status: "Preview", isNew: true },
      ],
      azure: [{ name: "Foundry Agent Service", status: "GA", isNew: true }],
      gcp: [{ name: "Agent Development Kit (ADK)" }, { name: "Agent Engine" }],
      databricks: [{ name: "Agent Bricks" }],
    },
  },
  {
    capability: "RAG / vector search",
    cells: {
      aws: [
        { name: "Bedrock Managed Knowledge Base", status: "GA" },
        { name: "Amazon S3 Vectors", status: "GA" },
        { name: "OpenSearch Service vector engine" },
      ],
      azure: [{ name: "Foundry IQ", isNew: true }],
      gcp: [{ name: "RAG Engine" }, { name: "Vector Search" }],
      databricks: [{ name: "Vector Search" }],
    },
  },
  {
    capability: "OCR and document AI",
    cells: {
      aws: [{ name: "Amazon Textract" }, { name: "Bedrock Data Automation", status: "GA" }],
      azure: [{ name: "Azure Document Intelligence" }, { name: "Azure Content Understanding" }],
      gcp: [{ name: "Document AI" }, { name: "Document AI Warehouse" }],
      databricks: [{ name: "ai_parse_document", status: "GA" }, { name: "ai_extract" }, { name: "ai_classify" }],
    },
  },
  {
    capability: "Object storage",
    cells: {
      aws: [{ name: "Amazon S3" }, { name: "S3 Tables (Apache Iceberg)" }],
      azure: [{ name: "Azure Blob / ADLS Gen2" }],
      gcp: [{ name: "Cloud Storage" }],
      databricks: [{ name: "Delta Lake and Iceberg tables", detail: "Runs on AWS, Azure, GCP" }],
    },
  },
  {
    capability: "Data warehouse / lakehouse",
    cells: {
      aws: [
        { name: "Amazon Redshift" },
        { name: "Amazon Athena" },
        { name: "Athena powered by DuckDB", status: "Preview", isNew: true },
      ],
      azure: [{ name: "Microsoft Fabric / OneLake" }],
      gcp: [{ name: "BigQuery" }],
      databricks: [{ name: "Lakehouse (Delta Lake, Iceberg)" }, { name: "Serverless SQL warehouses" }],
    },
  },
  {
    capability: "Catalog and governance",
    cells: {
      aws: [
        { name: "AWS Glue Data Catalog" },
        { name: "AWS Lake Formation" },
        { name: "AWS Context", status: "GA", isNew: true },
      ],
      azure: [{ name: "Microsoft Purview (AI data security)" }, { name: "Microsoft Agent 365" }],
      gcp: [{ name: "Semantic governance (Agent Platform)" }],
      databricks: [{ name: "Unity Catalog" }],
    },
  },
  {
    capability: "ML training / deployment",
    cells: {
      aws: [{ name: "Amazon SageMaker AI", detail: "Training, HyperPod, endpoints" }],
      azure: [{ name: "Foundry Managed Training", status: "Preview", isNew: true }],
      gcp: [{ name: "Training, tuning and prediction endpoints (Agent Platform)" }],
      databricks: [{ name: "AI Runtime" }, { name: "Model Serving" }],
    },
  },
  {
    capability: "Serverless compute",
    updated: true,
    cells: {
      aws: [{ name: "AWS Lambda" }],
      azure: [{ name: "Azure Functions", detail: "Foundry serverless deployments are model hosting, not the Lambda equivalent." }],
      gcp: [{ name: "Cloud Run" }, { name: "Cloud Run functions" }],
      databricks: [{ name: "Serverless compute (jobs, notebooks, SQL)" }],
    },
  },
  {
    capability: "Managed containers (no cluster)",
    updated: true,
    cells: {
      aws: [{ name: "Amazon ECS on AWS Fargate" }],
      azure: [{ name: "Azure Container Apps" }, { name: "Azure App Service" }],
      gcp: [{ name: "Cloud Run" }],
      databricks: [{ name: "Databricks Apps" }],
    },
  },
  {
    capability: "Containers / Kubernetes",
    updated: true,
    cells: {
      aws: [{ name: "Amazon EKS" }],
      azure: [{ name: "AKS" }, { name: "Foundry on AKS", status: "Preview", isNew: true }],
      gcp: [{ name: "GKE" }],
      databricks: [{ name: "Not applicable", detail: "Databricks runs its own compute; use Databricks Apps for app hosting." }],
    },
  },
  {
    capability: "Queues and events",
    updated: true,
    cells: {
      aws: [{ name: "Amazon SQS" }, { name: "Amazon SNS" }, { name: "Amazon EventBridge" }, { name: "Amazon MSK (managed Kafka)" }],
      azure: [{ name: "Azure Service Bus" }, { name: "Azure Event Grid" }, { name: "Azure Event Hubs" }],
      gcp: [{ name: "Pub/Sub" }, { name: "Eventarc" }],
      databricks: [{ name: "Uses the host cloud's queues", detail: "Plus Structured Streaming for stream processing." }],
    },
  },
  {
    capability: "API gateway",
    updated: true,
    cells: {
      aws: [{ name: "Amazon API Gateway" }],
      azure: [{ name: "Azure API Management" }],
      gcp: [{ name: "Apigee" }, { name: "API Gateway" }],
      databricks: [{ name: "Not applicable", detail: "Front Databricks endpoints with the host cloud's gateway." }],
    },
  },
  {
    capability: "Keys and secrets",
    updated: true,
    cells: {
      aws: [{ name: "AWS KMS" }, { name: "AWS Secrets Manager" }],
      azure: [{ name: "Azure Key Vault" }],
      gcp: [{ name: "Cloud KMS" }, { name: "Secret Manager" }],
      databricks: [{ name: "Databricks secrets", detail: "Customer-managed keys come from the host cloud KMS." }],
    },
  },
  {
    capability: "Workflow orchestration",
    cells: {
      aws: [{ name: "AWS Step Functions" }, { name: "Amazon MWAA" }, { name: "SageMaker AI Pipelines" }],
      azure: [{ name: "Azure Machine Learning pipelines", unverified: true }],
      gcp: [{ name: "Pipelines (Agent Platform)" }],
      databricks: [{ name: "Lakeflow Jobs" }],
    },
  },
  {
    capability: "Identity",
    updated: true,
    cells: {
      aws: [
        { name: "AWS IAM" },
        { name: "AWS IAM for agents", status: "Preview", isNew: true },
      ],
      azure: [
        { name: "Microsoft Entra ID", detail: "The IAM equivalent." },
        { name: "Microsoft Entra Agent ID", isNew: true, detail: "Agent-specific identity on top of Entra ID." },
      ],
      gcp: [{ name: "Identity and IAM" }],
      databricks: [{ name: "Unity Catalog and Contextual Policies" }],
    },
  },
  {
    capability: "Private networking (no public data path)",
    updated: true,
    cells: {
      aws: [{ name: "AWS PrivateLink / VPC endpoints", detail: "Bedrock and AgentCore reachable without the public internet." }],
      azure: [{ name: "Azure Private Link / private endpoints" }],
      gcp: [{ name: "Private Service Connect" }, { name: "VPC Service Controls", detail: "Service perimeter against data exfiltration." }],
      databricks: [{ name: "Databricks PrivateLink", detail: "Front-end (users to workspace) and back-end (compute to control plane)." }],
    },
  },
  {
    capability: "Resilience / DR",
    updated: true,
    cells: {
      aws: [{ name: "Multi-AZ by default; multi-Region for DR", detail: "AWS Backup, AWS Elastic Disaster Recovery. For Bedrock, a US geographic inference profile adds Region failover within the US." }],
      azure: [{ name: "Availability zones; Azure Site Recovery and Azure Backup" }],
      gcp: [{ name: "Regional and multi-regional services; Backup and DR Service" }],
      databricks: [{ name: "Customer-designed cross-Region DR (workspace and Unity Catalog replication)", unverified: true }],
    },
  },
  {
    capability: "Pricing model",
    cells: {
      aws: [
        { name: "Bedrock: per token on demand, batch, Provisioned Throughput", isNew: true, detail: "Legacy models can move to higher extended-access pricing before end of life. Example: Amazon Ergo $1 / $3 per 1M tokens." },
        { name: "AgentCore: consumption-based per component", unverified: true },
      ],
      azure: [{ name: "Foundry Models: per token and provisioned throughput", detail: "Per-SKU detail not confirmed." }],
      gcp: [{ name: "Per-token models; Vector Search by data size, QPS, nodes; Pipelines $0.03 per run" }],
      databricks: [{ name: "DBU consumption; pay-per-token Foundation Models", detail: "Rates not confirmed." }],
    },
  },
  {
    capability: "Monitoring",
    cells: {
      aws: [
        { name: "AgentCore Observability" },
        { name: "CloudWatch Observations", status: "Preview", isNew: true },
      ],
      azure: [{ name: "Foundry tracing and evaluations", status: "GA" }],
      gcp: [{ name: "Traces, Topology, Online monitoring" }],
      databricks: [{ name: "Agent Traces and Monitoring (LakeWatch)" }],
    },
  },
  {
    capability: "Cost tools",
    cells: {
      aws: [
        { name: "Bedrock Gateway spend limits", status: "Gated preview", isNew: true },
        { name: "AgentCore fleet cost visibility", isNew: true },
      ],
      azure: [{ name: "Agent 365 cost management", status: "Preview", isNew: true }],
      gcp: [{ name: "Cloud Billing budgets and alerts" }],
      databricks: [{ name: "Unity AI Gateway" }],
    },
  },
];

export interface ProfileSection {
  title: string;
  items: ServiceItem[];
}

export interface CloudProfile {
  key: CloudKey;
  name: string;
  summary: string;
  sections: ProfileSection[];
  hipaa: string[];
  whatsNewTitle: string;
  whatsNew: ServiceItem[];
}

export const cloudProfiles: CloudProfile[] = [
  {
    key: "aws",
    name: "AWS",
    summary: "Broadest model catalog on Bedrock. AgentCore is the agent platform. Big re:Invent 2026 push on agent identity, policy and cost.",
    sections: [
      {
        title: "Core services",
        items: [
          { name: "Amazon S3", detail: "Object storage" },
          { name: "AWS Lambda", detail: "Serverless compute" },
          { name: "Amazon ECS, Amazon EKS", detail: "Containers and Kubernetes" },
          { name: "Amazon Redshift, Amazon Athena", detail: "Warehouse and lake queries" },
          { name: "AWS Glue Data Catalog, AWS Lake Formation", detail: "Catalog and data governance" },
        ],
      },
      {
        title: "AI services",
        items: [
          { name: "Amazon Bedrock", detail: "Multi-provider catalog: Anthropic Claude, Amazon Nova 2 and Ergo, OpenAI GPT-6 family and gpt-oss, Meta, Mistral, Cohere, xAI and others" },
          { name: "Amazon Bedrock AgentCore", status: "GA", detail: "Runtime, Memory, Gateway, Identity, Policy, Evaluations, Observability, Code Interpreter, Browser, harness" },
          { name: "Bedrock Managed Knowledge Base", status: "GA", detail: "Fully managed RAG with managed vector storage" },
          { name: "Amazon SageMaker AI", detail: "Training, HyperPod, endpoints" },
          { name: "Strands Agents SDK", detail: "Harness SDK, Strands Shell, Strands Evals" },
          { name: "Kiro", status: "GA", detail: "Agentic IDE and CLI; HIPAA eligible except Kiro Web" },
          { name: "Transcribe (with HealthScribe), Comprehend Medical, Translate, Polly, Rekognition", detail: "Speech, language and vision" },
          { name: "Bedrock Agents Classic", detail: "Reported in maintenance, no new customers. Start new builds on AgentCore.", unverified: true },
        ],
      },
      {
        title: "Deployment options",
        items: [
          { name: "Bedrock serverless inference", detail: "On-demand, batch, cross-Region inference profiles" },
          { name: "Bedrock Provisioned Throughput", detail: "Reserved capacity" },
          { name: "SageMaker AI endpoints", detail: "Self-managed model hosting" },
          { name: "Trainium3 (Trn3 UltraServers)", status: "GA", detail: "AWS training and inference silicon" },
          { name: "EC2 P7-VeraRubin / P7-Rubin", status: "Launching", detail: "NVIDIA Vera Rubin GPUs", isNew: true },
          { name: "Claude on-premises via AWS AI Factories", detail: "Bedrock inference in your own data center", isNew: true },
        ],
      },
      {
        title: "Storage",
        items: [
          { name: "Amazon S3", detail: "S3 Tables (Iceberg), S3 Vectors, S3 Metadata, S3 Files" },
          { name: "Amazon Aurora", detail: "Operational Postgres" },
          { name: "Amazon SageMaker (Unified Studio)", detail: "Unified data and AI platform" },
        ],
      },
      {
        title: "OCR and document AI",
        items: [
          { name: "Amazon Textract", detail: "OCR, forms, tables; HIPAA eligible" },
          { name: "Bedrock Data Automation", status: "GA", detail: "Documents, images, audio, video to structured output" },
          { name: "Managed Knowledge Base Smart Parsing", detail: "Parsing inside managed RAG" },
        ],
      },
      {
        title: "Security and identity",
        items: [
          { name: "AWS IAM", detail: "Roles and policies; actions logged in CloudTrail" },
          { name: "AWS IAM for agents", status: "Preview", detail: "Each agent gets its own identity", isNew: true },
          { name: "AgentCore Identity and Policy", status: "GA", detail: "Agent auth and rule enforcement" },
          { name: "Amazon Bedrock Guardrails", detail: "Now integrated into AgentCore policy" },
          { name: "AWS Greenlight", status: "Preview", detail: "Automated reasoning rules outside the agent", isNew: true },
          { name: "AWS Continuum", detail: "Security; finds and secures agents" },
        ],
      },
    ],
    hipaa: [
      "BAA through AWS Artifact. Only services on the HIPAA eligible list may touch PHI (list updated 2026-11-16).",
      "On the list: Bedrock, AgentCore, SageMaker AI, Textract, Comprehend Medical, S3, Redshift, Athena, Glue, Lake Formation, Lambda, EKS, OpenSearch Service.",
      "Not on the list: AWS Context, AWS Greenlight, Bedrock Gateway, Claude Managed Agents. Do not use with PHI until listed.",
      "Bedrock Knowledge Bases, Guardrails and Data Automation are not listed separately. Confirm with the AWS account team.",
    ],
    whatsNewTitle: "re:Invent 2026 (Nov 30 to Dec 4)",
    whatsNew: [
      { name: "Amazon Ergo", detail: "Open-weights Amazon model on Bedrock", isNew: true },
      { name: "Claude Managed Agents for Bedrock", status: "Preview", isNew: true },
      { name: "AWS IAM for agents", status: "Preview", isNew: true },
      { name: "AWS Greenlight", status: "Preview", isNew: true },
      { name: "Bedrock Gateway and smart routing", status: "Gated preview", isNew: true },
      { name: "AWS Context", status: "GA", isNew: true },
      { name: "AWS Ops Agent (renamed from AWS DevOps Agent)", isNew: true },
    ],
  },
  {
    key: "azure",
    name: "Azure",
    summary: "Microsoft Foundry is the AI platform. OpenAI models are first-party. Strongest fit for Microsoft 365, Entra and Fabric estates.",
    sections: [
      {
        title: "Core services",
        items: [
          { name: "Azure Blob / ADLS Gen2", detail: "Object storage" },
          { name: "AKS", detail: "Kubernetes" },
          { name: "Microsoft Fabric / OneLake", detail: "Data platform" },
          { name: "Azure Databricks", detail: "Databricks on Azure" },
          { name: "Azure Cobalt 200 VMs", status: "GA", detail: "General compute", isNew: true },
        ],
      },
      {
        title: "AI services",
        items: [
          { name: "Microsoft Foundry (Foundry Models)", detail: "11,000+ models, model router, OpenAI models, Anthropic Claude, Microsoft MAI models" },
          { name: "Foundry Agent Service", status: "GA", detail: "Managed agent runtime with identity and authorization", isNew: true },
          { name: "Foundry IQ", detail: "Knowledge layer for RAG", isNew: true },
          { name: "Foundry Tools", detail: "Azure Speech, Translator, Vision, Language, Document Intelligence, Content Understanding" },
          { name: "Foundry Managed Training and Programmed Training", status: "Preview", detail: "SFT and RL on supported open-weight models", isNew: true },
        ],
      },
      {
        title: "Deployment options",
        items: [
          { name: "Foundry serverless deployments", detail: "Per-token" },
          { name: "Foundry provisioned throughput", detail: "Reserved capacity" },
          { name: "Foundry on AKS", status: "Preview", detail: "Agents on your own clusters", isNew: true },
          { name: "AKS Agent Sandbox extension, Flex nodes", status: "Preview", isNew: true },
        ],
      },
      {
        title: "Storage",
        items: [
          { name: "Azure Blob / ADLS Gen2" },
          { name: "Microsoft Fabric / OneLake", detail: "Fabric IQ; Database Hub GA; Fabric HorizonDB preview" },
        ],
      },
      {
        title: "OCR and document AI",
        items: [
          { name: "Azure Document Intelligence", detail: "Text, key-value pairs, tables (formerly Form Recognizer)" },
          { name: "Azure Content Understanding", detail: "Documents, images, video to structured data" },
        ],
      },
      {
        title: "Security and identity",
        items: [
          { name: "Microsoft Entra Agent ID", detail: "Identity for agents", isNew: true },
          { name: "Microsoft Agent 365", detail: "Agent governance and cost management (preview)", isNew: true },
          { name: "Microsoft Purview", detail: "AI data security (several items in preview)" },
          { name: "Defender runtime protection for local agents", status: "GA", isNew: true },
          { name: "Foundry tracing, evaluations, safety controls", status: "GA" },
        ],
      },
    ],
    hipaa: [
      "HIPAA BAA is included by default in the Microsoft Product Terms through the Data Protection Addendum.",
      "The per-service in-scope list is in the Azure Compliance Offerings appendix on the Service Trust Portal.",
      "Check that appendix for Foundry Agent Service, Foundry IQ, Content Understanding, Document Intelligence and Speech before any PHI use.",
    ],
    whatsNewTitle: "Microsoft Ignite 2026 (Nov 17 to 20)",
    whatsNew: [
      { name: "Foundry Agent Service", status: "GA", isNew: true },
      { name: "Foundry IQ SharePoint indexed source", status: "GA", isNew: true },
      { name: "Foundry IQ knowledge graphs, Microsoft-Retriever-1", status: "Preview", isNew: true },
      { name: "Agent Optimizer", status: "GA", isNew: true },
      { name: "GPT-6.2 in Foundry", status: "Coming", isNew: true },
      { name: "Microsoft Perception (renamed from Project Perception)", status: "GA", isNew: true },
    ],
  },
  {
    key: "gcp",
    name: "GCP",
    summary: "Vertex AI is now Gemini Enterprise Agent Platform. Gemini-first, with BigQuery at the center of analytics.",
    sections: [
      {
        title: "Core services",
        items: [
          { name: "Cloud Storage", detail: "Object storage" },
          { name: "BigQuery", detail: "Warehouse, with Gemini in BigQuery" },
          { name: "GKE", detail: "Kubernetes" },
          { name: "Cloud Run" },
          { name: "Cloud Healthcare API" },
        ],
      },
      {
        title: "AI services",
        items: [
          { name: "Gemini Enterprise Agent Platform", detail: "Formerly Vertex AI" },
          { name: "Model Garden", detail: "Gemini, Gemma, open and partner models" },
          { name: "ADK, Agent Garden, Agent Studio, Agent Engine", detail: "Build and deploy agents" },
          { name: "Sessions, Memory Bank, Agent Gateway", detail: "Agent state and tool access" },
          { name: "RAG Engine, Vector Search", detail: "Retrieval" },
          { name: "Gemini Enterprise", detail: "Formerly Google Agentspace" },
          { name: "Speech-to-Text", detail: "Speech" },
        ],
      },
      {
        title: "Deployment options",
        items: [
          { name: "Prediction endpoints", detail: "In Agent Platform" },
          { name: "Agent Engine", detail: "Managed agent deployment" },
          { name: "GKE, Cloud Run", detail: "Self-managed" },
          { name: "Ironwood TPU (7th gen)", status: "GA", detail: "Google TPU" },
        ],
      },
      {
        title: "Storage",
        items: [{ name: "Cloud Storage" }, { name: "BigQuery" }],
      },
      {
        title: "OCR and document AI",
        items: [{ name: "Document AI" }, { name: "Document AI Warehouse" }],
      },
      {
        title: "Security and identity",
        items: [
          { name: "Identity and IAM" },
          { name: "Agent Gateway, Semantic governance, Content security" },
          { name: "Agent evaluation, Traces, Online monitoring" },
        ],
      },
    ],
    hipaa: [
      "Google Cloud BAA. Covered products list updated 2026-11-11.",
      "Pre-GA offerings are excluded from PHI unless noted.",
      "Covered: Agent Platform (use regional APIs and locations), Gemini Enterprise, Document AI, Speech-to-Text (do not opt in to data logging), BigQuery, Cloud Storage, GKE, Cloud Healthcare API.",
      "\"Vertex AI\" as a standalone name is not on the list. Use the current names in contracts.",
    ],
    whatsNewTitle: "2026 changes",
    whatsNew: [
      { name: "Vertex AI renamed Gemini Enterprise Agent Platform" },
      { name: "Generative AI on Vertex AI renamed Generative AI on Agent Platform" },
      { name: "HIPAA covered products list updated 2026-11-11", isNew: true },
    ],
  },
  {
    key: "databricks",
    name: "Databricks",
    summary: "A data and AI platform that runs on AWS, Azure and GCP. Best fit when the client's data already lives in a lakehouse.",
    sections: [
      {
        title: "Core services",
        items: [
          { name: "Lakehouse", detail: "Delta Lake and Apache Iceberg" },
          { name: "Unity Catalog", detail: "Governance for data and AI assets" },
          { name: "Lakeflow", detail: "Ingest, pipelines, Lakeflow Jobs" },
          { name: "Serverless compute", detail: "Jobs, notebooks, SQL warehouses" },
          { name: "Databricks Apps", detail: "Hosts apps and agent harnesses" },
        ],
      },
      {
        title: "AI services",
        items: [
          { name: "Model Serving", detail: "Pay-per-token Foundation Models, External Models, Custom Models" },
          { name: "Agent Bricks", detail: "Agent platform; models from OpenAI, Anthropic, Gemini, Qwen, Kimi, Grok" },
          { name: "Omnigent", detail: "Managed meta-harness" },
          { name: "Vector Search", detail: "Standard, Storage Optimized, High QPS, Reranker, Full-Text" },
          { name: "AI Runtime", detail: "Fine-tuning and RL of custom models" },
          { name: "MLflow", detail: "Tracking, registry in Unity Catalog", unverified: true },
        ],
      },
      {
        title: "Deployment options",
        items: [
          { name: "Model Serving (CPU/GPU)", detail: "Throughput Optimized Serving Backend" },
          { name: "Serverless GPU (H100)" },
          { name: "Databricks Apps", detail: "Deploy LangGraph, CrewAI, Claude Agent SDK, OpenAI Agents SDK harnesses" },
          { name: "Host cloud", detail: "Runs on AWS, Azure, GCP" },
        ],
      },
      {
        title: "Storage",
        items: [
          { name: "Delta Lake and Iceberg tables" },
          { name: "Lakebase", detail: "Managed serverless Postgres" },
          { name: "Unity Catalog discoverable from AWS Glue", isNew: true },
        ],
      },
      {
        title: "OCR and document AI",
        items: [
          { name: "ai_parse_document", status: "GA", detail: "GA 2026-04-16" },
          { name: "ai_extract, ai_classify", detail: "Extraction and classification in SQL" },
        ],
      },
      {
        title: "Security and identity",
        items: [
          { name: "Unity Catalog", detail: "Data and AI asset governance, MCP server policies" },
          { name: "Contextual Policies", detail: "Policies in SQL" },
          { name: "Unity AI Gateway, AI Guardrail" },
          { name: "Compliance security profile", detail: "Required on every PHI workspace" },
        ],
      },
    ],
    hipaa: [
      "Enable the compliance security profile on every PHI workspace. That means agreeing to the Databricks BAA unless a separate one exists.",
      "You also need the underlying cloud provider's BAA.",
      "Listed for PHI (with regional gaps): serverless compute, Model Serving, AI Gateway (v1), AI Guardrail, Vector Search, AI Functions such as ai_parse_document. Lakebase is available under the profile.",
      "Preview features are not supported for PHI unless in the regional table. Check it before using any AI function with PHI.",
    ],
    whatsNewTitle: "2026 changes",
    whatsNew: [
      { name: "Agent Bricks updates (Data + AI Summit, June 2026)" },
      { name: "ai_parse_document GA (April 2026)" },
      { name: "HIPAA page updated 2026-12-03", isNew: true },
      { name: "AWS Glue can discover Unity Catalog assets (Nov 2026)", isNew: true },
    ],
  },
];

export interface ReInventItem {
  name: string;
  status: string;
  what: string;
  whyPayer: string;
}

export interface ReInventGroup {
  group: string;
  items: ReInventItem[];
}

export const reInventGroups: ReInventGroup[] = [
  {
    group: "Models and model access",
    items: [
      {
        name: "Amazon Ergo (Ergo-1.0)",
        status: "Available on Bedrock",
        what: "Amazon open-weights model for coding and agents. $1.00 / $3.00 per million input / output tokens on Bedrock.",
        whyPayer: "A low-cost option for high-volume agent work. Can also be self-hosted.",
      },
      {
        name: "Claude on-premises via AWS AI Factories",
        status: "Status not stated",
        what: "Claude inference through Bedrock inside the customer's data center. AWS runs the hardware.",
        whyPayer: "An option for data that cannot leave a facility. Treat as a proof of concept.",
      },
      {
        name: "Claude Managed Agents for Bedrock",
        status: "Preview",
        what: "AWS-operated Anthropic agent harness inside the customer's AWS account.",
        whyPayer: "Faster Claude agents without building a harness. Not on the HIPAA list yet.",
      },
      {
        name: "OpenAI GPT-6 Cyber on Bedrock",
        status: "Eligible customers",
        what: "Security-focused OpenAI model on Bedrock.",
        whyPayer: "OpenAI models no longer require Azure. Widens choice for AWS-based clients.",
      },
      {
        name: "Amazon Bedrock Gateway and smart routing",
        status: "Gated preview",
        what: "Dollar spend limits per user, group or IAM role. Routing to the best-fit model in a family.",
        whyPayer: "Per-team AI budgets. Test routing quality before using it on regulated outputs.",
      },
    ],
  },
  {
    group: "Agents: identity, guardrails, cost",
    items: [
      {
        name: "AWS Greenlight",
        status: "Preview",
        what: "Natural-language rules become deterministic rules enforced outside the agent.",
        whyPayer: "A way to show auditors that a claims or prior auth agent stayed within policy.",
      },
      {
        name: "AWS IAM for agents",
        status: "Preview",
        what: "Each agent gets its own identity, usable in IAM policies and visible in CloudTrail.",
        whyPayer: "Answers \"which agent touched this member record\" in access reviews.",
      },
      {
        name: "AgentCore fleet cost visibility; AI Cost Governance",
        status: "Not stated",
        what: "Cost visibility and controls across agent fleets.",
        whyPayer: "Chargeback per agent and per client engagement.",
      },
      {
        name: "AgentCore connections",
        status: "Preview",
        what: "Simpler connection of agents to external tools.",
        whyPayer: "Fewer custom connectors to build and maintain.",
      },
      {
        name: "Amazon CloudWatch Observations; CloudWatch Omni agent experiments",
        status: "Preview / not stated",
        what: "Agent observability, experiments and cost in CloudWatch.",
        whyPayer: "Agent tracing in the ops tool clients already use.",
      },
      {
        name: "AWS Continuum for agents",
        status: "Gated preview",
        what: "Discovers and secures AI agents in an AWS environment.",
        whyPayer: "Shadow-agent discovery is becoming an audit question.",
      },
      {
        name: "AWS Ops Agent",
        status: "Renamed 2026-12-02",
        what: "Formerly AWS DevOps Agent. Adds networking, FinOps and AI workload ops.",
        whyPayer: "Update any material that still says \"DevOps Agent\".",
      },
      {
        name: "Shared Kiro Crew",
        status: "Not stated",
        what: "Team-shared agent workspace in Kiro with shared memory and skills.",
        whyPayer: "Team coding agents. Kiro is HIPAA eligible except Kiro Web.",
      },
      {
        name: "Project C2",
        status: "Limited access",
        what: "Agentic AI plus automated reasoning to find software bugs.",
        whyPayer: "Assurance for AI-generated code.",
      },
    ],
  },
  {
    group: "Data foundation",
    items: [
      {
        name: "AWS Context",
        status: "GA",
        what: "A context graph of how company data connects, with shared business definitions.",
        whyPayer: "One definition of \"member\" or \"paid claim\" for every agent. Not on the HIPAA list yet.",
      },
      {
        name: "Amazon Athena powered by DuckDB",
        status: "Preview",
        what: "DuckDB engine for Athena over S3. AWS claims up to 2x faster and up to 50% lower cost on large jobs.",
        whyPayer: "Cheaper ad hoc analytics on claims data in the lake.",
      },
      {
        name: "Glue Data Catalog discovery of Snowflake Horizon and Unity Catalog",
        status: "Not stated",
        what: "Glue can discover assets in third-party catalogs.",
        whyPayer: "One catalog view for payers running AWS plus Snowflake or Databricks.",
      },
      {
        name: "Aurora PostgreSQL with S3 Tables; Aurora branching",
        status: "Preview",
        what: "Aurora works with Iceberg tables. Branch copies of databases.",
        whyPayer: "Safe sandboxes on production-shaped data. Branches of production data need the same PHI controls.",
      },
      {
        name: "S3 updates",
        status: "Not stated",
        what: "S3 Tables PutRows, S3 Files mount from outside a VPC, Intelligent-Tiering as default, no monthly fee for S3 Metadata live inventory.",
        whyPayer: "Cheaper storage and inventory. Review network controls before agents mount S3.",
      },
      {
        name: "SageMaker AI Catalog",
        status: "Not stated",
        what: "Cataloging of AI assets.",
        whyPayer: "Model inventory for model risk management.",
      },
    ],
  },
  {
    group: "Compute",
    items: [
      {
        name: "Trainium3SR; Trainium4",
        status: "Not stated; Trainium4 coming 2027",
        what: "Inference system on Trainium3 with an SRAM-based chip. Next-gen training chip.",
        whyPayer: "Lower inference cost over time. Mostly a capacity planning signal.",
      },
      {
        name: "EC2 P7-VeraRubin and P7-Rubin",
        status: "Launching",
        what: "NVIDIA Vera Rubin GPU instances.",
        whyPayer: "Relevant only for clients training or hosting their own models.",
      },
      {
        name: "Graviton5 instances, Nitro v7, new EBS volume types",
        status: "Not stated",
        what: "General compute and storage refresh.",
        whyPayer: "Lower cost for non-GPU pipeline steps.",
      },
    ],
  },
  {
    group: "AI for business users",
    items: [
      {
        name: "AWS Quick updates",
        status: "Preview",
        what: "AI workspace (renamed from Amazon Quick). Adds Quick Docs and industry solutions.",
        whyPayer: "The HIPAA list still says \"Amazon Quick\". Match names carefully in contracts.",
      },
      {
        name: "Amazon Connect Customer agentic features",
        status: "Not stated",
        what: "Contact center AI with human handoff flags and evaluation scores for self-service agents.",
        whyPayer: "Directly relevant to member services. Connect Customer is HIPAA eligible.",
      },
    ],
  },
];

export interface DecisionRule {
  rule: string;
  detail: string;
}

export const decisionRules: DecisionRule[] = [
  {
    rule: "The client's existing cloud wins.",
    detail: "Build where their data, identity and BAA already live. Moving clouds for one AI feature rarely pays.",
  },
  {
    rule: "Follow data gravity.",
    detail: "Run AI next to the system of record. On AWS with Snowflake: keep Snowflake, run Bedrock and AgentCore in the AWS account, share tables as Iceberg in S3.",
  },
  {
    rule: "Check BAA and HIPAA eligibility by service name.",
    detail: "A BAA covers only named services. Preview features are generally out of scope for PHI on every cloud.",
  },
  {
    rule: "Check model availability per cloud.",
    detail: "Bedrock lists Anthropic, OpenAI (GPT-6.2 Astra and Sol listed on the AWS endpoint availability page, accessed 2026-12-06), Amazon and others. Foundry has OpenAI first-party and Claude. GCP is Gemini-first. Pin versions and read each model's end-of-life date.",
  },
  {
    rule: "Use Databricks when the data already lives in a lakehouse.",
    detail: "Agent Bricks and Model Serving under Unity Catalog. Turn on the compliance security profile for PHI.",
  },
  {
    rule: "Microsoft 365 and Entra estate: Microsoft Foundry.",
    detail: "Foundry Agent Service, Entra Agent ID, Purview, and Foundry IQ for SharePoint.",
  },
  {
    rule: "Rules must be provable: enforce them outside the model.",
    detail: "AgentCore Policy (GA) now; pilot AWS Greenlight (preview). Never rely on prompt instructions alone.",
  },
  {
    rule: "Data cannot leave a facility: run a proof of concept, not a commitment.",
    detail: "Options: Claude on-premises via AWS AI Factories, or Amazon Ergo open weights self-hosted. Both are new.",
  },
  {
    rule: "Document extraction: build a golden set first.",
    detail: "Textract for OCR and forms; Bedrock Data Automation for mixed formats; ai_parse_document and ai_extract on Databricks.",
  },
];

export const vpQuestions: string[] = [
  "Which cloud is the client on today, and where do claims and member data live?",
  "Is every service in this design on the provider's HIPAA eligible or BAA covered list, by its current name?",
  "Which components are preview or gated preview? What is the plan if they change?",
  "Is the model we picked available on the client's cloud, in the client's Region?",
  "What is that model's end-of-life date, and who owns the migration?",
  "Where are business rules enforced: in the prompt, or outside the model?",
  "Does each agent have its own identity, and can we trace its actions in the audit log?",
  "Who sets per-team AI spend limits, and how do we see cost per agent?",
  "For document extraction, do we have a labeled golden set to compare services?",
  "If a warehouse like Snowflake is involved, does that vendor have its own BAA?",
  "On Databricks, is the compliance security profile on for every PHI workspace?",
  "Is any part of the design built on a service in maintenance mode?",
];
