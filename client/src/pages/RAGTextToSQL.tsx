import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { 
  Database, FileText, Search, Code, Zap, Shield, 
  Brain, Server, ArrowRight, CheckCircle, Layers, 
  GitBranch, RefreshCw, Network, Target, Puzzle
} from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import ComparisonTable, { TableColumn, TableRow } from "@/components/ComparisonTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ragArchitectureColumns: TableColumn[] = [
  { key: "architecture", label: "Architecture", sortable: true },
  { key: "complexity", label: "Complexity", type: "badge", sortable: true },
  { key: "accuracy", label: "Accuracy", type: "badge", sortable: true },
  { key: "latency", label: "Latency", sortable: true },
  { key: "bestFor", label: "Best For" },
  { key: "cost", label: "Cost", type: "badge", sortable: true },
];

const ragArchitectureData: TableRow[] = [
  { architecture: "Naive RAG", complexity: "Low", accuracy: "Medium", latency: "100-300ms", bestFor: "Simple Q&A, demos, prototypes", cost: "Low" },
  { architecture: "Advanced RAG", complexity: "Medium", accuracy: "High", latency: "200-500ms", bestFor: "Production apps, enterprise search", cost: "Medium" },
  { architecture: "Agentic RAG", complexity: "High", accuracy: "Best", latency: "500ms-2s", bestFor: "Complex reasoning, multi-step queries", cost: "High" },
  { architecture: "Graph RAG", complexity: "High", accuracy: "Best", latency: "300-800ms", bestFor: "Entity relationships, knowledge graphs", cost: "High" },
  { architecture: "Corrective RAG", complexity: "Medium", accuracy: "High", latency: "400-1s", bestFor: "High-stakes, legal/medical use cases", cost: "Medium" },
  { architecture: "Modular RAG", complexity: "Medium", accuracy: "High", latency: "Varies", bestFor: "Custom pipelines, A/B testing", cost: "Medium" },
];

const ragToolCode = `from strands import Agent, tool
from strands.models import BedrockModel
from strands.tools.aws import KnowledgeBaseTool

# Create a RAG tool connected to Bedrock Knowledge Base
@tool
def retrieve(query: str) -> str:
    """
    Search the company knowledge base for relevant information.
    Use this tool when asked about policies, procedures, or company information.
    
    Args:
        query: The search query to find relevant documents
        
    Returns:
        Retrieved text with citations from source documents
    """
    import boto3
    
    client = boto3.client('bedrock-agent-runtime')
    
    response = client.retrieve(
        knowledgeBaseId='YOUR_KB_ID',
        retrievalQuery={'text': query},
        retrievalConfiguration={
            'vectorSearchConfiguration': {
                'numberOfResults': 5
            }
        }
    )
    
    # Format results with citations
    results = []
    for item in response['retrievalResults']:
        text = item['content']['text']
        source = item['location']['s3Location']['uri']
        score = item['score']
        results.append(f"[Source: {source}] (Score: {score:.2f})\\n{text}")
    
    return "\\n\\n---\\n\\n".join(results)

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

agent = Agent(
    model=model,
    tools=[retrieve],
    system_prompt="""You are a company policy expert.
    Always use the retrieve tool to search for information before answering.
    Include citations to the source documents in your responses.
    If the information is not in the knowledge base, say so clearly."""
)

response = agent("What is our vacation policy for employees with 5+ years?")
print(response.message['content'][0]['text'])`;

const textToSQLCode = `from strands import Agent, tool
from strands.models import BedrockModel
import boto3
import json

@tool
def query_sql_db(question: str) -> str:
    """
    Query the database to answer questions about membership data.
    Use this for questions about users, counts, statistics, or trends.
    
    Args:
        question: Natural language question about the data
        
    Returns:
        Query results formatted as text
    """
    rds_client = boto3.client('rds-data')
    bedrock = boto3.client('bedrock-runtime')
    
    # Step 1: Get database schema
    schema_query = """
    SELECT table_name, column_name, data_type 
    FROM information_schema.columns 
    WHERE table_schema = 'public'
    ORDER BY table_name, ordinal_position;
    """
    
    schema_response = rds_client.execute_statement(
        resourceArn='YOUR_CLUSTER_ARN',
        secretArn='YOUR_SECRET_ARN',
        database='mydb',
        sql=schema_query
    )
    
    # Format schema for the LLM
    schema_text = format_schema(schema_response['records'])
    
    # Step 2: Generate SQL using the LLM
    sql_prompt = f"""Given this database schema:
{schema_text}

Generate a SQL query to answer: {question}

Return ONLY the SQL query, no explanation. Use PostgreSQL syntax."""
    
    sql_response = bedrock.invoke_model(
        modelId='anthropic.claude-3-sonnet-20240229-v1:0',
        body=json.dumps({
            'anthropic_version': 'bedrock-2023-05-31',
            'messages': [{'role': 'user', 'content': sql_prompt}],
            'max_tokens': 500
        })
    )
    
    generated_sql = json.loads(sql_response['body'].read())['content'][0]['text']
    
    # Step 3: Execute the query
    result = rds_client.execute_statement(
        resourceArn='YOUR_CLUSTER_ARN',
        secretArn='YOUR_SECRET_ARN',
        database='mydb',
        sql=generated_sql
    )
    
    return format_results(result['records'], generated_sql)

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

agent = Agent(
    model=model,
    tools=[query_sql_db],
    system_prompt="""You are a data analyst assistant.
    Use the query_sql_db tool to answer questions about membership data.
    Explain the results in plain language."""
)

response = agent("How many premium members signed up last month?")`;

const hybridAgentCode = `from strands import Agent, tool
from strands.models import BedrockModel

# Import both tools
from rag_tool import retrieve
from sql_tool import query_sql_db

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

# Create a hybrid agent with access to both data sources
hybrid_agent = Agent(
    model=model,
    tools=[retrieve, query_sql_db],
    system_prompt="""You are an intelligent assistant with access to two data sources:

1. retrieve: Use for questions about policies, procedures, and documentation.
2. query_sql_db: Use for questions about membership data, statistics, and trends.

For complex questions, you may need to use both tools:
- First retrieve relevant policies
- Then query the database for specific numbers

Always explain your reasoning and cite your sources."""
)

# The agent automatically selects the right tool(s)
response = hybrid_agent("""
What is our premium membership pricing policy, 
and how many premium members do we currently have?
""")
print(response.message['content'][0]['text'])`;

export default function RAGTextToSQL() {
  return (
    <PageLayout>
      <ContentPage
        title="RAG & Text-to-SQL"
        subtitle="Build agents that query both unstructured documents and structured databases for comprehensive data access."
        badge="Hybrid Data Access"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced/rag" },
          { label: "RAG & Text-to-SQL", href: "/advanced/rag" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-purple-400" />
            The Hybrid Data Access Pattern
          </h2>
          <p className="text-muted-foreground mb-6">
            Enterprise AI agents need access to two types of data: unstructured documents (policies, manuals, reports) and structured databases (user data, transactions, metrics). The hybrid pattern combines RAG and Text-to-SQL to give agents comprehensive data access.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            {[
              { icon: FileText, label: "Unstructured Data", desc: "PDFs, docs, manuals via RAG" },
              { icon: Database, label: "Structured Data", desc: "SQL databases via Text-to-SQL" },
              { icon: Brain, label: "Unified Access", desc: "Single agent, both sources" }
            ].map((item) => (
              <Card key={item.label} className="border-border/50 text-center">
                <CardContent className="pt-6">
                  <item.icon className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <h4 className="font-medium">{item.label}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <TLDRBox points={[
          "RAG improves accuracy 30-50% and reduces hallucinations 40-60% by grounding in retrieved facts",
          "Six RAG architectures: Naive (simple), Advanced (production), Agentic (complex), Graph (relationships), Corrective (high-accuracy), Modular (custom)",
          "Vector DBs: FAISS (<10ms), Pinecone (20-50ms), Weaviate (30-80ms), Chroma (50-150ms) for 1M vectors",
          "Never execute arbitrary LLM-generated SQL - use read-only credentials and validate queries",
          "Hybrid search (vector + keyword) improves results by 15-25% over either alone"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Layers className="w-6 h-6 text-purple-400" />
            RAG Architecture Patterns
          </h2>
          <p className="text-muted-foreground mb-6">
            Different RAG architectures suit different use cases. Understanding when to use each pattern is critical for balancing accuracy, latency, and cost.
          </p>
          
          <ComparisonTable
            title="RAG Architecture Comparison"
            description="Choose the right architecture based on your requirements"
            columns={ragArchitectureColumns}
            data={ragArchitectureData}
            highlightColumn="architecture"
          />
          
          <div className="mt-8">
            <Tabs defaultValue="naive" className="w-full">
              <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 h-auto gap-1" data-testid="rag-architecture-tabs">
                <TabsTrigger value="naive" data-testid="tab-naive-rag">Naive</TabsTrigger>
                <TabsTrigger value="advanced" data-testid="tab-advanced-rag">Advanced</TabsTrigger>
                <TabsTrigger value="agentic" data-testid="tab-agentic-rag">Agentic</TabsTrigger>
                <TabsTrigger value="graph" data-testid="tab-graph-rag">Graph</TabsTrigger>
                <TabsTrigger value="corrective" data-testid="tab-corrective-rag">Corrective</TabsTrigger>
                <TabsTrigger value="modular" data-testid="tab-modular-rag">Modular</TabsTrigger>
              </TabsList>
              
              <TabsContent value="naive" className="mt-4">
                <Card className="border-blue-500/20 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-400" />
                      Naive RAG
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2">How It Works</h5>
                        <p className="text-sm text-muted-foreground mb-4">
                          Simple retrieve-then-generate: embed the query, find similar chunks, concatenate into prompt, generate response. No pre/post processing.
                        </p>
                        <h5 className="font-medium mb-2">Pipeline</h5>
                        <div className="flex items-center gap-2 text-sm">
                          <Badge variant="outline">Query</Badge>
                          <ArrowRight className="w-3 h-3" />
                          <Badge variant="outline">Embed</Badge>
                          <ArrowRight className="w-3 h-3" />
                          <Badge variant="outline">Retrieve</Badge>
                          <ArrowRight className="w-3 h-3" />
                          <Badge variant="outline">Generate</Badge>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "Quick prototypes and demos",
                          "Simple Q&A over small document sets",
                          "Internal tools with low stakes",
                          "When latency is critical (<300ms)"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="advanced" className="mt-4">
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <GitBranch className="w-5 h-5 text-green-400" />
                      Advanced RAG
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2">How It Works</h5>
                        <p className="text-sm text-muted-foreground mb-4">
                          Pre-retrieval: query expansion, HyDE. Post-retrieval: reranking, compression, filtering. Uses hybrid search (vector + BM25).
                        </p>
                        <h5 className="font-medium mb-2">Key Techniques</h5>
                        <FeatureList features={[
                          "Query expansion and rewriting",
                          "Hypothetical Document Embedding (HyDE)",
                          "Cross-encoder reranking",
                          "Chunk deduplication and filtering"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "Production enterprise applications",
                          "Customer-facing search/chat",
                          "When accuracy matters but latency budget is 500ms",
                          "Large document collections (10K+ docs)"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="agentic" className="mt-4">
                <Card className="border-purple-500/20 bg-purple-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-400" />
                      Agentic RAG
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2">How It Works</h5>
                        <p className="text-sm text-muted-foreground mb-4">
                          An AI agent decides when, what, and how to retrieve. Can iteratively refine queries, combine multiple sources, and reason over results before answering.
                        </p>
                        <h5 className="font-medium mb-2">Agent Capabilities</h5>
                        <FeatureList features={[
                          "Dynamic query planning",
                          "Multi-step retrieval strategies",
                          "Tool selection (RAG, SQL, APIs)",
                          "Self-reflection on retrieved content"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "Complex multi-hop reasoning",
                          "Questions requiring multiple sources",
                          "When query intent is ambiguous",
                          "Research assistants and analysts"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="graph" className="mt-4">
                <Card className="border-cyan-500/20 bg-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Network className="w-5 h-5 text-cyan-400" />
                      Graph RAG
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2">How It Works</h5>
                        <p className="text-sm text-muted-foreground mb-4">
                          Combines vector retrieval with knowledge graphs. Entities and relationships are extracted and stored as graphs, enabling structured reasoning over connections.
                        </p>
                        <h5 className="font-medium mb-2">Key Components</h5>
                        <FeatureList features={[
                          "Entity extraction from documents",
                          "Relationship mapping and storage",
                          "Graph traversal for context",
                          "Hybrid vector + graph retrieval"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "Questions about entity relationships",
                          "\"How is X connected to Y?\" queries",
                          "Legal, medical, or compliance domains",
                          "Datasets with rich entity networks"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="corrective" className="mt-4">
                <Card className="border-orange-500/20 bg-orange-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <RefreshCw className="w-5 h-5 text-orange-400" />
                      Corrective RAG (CRAG)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2">How It Works</h5>
                        <p className="text-sm text-muted-foreground mb-4">
                          After retrieval, an evaluator LLM grades each document for relevance. Irrelevant docs are discarded; if none are relevant, the system triggers web search fallback.
                        </p>
                        <h5 className="font-medium mb-2">Self-Correction Loop</h5>
                        <FeatureList features={[
                          "Retrieval relevance evaluation",
                          "Confidence scoring per document",
                          "Fallback to web search if needed",
                          "Knowledge refinement before generation"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "High-stakes decisions (legal, medical)",
                          "When hallucinations are unacceptable",
                          "Compliance and audit scenarios",
                          "When source quality varies"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="modular" className="mt-4">
                <Card className="border-pink-500/20 bg-pink-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Puzzle className="w-5 h-5 text-pink-400" />
                      Modular RAG
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2">How It Works</h5>
                        <p className="text-sm text-muted-foreground mb-4">
                          Decomposes RAG into interchangeable modules: retriever, reranker, reader, generator. Each can be swapped, A/B tested, or fine-tuned independently.
                        </p>
                        <h5 className="font-medium mb-2">Module Types</h5>
                        <FeatureList features={[
                          "Retriever: Dense, sparse, or hybrid",
                          "Reranker: Cross-encoder, LLM-based",
                          "Reader: Extractive or abstractive",
                          "Generator: Any LLM or fine-tuned model"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "Teams building custom RAG pipelines",
                          "A/B testing retrieval strategies",
                          "Domain-specific fine-tuning",
                          "Research and experimentation"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          
          <Card className="mt-6 border-yellow-500/20 bg-yellow-500/5">
            <CardContent className="pt-6">
              <h4 className="font-semibold text-yellow-300 mb-3 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Quick Decision Guide
              </h4>
              <div className="grid gap-4 md:grid-cols-3 text-sm">
                <div>
                  <p className="font-medium text-foreground mb-1">Start with Naive RAG if:</p>
                  <ul className="text-muted-foreground space-y-1">
                    <li>Building a prototype</li>
                    <li>Small document set (&lt;1000 docs)</li>
                    <li>Simple factual questions</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Upgrade to Advanced RAG if:</p>
                  <ul className="text-muted-foreground space-y-1">
                    <li>Going to production</li>
                    <li>Need better accuracy</li>
                    <li>Have noisy or large datasets</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Use Agentic/Graph RAG if:</p>
                  <ul className="text-muted-foreground space-y-1">
                    <li>Multi-hop reasoning required</li>
                    <li>Complex entity relationships</li>
                    <li>Research or analysis use cases</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-400" />
            RAG with Knowledge Bases
          </h2>
          <p className="text-muted-foreground mb-6">
            Retrieval-Augmented Generation (RAG) grounds agent responses in your enterprise documents. Using Amazon Bedrock Knowledge Bases, this is fully managed.
          </p>
          
          <CodeBlock code={ragToolCode} language="python" title="RAG Tool Implementation" />
          
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  Knowledge Bases Benefits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Managed RAG workflow: ingest, embed, retrieve",
                  "Automatic chunking and vectorization",
                  "Secure S3 connectivity",
                  "Automatic citations in responses",
                  "Multiple embedding model options"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">When to Use RAG</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Policy and procedure questions",
                  "Documentation search",
                  "Knowledge base Q&A",
                  "Grounded, factual responses",
                  "When citations are required"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-400" />
            Vector Database Comparison
          </h2>
          <p className="text-muted-foreground mb-6">
            Choosing the right vector database impacts retrieval latency, scalability, and cost. Here's a comparison for 1 million vector scale:
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "FAISS", latency: "<10ms", cost: "Free (self-hosted)", scale: "Millions", notes: "In-memory, no persistence, best local dev" },
              { name: "Pinecone", latency: "20-50ms", cost: "$0.025/hr", scale: "Billions", notes: "Managed, serverless, production-ready" },
              { name: "Weaviate", latency: "30-80ms", cost: "Open source + managed", scale: "Billions", notes: "GraphQL API, multi-modal support" },
              { name: "Chroma", latency: "50-150ms", cost: "Free (self-hosted)", scale: "Millions", notes: "Simple API, great for prototyping" }
            ].map((db) => (
              <Card key={db.name} className="border-border/50" data-testid={`card-vectordb-${db.name.toLowerCase()}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{db.name}</CardTitle>
                  <Badge variant="outline" className="w-fit">{db.latency}</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Scale:</span>
                      <span>{db.scale}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cost:</span>
                      <span className="text-right text-xs">{db.cost}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{db.notes}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="mt-6 border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <h4 className="font-semibold text-purple-300 mb-3">RAG Performance Metrics</h4>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-2xl font-bold text-purple-400">30-50%</p>
                  <p className="text-sm text-muted-foreground">Accuracy improvement with RAG vs. pure LLM</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-400">40-60%</p>
                  <p className="text-sm text-muted-foreground">Reduction in hallucinations through grounding</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-cyan-400">15-25%</p>
                  <p className="text-sm text-muted-foreground">Improvement with hybrid search (vector + keyword)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Code className="w-6 h-6 text-green-400" />
            Text-to-SQL for Database Queries
          </h2>
          <p className="text-muted-foreground mb-6">
            Text-to-SQL enables agents to query relational databases using natural language. The LLM generates SQL based on the schema and user question.
          </p>
          
          <CodeBlock code={textToSQLCode} language="python" title="Text-to-SQL Tool Implementation" />
          
          <Card className="border-red-500/30 bg-red-500/5 mt-6">
            <CardContent className="pt-6">
              <div className="flex gap-3">
                <Shield className="w-6 h-6 text-red-400 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-red-300 mb-2">SQL Security Best Practices</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Use read-only database credentials</li>
                    <li>Whitelist allowed tables and columns</li>
                    <li>Limit result set sizes</li>
                    <li>Log all generated queries for audit</li>
                    <li>Consider using RDS Data API for additional security controls</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-orange-400" />
                  Schema Discovery
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Query information_schema to discover tables and columns. Cache the schema to avoid repeated lookups.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  SQL Generation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Use the LLM to convert natural language to SQL. Provide schema context and examples for better accuracy.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-400" />
                  Safe Execution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Execute via RDS Data API with Aurora Serverless. Built-in connection pooling and security.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Zap className="w-6 h-6 text-orange-400" />
            Hybrid Agent: Combining Both
          </h2>
          <p className="text-muted-foreground mb-6">
            The real power comes from combining both patterns. A hybrid agent can seamlessly query documents and databases to answer complex questions.
          </p>
          
          <CodeBlock code={hybridAgentCode} language="python" title="Hybrid Agent with RAG + Text-to-SQL" />
          
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">The Agentic Loop</h3>
            <div className="grid gap-4 md:grid-cols-5">
              {[
                { step: "1", label: "User Prompt", desc: "Natural language question" },
                { step: "2", label: "Reasoning", desc: "LLM determines intent" },
                { step: "3", label: "Tool Selection", desc: "Choose retrieve or query_sql" },
                { step: "4", label: "Execution", desc: "Run the selected tool" },
                { step: "5", label: "Synthesis", desc: "Generate final response" }
              ].map((item) => (
                <Card key={item.step} className="border-border/50">
                  <CardContent className="pt-6 text-center">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                      <span className="text-lg font-bold text-purple-400">{item.step}</span>
                    </div>
                    <h4 className="font-semibold text-sm mb-1">{item.label}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-400" />
            Production Best Practices
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Security</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "IAM least privilege for all services",
                  "VPC endpoints to keep traffic private",
                  "Secrets Manager for credentials with rotation",
                  "Query sanitization before execution",
                  "Audit logging for all LLM invocations"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Cache database schema (invalidate on changes)",
                  "Implement query result caching",
                  "Robust error handling with retry logic",
                  "CloudWatch monitoring for latency/errors",
                  "Set token limits to control costs"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Use Case: Investment Research</h2>
          <p className="text-muted-foreground mb-6">
            A practical example combining RAG and Text-to-SQL for financial research.
          </p>
          
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-400" />
                    RAG for Research
                  </h4>
                  <FeatureList features={[
                    "SEC filings and annual reports",
                    "Analyst research notes",
                    "Company press releases",
                    "Industry whitepapers"
                  ]} />
                </div>
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Database className="w-5 h-5 text-green-400" />
                    SQL for Metrics
                  </h4>
                  <FeatureList features={[
                    "Historical stock prices",
                    "Financial ratios and metrics",
                    "Portfolio holdings data",
                    "Transaction history"
                  ]} />
                </div>
              </div>
              <div className="mt-6 p-4 bg-background/50 rounded-lg">
                <p className="text-sm text-muted-foreground italic">
                  "Generate a report on Apple's Q4 2024 performance, including key financial metrics from our database and insights from recent analyst reports."
                </p>
                <p className="text-sm text-purple-400 mt-2">
                  <ArrowRight className="w-4 h-4 inline mr-1" />
                  Agent uses both tools to retrieve analyst reports AND query financial data, synthesizing a comprehensive report.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
