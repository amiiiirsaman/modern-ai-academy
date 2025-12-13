import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Network, AlertTriangle, Eye, Shield, Brain, Database, Search, Lightbulb, BookOpen, Zap, CheckCircle, Target, Settings } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import ComparisonTable, { TableColumn, TableRow } from "@/components/ComparisonTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const kbComparisonColumns: TableColumn[] = [
  { key: "solution", label: "Solution", sortable: true },
  { key: "type", label: "Type", type: "badge" },
  { key: "setup", label: "Setup", type: "badge", sortable: true },
  { key: "scalability", label: "Scalability", type: "badge", sortable: true },
  { key: "cost", label: "Cost", sortable: true },
  { key: "bestFor", label: "Best For" },
];

const kbComparisonData: TableRow[] = [
  { solution: "AWS Bedrock Knowledge Bases", type: "Managed", setup: "Low", scalability: "High", cost: "$0.35/1K queries", bestFor: "Production RAG, minimal ops" },
  { solution: "Amazon Kendra", type: "Managed", setup: "Low", scalability: "High", cost: "$1.40/hr + queries", bestFor: "Enterprise search, connectors" },
  { solution: "OpenSearch + embeddings", type: "Self-managed", setup: "Medium", scalability: "High", cost: "Instance-based", bestFor: "Hybrid search, existing AWS" },
  { solution: "Pinecone", type: "Managed", setup: "Low", scalability: "High", cost: "$0.025/hr + storage", bestFor: "Pure vector, multi-cloud" },
  { solution: "Weaviate", type: "Open source", setup: "Medium", scalability: "High", cost: "Self-hosted or managed", bestFor: "Multi-modal, GraphQL API" },
  { solution: "Neptune + LangChain", type: "Hybrid", setup: "High", scalability: "High", cost: "Instance-based", bestFor: "GraphRAG, relationships" },
  { solution: "ChromaDB", type: "Open source", setup: "Low", scalability: "Medium", cost: "Free (self-hosted)", bestFor: "Development, prototyping" },
];

export default function KnowledgeGraphs() {
  return (
    <PageLayout>
      <ContentPage
        title="Knowledge Base"
        subtitle="Building trustworthy, explainable, and context-aware AI systems through effective knowledge management."
        badge="Foundation for Enterprise AI"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced/knowledge-graphs" },
          { label: "Knowledge Base", href: "/advanced/knowledge-graphs" },
        ]}
      >
        <TLDRBox points={[
          "Knowledge Bases ground AI in structured, verified facts - reducing hallucinations by 40-60%",
          "Three main types: Vector stores (semantic search), Document stores (structured retrieval), Graph databases (relationships)",
          "Bedrock Knowledge Bases: fastest to production; Neptune: best for entity relationships",
          "Context engineering > prompt engineering - fill the context window with the right information",
          "85% of IT leaders cite data quality as their top AI challenge (KPMG)"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-400" />
            Types of Knowledge Bases
          </h2>
          <p className="text-muted-foreground mb-6">
            Understanding different knowledge base architectures helps you choose the right solution for your AI applications.
          </p>
          
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="w-5 h-5 text-blue-400" />
                  Vector Stores
                </CardTitle>
                <Badge className="w-fit bg-blue-500/20 text-blue-300">Semantic Search</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Store embeddings for similarity-based retrieval. Best for finding semantically related content.
                </p>
                <FeatureList features={[
                  "Fast semantic similarity search",
                  "Great for unstructured text",
                  "Scales to billions of vectors",
                  "Examples: Pinecone, OpenSearch, ChromaDB"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-green-400" />
                  Document Stores
                </CardTitle>
                <Badge className="w-fit bg-green-500/20 text-green-300">Structured Retrieval</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Organize documents with metadata and hierarchical structure. Best for enterprise documents.
                </p>
                <FeatureList features={[
                  "Metadata filtering & facets",
                  "Document hierarchy support",
                  "Built-in connectors to sources",
                  "Examples: Kendra, Bedrock KB"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Network className="w-5 h-5 text-purple-400" />
                  Graph Databases
                </CardTitle>
                <Badge className="w-fit bg-purple-500/20 text-purple-300">Relationship-Based</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Model entities and relationships explicitly. Best for complex, interconnected data.
                </p>
                <FeatureList features={[
                  "Multi-hop relationship queries",
                  "Explainable reasoning paths",
                  "Entity disambiguation",
                  "Examples: Neptune, Neo4j"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-purple-400" />
            Knowledge Base Solutions Comparison
          </h2>
          <p className="text-muted-foreground mb-6">
            Choose the right knowledge base infrastructure based on your use case, team capabilities, and budget.
          </p>
          
          <ComparisonTable
            title="Enterprise Knowledge Base Options"
            description="Compare managed services vs. self-hosted solutions"
            columns={kbComparisonColumns}
            data={kbComparisonData}
            highlightColumn="solution"
          />
          
          <div className="mt-8">
            <Tabs defaultValue="tips" className="w-full">
              <TabsList className="grid w-full grid-cols-3 h-auto gap-1" data-testid="kb-tabs">
                <TabsTrigger value="tips" data-testid="tab-kb-tips">Best Practices</TabsTrigger>
                <TabsTrigger value="chunking" data-testid="tab-kb-chunking">Chunking Strategies</TabsTrigger>
                <TabsTrigger value="embedding" data-testid="tab-kb-embedding">Embedding Models</TabsTrigger>
              </TabsList>
              
              <TabsContent value="tips" className="mt-4">
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      Knowledge Base Best Practices
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2 text-foreground">Data Preparation</h5>
                        <FeatureList features={[
                          "Clean and deduplicate documents before ingestion",
                          "Preserve document structure (headings, tables)",
                          "Include metadata (date, source, author) for filtering",
                          "Segment by topic/domain for targeted retrieval"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-foreground">Retrieval Optimization</h5>
                        <FeatureList features={[
                          "Use hybrid search (vector + keyword) for 15-25% better results",
                          "Implement reranking for top-k refinement",
                          "Cache frequent queries for latency reduction",
                          "Monitor retrieval quality with human evaluation"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="chunking" className="mt-4">
                <Card className="border-blue-500/20 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Settings className="w-5 h-5 text-blue-400" />
                      Chunking Strategy Guide
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div>
                        <Badge className="bg-blue-500/20 text-blue-300 mb-2">Fixed Size (300-500 tokens)</Badge>
                        <p className="text-sm text-muted-foreground">Simple, fast. Best for homogeneous docs like FAQs.</p>
                      </div>
                      <div>
                        <Badge className="bg-green-500/20 text-green-300 mb-2">Semantic (paragraph/section)</Badge>
                        <p className="text-sm text-muted-foreground">Preserves meaning. Best for technical docs with clear structure.</p>
                      </div>
                      <div>
                        <Badge className="bg-purple-500/20 text-purple-300 mb-2">Hierarchical (parent-child)</Badge>
                        <p className="text-sm text-muted-foreground">Multi-level context. Best for long documents needing global context.</p>
                      </div>
                    </div>
                    <Card className="mt-4 border-yellow-500/20 bg-yellow-500/5">
                      <CardContent className="pt-4">
                        <p className="text-sm"><strong className="text-yellow-300">Pro Tip:</strong> Use 20% overlap between chunks to preserve context at boundaries. Test chunk sizes with your actual queries.</p>
                      </CardContent>
                    </Card>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="embedding" className="mt-4">
                <Card className="border-cyan-500/20 bg-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="w-5 h-5 text-cyan-400" />
                      Embedding Model Selection
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { name: "Amazon Titan Embeddings v2", dims: "1024", speed: "Fast", notes: "Native Bedrock, good general purpose" },
                        { name: "Cohere Embed v3", dims: "1024", speed: "Fast", notes: "Excellent multilingual, compression support" },
                        { name: "OpenAI text-embedding-3-large", dims: "3072", speed: "Medium", notes: "Best quality, higher cost" },
                        { name: "BGE-large-en", dims: "1024", speed: "Fast", notes: "Open source, self-hostable" }
                      ].map((model) => (
                        <div key={model.name} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{model.name}</p>
                            <p className="text-xs text-muted-foreground">{model.notes}</p>
                          </div>
                          <div className="flex gap-2">
                            <Badge variant="outline" className="text-xs">{model.dims}d</Badge>
                            <Badge variant="outline" className="text-xs">{model.speed}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            The Four Horsemen of Enterprise AI Failure
          </h2>
          <p className="text-muted-foreground mb-6">
            The most significant barriers to successful AI adoption are not algorithmic limitations but fundamental data management challenges.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">AI Hallucinates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  LLMs can generate factually incorrect or nonsensical information. In business contexts where accuracy is paramount, this is unacceptable.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">AI is a Black Box</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Inability to explain how models arrive at decisions makes it difficult to build trust, meet regulations, and debug failures.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-yellow-500/30 bg-yellow-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">LLMs Lack Discernment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Standard LLMs treat all data as equal, with no built-in ability to apply privacy, security, or ethical constraints on data usage.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">AI Lacks Context</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Models don't have access to the rich, interconnected enterprise context required to make nuanced and relevant decisions.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-border/50 mt-6">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-2">
                <Badge className="bg-purple-500/20 text-purple-300">KPMG Survey</Badge>
              </div>
              <p className="text-lg font-medium">85% of IT leaders cite data quality as their top AI challenge</p>
              <p className="text-sm text-muted-foreground mt-2">Key issues: Lack of standardization, poor data organization, inability to scale with query diversity and volume.</p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Network className="w-6 h-6 text-purple-400" />
            The Solution: Knowledge Graphs
          </h2>
          <p className="text-muted-foreground mb-6">
            Knowledge Graphs are the foundational technology to solve data challenges and enable trustworthy AI.
          </p>
          
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  Boosts Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  By grounding LLMs in a structured, factual knowledge base, graphs reduce hallucinations and ensure responses are based on verified information.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-400" />
                  Improves Explainability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Explicit relationships allow you to trace the exact data points and connections used to generate an answer, turning the "black box" transparent.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-purple-400" />
                  Future-Proofs Systems
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  A well-designed knowledge graph creates a flexible, extensible data foundation that adapts to new data sources and AI capabilities.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-orange-400" />
            From Prompt Engineering to Context Engineering
          </h2>
          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardContent className="pt-6">
              <blockquote className="text-lg italic mb-4">
                "Context engineering is the delicate art and science of filling the context window with just the right information for the next step."
              </blockquote>
              <p className="text-sm text-muted-foreground">— Andrej Karpathy</p>
              <p className="text-muted-foreground mt-4">
                The key to effective AI is not just crafting the perfect prompt, but providing the LLM with the perfect context. Knowledge graphs are the ultimate tool for context engineering.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Search className="w-6 h-6 text-cyan-400" />
            GraphRAG: Next-Generation RAG
          </h2>
          <p className="text-muted-foreground mb-6">
            GraphRAG combines Retrieval-Augmented Generation with Knowledge Graphs to create superior AI systems by leveraging the rich structure of a knowledge graph for retrieval.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Community Summaries</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Retrieve not just a single data point, but its surrounding community of related information for richer context.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Graph-Enhanced Vector Search</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Combine semantic vector search with graph traversal for more relevant and contextually aware results.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Dynamic Query Generation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Allow the LLM to write its own graph queries to explore and find answers to complex, multi-hop questions.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-xl font-semibold mb-4 text-foreground">Explainability Through Dual Search</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Network className="w-5 h-5 text-purple-400" />
                  Explicit (Symbolic) Search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Graph exploration provides a clear, auditable trail. You can literally follow the path through the graph that led to the answer.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-400" />
                  Implicit (Sub-Symbolic) Search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Vector search (ANN) provides semantic understanding to find related concepts even without direct connections.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">AWS Neptune</h2>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <p className="text-muted-foreground mb-4">
                AWS Neptune is a fully managed graph database service that serves as the backbone for enterprise knowledge graphs.
              </p>
              <FeatureList features={[
                "Fully managed graph database with high availability",
                "Support for both property graph and RDF models",
                "Integration with other AWS services",
                "Neptune Analytics for graph-based ML and vector search",
                "Ideal foundation for GraphRAG implementations"
              ]} />
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
