import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { 
  Database, FileText, Search, Zap, Shield, 
  Brain, ArrowRight, CheckCircle, Layers, 
  GitBranch, RefreshCw, Network, Target, Puzzle,
  Users, Bot, MessageSquare, AlertTriangle, Server
} from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
import ComparisonTable, { TableColumn, TableRow } from "@/components/ComparisonTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow as TRow } from "@/components/ui/table";
import CodeBlock from "@/components/CodeBlock";
import { Link } from "wouter";

const textToSqlExample = `/* Question: "Denial rate by CARC code for provider X last quarter"
   Generated against a curated view, never raw claim tables.
   Row-level security on the view limits rows to the user's clients.
   Metric definition: denied lines per CARC as a share of ALL the
   provider's lines in the quarter. Dividing by lines that carry the CARC
   gives ~100%, because a CARC is attached only when a line is denied or
   adjusted. The labeled query set (question, approved SQL, expected
   result) is what catches metric-definition errors like that one. */
SELECT carc_code,
       COUNT(*) AS denied_lines,
       COUNT(*) * 1.0 / (SELECT COUNT(*)
                         FROM   semantic.claim_line_outcomes
                         WHERE  billing_npi = :provider_npi
                         AND    service_quarter = :last_quarter) AS share_of_all_lines
FROM   semantic.claim_line_outcomes          /* governed view, documented columns */
WHERE  line_status = 'DENIED'
AND    billing_npi = :provider_npi           /* bound parameter, not string-built */
AND    service_quarter = :last_quarter
GROUP  BY carc_code
ORDER  BY denied_lines DESC
LIMIT  50;`;

const ragArchitectureColumns: TableColumn[] = [
  { key: "architecture", label: "Architecture", sortable: true },
  { key: "complexity", label: "Complexity", type: "badge", sortable: true },
  { key: "accuracy", label: "Accuracy", type: "badge", sortable: true },
  { key: "latency", label: "Relative latency", sortable: true },
  { key: "bestFor", label: "Best For" },
  { key: "cost", label: "Cost", type: "badge", sortable: true },
];

const ragArchitectureData: TableRow[] = [
  { architecture: "Naive RAG", complexity: "Low", accuracy: "Medium", latency: "Lowest (one pass)", bestFor: "Prototypes and demos", cost: "Low" },
  { architecture: "Advanced RAG (hybrid + reranker)", complexity: "Medium", accuracy: "High", latency: "Low (adds rerank step)", bestFor: "Production baseline for enterprise search and chat", cost: "Medium" },
  { architecture: "Agentic RAG", complexity: "High", accuracy: "High on multi-step", latency: "Higher (several model calls)", bestFor: "Questions that need several searches or sources", cost: "High" },
  { architecture: "Graph RAG", complexity: "High", accuracy: "High on multi-hop", latency: "Higher (traversal)", bestFor: "Entity-centric questions; see Knowledge Graphs page", cost: "High" },
  { architecture: "Corrective RAG", complexity: "Medium", accuracy: "High", latency: "Higher (grading loop)", bestFor: "High-stakes answers that must cite approved sources", cost: "Medium" },
  { architecture: "Modular RAG", complexity: "Medium", accuracy: "High", latency: "Varies", bestFor: "Platform teams tuning components separately", cost: "Medium" },
];

export default function RAGTextToSQL() {
  return (
    <PageLayout>
      <ContentPage
        title="RAG and Text-to-SQL"
        subtitle="How agents retrieve from documents and query structured data, and the platform, evaluation and security decisions behind it."
        badge="Agentic Data Access"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced/rag" },
          { label: "RAG and Text-to-SQL", href: "/advanced/rag" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-400" />
            What RAG Means in Agentic AI
          </h2>
          <p className="text-muted-foreground mb-6">
            Retrieval-Augmented Generation (RAG) enriches model prompts with up-to-date, external knowledge from your own data sources instead of relying only on model pretraining. In an agentic system, RAG is not just "LLM + vector DB" - it's a <strong>tool agents call at the right time</strong> as part of a larger plan: <span className="text-purple-400">retrieve → reason → act</span>.
          </p>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                Agents decide <strong>when</strong> to search, <strong>which</strong> knowledge base or database to hit, and <strong>how many</strong> retrieval loops are needed before taking action. This dynamic decision-making is what distinguishes agentic RAG from traditional fixed pipelines.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3 mb-8">
            {[
              { icon: FileText, label: "Unstructured (RAG)", desc: "Policies, contracts, manuals, emails, tickets, PDFs" },
              { icon: Database, label: "Structured (SQL)", desc: "Users, transactions, claims, KPIs, logs" },
              { icon: Brain, label: "Agent Decides", desc: "Planner chooses: search_kb, query_database, or APIs" }
            ].map((item) => (
              <Card key={item.label} className="border-border/50 text-center">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <item.icon className="w-8 h-8 text-purple-400 shrink-0" />
                    <h4 className="font-medium">{item.label}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <TLDRBox points={[
          "Baseline: hybrid retrieval (BM25 plus dense vectors) with a reranker. In a 2026 benchmark, hybrid plus reranker performed best and BM25 beat dense-only",
          "On AWS, start with Bedrock Managed Knowledge Base; use S3 Vectors for cheap large-scale storage and OpenSearch for hybrid or high QPS",
          "1M-token context did not replace RAG. Stuff context only for small, stable corpora, and cache the stable prefix",
          "Retrieval must enforce the requesting user's entitlements, and retrieved text is untrusted input (indirect prompt injection)",
          "Text-to-SQL runs against curated views with row-level security and read-only credentials, measured on a labeled query set",
          "One agent with search_kb and query_database tools covers most cases; add more agents only when evaluation shows the need"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Layers className="w-6 h-6 text-blue-400" />
            Traditional vs Agentic RAG
          </h2>
          <p className="text-muted-foreground mb-6">
            Traditional RAG uses a static, single-pass pipeline. Agentic RAG introduces one or more agents that dynamically plan queries, refine retrieval strategies, and coordinate multiple tools.
          </p>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TRow>
                  <TableHead>Aspect</TableHead>
                  <TableHead>Traditional RAG</TableHead>
                  <TableHead>Agentic RAG</TableHead>
                </TRow>
              </TableHeader>
              <TableBody>
                <TRow>
                  <TableCell className="font-medium">Workflow</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Fixed: query → retrieve → generate</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Dynamic: plan → retrieve → reason → evaluate → act</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Control</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Static prompts and retriever configs</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Agents adapt prompts, tools, and retrieval depth in real time</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Data Sources</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Typically one KB/vector store</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Multiple KBs, SQL, web/APIs, logs, graph stores</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Use Cases</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Simple Q&A, search, summarization</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Multi-hop reasoning, workflows, research, complex decisions</TableCell>
                </TRow>
              </TableBody>
            </Table>
          </div>

          {/* Visual Flow Diagram */}
          <Card className="mt-6 border-purple-500/30 bg-gradient-to-br from-purple-500/5 to-blue-500/5">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-4 text-foreground">Agentic RAG Flow</h4>
              <div className="flex items-center justify-center gap-2 flex-wrap text-sm">
                <Badge className="bg-purple-500/20 text-purple-300">User</Badge>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <Badge className="bg-blue-500/20 text-blue-300">Agent (tool loop)</Badge>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <div className="flex gap-1">
                  <Badge variant="outline">RAG Tool</Badge>
                  <Badge variant="outline">SQL Tool</Badge>
                  <Badge variant="outline">API Tool</Badge>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <Badge className="bg-green-500/20 text-green-300">Sufficient evidence?</Badge>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <Badge className="bg-cyan-500/20 text-cyan-300">Cited answer, or abstain and route to a human</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Users className="w-6 h-6 text-cyan-400" />
            Multi-Agent Roles: Only When Earned <NewBadge kind="updated" />
          </h2>
          <Card className="border-yellow-500/30 bg-yellow-500/5 mb-6">
            <CardContent className="pt-4 text-sm text-muted-foreground">
              <strong className="text-foreground">Workflow first, then a single agent.</strong> A fixed pipeline handles most document Q&A. When the path varies, one agent with <code>search_kb</code> and <code>query_database</code> tools covers most remaining cases. Splitting into the roles below adds latency, cost and failure points, so do it only when evaluation shows one agent cannot cope (for example, very different sources with separate permissions).
            </CardContent>
          </Card>
          <p className="text-muted-foreground mb-6">
            When a split is justified, these are the usual roles:
          </p>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Planner Agent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Interprets the user goal, decomposes it into sub-tasks, and chooses which tools (RAG, SQL, APIs) to call in what order.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="w-5 h-5 text-blue-400" />
                  Retriever Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Specialized per source: one for internal documents, one for SQL/analytics, one for web or third-party APIs.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                  Synthesizer Agent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Reads all retrieved evidence and produces final answers, decisions, or actions, often with source citations.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-400" />
                  Evaluator/Critic Agent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Scores faithfulness and relevance, flags low-confidence answers, and can trigger re-retrieval or a different tool choice.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-green-400" />
            Hybrid Data Access Pattern
          </h2>
          <p className="text-muted-foreground mb-6">
            Enterprise agents almost always need both unstructured knowledge (documents) and structured data (tables), which leads naturally to a hybrid RAG + Text-to-SQL pattern.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  Unstructured (RAG)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Policies and procedures",
                  "Contracts and legal documents",
                  "Manuals and documentation",
                  "Emails and support tickets",
                  "PDFs and reports"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-green-400" />
                  Structured (SQL/Analytics)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Users and customer data",
                  "Transactions and orders",
                  "Claims and cases",
                  "KPIs and metrics",
                  "System logs and events"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-3 text-foreground">The Agent Chooses:</h4>
              <div className="grid gap-4 md:grid-cols-3 text-sm">
                <div className="p-3 bg-background/50 rounded-md">
                  <Badge className="mb-2 bg-blue-500/20 text-blue-300">search_kb</Badge>
                  <p className="text-muted-foreground">RAG over documents for policy questions, procedures, and knowledge lookup</p>
                </div>
                <div className="p-3 bg-background/50 rounded-md">
                  <Badge className="mb-2 bg-green-500/20 text-green-300">query_database</Badge>
                  <p className="text-muted-foreground">Text-to-SQL or parameterized SQL for metrics, counts, and analytics</p>
                </div>
                <div className="p-3 bg-background/50 rounded-md">
                  <Badge className="mb-2 bg-orange-500/20 text-orange-300">external_api</Badge>
                  <p className="text-muted-foreground">Third-party APIs for real-time data, integrations, and actions</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                The agent combines results into one answer that cites each document passage and each query it ran.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-cyan-400" />
            2026 Decisions a Leader Owns <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Long context vs retrieval</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Flagship models take 1M tokens, but enterprises kept RAG: survey share calling long context dominant fell to single digits in early 2026 (single source, VentureBeat).
                </p>
                <FeatureList features={[
                  "Stuff context: a small, stable document set (one contract, one policy manual) reused across many calls",
                  "Retrieve: large or changing corpora, per-user permissions, or a need to cite passages",
                  "Cost lever: cache the stable prefix. Cache reads bill at 0.05x base input on Opus 5.5 and Sonnet 5.5"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Contextual retrieval</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Before indexing, a model writes a short note on where each chunk sits in its document ("Section 4.2 of the 2026 lumbar fusion policy, exclusions"), and that note is embedded and keyword-indexed with the chunk.
                </p>
                <FeatureList features={[
                  "Standard technique since Anthropic's 2024 write-up",
                  "Cheap to run with prompt caching (the document is the cached prefix)",
                  "Fixes chunks that are ambiguous out of context"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Retrieval evaluation as a gate</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  No change to chunking, embeddings, models or prompts ships without passing the regression set.
                </p>
                <FeatureList features={[
                  "Golden question set labeled by domain experts, with the expected source passages",
                  "Retrieval: recall@k (did the right passage come back)",
                  "Answer: faithfulness to retrieved text and citation accuracy",
                  "LLM judges validated against human labels before they gate a release"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Layers className="w-6 h-6 text-purple-400" />
            RAG Architecture Patterns
          </h2>
          <p className="text-muted-foreground mb-6">
            Different RAG architectures suit different accuracy, latency, and complexity requirements. Understanding when to use each pattern is critical for balancing accuracy, latency, and cost.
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
                          Single retrieve-then-generate pipeline: embed query → retrieve top-k chunks → stuff into prompt → generate. No query rewriting or post-processing.
                        </p>
                        <h5 className="font-medium mb-2">Pipeline</h5>
                        <div className="flex items-center gap-2 text-sm flex-wrap">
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
                          "Simple factual Q&A over small, clean corpora",
                          "Internal tools where speed matters more than top accuracy"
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
                          Adds pre-retrieval (query expansion, HyDE) and post-retrieval (reranking, compression, deduplication) plus hybrid vector + BM25 search.
                        </p>
                        <h5 className="font-medium mb-2">Key Techniques</h5>
                        <FeatureList features={[
                          "Query expansion and rewriting",
                          "Hypothetical Document Embeddings (HyDE)",
                          "Cross-encoder or LLM-based rerankers",
                          "Chunk compression and filtering"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "Enterprise production search/chat",
                          "Customer-facing applications where accuracy matters",
                          "Large or noisy document collections where naive retrieval fails your eval set"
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
                          An agent decides when, what, and how to retrieve, can iterate multiple times, and can combine multiple sources (KBs, SQL, APIs) before answering.
                        </p>
                        <h5 className="font-medium mb-2">Agent Capabilities</h5>
                        <FeatureList features={[
                          "Dynamic query planning and multi-step retrieval",
                          "Tool selection across RAG, Text-to-SQL, web, APIs",
                          "Self-reflection over retrieved content and reasoning"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "Complex multi-hop reasoning and analysis",
                          "Questions requiring multiple sources and systems",
                          "Research assistants, analysts, workflow agents"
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
                          Combines semantic retrieval with a knowledge graph of entities and relationships for structured reasoning over connections.
                        </p>
                        <h5 className="font-medium mb-2">Key Components</h5>
                        <FeatureList features={[
                          "Entity and relationship extraction from text",
                          "Graph storage and traversal alongside vector search"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "\"How is X connected to Y?\" questions",
                          "Provider networks, FWA referral rings, policy-to-code lineage",
                          "Root-cause and impact analyses"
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
                          Adds a self-correction loop where an evaluator model scores retrieved documents; irrelevant ones are discarded before generation.
                        </p>
                        <h5 className="font-medium mb-2">Self-Correction Loop</h5>
                        <FeatureList features={[
                          "Retrieval relevance evaluation",
                          "If nothing is good enough: fall back to an approved secondary source, or abstain and route to a human",
                          "No open web fallback for payer or PHI workloads: it breaks citation to approved sources"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">When to Use</h5>
                        <FeatureList features={[
                          "High-stakes answers (coverage, payment, compliance) that must cite approved sources",
                          "When hallucinations must be minimized and caught",
                          "Mixed-quality or partially outdated content"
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
                          Decomposes RAG into pluggable modules (retriever, reranker, reader, generator) so each can be independently tuned, swapped, and A/B tested.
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
                          "Platform teams building reusable RAG infrastructure",
                          "Domain-specific fine-tuning and evaluation",
                          "Research and experimentation-heavy environments"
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
                    <li>You are building a prototype</li>
                    <li>Document set is small and clean</li>
                    <li>Questions are simple and factual</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Upgrade to Advanced RAG if:</p>
                  <ul className="text-muted-foreground space-y-1">
                    <li>You are moving to production</li>
                    <li>Accuracy or relevance complaints appear</li>
                    <li>Data is large, noisy, or multi-source</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Use Agentic/Graph RAG if:</p>
                  <ul className="text-muted-foreground space-y-1">
                    <li>Multi-hop reasoning is required</li>
                    <li>Need to traverse entity relationships</li>
                    <li>Supporting research, analytics, or complex workflows</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Server className="w-6 h-6 text-orange-400" />
            RAG Stack & AWS Building Blocks
          </h2>
          <p className="text-muted-foreground mb-6">
            The RAG "stack" for agents spans ingestion, retrieval, and generation plus orchestration and evaluation.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Ingestion & Indexing</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Chunk by sections/headings (not fixed sizes)",
                  "Add domain-rich metadata (product, region, date)",
                  "Vectorize into vector store",
                  "Enable filters for precise retrieval"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Retrieval</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Hybrid dense + sparse retrieval",
                  "Rerankers for legal/technical content",
                  "Metadata filtering for precision",
                  "Result deduplication"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Generation</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Prompts that ground in retrieved context",
                  "Instruction to say \"I don't know\"",
                  "Citation generation",
                  "Answer quality evaluation"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="w-5 h-5 text-orange-400" />
                AWS Services for RAG <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 mb-4">
                <div>
                  <h5 className="font-medium mb-2">Amazon Bedrock Managed Knowledge Base <NewBadge /></h5>
                  <p className="text-sm text-muted-foreground mb-2">
                    Fully managed RAG, GA 2026-06-17: connectors, managed vector storage and parsing in one service.
                  </p>
                  <FeatureList features={[
                    "6 data source connectors (check the list against the client's sources)",
                    "Agentic Retriever and Smart Parsing",
                    "Automatic sync scheduling (2026-09-04)",
                    "Default for simple enterprise RAG before hand-assembling a KB and vector store"
                  ]} />
                </div>
                <div>
                  <h5 className="font-medium mb-2">Amazon S3 Vectors and OpenSearch <NewBadge /></h5>
                  <p className="text-sm text-muted-foreground mb-2">
                    S3 Vectors (GA 2025-12-02) stores vectors in S3 at low cost and integrates with Bedrock Knowledge Bases.
                  </p>
                  <FeatureList features={[
                    "S3 Vectors: large corpora where relaxed query latency is acceptable",
                    "OpenSearch Service vector engine: hybrid keyword plus vector search and high QPS",
                    "Amazon Kendra: reported in maintenance; do not start new builds on it"
                  ]} />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h5 className="font-medium mb-2">Amazon Bedrock Knowledge Bases (configurable)</h5>
                  <p className="text-sm text-muted-foreground mb-2">
                    Fully managed ingestion, embeddings, vector storage, metadata filters, and source attribution for RAG.
                  </p>
                  <FeatureList features={[
                    "Automatic chunking and vectorization",
                    "Multiple embedding model options",
                    "S3 integration for document sources",
                    "Built-in citation generation"
                  ]} />
                </div>
                <div>
                  <h5 className="font-medium mb-2">Bedrock Agents Classic (legacy; reported in maintenance) <NewBadge kind="updated" /></h5>
                  <p className="text-sm text-muted-foreground mb-2">
                    Orchestrate tools including Knowledge Bases, OpenSearch Serverless, Lambda, and external APIs. For new builds, use Bedrock AgentCore with tools behind AgentCore Gateway.
                  </p>
                  <FeatureList features={[
                    "Multi-tool agent orchestration",
                    "Action groups for custom logic",
                    "Session memory management",
                    "Guardrails integration"
                  ]} />
                </div>
              </div>
              <div className="mt-4 p-3 bg-background/50 rounded-md">
                <h5 className="font-medium mb-2 text-sm">Multi-tenancy Patterns</h5>
                <p className="text-xs text-muted-foreground">
                  Use separate S3 prefixes, OpenSearch collections, and per-tenant Knowledge Bases (silo/pool/bridge) to manage security and latency trade-offs. For health plan clients, silo PHI by client at minimum.
                </p>
              </div>
              <div className="mt-3 p-3 bg-background/50 rounded-md">
                <h5 className="font-medium mb-2 text-sm">Other clouds</h5>
                <p className="text-xs text-muted-foreground">
                  Microsoft: Foundry IQ (SharePoint indexed source GA; knowledge graphs preview). Google: RAG Engine and Vector Search. Databricks: Vector Search with Reranker and Full-Text options under Unity Catalog.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6 border-cyan-500/30 bg-cyan-500/5">
            <CardContent className="pt-6">
              <h4 className="font-semibold text-cyan-300 mb-3 flex items-center gap-2">What the 2026 Evidence Says <NewBadge /></h4>
              <FeatureList features={[
                "A 2026 financial-document benchmark found BM25 beat a dense-only method, and a two-stage hybrid plus reranker performed best (VentureBeat, 2026)",
                "Vector store latency and recall depend on index type, filters and hardware: benchmark your own corpus and query mix rather than trusting vendor tables",
                "Embeddings: choose by MTEB plus an eval on your own corpus; confirm Bedrock lifecycle status before committing"
              ]} />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Best-Practice Checklist
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Data & Chunking</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Use domain-aware chunking",
                  "Consistent writing style in sources",
                  "Clean headings, tables, and lists",
                  "Rich metadata for filtering"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Retrieval</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Start with hybrid (BM25 + dense) plus a reranker",
                  "Filter by metadata: effective date, line of business, tenant",
                  "Avoid over-retrieving huge contexts",
                  "Tune k based on your use case"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Agent Behavior</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Make \"when to retrieve\" explicit in prompts",
                  "Allow multiple retrieval rounds for ambiguity",
                  "Use evaluator agents for high stakes",
                  "Log tool calls for debugging"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Quality & Evaluation</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Golden question set with expected passages",
                  "Measure recall@k, faithfulness, citation accuracy",
                  "Run it as a regression gate on every change",
                  "Log retrieved chunk IDs (not PHI text) with responses"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Cost & Performance <NewBadge kind="updated" /></CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Prompt caching is the main lever: keep system prompt, tool definitions and stable context as a fixed prefix (cache reads bill at a fraction of input price)",
                  "Semantic caching only within one user or tenant scope; never share a semantic cache across users or clients when answers contain PHI",
                  "Smaller models for retrieval/reranking",
                  "Strict token budgets per step",
                  "Tune vector index for latency SLOs"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-400" />
                  SQL Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Read-only database credentials only",
                  "Strict schema whitelisting",
                  "Query validation and templating",
                  "Never run arbitrary LLM-generated SQL with write access"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-rose-500/30 bg-rose-500/5 md:col-span-2 lg:col-span-3">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-rose-400" />
                  Retrieval Security and Entitlements <NewBadge />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <FeatureList features={[
                    "Indirect prompt injection: a retrieved document, email or ticket can carry instructions. OWASP Top 10 for Agentic Applications (2026) ranks this first (ASI01 Agent Goal Hijack)",
                    "Treat retrieved text as data: never let it change tools, recipients or permissions; keep write actions behind human approval",
                    "Policy enforced outside the model (for example AgentCore Policy in Cedar), not by prompt instructions"
                  ]} />
                  <FeatureList features={[
                    "Permission-aware retrieval: document-level ACLs applied at query time with the requesting user's identity, not a shared service role",
                    "HIPAA minimum necessary: member-level documents only for roles that need them; filter by client tenant",
                    "Audit which documents were retrieved for which user and answer"
                  ]} />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-green-400" />
            Text-to-SQL on Claims Data <NewBadge />
          </h2>
          <p className="text-muted-foreground mb-6">
            Most payer questions ("denial rate by CARC code for provider X last quarter") are aggregates over claims tables, which RAG cannot answer. Text-to-SQL can, if the model sees a governed semantic layer rather than raw tables.
          </p>
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Design rules</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Semantic layer: curated views with business names and documented columns (paid amount, allowed amount, CARC, RARC) over raw claim and remit tables",
                  "Row-level security on the views so each user sees only their clients and lines of business",
                  "Read-only credentials, bound parameters, row limits and query timeouts",
                  "Show the generated SQL with the answer so an analyst can check it"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Measure and buy</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Accuracy measured on a labeled set of question and correct-result pairs, compared by result set, not SQL text",
                  "Track failure types: wrong table, wrong join, wrong filter, wrong time window",
                  "Managed option on AWS: Bedrock Knowledge Bases structured data retrieval, which converts questions to SQL over an Amazon Redshift query engine (GenerateQuery API returns the SQL alone)",
                  "Microsoft, Google and Databricks offer equivalents; evaluate on the same labeled set"
                ]} />
              </CardContent>
            </Card>
          </div>
          <div className="flex items-center gap-2 mb-2"><NewBadge kind="updated" /><span className="text-xs text-muted-foreground">Metric definition corrected: denied lines per CARC over all of the provider's lines.</span></div>
          <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={textToSqlExample} language="sql" title="Payer Text-to-SQL target (synthetic schema)" /></div>
          <p className="text-xs text-muted-foreground mt-3">
            For multi-hop questions across providers, policies and codes, see{" "}
            <Link href="/advanced/knowledge-graphs" className="text-cyan-400 hover:text-cyan-300" data-testid="link-rag-kg">Knowledge Graphs and GraphRAG</Link>.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-yellow-400" />
            Common Failure Modes & Mitigations
          </h2>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TRow>
                  <TableHead>Failure Mode</TableHead>
                  <TableHead>Cause</TableHead>
                  <TableHead>Agentic Mitigation</TableHead>
                </TRow>
              </TableHeader>
              <TableBody>
                <TRow>
                  <TableCell className="font-medium">Missing relevant docs</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Bad chunking, incorrect filters, or missing metadata</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Query rewriting, follow-up questions, broader search scope</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Model ignoring context</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Prompting issue, context too long, or irrelevant chunks</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Reranking, context compression, explicit grounding instructions</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Over-retrieval</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Too many chunks dilute signal and increase cost</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Stricter relevance thresholds, evaluator-driven filtering</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Low confidence answers</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Weak evidence or ambiguous queries</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Tool switching (KB → SQL → approved secondary source), re-retrieval, or abstain and route to a human</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Injected instructions</TableCell>
                  <TableCell className="text-sm text-muted-foreground">A retrieved document or ticket contains text addressed to the agent</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Treat retrieved text as data, least-privilege tools, policy outside the model, approval for writes</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Wrong policy version</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Latest version retrieved instead of the one in force on the date of service</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Effective-date metadata and filters; cite policy ID and version</TableCell>
                </TRow>
                <TRow>
                  <TableCell className="font-medium">Stale information</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Documents not refreshed, outdated embeddings</TableCell>
                  <TableCell className="text-sm text-muted-foreground">Timestamp metadata, recency ranking, scheduled reingestion</TableCell>
                </TRow>
              </TableBody>
            </Table>
          </div>

        </section>
      </ContentPage>
    </PageLayout>
  );
}
