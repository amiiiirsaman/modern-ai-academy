import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { 
  Sparkles, Shield, Wrench, Database, Brain, Zap, DollarSign, 
  Lock, Cloud, GitBranch, FileText, Search, Bot, Settings,
  ArrowRight, CheckCircle, AlertTriangle, Cpu
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Bedrock() {
  const invokeCode = `import boto3
import json

# Initialize Bedrock runtime client
bedrock = boto3.client(
    service_name='bedrock-runtime',
    region_name='us-east-1'
)

# Invoke Nova 2 Pro with tool use
response = bedrock.invoke_model(
    modelId='amazon.nova-2-pro-v1',
    body=json.dumps({
        "prompt": "Analyze this sales data and create a report",
        "max_tokens_to_sample": 4096,
        "temperature": 0.7,
        "tools": [
            {
                "name": "get_sales_data",
                "description": "Retrieve sales data from DynamoDB",
                "input_schema": {
                    "type": "object",
                    "properties": {
                        "date_range": {"type": "string"},
                        "region": {"type": "string"}
                    }
                }
            }
        ]
    })
)

result = json.loads(response['body'].read())
print(result['completion'])`;

  const agentCode = `import boto3

# Create a Bedrock Agent with Knowledge Base
bedrock_agent = boto3.client('bedrock-agent')

# Create an agent
response = bedrock_agent.create_agent(
    agentName='CustomerSupportAgent',
    description='Handles customer inquiries using knowledge base',
    instruction='''You are a customer support agent. Use the knowledge base 
    to answer questions about products and policies. Always be helpful 
    and professional. Escalate to humans when you cannot help.''',
    foundationModel='amazon.nova-2-pro-v1',
    idleSessionTTLInSeconds=1800,
    customerEncryptionKeyArn='arn:aws:kms:us-east-1:123456789:key/xxx'
)

agent_id = response['agent']['agentId']

# Add action group for custom tools
bedrock_agent.create_agent_action_group(
    agentId=agent_id,
    actionGroupName='OrderManagement',
    actionGroupExecutor={
        'lambda': 'arn:aws:lambda:us-east-1:123456789:function:order-handler'
    },
    apiSchema={
        's3': {
            'uri': 's3://my-bucket/order-api-schema.json'
        }
    }
)`;

  const knowledgeBaseCode = `import boto3

bedrock_agent = boto3.client('bedrock-agent')

# Create a Knowledge Base with OpenSearch
response = bedrock_agent.create_knowledge_base(
    name='ProductDocumentation',
    description='Product manuals, FAQs, and support articles',
    roleArn='arn:aws:iam::123456789:role/BedrockKBRole',
    knowledgeBaseConfiguration={
        'type': 'VECTOR',
        'vectorKnowledgeBaseConfiguration': {
            'embeddingModelArn': 'arn:aws:bedrock:us-east-1::foundation-model/amazon.titan-embed-text-v2'
        }
    },
    storageConfiguration={
        'type': 'OPENSEARCH_SERVERLESS',
        'opensearchServerlessConfiguration': {
            'collectionArn': 'arn:aws:aoss:us-east-1:123456789:collection/xxx',
            'vectorIndexName': 'product-docs-index',
            'fieldMapping': {
                'vectorField': 'embedding',
                'textField': 'content',
                'metadataField': 'metadata'
            }
        }
    }
)

# Sync data source from S3
bedrock_agent.create_data_source(
    knowledgeBaseId=response['knowledgeBase']['knowledgeBaseId'],
    name='S3ProductDocs',
    dataSourceConfiguration={
        'type': 'S3',
        's3Configuration': {
            'bucketArn': 'arn:aws:s3:::product-docs-bucket',
            'inclusionPrefixes': ['manuals/', 'faqs/']
        }
    }
)`;

  const guardrailsCode = `import boto3

bedrock = boto3.client('bedrock')

# Create a comprehensive guardrail
response = bedrock.create_guardrail(
    name='EnterpriseGuardrail',
    description='Enterprise safety guardrail for customer-facing agents',
    
    # Content filtering
    contentPolicyConfig={
        'filtersConfig': [
            {'type': 'SEXUAL', 'inputStrength': 'HIGH', 'outputStrength': 'HIGH'},
            {'type': 'VIOLENCE', 'inputStrength': 'HIGH', 'outputStrength': 'HIGH'},
            {'type': 'HATE', 'inputStrength': 'HIGH', 'outputStrength': 'HIGH'},
            {'type': 'INSULTS', 'inputStrength': 'MEDIUM', 'outputStrength': 'MEDIUM'},
        ]
    },
    
    # Sensitive information filtering
    sensitiveInformationPolicyConfig={
        'piiEntitiesConfig': [
            {'type': 'EMAIL', 'action': 'ANONYMIZE'},
            {'type': 'PHONE', 'action': 'ANONYMIZE'},
            {'type': 'SSN', 'action': 'BLOCK'},
            {'type': 'CREDIT_DEBIT_CARD_NUMBER', 'action': 'BLOCK'},
        ],
        'regexesConfig': [
            {
                'name': 'CustomAccountNumber',
                'pattern': 'ACCT-[0-9]{8}',
                'action': 'ANONYMIZE'
            }
        ]
    },
    
    # Topic denial
    topicPolicyConfig={
        'topicsConfig': [
            {
                'name': 'CompetitorDiscussion',
                'definition': 'Discussions comparing our products to competitors',
                'type': 'DENY'
            },
            {
                'name': 'LegalAdvice',
                'definition': 'Providing legal advice or recommendations',
                'type': 'DENY'
            }
        ]
    },
    
    # Contextual grounding
    contextualGroundingPolicyConfig={
        'filtersConfig': [
            {'type': 'GROUNDING', 'threshold': 0.7},
            {'type': 'RELEVANCE', 'threshold': 0.5}
        ]
    },
    
    blockedInputMessaging='I cannot process this request.',
    blockedOutputsMessaging='I cannot provide this information.'
)`;

  const modelPricing = [
    // Latest Anthropic Models (2025)
    { model: "Claude Opus 4.5", provider: "Anthropic", input: "$0.018", output: "$0.090", context: "200K", bestFor: "Most capable, research & creative" },
    { model: "Claude Opus 4", provider: "Anthropic", input: "$0.015", output: "$0.075", context: "200K", bestFor: "Complex reasoning, agentic tasks" },
    { model: "Claude Sonnet 4", provider: "Anthropic", input: "$0.004", output: "$0.020", context: "200K", bestFor: "Balanced performance, coding" },
    { model: "Claude 3.5 Sonnet", provider: "Anthropic", input: "$0.003", output: "$0.015", context: "200K", bestFor: "Complex reasoning, analysis" },
    { model: "Claude 3.5 Haiku", provider: "Anthropic", input: "$0.0008", output: "$0.004", context: "200K", bestFor: "Fast, cost-effective tasks" },
    // Google Gemini Models
    { model: "Gemini 2.5 Pro", provider: "Google", input: "$0.007", output: "$0.021", context: "1M", bestFor: "Long context, multimodal" },
    { model: "Gemini 2.5 Flash", provider: "Google", input: "$0.0015", output: "$0.006", context: "1M", bestFor: "Fast multimodal tasks" },
    // Meta Llama Models
    { model: "Llama 4 405B", provider: "Meta", input: "$0.0025", output: "$0.0075", context: "256K", bestFor: "Open-source, fine-tunable" },
    { model: "Llama 3.3 70B", provider: "Meta", input: "$0.00099", output: "$0.00099", context: "128K", bestFor: "Cost-effective, open source" },
    { model: "Llama 3.1 8B", provider: "Meta", input: "$0.00022", output: "$0.00022", context: "128K", bestFor: "Ultra low-cost inference" },
    // Amazon Nova Models
    { model: "Nova 2 Pro", provider: "Amazon", input: "$0.0008", output: "$0.0032", context: "128K", bestFor: "Tool orchestration, agents" },
    { model: "Nova 2 Lite", provider: "Amazon", input: "$0.00006", output: "$0.00024", context: "128K", bestFor: "High-volume, simple tasks" },
    { model: "Titan Text G1", provider: "Amazon", input: "$0.0015", output: "$0.002", context: "8K", bestFor: "Basic text generation" },
    { model: "Titan Embeddings V2", provider: "Amazon", input: "$0.00008", output: "-", context: "-", bestFor: "RAG, semantic search" },
    // Other Providers
    { model: "Mistral Large 2", provider: "Mistral", input: "$0.004", output: "$0.012", context: "128K", bestFor: "European deployment" },
    { model: "Command R+", provider: "Cohere", input: "$0.003", output: "$0.015", context: "128K", bestFor: "Enterprise RAG" },
  ];

  const complianceFeatures = [
    { standard: "HIPAA", status: "Eligible", notes: "Healthcare data with BAA" },
    { standard: "SOC 2 Type II", status: "Certified", notes: "Security & availability" },
    { standard: "ISO 27001", status: "Certified", notes: "Information security" },
    { standard: "GDPR", status: "Compliant", notes: "EU data protection" },
    { standard: "FedRAMP", status: "Authorized", notes: "US government" },
    { standard: "PCI DSS", status: "Compliant", notes: "Payment card data" },
  ];

  return (
    <PageLayout>
      <ContentPage
        title="Amazon Bedrock"
        subtitle="The unified AI platform for building, deploying, and scaling agentic applications with enterprise security and compliance."
        badge="Core Platform"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/bedrock" },
          { label: "Amazon Bedrock", href: "/services/bedrock" },
        ]}
      >
        {/* Overview Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="heading-overview">Overview</h2>
          <p className="text-muted-foreground mb-6">
            Amazon Bedrock is a fully managed service that provides access to high-performing foundation models from leading AI companies through a single API. It offers a comprehensive platform for building generative AI applications with enterprise-grade security, privacy, and responsible AI capabilities.
          </p>
          
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="stat-models">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-purple-400">30+</div>
                <p className="text-sm text-muted-foreground">Foundation Models</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="stat-regions">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-blue-400">15+</div>
                <p className="text-sm text-muted-foreground">AWS Regions</p>
              </CardContent>
            </Card>
            <Card className="border-green-500/30 bg-green-500/5" data-testid="stat-reduction">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-green-400">90%</div>
                <p className="text-sm text-muted-foreground">Cost Reduction (Caching)</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5" data-testid="stat-compliance">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-cyan-400">6+</div>
                <p className="text-sm text-muted-foreground">Compliance Standards</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50" data-testid="card-key-benefits">
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Cloud className="w-5 h-5 text-blue-400" />
                    <h4 className="font-semibold">Fully Managed</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">No infrastructure to maintain, automatic scaling, pay-per-use pricing model</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="w-5 h-5 text-green-400" />
                    <h4 className="font-semibold">Enterprise Security</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">Data never leaves AWS, VPC endpoints, KMS encryption, comprehensive audit logging</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <GitBranch className="w-5 h-5 text-purple-400" />
                    <h4 className="font-semibold">AWS Integration</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">Seamless integration with Lambda, S3, DynamoDB, Step Functions, and 200+ AWS services</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Foundation Models Section with Pricing Table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            Foundation Models & Pricing
          </h2>
          <p className="text-muted-foreground mb-6">
            Access industry-leading models from multiple providers. Pricing per 1,000 tokens. Choose the right model based on capability, cost, and use case.
          </p>
          
          <Card className="border-border/50 mb-6 overflow-hidden" data-testid="table-model-pricing">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead className="text-right">Input/1K</TableHead>
                    <TableHead className="text-right">Output/1K</TableHead>
                    <TableHead className="text-right">Context</TableHead>
                    <TableHead>Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {modelPricing.map((model) => (
                    <TableRow key={model.model}>
                      <TableCell className="font-medium">{model.model}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{model.provider}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm">{model.input}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{model.output}</TableCell>
                      <TableCell className="text-right text-sm">{model.context}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{model.bestFor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Amazon Nova Family</CardTitle>
                  <Badge className="bg-purple-500/20 text-purple-300">AWS Native</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Nova 2 Lite: Ultra-fast, $0.06/1M tokens",
                  "Nova 2 Pro: GPT-4.1+ tool orchestration",
                  "Nova 2 Sonic: Real-time voice (50ms latency)",
                  "Nova 2 Omni: Unified multimodal I/O",
                  "Nova Forge: Custom model training",
                  "Nova Act: UI automation agent"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Anthropic Claude</CardTitle>
                  <Badge className="bg-blue-500/20 text-blue-300">Best Reasoning</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Claude Opus 4.5: Most capable, research-grade",
                  "Claude Opus 4: Complex reasoning, agentic",
                  "Claude Sonnet 4: Best price/performance",
                  "Claude 3.5 Haiku: Fastest response time",
                  "200K context window (book-length)",
                  "Computer use & agentic capabilities"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Google Gemini</CardTitle>
                  <Badge className="bg-cyan-500/20 text-cyan-300">Long Context</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Gemini 2.5 Pro: 1M token context",
                  "Gemini 2.5 Flash: Fast multimodal",
                  "Native multimodal (text, image, audio)",
                  "Strong reasoning capabilities",
                  "Code generation & analysis",
                  "Document understanding"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Meta Llama</CardTitle>
                  <Badge className="bg-green-500/20 text-green-300">Open Source</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Llama 4 405B: Frontier performance",
                  "Llama 3.3 70B: Cost-effective balance",
                  "Llama 3.1 8B: Ultra low-cost option",
                  "Fine-tuning flexibility",
                  "Commercial-friendly license",
                  "On-premise deployment option"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <CodeBlock code={invokeCode} language="python" title="Invoking Models with Tool Use" />
        </section>

        {/* Bedrock Agents Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Bot className="w-6 h-6 text-cyan-400" />
            Bedrock Agents
          </h2>
          <p className="text-muted-foreground mb-6">
            Build fully managed AI agents that can reason, plan, and execute multi-step tasks. Agents combine foundation models with tools, knowledge bases, and guardrails for production-ready deployments.
          </p>
          
          <Tabs defaultValue="capabilities" className="mb-6">
            <TabsList data-testid="tabs-agents">
              <TabsTrigger value="capabilities">Capabilities</TabsTrigger>
              <TabsTrigger value="architecture">Architecture</TabsTrigger>
              <TabsTrigger value="code">Code Example</TabsTrigger>
            </TabsList>
            
            <TabsContent value="capabilities">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Settings className="w-4 h-4 text-purple-400" />
                      Agent Builder
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Visual interface for defining agent instructions, persona, and behavior.
                    </p>
                    <FeatureList features={[
                      "System prompt configuration",
                      "Action group definitions",
                      "Knowledge base connections",
                      "Guardrail assignments"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-blue-400" />
                      Action Groups
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Connect agents to Lambda functions and APIs for real-world actions.
                    </p>
                    <FeatureList features={[
                      "Lambda function execution",
                      "OpenAPI schema support",
                      "Return of control patterns",
                      "Input/output validation"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Brain className="w-4 h-4 text-green-400" />
                      Reasoning
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Multi-step planning with ReAct-style reasoning loops.
                    </p>
                    <FeatureList features={[
                      "Chain-of-thought reasoning",
                      "Tool selection optimization",
                      "Error recovery strategies",
                      "Trace logging & debugging"
                    ]} />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="architecture">
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                      <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                        <span className="text-lg font-bold text-purple-400">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">User Input</h4>
                        <p className="text-sm text-muted-foreground">Natural language request from user or application</p>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 mx-auto text-muted-foreground" />
                    <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                      <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                        <span className="text-lg font-bold text-blue-400">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Pre-processing & Guardrails</h4>
                        <p className="text-sm text-muted-foreground">Input validation, PII detection, content filtering</p>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 mx-auto text-muted-foreground" />
                    <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                      <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0">
                        <span className="text-lg font-bold text-green-400">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Orchestration Loop (ReAct)</h4>
                        <p className="text-sm text-muted-foreground">Reasoning, knowledge retrieval, tool selection, action execution</p>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 mx-auto text-muted-foreground" />
                    <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                      <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center shrink-0">
                        <span className="text-lg font-bold text-cyan-400">4</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Response & Post-processing</h4>
                        <p className="text-sm text-muted-foreground">Output guardrails, grounding checks, final response</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="code">
              <CodeBlock code={agentCode} language="python" title="Creating a Bedrock Agent" />
            </TabsContent>
          </Tabs>
        </section>

        {/* Knowledge Bases Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-400" />
            Knowledge Bases (Managed RAG)
          </h2>
          <p className="text-muted-foreground mb-6">
            Fully managed Retrieval-Augmented Generation (RAG) service. Connect agents to your enterprise data without building custom infrastructure. Automatic chunking, embedding, and retrieval.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Data Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Amazon S3 (documents, PDFs, HTML)",
                  "Confluence pages and spaces",
                  "SharePoint sites",
                  "Salesforce records",
                  "Custom data sources via API"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Vector Stores</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Amazon OpenSearch Serverless",
                  "Pinecone",
                  "Redis Enterprise",
                  "MongoDB Atlas",
                  "Amazon Aurora PostgreSQL (pgvector)"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-border/50 mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Retrieval Strategies</CardTitle>
              <CardDescription>Choose the optimal strategy for your use case</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Search className="w-4 h-4 text-blue-400" />
                    Semantic Search
                  </h4>
                  <p className="text-sm text-muted-foreground">Vector similarity for conceptual matching. Best for natural language questions.</p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-green-400" />
                    Hybrid Search
                  </h4>
                  <p className="text-sm text-muted-foreground">Combines semantic + keyword search. Best for technical documents with specific terms.</p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-purple-400" />
                    Re-ranking
                  </h4>
                  <p className="text-sm text-muted-foreground">Cross-encoder reranking for precision. Best for high-stakes applications.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <CodeBlock code={knowledgeBaseCode} language="python" title="Creating a Knowledge Base with OpenSearch" />
        </section>

        {/* Guardrails Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-400" />
            Guardrails
          </h2>
          <p className="text-muted-foreground mb-6">
            Implement responsible AI safeguards for your applications. Guardrails provide content filtering, PII protection, topic controls, and contextual grounding - all configurable per use case.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Content Filtering</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Violence detection",
                  "Hate speech blocking",
                  "Sexual content filters",
                  "Configurable thresholds"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">PII Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "SSN/credit card blocking",
                  "Email/phone anonymization",
                  "Custom regex patterns",
                  "Action: block or mask"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-yellow-500/30 bg-yellow-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Topic Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Denied topic definitions",
                  "Competitor discussions",
                  "Legal/medical advice",
                  "Custom topic rules"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Grounding Checks</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Factual accuracy validation",
                  "Source attribution",
                  "Hallucination detection",
                  "Relevance scoring"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <CodeBlock code={guardrailsCode} language="python" title="Creating a Comprehensive Guardrail" />
        </section>

        {/* Optimization Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Zap className="w-6 h-6 text-orange-400" />
            Cost Optimization
          </h2>
          
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Prompt Caching</CardTitle>
                  <Badge className="bg-green-500/20 text-green-300">90% savings</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Cache repeated prompt prefixes (system prompts, RAG context) for significant cost reduction.
                </p>
                <FeatureList features={[
                  "Automatic cache management",
                  "5-minute default TTL",
                  "Up to 90% cost reduction",
                  "No code changes required"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Model Distillation</CardTitle>
                  <Badge className="bg-blue-500/20 text-blue-300">500x faster</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Train smaller models to match larger model performance for your specific use case.
                </p>
                <FeatureList features={[
                  "Teacher-student training",
                  "Domain-specific optimization",
                  "Reduced inference costs",
                  "Lower latency"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Provisioned Throughput</CardTitle>
                  <Badge className="bg-purple-500/20 text-purple-300">Guaranteed</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Reserve capacity for consistent performance and predictable costs.
                </p>
                <FeatureList features={[
                  "No throttling",
                  "Predictable pricing",
                  "1-month minimum",
                  "Up to 50% discount"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Compliance Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Lock className="w-6 h-6 text-green-400" />
            Security & Compliance
          </h2>
          <p className="text-muted-foreground mb-6">
            Enterprise-grade security with data never leaving AWS infrastructure. Comprehensive compliance certifications for regulated industries.
          </p>
          
          <Card className="border-border/50 mb-6 overflow-hidden" data-testid="table-compliance">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Standard</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complianceFeatures.map((item) => (
                  <TableRow key={item.standard}>
                    <TableCell className="font-medium">{item.standard}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{item.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Data Privacy</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Customer data never used for training",
                  "VPC endpoints for network isolation",
                  "AWS PrivateLink support",
                  "Data residency controls by region"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Access Control</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "IAM policies for fine-grained access",
                  "KMS encryption (customer-managed)",
                  "CloudTrail audit logging",
                  "Resource-based policies"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* When to Use Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-yellow-400" />
            Model Selection Guide
          </h2>
          
          <div className="space-y-4">
            <Card className="border-purple-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-purple-500/20 text-purple-300 shrink-0">Nova 2 Pro</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">AWS-native agentic applications, cost-sensitive workloads, tool orchestration</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Strengths:</span> Best tool use, AWS integration, low cost</p>
                    <p className="text-sm"><span className="font-medium text-yellow-400">Consider:</span> Complex reasoning tasks may benefit from Claude</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-blue-500/20 text-blue-300 shrink-0">Claude 3.5 Sonnet</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Complex reasoning, document analysis, safety-critical applications</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Strengths:</span> 200K context, nuanced reasoning, strong safety</p>
                    <p className="text-sm"><span className="font-medium text-yellow-400">Consider:</span> Higher cost, Opus for maximum capability</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-green-500/20 text-green-300 shrink-0">Llama 3.1 70B</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Cost-optimized workloads, fine-tuning requirements, open-source needs</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Strengths:</span> 3x cheaper than Claude, fine-tunable, open license</p>
                    <p className="text-sm"><span className="font-medium text-yellow-400">Consider:</span> May need fine-tuning for specialized domains</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-orange-500/20 text-orange-300 shrink-0">Titan Embeddings</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">RAG systems, semantic search, vector storage</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Strengths:</span> 10x cheaper than OpenAI, AWS-native, high quality</p>
                    <p className="text-sm"><span className="font-medium text-yellow-400">Consider:</span> Cohere for specialized multilingual needs</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
