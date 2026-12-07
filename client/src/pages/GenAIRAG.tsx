import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Database, Search, FileText, CheckCircle2, Sparkles, FileQuestion, Bot, Layers, BookOpen, ShieldCheck, HeartPulse } from "lucide-react";
import { FlowDiagram, ComparisonDiagram } from "@/components/FlowDiagram";

const vectorStoresComparison = [
  { store: "Amazon S3 Vectors", type: "Managed AWS (GA 2025-12)", hybridSearch: "No (pair with OpenSearch for hybrid)", openSource: "No", scale: "Large, relaxed latency", pricing: "Storage plus queries (see AWS pricing)", bestFor: "Lowest-cost vector storage at scale; integrates with Bedrock Knowledge Bases" },
  { store: "Pinecone", type: "Managed SaaS", hybridSearch: "Yes", openSource: "No", scale: "Billions", pricing: "Serverless, usage-based", bestFor: "Zero-ops teams, startups, quick production deployment" },
  { store: "Amazon OpenSearch Serverless", type: "Managed AWS", hybridSearch: "Yes (k-NN + text)", openSource: "No (based on OS)", scale: "Billions", pricing: "OCU-hours plus storage", bestFor: "AWS-native teams, existing OpenSearch users, enterprise compliance" },
  { store: "Weaviate", type: "Open Source / Cloud", hybridSearch: "Yes (native)", openSource: "Yes (BSD-3)", scale: "100M+", pricing: "Free self-host or managed cloud", bestFor: "Hybrid search critical, GraphQL preference, auto-vectorization" },
  { store: "Qdrant", type: "Open Source / Cloud", hybridSearch: "Yes", openSource: "Yes (Apache 2.0)", scale: "Billions", pricing: "Free self-host or managed cloud", bestFor: "High performance, rich filtering, Rust reliability" },
  { store: "Chroma", type: "Embedded", hybridSearch: "Limited", openSource: "Yes (Apache 2.0)", scale: "<1M vectors", pricing: "Free", bestFor: "Local dev, prototyping, tutorials, small apps" },
  { store: "pgvector", type: "PostgreSQL Extension", hybridSearch: "Manual (combine with FTS)", openSource: "Yes", scale: "10M+ (with tuning)", pricing: "Free (Postgres costs)", bestFor: "Existing Postgres teams, avoid new infrastructure" },
  { store: "Milvus", type: "Open Source / Cloud", hybridSearch: "Yes", openSource: "Yes (Apache 2.0)", scale: "Billions", pricing: "Free self-host, Zilliz Cloud managed", bestFor: "Large-scale production, GPU acceleration, ML pipelines" },
  { store: "Redis Vector Search", type: "Redis Module", hybridSearch: "Yes", openSource: "Yes (source available)", scale: "100M+", pricing: "Redis Enterprise pricing", bestFor: "Existing Redis users, low-latency requirements" },
];

/* Current shortlist. Only Gemini Embedding 2 is verified current in the Dec 2026 dossier; confirm the rest in vendor docs. */
const embeddingsComparison = [
  { model: "Gemini Embedding 2", provider: "Google (Gemini API, Gemini Enterprise Agent Platform)", status: "Current (Dec 2026)", notes: "Default candidate on Google Cloud" },
  { model: "Bedrock catalog embedding models", provider: "Amazon and partners on Amazon Bedrock", status: "Current version and price to confirm", notes: "Default candidate on AWS; Bedrock is on the AWS HIPAA list (confirm feature scope before PHI). Pin the model version" },
  { model: "OpenAI text-embedding family", provider: "OpenAI API", status: "Current version and price to confirm", notes: "Check BAA coverage before sending PHI" },
  { model: "Cohere Embed family", provider: "Cohere (also on some cloud catalogs)", status: "Current version and price to confirm", notes: "Often shortlisted for multilingual search" },
  { model: "Voyage AI family", provider: "Voyage AI", status: "Current version and price to confirm", notes: "Domain variants (for example code, legal)" },
  { model: "Open-weight families (BGE, E5, GTE, Qwen embeddings)", provider: "Self-hosted", status: "Current version to confirm", notes: "No per-token cost; you run and patch the service" },
];

const chunkingComparison = [
  { strategy: "Fixed-Size", complexity: "Low", quality: "Medium", speed: "Fastest", contextPreserved: "Poor", bestFor: "Quick prototyping, homogeneous documents, simple use cases" },
  { strategy: "Fixed-Size + Overlap", complexity: "Low", quality: "Medium-High", speed: "Fast", contextPreserved: "Moderate", bestFor: "Production default, prevents context loss at boundaries" },
  { strategy: "Sentence-Based", complexity: "Medium", quality: "High", speed: "Medium", contextPreserved: "Good", bestFor: "Natural language docs, conversational content, FAQs" },
  { strategy: "Paragraph/Section", complexity: "Medium", quality: "High", speed: "Medium", contextPreserved: "Excellent", bestFor: "Structured documents, reports, articles with clear sections" },
  { strategy: "Semantic Chunking", complexity: "High", quality: "Highest", speed: "Slow", contextPreserved: "Excellent", bestFor: "Mixed content, optimal retrieval quality, critical applications" },
  { strategy: "Recursive/Hierarchical", complexity: "High", quality: "Highest", speed: "Slow", contextPreserved: "Excellent", bestFor: "Long documents, multi-level retrieval, books/manuals" },
  { strategy: "Document-Type Specific", complexity: "High", quality: "Highest", speed: "Variable", contextPreserved: "Excellent", bestFor: "Code files, markdown, HTML, tables with structure" },
];

const rerankersComparison = [
  { model: "Bedrock catalog rerankers", type: "Managed API (AWS)", status: "Current models to confirm", notes: "Stays inside the AWS boundary; works with Bedrock Knowledge Bases" },
  { model: "Cohere Rerank family", type: "API (also on some cloud catalogs)", status: "Current version and price to confirm", notes: "Widely used cross-encoder service" },
  { model: "Voyage AI reranker family", type: "API", status: "Current version and price to confirm", notes: "Pairs with Voyage embeddings" },
  { model: "Databricks Vector Search Reranker", type: "Managed (Databricks)", status: "Current (Databricks docs, 2026-12-03)", notes: "For teams already on Databricks" },
  { model: "Open-source cross-encoders (BGE Reranker, ColBERT-style late interaction)", type: "Self-hosted", status: "Current version to confirm", notes: "No per-call cost; needs GPU serving for low latency" },
];

/** Rewritten in the December 2026 refresh (stale model names replaced). */
const NEW_TOPICS = new Set(["2026 Design Decisions", "Managed RAG: Azure and Google Cloud", "Document Parsing Services"]);
const UPDATED_TOPICS = new Set(["Building Evaluation Test Sets", "Retrieval Evaluation Metrics", "RAG Pipeline", "Embeddings", "Hybrid Search", "Re-Ranking", "Query Transformation", "AWS Bedrock Knowledge Bases", "Document Processing"]);

const chapters = [
  {
    num: 11,
    title: "RAG Fundamentals",
    icon: Database,
    topics: [
      {
        name: "RAG Pipeline",
        items: [
          { title: "What is RAG?", desc: "Retrieval-Augmented Generation grounds LLM responses in retrieved documents. Instead of relying solely on training knowledge, the model references actual documents. Lets answers cite their sources. Essential for enterprise knowledge bases." },
          { title: "Index Phase (Offline)", desc: "Prepare documents for search: 1) Chunk documents into passages (256-1024 tokens). 2) Generate embeddings for each chunk using your chosen embedding model (pin its version; re-embed the corpus when it changes). 3) Store embeddings + text in vector database. This is done once, then updated incrementally." },
          { title: "Indexing Best Practices", desc: "Chunk size: 256-512 tokens for precise retrieval, 512-1024 for more context. Add overlap (50-100 tokens) between chunks. Include metadata: source, page, date. Deduplicate similar content. Re-index when documents change." },
          { title: "Retrieve Phase (Online)", desc: "When user queries: 1) Convert query to embedding using same model. 2) Search vector DB for top-k most similar chunks (cosine similarity). 3) Typical k=3-10 depending on context window and precision needs. 4) Optionally re-rank results for better relevance." },
          { title: "Generate Phase", desc: "Augment prompt with retrieved chunks: 'Based on the following context: [chunks]... Answer: [query]'. LLM synthesizes information from multiple sources into coherent response. Include source citations for transparency." },
          { title: "Why RAG vs Fine-Tuning?", desc: "RAG: up-to-date info, source citations, no retraining, works with any LLM. Fine-tuning: bakes knowledge into weights, faster inference, no retrieval latency. Use RAG for factual knowledge that changes; fine-tune for behavior/style changes." }
        ]
      },
      {
        name: "Embeddings",
        items: [
          { title: "What are Embeddings?", desc: "Dense vector representations that capture semantic meaning. Each chunk/query becomes a list of numbers (e.g., 1536 floats). Similar concepts have similar vectors (high cosine similarity). 'Dog' and 'puppy' are close; 'dog' and 'refrigerator' are far apart." },
          { title: "Semantic Similarity", desc: "Embeddings enable meaning-based retrieval, not just keyword matching. 'How to fix a bug' matches 'debugging techniques' even with no shared words. Similarity scores are model-specific; set any cutoff from your golden set, and prefer top-k plus a reranker over a fixed threshold." },
          { title: "Hosted embedding APIs", desc: "Examples: Gemini Embedding 2 (Google), OpenAI text-embedding family (current version to confirm), Cohere Embed. Several support separate query and document modes and reduced dimensions for storage savings. See the shortlist table above for status." },
          { title: "Choosing an Embedding Model", desc: "Shortlist two or three candidates, then measure Recall@k on your own golden set; public MTEB rank does not predict your corpus. Use the same pinned model for indexing and querying, and budget a full re-embed when you switch." }
        ]
      }
    ]
  },
  {
    num: 12,
    title: "Advanced RAG Techniques",
    icon: Search,
    topics: [
      {
        name: "Hybrid Search",
        items: [
          { title: "Combining Dense and Sparse", desc: "Run vector (semantic) and keyword (BM25) retrieval side by side and merge the ranked lists. See 2026 Design Decisions for the baseline." },
          { title: "Reciprocal Rank Fusion", desc: "Combine results from multiple retrieval methods. Score = 1/(k + rank). Merge ranked lists while preserving relative ordering." },
          { title: "When Hybrid Helps", desc: "Specific terms (product codes, names) benefit from keyword. Conceptual queries benefit from semantic. Hybrid gets both." },
          { title: "Implementation", desc: "Weaviate, Vespa, and Elasticsearch support hybrid natively. Or implement manually by running both searches and merging." }
        ]
      },
      {
        name: "Re-Ranking",
        items: [
          { title: "Why Re-Rank?", desc: "Bi-encoder embeddings are fast but approximate. Cross-encoders score query-document pairs directly for higher accuracy." },
          { title: "Cross-Encoder Models", desc: "Cohere Rerank, BGE-Reranker, ColBERT. Take query and document as input, output relevance score. Measure the gain on your golden set." },
          { title: "Cost Consideration", desc: "Re-ranking adds latency and cost; measure both on your stack. Only rerank when precision matters more than speed." }
        ]
      },
      {
        name: "Query Transformation",
        items: [
          { title: "Why Transform Queries?", desc: "User queries are often short, ambiguous, or use different words than documents. Query transformation bridges this gap. Example: 'Python speed tips' might miss documents about 'optimizing Python performance'. Measure recall with and without it." },
          { title: "HyDE (Hypothetical Document Embeddings)", desc: "Ask LLM to generate a hypothetical answer to the query. Embed that answer instead of the query. The hypothetical doc uses document-style language. Example: Query 'best database for RAG' to HyDE answer 'Vector databases like Pinecone and Weaviate are ideal for RAG...' to better embedding." },
          { title: "Multi-Query Retrieval", desc: "Generate 3-5 query variations using an LLM. Original: 'How to deploy ML models?' Variations: 'ML model deployment best practices', 'serving machine learning in production', 'MLOps deployment strategies'. Retrieve for each, merge results with RRF. Improves recall for ambiguous queries." },
          { title: "Step-Back Prompting", desc: "For complex questions, first ask a more general question. Original: 'What was Einstein's GPA in college?' Step-back: 'What do we know about Einstein's education?' Retrieve broader context first, then answer specific question. Helps with multi-hop reasoning." },
          { title: "Query Decomposition", desc: "Break complex queries into sub-questions. 'Compare RAG and fine-tuning for knowledge-intensive tasks' becomes: 1) 'What is RAG?', 2) 'What is fine-tuning?', 3) 'When to use each for knowledge tasks?' Retrieve for each, synthesize final answer. Essential for compound questions." }
        ]
      },
      {
        name: "2026 Design Decisions",
        items: [
          { title: "Baseline", desc: "Hybrid (dense plus BM25) plus a reranker is the production baseline: retrieve 50 to 100 candidates, rerank to 5 to 10. A 2026 financial benchmark found BM25 beat dense-only and hybrid plus reranker performed best." },
          { title: "Long context vs RAG", desc: "1M-token windows did not replace RAG in enterprises. Use long context for single-document reasoning; use RAG for corpora, freshness and cost." },
          { title: "Contextual retrieval", desc: "Prepend chunk-specific context before embedding and BM25 indexing. Cheap to run with prompt caching." },
          { title: "Agentic RAG", desc: "The model decides what to search, checks sufficiency and iterates. It works on top of strong retrieval, not instead of it." },
          { title: "GraphRAG", desc: "A specialized pattern for multi-hop, entity-centric questions, not a default." },
          { title: "Permissions and citations", desc: "Filter by the user's access rights before ranking, so retrieval never surfaces a document the user cannot open. Require citations in every answer." },
          { title: "Parsing", desc: "Benchmark document parsing separately from retrieval; extraction errors cap everything downstream." },
          { title: "Security: retrieved text is untrusted", desc: "Retrieved documents are the main channel for indirect prompt injection (OWASP Top 10 for Agentic Applications 2026, ASI01). Delimit retrieved text, strip instructions, never let it trigger tools, and log retrieved chunks for audit." },
        ]
      },
      {
        name: "Contextual Retrieval",
        items: [
          { title: "Parent Document Retrieval", desc: "Index small chunks for precise retrieval, but return larger parent documents for more context. Best of both worlds." },
          { title: "Contextual Compression", desc: "After retrieval, extract only the relevant sentences from each chunk. Reduces noise in the final context." },
          { title: "Self-Query", desc: "LLM generates structured queries (filters + semantic) from natural language. 'Find documents about RAG from 2024' becomes filter + query." },
          { title: "Metadata Filtering", desc: "Combine vector search with metadata filters (date, author, category). Reduces search space and improves relevance." }
        ]
      }
    ]
  },
  {
    num: 13,
    title: "Knowledge Bases and Document Management",
    icon: FileText,
    topics: [
      {
        name: "Document Processing",
        items: [
          { title: "Parsing caps retrieval", desc: "Parsing quality caps retrieval quality: use a managed parser (Textract or Bedrock Data Automation, Document Intelligence or Content Understanding, Document AI) or an open-source library, and score extraction on a labeled sample." }
        ]
      },
      {
        name: "Data Pipelines",
        items: [
          { title: "Incremental Updates", desc: "Track document changes, update only modified chunks. Hash-based change detection. Avoid full re-indexing." },
          { title: "Data Connectors", desc: "LlamaIndex, Langchain connectors for S3, Notion, Confluence, Google Drive, Slack. Automate data ingestion." },
          { title: "Scheduling", desc: "Set up regular sync schedules. Daily for slowly changing data, hourly for fast-moving content." },
          { title: "Versioning", desc: "Track document versions, maintain history. Enable retrieval from specific points in time." }
        ]
      },
      {
        name: "AWS Bedrock Knowledge Bases",
        items: [
          { title: "Managed Knowledge Base (GA 2026-06-17)", desc: "Fully managed RAG: 6 connectors, managed vector storage, Smart Parsing and an Agentic Retriever; automatic sync scheduling since 2026-09. Start here for simple RAG over SharePoint, Confluence or S3." },
          { title: "Knowledge Bases (configurable)", desc: "Choose your own chunking, embedding model and vector store when the managed option is too rigid. Knowledge Bases is treated as a Bedrock feature, not listed separately for HIPAA; confirm with your AWS account team before indexing PHI." },
          { title: "Vector Stores", desc: "Amazon S3 Vectors (GA 2025-12) for lowest-cost storage at scale with relaxed latency; OpenSearch when you need high QPS or hybrid search. S3 Vectors is not named separately on the AWS HIPAA list; confirm before storing PHI embeddings." },
          { title: "Avoid for new builds", desc: "Amazon Kendra is in maintenance (no new customers)." }
        ]
      },
      {
        name: "Managed RAG: Azure and Google Cloud",
        items: [
          { title: "Microsoft Foundry IQ", desc: "Foundry's knowledge layer. SharePoint indexed source is GA; knowledge graphs and Microsoft-Retriever-1 are in preview (Ignite, Nov 2026). Check BAA scope on the Service Trust Portal before indexing PHI." },
          { title: "Google RAG Engine and Vector Search", desc: "Managed retrieval on Gemini Enterprise Agent Platform. The platform is on the Google Cloud HIPAA covered-products list (updated 2026-11-11); use regional resources for PHI." },
          { title: "Databricks Vector Search", desc: "Standard, Storage Optimized and High QPS endpoints plus a reranker and full-text search, for teams whose data already sits in Databricks." }
        ]
      },
      {
        name: "Document Parsing Services",
        items: [
          { title: "AWS", desc: "Amazon Textract (OCR, forms, tables; HIPAA eligible) and Amazon Bedrock Data Automation (documents, images, audio and video to structured output). Managed Knowledge Base adds Smart Parsing." },
          { title: "Azure", desc: "Azure Document Intelligence (text, key-value pairs, tables) and Azure Content Understanding (documents, images, video to structured data)." },
          { title: "Google Cloud", desc: "Document AI and Document AI Warehouse (both on the Google Cloud covered-products list)." },
          { title: "Payer documents", desc: "Claim forms, EOBs, appeal letters and faxed clinical records need table and handwriting handling. Score extraction accuracy on a labeled sample before trusting downstream retrieval." }
        ]
      },
      {
        name: "Retrieval Evaluation Metrics",
        items: [
          { title: "Precision@k", desc: "What percentage of retrieved documents are relevant? Formula: (relevant docs in top-k) / k. Example: retrieve 10 docs, 7 are relevant = Precision@10 = 0.70 (70%). Use when every irrelevant doc wastes context and may mislead the model. Set the target per use case from your golden set." },
          { title: "Recall@k", desc: "What percentage of all relevant documents did we retrieve? Formula: (relevant docs in top-k) / (total relevant docs). Example: 20 relevant docs exist, top-10 retrieval finds 8 = Recall@10 = 0.40 (40%). Critical when missing relevant info is costly (legal, medical). Trade-off with precision: higher k improves recall but may hurt precision." },
          { title: "Mean Reciprocal Rank (MRR)", desc: "How high is the first relevant result ranked? Formula: 1/rank of first relevant doc, averaged across queries. Example: first relevant at position 3 = RR = 1/3 = 0.33. MRR of 0.5 means first relevant doc is typically at position 2. Ideal MRR = 1.0 (relevant doc always first). Use when users only look at top results." },
          { title: "NDCG@k (Normalized DCG)", desc: "Measures ranking quality with graded relevance (not just binary relevant/not). Penalizes relevant docs appearing lower in results. Range 0-1, higher is better. Formula accounts for position bias: highly relevant docs at top matter more. Use when you have multi-level relevance judgments (very relevant, somewhat relevant, not relevant)." },
          { title: "Hit Rate / Recall@1", desc: "Simplest metric: is a relevant doc in the top-k results? Binary: 1 if yes, 0 if no. Averaged across queries. Hit Rate of 0.85 means 85% of queries have at least one relevant doc retrieved. Good baseline metric, but doesn't capture ranking quality or precision." }
        ]
      },
      {
        name: "Building Evaluation Test Sets",
        items: [
          { title: "Golden Dataset Structure", desc: "Create pairs of (query, relevant_doc_ids). Minimum 50-100 query pairs for reliable metrics. Include diverse query types: factual, conceptual, multi-hop. Store as JSON: {query: 'How to...', relevant_ids: ['doc123', 'doc456']}. Version control your test sets." },
          { title: "Manual Annotation", desc: "Subject matter experts label which docs are relevant for each query. Most accurate but expensive and slow. Target 100-200 annotated queries for production systems. Use pooling: only judge top-50 retrieved docs, not entire corpus. Track inter-annotator agreement (Cohen's kappa > 0.7)." },
          { title: "Synthetic Test Generation", desc: "Use LLMs to generate query-document pairs automatically. Method: for each doc, ask a capable model (e.g., Claude Sonnet 5.5) 'What questions could this doc answer?' Creates (query, doc_id) pairs at scale, much faster than manual annotation. Validate 10-20% manually for quality. Ragas library automates this process." },
          { title: "User Feedback Mining", desc: "Extract test cases from production logs. Users who clicked/used a document = implicit relevance signal. Users who reformulated query = potential negative example. Combine with explicit thumbs up/down feedback. Most realistic test set, but biased toward successful queries." },
          { title: "Test Set Maintenance", desc: "Update when documents change (new docs may be relevant to old queries). Re-annotate periodically (relevance judgments may shift). Track test set coverage: are all topics/doc types represented? Separate into dev set (tune retrieval) and held-out test set (final evaluation)." }
        ]
      },
      {
        name: "Automated Evaluation Pipelines",
        items: [
          { title: "CI/CD Integration", desc: "Run retrieval evaluation on every code change. Fail builds if metrics drop below threshold (e.g., Recall@10 < 0.75). Use tools: Ragas, DeepEval, LangSmith. Store metrics history for trend analysis. Alert on degradation." },
          { title: "Ragas for RAG Evaluation", desc: "Open-source RAG evaluation framework. Metrics: context_precision, context_recall, faithfulness, answer_relevancy. Computes metrics using LLM-as-judge (no ground truth needed for some). Install: pip install ragas. Integrates with LangChain and LlamaIndex." },
          { title: "A/B Testing Retrieval", desc: "Compare retrieval strategies in production. Route 50% of traffic to each variant. Measure: answer quality, user satisfaction, latency. Statistical significance testing before declaring winner. Iterate on hybrid weights, re-ranking, chunking strategies." },
          { title: "Continuous Monitoring", desc: "Track metrics over time: retrieval latency (p50, p95, p99), relevance scores distribution, cache hit rates. Alert on anomalies: sudden drop in avg similarity scores, latency spikes. Dashboard: Grafana, DataDog, or custom. Weekly metric reviews with team." },
          { title: "Evaluation Automation Script", desc: "Python script pattern: 1) Load test set (query, relevant_ids). 2) Run retrieval for each query. 3) Compute precision@k, recall@k, MRR. 4) Output JSON report with per-query and aggregate metrics. 5) Compare to baseline, flag regressions. Schedule daily/weekly runs." }
        ]
      },
      {
        name: "End-to-End RAG Quality",
        items: [
          { title: "Answer Correctness", desc: "Does the full RAG system answer questions correctly? Beyond retrieval: tests prompt, LLM, and synthesis. Use LLM-as-judge: 'Is this answer correct given the context?' Or compare to ground truth answers. The ultimate metric: user success rate." },
          { title: "Faithfulness", desc: "Is the answer grounded in retrieved context (not hallucinated)? LLM-as-judge checks if claims are supported by context. Ragas faithfulness metric automates this. Critical for enterprise: answers must cite sources." },
          { title: "Debugging Failures", desc: "When answers are wrong, diagnose: 1) Did retrieval find relevant docs? (check retrieval metrics) 2) Was context sufficient? (check chunk content) 3) Did LLM synthesize correctly? (compare context to answer). Log retrieved chunks for every query in production." },
          { title: "Human Evaluation", desc: "Periodic human review of answer quality. Sample 100 production queries weekly. Rate: correctness, helpfulness, safety. Compare to automated metrics - calibrate LLM-as-judge. Gold standard for final validation before major releases." }
        ]
      }
    ]
  }
];

export default function GenAIRAG() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part V"
        title="Retrieval Augmented Generation (RAG)"
        description="Ground model answers in your documents: hybrid retrieval plus reranking, embedding selection, security, evaluation, managed options on each cloud, and health plan corpora."
        gradientColors="from-green-500 to-emerald-500"
      >
        <FlowDiagram
          title="RAG Pipeline Flow"
          className="mb-6"
          steps={[
            { label: "Query", description: "User question", color: "bg-blue-500/20" },
            { label: "Embed", description: "Convert to vector", color: "bg-purple-500/20" },
            { label: "Retrieve", description: "Search vector DB", color: "bg-green-500/20" },
            { label: "Augment", description: "Add context", color: "bg-orange-500/20" },
            { label: "Generate", description: "LLM response", color: "bg-pink-500/20" },
          ]}
        />
        
        <Card className="border-rose-500/30 bg-rose-500/5 mb-10" data-testid="card-health-plan-rag">
          <CardHeader>
            <CardTitle className="text-lg flex flex-wrap items-center gap-2">
              <HeartPulse className="w-5 h-5 text-rose-400" />
              Health plan RAG <NewBadge />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li><b className="text-foreground">Corpora:</b> medical policies, clinical criteria, provider manuals, CMS manuals, NCDs and LCDs, and benefit documents.</li>
              <li><b className="text-foreground">Chunk by policy structure:</b> headings, criteria tables and effective dates, not fixed token windows.</li>
              <li><b className="text-foreground">Index effective and retired dates</b> so answers cite the policy in force on the date of service.</li>
              <li><b className="text-foreground">Enforce role-based access before ranking.</b> A user never sees a chunk they could not open.</li>
              <li><b className="text-foreground">PHI:</b> indexes holding PHI run only on BAA-covered services (Amazon Bedrock is on the AWS HIPAA Eligible Services list, updated 2026-11-16). Knowledge Bases, Data Automation and S3 Vectors are not named separately on the AWS HIPAA list (2026-11-16); confirm coverage with your AWS account team before indexing PHI. Preview features are generally out of scope.</li>
              <li><b className="text-foreground">Determinations:</b> every answer used in a determination cites its source, and a licensed clinician or human reviewer makes any adverse determination.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-green-500/20 bg-green-500/5 mb-10" data-testid="table-vector-stores">
          <CardHeader>
            <CardTitle className="text-lg">Vector Stores Comparison <NewBadge kind="updated" /></CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Choosing a vector DB: start with what your cloud already runs (S3 Vectors or OpenSearch on AWS, pgvector if you run Postgres), and add a dedicated store only for scale, filtering or hybrid needs your platform lacks. Chroma is for prototypes.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vector Store</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Hybrid Search</TableHead>
                    <TableHead>Open Source</TableHead>
                    <TableHead>Scale</TableHead>
                    <TableHead>Pricing model</TableHead>
                    <TableHead>Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vectorStoresComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-vector-store-${idx}`}>
                      <TableCell className="font-medium">{row.store}</TableCell>
                      <TableCell>{row.type}</TableCell>
                      <TableCell>{row.hybridSearch}</TableCell>
                      <TableCell>{row.openSource}</TableCell>
                      <TableCell>{row.scale}</TableCell>
                      <TableCell className="text-sm">{row.pricing}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.bestFor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20 bg-purple-500/5 mb-10" data-testid="table-embeddings">
          <CardHeader>
            <CardTitle className="text-lg">Embedding models: shortlist and selection method <NewBadge kind="updated" /></CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Method: start from your cloud's catalog (it keeps data inside your BAA boundary), shortlist two or three models, and measure Recall@k on 100 or more real queries from your own corpus. Pin the version; switching models means re-embedding everything.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model or family</TableHead>
                    <TableHead>Where</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {embeddingsComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-embedding-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.provider}</TableCell>
                      <TableCell className="text-sm">{row.status}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.notes}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card className="border-cyan-500/20 bg-cyan-500/5 mb-10" data-testid="table-chunking">
          <CardHeader>
            <CardTitle className="text-lg">Chunking Strategies Comparison</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Chunking determines retrieval quality. Trade off between implementation complexity and context preservation. Start simple, iterate based on evaluation metrics.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Strategy</TableHead>
                    <TableHead>Complexity</TableHead>
                    <TableHead>Quality</TableHead>
                    <TableHead>Speed</TableHead>
                    <TableHead>Context Preserved</TableHead>
                    <TableHead>Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {chunkingComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-chunking-${idx}`}>
                      <TableCell className="font-medium">{row.strategy}</TableCell>
                      <TableCell>{row.complexity}</TableCell>
                      <TableCell>{row.quality}</TableCell>
                      <TableCell>{row.speed}</TableCell>
                      <TableCell>{row.contextPreserved}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.bestFor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-500/20 bg-orange-500/5 mb-10" data-testid="table-rerankers">
          <CardHeader>
            <CardTitle className="text-lg">Rerankers: options and selection method <NewBadge kind="updated" /></CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Keep a reranker only if it lifts your golden-set precision enough to pay for its latency and cost.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Option</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rerankersComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-reranker-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.type}</TableCell>
                      <TableCell className="text-sm">{row.status}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.notes}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20 bg-purple-500/5 mb-10" data-testid="glossary-acronyms">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-400" />
              RAG Glossary: Acronyms <NewBadge kind="updated" />
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Acronyms not defined elsewhere on this page. Metrics are under Retrieval Evaluation Metrics; HyDE and RRF under Query Transformation and Hybrid Search.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-foreground border-b border-border/50 pb-1">Benchmarks</h4>
                <div className="space-y-2">
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-purple-400">MTEB Score</p>
                    <p className="text-xs text-muted-foreground">Massive Text Embedding Benchmark. Launched in 2022 with 56 tasks and since expanded (multilingual and domain editions). Useful for a first shortlist; it does not predict retrieval quality on your corpus.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-foreground border-b border-border/50 pb-1">Model & Architecture Acronyms</h4>
                <div className="space-y-2">
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-blue-400">BGE (BAAI General Embedding)</p>
                    <p className="text-xs text-muted-foreground">Open-source embedding and reranker models from the Beijing Academy of AI. Free to self-host.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-blue-400">E5 (Embeddings from bidirectional Encoder representations)</p>
                    <p className="text-xs text-muted-foreground">Microsoft's open text embedding models, often used for self-hosted retrieval.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-blue-400">GTE (Generalist Text Embedding)</p>
                    <p className="text-xs text-muted-foreground">Alibaba DAMO Academy's universal embedding model. Single model for retrieval, clustering, classification. Strong multilingual support, especially Chinese/English.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-blue-400">BM25 (Best Matching 25)</p>
                    <p className="text-xs text-muted-foreground">Classic keyword-based ranking function. Uses term frequency and document length. Foundation of hybrid search (combined with dense vectors).</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-foreground border-b border-border/50 pb-1">Reranking Architectures</h4>
                <div className="space-y-2">
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-green-400">ColBERT (Contextualized Late Interaction over BERT)</p>
                    <p className="text-xs text-muted-foreground">Reranking architecture with token-level matching. Enables fine-grained relevance scoring. Usually faster than a full cross-encoder; measure quality on your set.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-foreground border-b border-border/50 pb-1">Infrastructure Terms</h4>
                <div className="space-y-2">
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-orange-400">k-NN (k-Nearest Neighbors)</p>
                    <p className="text-xs text-muted-foreground">Algorithm finding k most similar vectors. Foundation of vector search. Approximate k-NN (ANN) trades accuracy for speed at scale.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-orange-400">HNSW (Hierarchical Navigable Small World)</p>
                    <p className="text-xs text-muted-foreground">Graph-based ANN algorithm. Fast search with high recall. Used by Qdrant, pgvector, Weaviate. Memory-intensive but very fast.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-orange-400">IVF (Inverted File Index)</p>
                    <p className="text-xs text-muted-foreground">Clustering-based ANN algorithm. Partitions vectors into clusters, searches only relevant clusters. Lower memory than HNSW, slightly lower recall.</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <FlowDiagram
          title="Document Indexing Pipeline"
          className="mb-10"
          steps={[
            { label: "Documents", description: "PDF, HTML, DOCX", color: "bg-slate-500/20" },
            { label: "Chunk", description: "Split into passages", color: "bg-cyan-500/20" },
            { label: "Embed", description: "Generate vectors", color: "bg-violet-500/20" },
            { label: "Store", description: "Vector database", color: "bg-emerald-500/20" },
          ]}
        />

        <div className="space-y-10">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <section key={chapter.num} data-testid={`section-chapter-${chapter.num}`}>
                <div className="mb-6 flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold leading-tight">{chapter.title}</h2>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {chapter.topics.map((topic, topicIdx) => (
                    <Card key={topicIdx} className="border-green-500/20 bg-green-500/5" data-testid={`card-topic-${chapter.num}-${topicIdx}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-green-400" />
                          {topic.name}
                          {NEW_TOPICS.has(topic.name) && <NewBadge />}
                          {UPDATED_TOPICS.has(topic.name) && <NewBadge kind="updated" />}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex flex-row items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                              <div>
                                <span className="font-medium text-sm text-foreground">{item.title}</span>
                                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
