import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Network, AlertTriangle, Eye, Shield, Brain, Database, Search, Lightbulb } from "lucide-react";

export default function KnowledgeGraphs() {
  return (
    <PageLayout>
      <ContentPage
        title="Knowledge Graphs & GraphRAG"
        subtitle="Building trustworthy, explainable, and context-aware AI systems through graph-based data management."
        badge="Session 4: Why Enterprise AI is Failing"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced/knowledge-graphs" },
          { label: "Knowledge Graphs", href: "/advanced/knowledge-graphs" },
        ]}
      >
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
