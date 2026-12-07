import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Link } from "wouter";
import { Network, AlertTriangle, Eye, Shield, Brain, Database, Search, Lightbulb, BookOpen, CheckCircle, Target, HeartPulse, ArrowRight } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
import ComparisonTable, { TableColumn, TableRow } from "@/components/ComparisonTable";

const graphPlatformColumns: TableColumn[] = [
  { key: "solution", label: "Option", sortable: true },
  { key: "type", label: "Type", type: "badge" },
  { key: "setup", label: "Build effort", type: "badge", sortable: true },
  { key: "status", label: "Status (Dec 2026)" },
  { key: "bestFor", label: "Use when" },
];

const graphPlatformData: TableRow[] = [
  { solution: "Bedrock Knowledge Bases GraphRAG (Neptune Analytics)", type: "Managed", setup: "Low", status: "Documented feature; S3 data sources only; graph build not configurable", bestFor: "AWS default when documents need cross-document, multi-hop answers" },
  { solution: "Amazon Neptune (Database or Analytics), your own pipeline", type: "Self-built", setup: "High", status: "GA; openCypher, Gremlin, SPARQL", bestFor: "You own the schema: claims, provider and policy entities from structured data" },
  { solution: "Neo4j (self-managed or AuraDB)", type: "Self-built", setup: "High", status: "GA; check BAA coverage with the vendor", bestFor: "Multi-cloud teams with existing graph skills" },
  { solution: "Microsoft Foundry IQ knowledge graphs", type: "Managed", setup: "Medium", status: "Preview (Ignite 2026); keep PHI off preview features", bestFor: "Microsoft 365 and SharePoint-centric clients" },
  { solution: "Google RAG Engine / Vector Search", type: "Managed", setup: "Medium", status: "GA retrieval; no managed graph named in our sources (to confirm)", bestFor: "Gemini-first estates; pair with a graph store if multi-hop is needed" },
  { solution: "Databricks Vector Search", type: "Managed", setup: "Medium", status: "GA; Reranker and Full-Text options", bestFor: "Lakehouse clients; model entity relationships as Delta tables under Unity Catalog" },
];

const policyGraphQuery = `// Payment integrity: paid claim lines that billed a CPT code on a date of
// service when NO policy version covering that code was in force, with the
// LCDs that govern the code. openCypher (Neptune or Neo4j). Synthetic schema.
MATCH (cl:ClaimLine {status: 'PAID'})-[:BILLED]->(c:Code {system: 'CPT'})
OPTIONAL MATCH (p:PolicyVersion)-[:COVERS]->(c)
  WHERE p.effectiveFrom <= cl.serviceDate AND cl.serviceDate <= p.effectiveTo
WITH cl, c, p
WHERE p IS NULL          // keep only lines with no version in force
OPTIONAL MATCH (lcd:LCD)-[:GOVERNS]->(c)
RETURN cl.id, c.code, collect(lcd.id) AS lcds
LIMIT 100`;

export default function KnowledgeGraphs() {
  return (
    <PageLayout>
      <ContentPage
        title="Knowledge Graphs and GraphRAG"
        subtitle="When a graph earns its build and maintenance cost, how to buy it, and how to apply it to health plan data."
        badge="Retrieval Architecture"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced/knowledge-graphs" },
          { label: "Knowledge Graphs", href: "/advanced/knowledge-graphs" },
        ]}
      >
        <TLDRBox points={[
          "The production baseline is hybrid retrieval (BM25 plus dense vectors) with a reranker. A graph is a specialized add-on, not the default",
          "Use a graph only for multi-hop or entity-centric questions: provider-network ownership, FWA referral rings, policy-to-code lineage",
          "Managed path on AWS: Bedrock Knowledge Bases GraphRAG on Neptune Analytics. Elsewhere: Foundry IQ knowledge graphs (preview), Google RAG Engine, Databricks Vector Search",
          "For health plans, retrieval must enforce role and tenant entitlements and policy effective dates before anything reaches the model",
          "Vector store, chunking, embedding and KB platform choices live on the RAG page"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-cyan-400" />
            Graph or Not: The Decision Rule <NewBadge />
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Use hybrid retrieval when</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "The answer sits in one or a few passages",
                  "Questions are lookups: 'what does policy X say about Y'",
                  "Documents change often and nobody owns an ontology",
                  "A golden question set already passes with hybrid plus reranker"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Add a graph when</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Answers need several hops across entities (provider to group to owner to billing NPI)",
                  "You must show the path, not just the passage (audit, SIU referrals)",
                  "Entities need disambiguation across sources (same provider, three spellings)",
                  "Hybrid retrieval fails the golden set on multi-hop questions specifically"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">What the graph costs</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Entity and relationship extraction (an LLM pass over every document, rerun on change)",
                  "A schema or ontology someone owns and versions",
                  "A second store to secure, back up and keep in sync with the vector index",
                  "Evaluation on multi-hop questions to prove the lift"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-400" />
            Three Ways to Store Knowledge
          </h2>
          <div className="grid gap-6 md:grid-cols-3 mb-6">
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="w-5 h-5 text-blue-400" />
                  Vector Stores
                </CardTitle>
                <Badge className="w-fit bg-blue-500/20 text-blue-300">Semantic Search</Badge>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Similarity search over embeddings",
                  "Pair with keyword search and a reranker",
                  "Examples: OpenSearch, S3 Vectors, Pinecone"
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
                <FeatureList features={[
                  "Metadata filters: effective date, line of business, state",
                  "Connectors to SharePoint, Confluence, S3",
                  "Examples: Bedrock Managed Knowledge Base, Bedrock Knowledge Bases"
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
                <FeatureList features={[
                  "Multi-hop relationship queries",
                  "Traceable reasoning paths",
                  "Examples: Amazon Neptune, Neo4j"
                ]} />
              </CardContent>
            </Card>
          </div>
          <Card className="border-cyan-500/20 bg-cyan-500/5">
            <CardContent className="pt-4 text-sm text-muted-foreground">
              <strong className="text-foreground">Embeddings:</strong> choose by MTEB plus an eval on your own corpus, and confirm the model's Bedrock lifecycle status before committing. Chunking strategy and the vector store decision are on{" "}
              <Link href="/advanced/rag" className="text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1" data-testid="link-kg-rag">
                RAG and Text-to-SQL <ArrowRight className="w-3 h-3" />
              </Link>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-purple-400" />
            Graph Platform Options
          </h2>
          <ComparisonTable
            title={<>Managed and self-built GraphRAG options <NewBadge kind="updated" /></>}
            description="Status per cloud docs and the Dec 2026 cloud services review. Confirm HIPAA eligibility of each component before PHI."
            columns={graphPlatformColumns}
            data={graphPlatformData}
            highlightColumn="solution"
          />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Network className="w-6 h-6 text-cyan-400" />
            AWS: Managed GraphRAG vs Build Your Own <NewBadge />
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Bedrock Knowledge Bases GraphRAG</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Runs a vector search, then traverses a Neptune Analytics graph built automatically from the ingested documents to pull in linked chunks and entities.
                </p>
                <FeatureList features={[
                  "Amazon S3 is the only supported data source",
                  "Graph build is not configurable; you pick the graph construction model (choose a current one; older models move to Legacy)",
                  "Up to 1,000 files per data source by default (raise to 10,000 on request)",
                  "Neptune Analytics graphs do not autoscale; deleting the knowledge base does not delete the graph, so it keeps billing"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Your own graph on Neptune</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Build the graph from structured sources you already trust (claims, provider files, policy metadata) rather than from LLM extraction over text.
                </p>
                <FeatureList features={[
                  "You own the schema, so entity IDs match the claims system (NPI, TIN, CPT, policy ID)",
                  "Agents query it through a read-only tool (openCypher), exposed via AgentCore Gateway",
                  "Higher build cost; the right choice when the graph is a durable asset, not a retrieval trick"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-rose-400" />
            Health Plan Application <NewBadge />
          </h2>
          <div className="grid gap-6 md:grid-cols-3 mb-6">
            <Card className="border-rose-500/30 bg-rose-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-rose-400" />
                  Permission-aware retrieval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Filter by role and tenant (client, line of business) at query time, before ranking",
                  "Apply HIPAA minimum necessary: member-level nodes only for roles that need them",
                  "Pass the requesting user's identity to the tool, not a shared service role"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-amber-500/30 bg-amber-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                  Policy freshness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Store every medical policy version with effective-from and effective-to dates",
                  "Retrieve the version in force on the date of service, not the latest",
                  "Re-index on publication; cite policy ID and version in every answer"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Network className="w-5 h-5 text-purple-400" />
                  Where graphs pay off
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Payment integrity: policy to CPT/HCPCS to LCD/NCD lineage",
                  "FWA: referral rings and shared billing entities across providers",
                  "Provider data: ownership, group and location hierarchies"
                ]} />
              </CardContent>
            </Card>
          </div>
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Worked example: medical policy and coding graph for payment integrity <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Nodes: medical policy versions (with effective dates), CPT/HCPCS codes, ICD-10 diagnosis codes, CMS LCDs and NCDs, and claim lines. Edges: a policy version covers a code, an LCD or NCD governs a code, a code is supported by listed diagnoses, a claim line billed a code. The question "which paid lines billed a code on a date of service when no policy version covering that code was in force, and which LCD applies" is three hops: a vector search cannot answer it reliably, a graph query can, and the path is the audit trail. An agent proposes the finding; a reviewer decides.
              </p>
              <p className="text-sm text-muted-foreground mb-3">
                Get the logic right before trusting the graph: the query must test that no version was in force on the date of service. Testing that some version was out of force flags nearly every line for a code with several historical versions. A labeled set of known findings catches this kind of error before it reaches a client.
              </p>
              <div className="not-prose">
                <CodeBlock code={policyGraphQuery} language="cypher" title="Policy-to-code lineage query (synthetic schema)" />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            Why Ungrounded AI Fails in the Enterprise
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">It hallucinates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Without retrieved sources, a model fills gaps with plausible text. In coverage and payment work that is unacceptable.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">It cannot show its work</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Regulators and appeals reviewers need the source passage or the path, not a fluent answer.
                </p>
              </CardContent>
            </Card>
            <Card className="border-yellow-500/30 bg-yellow-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">It ignores entitlements</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  A model treats all context as equal. Access control has to happen in retrieval, before the model sees the data.
                </p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">It lacks context</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Models do not know the client's policies, contracts or provider network unless retrieval supplies them.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Network className="w-6 h-6 text-purple-400" />
            What a Graph Adds <NewBadge kind="updated" />
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  Multi-hop answers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Connects facts spread across documents or tables that no single chunk contains.
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-400" />
                  Traceable paths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The traversal is an audit trail: which entities and edges produced the answer.
                </p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-purple-400" />
                  Entity resolution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  One node per real provider, code or policy, even when sources spell them differently.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-orange-400" />
            Retrieval as Context Engineering <NewBadge kind="updated" />
          </h2>
          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardContent className="pt-6">
              <blockquote className="text-lg italic mb-4">
                "Context engineering is the delicate art and science of filling the context window with just the right information for the next step."
              </blockquote>
              <p className="text-sm text-muted-foreground">Andrej Karpathy</p>
              <p className="text-muted-foreground mt-4">
                Retrieval decides what the model sees. Hybrid search with reranking supplies the right passages; a graph supplies the right set of connected entities when the question is about relationships. Pick the cheapest mechanism that passes your evaluation.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Search className="w-6 h-6 text-cyan-400" />
            GraphRAG Patterns
          </h2>
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Graph-expanded vector search</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Vector search finds entry chunks, then graph traversal adds linked chunks and entities. This is how Bedrock Knowledge Bases GraphRAG works.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Community summaries</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Pre-summarize clusters of related entities to answer broad questions across a corpus. Costly to build and refresh.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Agent-written graph queries</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The agent writes openCypher against a known schema through a read-only tool. Validate queries and cap result size, as with Text-to-SQL.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Network className="w-5 h-5 text-purple-400" />
                  Explicit (symbolic) search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Graph traversal gives an auditable path from question to answer.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-400" />
                  Implicit (semantic) search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Vector search finds related concepts without explicit links. Most production systems combine both.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
