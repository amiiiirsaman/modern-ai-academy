import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Database, Cpu, Globe, Brain, Settings, Shield, Search, Code, Zap, Server, Key, Cloud, Wrench } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function AgentTools() {
  return (
    <PageLayout>
      <ContentPage
        title="Agent Tools"
        subtitle="Agents become powerful when they can safely read, compute, and act across your systems. This section focuses on what kinds of tools agents should have."
        badge="Capabilities"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Agentic AI", href: "/agentic" },
          { label: "Agent Tools", href: "/services/tools" },
        ]}
      >
        <TLDRBox points={[
          "Tools give agents the ability to read data, compute, and interact with external systems",
          "Five key categories: Data Access, Computation, External APIs, Model/ML, and Utility/Orchestration",
          "AWS is the primary cloud with mappings to Azure and GCP for multi-cloud strategies",
          "Tools execute in AgentCore with identity, policies, and full observability"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Tool Categories (Mental Model First)</h2>
          <p className="text-muted-foreground mb-6">
            Think in terms of capability categories; each category can be implemented with different cloud services.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="w-5 h-5 text-cyan-400" />
                  1. Data Access & Retrieval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tools that let agents read and interpret data from knowledge bases, databases, and documents.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">search_kb</Badge>
                  <Badge variant="outline" className="text-xs mr-1">query_database</Badge>
                  <Badge variant="outline" className="text-xs">read_document</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-orange-400" />
                  2. Computation & Transformation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tools that let agents compute, transform, and process data beyond simple LLM math.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">calculate_quote</Badge>
                  <Badge variant="outline" className="text-xs mr-1">run_python</Badge>
                  <Badge variant="outline" className="text-xs">parse_csv</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-purple-400" />
                  3. External Systems & APIs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tools that connect agents to business systems and third-party APIs.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">call_api</Badge>
                  <Badge variant="outline" className="text-xs mr-1">create_ticket</Badge>
                  <Badge variant="outline" className="text-xs">run_rpa_flow</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="w-5 h-5 text-green-400" />
                  4. Model & ML Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tools that let agents call other models or ML workflows.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">call_vision_model</Badge>
                  <Badge variant="outline" className="text-xs mr-1">embed_text</Badge>
                  <Badge variant="outline" className="text-xs">start_training_job</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  5. Utility & Orchestration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Cross-cutting tools for state, scheduling, and control.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">save_memory</Badge>
                  <Badge variant="outline" className="text-xs mr-1">start_workflow</Badge>
                  <Badge variant="outline" className="text-xs">get_secret</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Quick Cloud Comparison (By Category)</h2>
          <p className="text-muted-foreground mb-6">
            Use this as the high-level mapping; deeper tables follow in each category section.
          </p>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">AWS (primary)</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Azure</th>
                  <th className="text-left py-3 px-4 font-semibold text-green-400">GCP</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">RAG & vector search</td>
                  <td className="py-3 px-4 text-muted-foreground">Bedrock Knowledge Bases, OpenSearch, Aurora pgvector</td>
                  <td className="py-3 px-4 text-muted-foreground">Azure AI Search, Cosmos DB vectors</td>
                  <td className="py-3 px-4 text-muted-foreground">Vertex AI Search, AlloyDB/BigQuery</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Serverless compute</td>
                  <td className="py-3 px-4 text-muted-foreground">Lambda, Step Functions</td>
                  <td className="py-3 px-4 text-muted-foreground">Azure Functions, Logic Apps</td>
                  <td className="py-3 px-4 text-muted-foreground">Cloud Functions, Cloud Run</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">LLM platform</td>
                  <td className="py-3 px-4 text-muted-foreground">Amazon Bedrock</td>
                  <td className="py-3 px-4 text-muted-foreground">Azure OpenAI, Azure AI Studio</td>
                  <td className="py-3 px-4 text-muted-foreground">Vertex AI (Gemini, etc.)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Workflow orchestration</td>
                  <td className="py-3 px-4 text-muted-foreground">Step Functions, EventBridge</td>
                  <td className="py-3 px-4 text-muted-foreground">Logic Apps, Data Factory</td>
                  <td className="py-3 px-4 text-muted-foreground">Cloud Workflows, Composer</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Document processing</td>
                  <td className="py-3 px-4 text-muted-foreground">Textract, Comprehend, Rekognition</td>
                  <td className="py-3 px-4 text-muted-foreground">Document Intelligence / Form Recognizer</td>
                  <td className="py-3 px-4 text-muted-foreground">Document AI, Vision API</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Memory / state</td>
                  <td className="py-3 px-4 text-muted-foreground">DynamoDB, ElastiCache, RDS, AgentCore Memory</td>
                  <td className="py-3 px-4 text-muted-foreground">Cosmos DB, Azure Cache for Redis</td>
                  <td className="py-3 px-4 text-muted-foreground">Firestore, Memorystore, Cloud SQL</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">API gateway</td>
                  <td className="py-3 px-4 text-muted-foreground">API Gateway, ALB</td>
                  <td className="py-3 px-4 text-muted-foreground">API Management</td>
                  <td className="py-3 px-4 text-muted-foreground">API Gateway</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">Security & identity</td>
                  <td className="py-3 px-4 text-muted-foreground">IAM, Cognito, KMS, Guardrails</td>
                  <td className="py-3 px-4 text-muted-foreground">Entra ID, Key Vault, RBAC, Content Safety</td>
                  <td className="py-3 px-4 text-muted-foreground">Cloud IAM, Secret Manager, KMS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Detailed Tool Categories</h2>
          
          <Tabs defaultValue="data" className="mb-6">
            <TabsList className="mb-4 flex-wrap" data-testid="tabs-tool-categories">
              <TabsTrigger value="data" data-testid="tab-data">Data Access</TabsTrigger>
              <TabsTrigger value="compute" data-testid="tab-compute">Computation</TabsTrigger>
              <TabsTrigger value="external" data-testid="tab-external">External APIs</TabsTrigger>
              <TabsTrigger value="model" data-testid="tab-model">Model & ML</TabsTrigger>
              <TabsTrigger value="utility" data-testid="tab-utility">Utility</TabsTrigger>
            </TabsList>
            
            <TabsContent value="data">
              <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Database className="w-5 h-5 text-cyan-400" />
                    Data Access & Retrieval
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    <span className="font-medium text-foreground">What agents do:</span> Answer grounded questions, implement RAG, and combine structured + unstructured data.
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Knowledge Bases / RAG</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">Bedrock Knowledge Bases, OpenSearch Serverless, Aurora + pgvector</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Azure AI Search, Cosmos DB vector, Fabric OneLake</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Vertex AI Search, AlloyDB/Cloud SQL + pgvector, BigQuery vector search</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Datastores / Queries</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">RDS, Aurora, DynamoDB, Redshift, Athena, OpenSearch, Timestream</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Azure SQL, Cosmos DB, Synapse, Data Explorer</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Cloud SQL, AlloyDB, BigQuery, Spanner, Bigtable</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">File I/O / Documents</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">S3, EFS, FSx, Textract, Rekognition, Comprehend</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Blob Storage, Data Lake Gen2, Document Intelligence</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Cloud Storage, Document AI, Vision API</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="compute">
              <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-orange-400" />
                    Computation & Transformation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    <span className="font-medium text-foreground">What agents do:</span> Perform business logic, aggregations, ETL, and heavy processing beyond the LLM.
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Math / Calculator (Serverless)</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">Lambda, Step Functions</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Functions, Logic Apps</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Cloud Functions, Cloud Run jobs</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Code Execution / Data Processing</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">SageMaker Processing, EMR, Glue, Lambda, ECS/EKS</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Azure ML, Synapse Spark, Databricks, Functions, Container Apps</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Vertex AI Workbench/Pipelines, Dataproc, Dataflow, Cloud Run</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Parsing & Formatting</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">Lambda/SageMaker/Glue-based ETL</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Functions/Synapse/AML, Data Factory</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Functions/Run, Dataflow</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="external">
              <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="w-5 h-5 text-purple-400" />
                    External Systems & APIs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    <span className="font-medium text-foreground">What agents do:</span> Call internal/external APIs, integrate with business apps, and automate tasks.
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">HTTP / API Caller</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">Lambda + API Gateway, Bedrock Agent tools → Lambda/HTTPS</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Functions, Logic Apps, API Management</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Cloud Functions/Run, API Gateway, Vertex AI Extensions</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Business Apps (Connectors)</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">AppFlow, Step Functions + Lambda integrations, Bedrock tools</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Logic Apps + Office 365, Dynamics, ServiceNow connectors</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Workflows + connectors, AppSheet/Apps Script, Vertex Extensions</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Automation / RPA / Browser Control</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">Lambda/ECS/EKS with Playwright/Puppeteer, Systems Manager</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Power Automate, Functions with Playwright</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Cloud Run/Functions with Playwright, Workflows</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="model">
              <Card className="border-green-500/30 bg-green-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="w-5 h-5 text-green-400" />
                    Model & ML Tools
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    <span className="font-medium text-foreground">What agents do:</span> Call specialized models (vision, speech, code) and ML pipelines as tools.
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Model Invocation (LLMs, Vision, Speech)</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">Amazon Bedrock (Claude, Llama, Nova), Comprehend, Transcribe, Translate, Rekognition, SageMaker endpoints</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Azure OpenAI, Azure AI Vision, Speech, Language, ML endpoints</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Vertex AI Gen AI (Gemini, Codey), Vision, Speech-to-Text, Natural Language, custom endpoints</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Training / Fine-tuning / Batch Inference</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">SageMaker Training, Batch Transform, Pipelines, Bedrock customization, Trainium/Inferentia</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Azure ML pipelines, Azure OpenAI fine-tuning, Databricks ML</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Vertex AI Training, AutoML, Pipelines, Gemini fine-tuning</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="utility">
              <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Settings className="w-5 h-5 text-blue-400" />
                    Utility & Orchestration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    <span className="font-medium text-foreground">What agents do:</span> Persist state, schedule work, and ensure secure, policy-controlled behavior.
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Memory / State (Session & Long-term)</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">DynamoDB, ElastiCache, RDS/Aurora, AgentCore Memory</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Cosmos DB, Azure Cache for Redis, Azure SQL</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Firestore, Memorystore, Cloud SQL</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Scheduling & Workflow</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">Step Functions, EventBridge Scheduler, Batch, MWAA (Airflow)</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Logic Apps, Data Factory triggers, Functions timers, Azure Batch</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Cloud Workflows, Cloud Scheduler, Composer, Batch</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Security & Identity</h4>
                      <div className="grid gap-2 md:grid-cols-3 text-xs">
                        <div className="p-2 rounded bg-orange-500/10 border border-orange-400/30">
                          <p className="font-medium text-orange-300 mb-1">AWS</p>
                          <p className="text-muted-foreground">IAM, Cognito, STS, Secrets Manager, KMS, Bedrock Guardrails</p>
                        </div>
                        <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30">
                          <p className="font-medium text-blue-300 mb-1">Azure</p>
                          <p className="text-muted-foreground">Entra ID, Managed Identities, Key Vault, RBAC, AI Content Safety</p>
                        </div>
                        <div className="p-2 rounded bg-green-500/10 border border-green-400/30">
                          <p className="font-medium text-green-300 mb-1">GCP</p>
                          <p className="text-muted-foreground">Cloud IAM, Workload Identity, Secret Manager, KMS, Vertex Safety filters</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Wrench className="w-6 h-6 text-purple-400" />
            Agent Tool Design Principles
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Tool Selection Criteria</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">Latency requirements</h4>
                    <p className="text-xs text-muted-foreground">Use serverless for quick, stateless tasks (simple lookups, light transforms). Use containers or dedicated services for heavy or long-running tasks (ETL, ML training).</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">Data locality</h4>
                    <p className="text-xs text-muted-foreground">Keep tools close to data (same region/VPC) to reduce latency and egress cost. Avoid cross-region calls inside hot paths.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">State management</h4>
                    <p className="text-xs text-muted-foreground">Use managed services (DynamoDB, Redis, Firestore) for session and long-term state. Design tools to be idempotent or safely retryable.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">Cost optimization</h4>
                    <p className="text-xs text-muted-foreground">Prefer managed services for low ops overhead. Consider self-hosted only where performance/control needs justify the cost.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Multi-Cloud Considerations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">Abstraction layers</h4>
                    <p className="text-xs text-muted-foreground">Use frameworks (Strands tools, LangChain tools, etc.) to abstract cloud differences where it makes sense.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">API standardization</h4>
                    <p className="text-xs text-muted-foreground">Favor APIs that follow common patterns (REST+JSON, OpenAI-compatible) to improve portability.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">Vendor lock-in</h4>
                    <p className="text-xs text-muted-foreground">Design tools with stable interfaces so you can swap underlying services without rewriting agents. Evaluate lock-in per category: RAG, compute, identity, storage.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">Regional availability & compliance</h4>
                    <p className="text-xs text-muted-foreground">Check that required services are available in target regions. Respect data residency and compliance constraints.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">How Tools Connect to Strands & AgentCore</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Code className="w-4 h-4 text-green-400" />
                  In Strands
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  You implement tools as Python functions with <code className="text-purple-400">@tool</code>; the framework generates schemas, validates inputs, and exposes them to agents.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Server className="w-4 h-4 text-orange-400" />
                  In AgentCore
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Tools execute inside the AgentCore runtime with identity, network boundaries, and policies enforced, and all calls traced for observability.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  In Planning & Reasoning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Agents learn when to call which tools based on plan, retrieved context, and policies.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
