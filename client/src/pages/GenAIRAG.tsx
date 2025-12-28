import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Database, Search, FileText, CheckCircle2, Sparkles, FileQuestion, Bot, Layers, BookOpen } from "lucide-react";
import { FlowDiagram, ComparisonDiagram } from "@/components/FlowDiagram";

const vectorStoresComparison = [
  { store: "Pinecone", type: "Managed SaaS", hybridSearch: "Yes", openSource: "No", scale: "Billions", pricing: "$0.025/hr pods, serverless pay-per-query", bestFor: "Zero-ops teams, startups, quick production deployment" },
  { store: "Amazon OpenSearch Serverless", type: "Managed AWS", hybridSearch: "Yes (k-NN + text)", openSource: "No (based on OS)", scale: "Billions", pricing: "OCU-hours (~$0.24/OCU-hr), storage $0.024/GB", bestFor: "AWS-native teams, existing OpenSearch users, enterprise compliance" },
  { store: "Weaviate", type: "Open Source / Cloud", hybridSearch: "Yes (native)", openSource: "Yes (BSD-3)", scale: "100M+", pricing: "Free self-host, Cloud from $25/mo", bestFor: "Hybrid search critical, GraphQL preference, auto-vectorization" },
  { store: "Qdrant", type: "Open Source / Cloud", hybridSearch: "Yes", openSource: "Yes (Apache 2.0)", scale: "Billions", pricing: "Free self-host, Cloud from $25/mo", bestFor: "High performance, rich filtering, Rust reliability" },
  { store: "Chroma", type: "Embedded", hybridSearch: "Limited", openSource: "Yes (Apache 2.0)", scale: "<1M vectors", pricing: "Free", bestFor: "Local dev, prototyping, tutorials, small apps" },
  { store: "pgvector", type: "PostgreSQL Extension", hybridSearch: "Manual (combine with FTS)", openSource: "Yes", scale: "10M+ (with tuning)", pricing: "Free (Postgres costs)", bestFor: "Existing Postgres teams, avoid new infrastructure" },
  { store: "Milvus", type: "Open Source / Cloud", hybridSearch: "Yes", openSource: "Yes (Apache 2.0)", scale: "Billions", pricing: "Free self-host, Zilliz Cloud managed", bestFor: "Large-scale production, GPU acceleration, ML pipelines" },
  { store: "Redis Vector Search", type: "Redis Module", hybridSearch: "Yes", openSource: "Yes (source available)", scale: "100M+", pricing: "Redis Enterprise pricing", bestFor: "Existing Redis users, low-latency requirements" },
];

const embeddingsComparison = [
  { model: "OpenAI text-embedding-3-large", provider: "OpenAI", dimensions: "3072 (configurable)", mtebScore: "64.6", maxTokens: "8191", pricing: "$0.13/1M tokens", bestFor: "Maximum quality, production systems with budget" },
  { model: "OpenAI text-embedding-3-small", provider: "OpenAI", dimensions: "1536 (configurable)", mtebScore: "62.3", maxTokens: "8191", pricing: "$0.02/1M tokens", bestFor: "Best value, general-purpose, quick start" },
  { model: "Cohere embed-v3", provider: "Cohere", dimensions: "1024 (up to 4096)", mtebScore: "64.5", maxTokens: "512", pricing: "$0.10/1M tokens", bestFor: "Multilingual (100+ languages), search optimization" },
  { model: "Voyage AI voyage-large-2", provider: "Voyage AI", dimensions: "1536", mtebScore: "68.3", maxTokens: "16000", pricing: "$0.12/1M tokens", bestFor: "Long documents, code search, legal/financial" },
  { model: "BGE-large-en-v1.5", provider: "BAAI (Open Source)", dimensions: "1024", mtebScore: "63.6", maxTokens: "512", pricing: "Free (self-host)", bestFor: "Self-hosting, no API costs, data privacy" },
  { model: "E5-large-v2", provider: "Microsoft (Open Source)", dimensions: "1024", mtebScore: "62.0", maxTokens: "512", pricing: "Free (self-host)", bestFor: "Zero-shot retrieval, academic/research" },
  { model: "GTE-large", provider: "Alibaba (Open Source)", dimensions: "1024", mtebScore: "63.1", maxTokens: "512", pricing: "Free (self-host)", bestFor: "Multilingual, Asian languages, unified retrieval" },
  { model: "Amazon Titan Embeddings V2", provider: "AWS Bedrock", dimensions: "1024", mtebScore: "~61", maxTokens: "8192", pricing: "$0.02/1M tokens", bestFor: "AWS-native, Bedrock integration, compliance" },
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
  { model: "Cohere Rerank v3", type: "API", maxDocs: "1000", latency: "~200ms (10 docs)", pricing: "$1.00/1K searches", accuracy: "State-of-art", bestFor: "Production, multilingual, best quality/price ratio" },
  { model: "Cohere Rerank v3.5", type: "API", maxDocs: "1000", latency: "~250ms (10 docs)", pricing: "$2.00/1K searches", accuracy: "State-of-art+", bestFor: "Complex queries, reasoning-heavy, enterprise" },
  { model: "Voyage AI Reranker", type: "API", maxDocs: "1000", latency: "~150ms (10 docs)", pricing: "$0.05/1K queries", accuracy: "Excellent", bestFor: "Cost-effective, long documents, code search" },
  { model: "Jina Reranker v2", type: "API / Self-host", maxDocs: "Unlimited", latency: "~100ms (10 docs)", pricing: "Free tier, $0.018/1K", accuracy: "Very Good", bestFor: "Hybrid API/self-host, multilingual, budget-friendly" },
  { model: "BGE Reranker Large", type: "Open Source", maxDocs: "Unlimited", latency: "~50ms (GPU)", pricing: "Free (self-host)", accuracy: "Very Good", bestFor: "Self-hosting, no API costs, data privacy requirements" },
  { model: "ColBERT v2", type: "Open Source", maxDocs: "Unlimited", latency: "~30ms (GPU)", pricing: "Free (self-host)", accuracy: "Excellent", bestFor: "Late interaction, token-level matching, research" },
  { model: "Cross-Encoder (MS MARCO)", type: "Open Source", maxDocs: "Unlimited", latency: "~100ms (GPU)", pricing: "Free (self-host)", accuracy: "Good", bestFor: "Academic, well-understood baseline, fine-tuning" },
  { model: "FlashRank", type: "Open Source", maxDocs: "Unlimited", latency: "~10ms (CPU)", pricing: "Free (self-host)", accuracy: "Good", bestFor: "CPU-only deployment, edge devices, low latency" },
];

const chapters = [
  {
    num: 11,
    title: "RAG Fundamentals",
    icon: Database,
    topics: [
      {
        name: "RAG Pipeline",
        items: [
          { title: "What is RAG?", desc: "Retrieval-Augmented Generation grounds LLM responses in retrieved documents. Instead of relying solely on training knowledge, the model references actual documents. Reduces hallucinations by 40-60% by providing factual context. Essential for enterprise knowledge bases." },
          { title: "Index Phase (Offline)", desc: "Prepare documents for search: 1) Chunk documents into passages (256-1024 tokens). 2) Generate embeddings for each chunk using models like OpenAI ada-002 or Cohere embed-v3. 3) Store embeddings + text in vector database. This is done once, then updated incrementally." },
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
          { title: "Semantic Similarity", desc: "Embeddings enable meaning-based retrieval, not just keyword matching. 'How to fix a bug' matches 'debugging techniques' even with no shared words. Cosine similarity ranges from -1 (opposite) to 1 (identical). Threshold of 0.7+ typically indicates relevance." },
          { title: "OpenAI ada-002 / text-embedding-3", desc: "ada-002: 1536 dimensions, $0.10 per 1M tokens. Widely used, good baseline. text-embedding-3-small: 1536 dims, better quality. text-embedding-3-large: 3072 dims, best quality, $0.13/1M tokens. Supports dimension reduction for cost savings." },
          { title: "Cohere Embed v3", desc: "1024 dimensions by default (up to 4096). Strong multilingual support: 100+ languages. Input types: search_document vs search_query for asymmetric search. Competitive quality at $0.10/1M tokens. Best choice for international applications." },
          { title: "Open Source: BGE, E5, GTE", desc: "BGE (BAAI): bge-large-en-v1.5, 1024 dims, top MTEB scores. E5 (Microsoft): e5-large-v2, strong zero-shot. GTE (Alibaba): Generalist Text Embedding - a unified model producing fixed-dimensional vectors for any text (sentences, paragraphs, documents) useful across NLP and retrieval tasks. Run on your GPUs: no per-token costs. Use sentence-transformers library." },
          { title: "GTE Deep Dive", desc: "Generalist Text Embedding (GTE) from Alibaba DAMO Academy is trained on massive multi-task data for universal text representation. Key advantages: 1) Single model handles retrieval, clustering, classification, and semantic similarity. 2) Strong multilingual support especially Chinese/English. 3) Multiple sizes: gte-small (384 dims), gte-base (768 dims), gte-large (1024 dims). 4) Competitive with proprietary APIs at zero cost. Use when you need self-hosted, versatile embeddings without task-specific fine-tuning." },
          { title: "Choosing an Embedding Model", desc: "For quick start: OpenAI text-embedding-3-small. For multilingual: Cohere Embed v3. For self-hosting: BGE-large or E5. For maximum quality: text-embedding-3-large. Always use the SAME model for indexing and querying." }
        ]
      },
      {
        name: "Vector Databases",
        items: [
          { title: "Pinecone", desc: "Fully managed, serverless vector database. No infrastructure to manage. Scales to billions of vectors. Pay-per-use: ~$0.025/hr for pods, or serverless pay-per-query. Free tier available. Best for: teams wanting zero ops, quick prototypes to production." },
          { title: "Amazon OpenSearch Serverless", desc: "AWS-managed vector search using k-NN plugin. Supports hybrid search (vector + text). Auto-scales compute and storage. Pricing: ~$0.24/OCU-hour for compute, $0.024/GB storage. Integrates with AWS Bedrock Knowledge Bases. Best for: AWS-native teams, enterprise compliance, existing OpenSearch users." },
          { title: "Weaviate", desc: "Open source with native hybrid search (vector + BM25 keyword). GraphQL API. Supports modules for auto-vectorization. Self-host or use Weaviate Cloud. Best for: hybrid search needs, teams wanting open source with managed option." },
          { title: "Qdrant", desc: "Open source, written in Rust for performance. Rich filtering with payload indexes. Supports on-disk storage for large datasets. Best for: production workloads needing performance and filtering. Self-host or use Qdrant Cloud." },
          { title: "Chroma", desc: "Lightweight, embedded vector database. Runs in-process with your Python app. No server needed for development. Limited scale (<1M vectors). Best for: local development, prototyping, tutorials, small apps." },
          { title: "pgvector", desc: "PostgreSQL extension adding vector similarity search. Use your existing Postgres infrastructure. Supports IVFFlat and HNSW indexes. Best for: teams already on Postgres who want to avoid new databases. Limited to Postgres's scale." },
          { title: "Milvus / Zilliz", desc: "Open source vector database designed for billion-scale. GPU acceleration support. Zilliz Cloud provides managed option. Best for: large-scale production ML pipelines, GPU infrastructure, high-throughput requirements." },
          { title: "Choosing a Vector DB", desc: "Prototyping: Chroma. Existing Postgres: pgvector. AWS ecosystem: OpenSearch Serverless. Production managed: Pinecone or Zilliz. Production self-hosted: Qdrant, Weaviate, or Milvus. Hybrid search critical: Weaviate or OpenSearch." }
        ]
      },
      {
        name: "Chunking Strategies",
        items: [
          { title: "Fixed-Size Chunks", desc: "Split every N tokens (256-512 typical). Simple but may break mid-sentence or mid-idea. Add overlap (50-100 tokens) to preserve context." },
          { title: "Semantic Chunking", desc: "Split at paragraph/section boundaries. Preserves logical units. Better retrieval quality but variable chunk sizes." },
          { title: "Hierarchical Chunking", desc: "Create chunks at multiple granularities (paragraph, section, document). Retrieve at appropriate level for query type." },
          { title: "Chunk Size Trade-offs", desc: "Small chunks: precise retrieval but may lack context. Large chunks: more context but may include irrelevant information. Test and optimize." }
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
          { title: "Combining Dense and Sparse", desc: "Use both vector (semantic) and keyword (BM25) retrieval. 10-20% improvement over pure vector search on many benchmarks." },
          { title: "Reciprocal Rank Fusion", desc: "Combine results from multiple retrieval methods. Score = 1/(k + rank). Merge ranked lists while preserving relative ordering." },
          { title: "When Hybrid Helps", desc: "Specific terms (product codes, names) benefit from keyword. Conceptual queries benefit from semantic. Hybrid gets both." },
          { title: "Implementation", desc: "Weaviate, Vespa, and Elasticsearch support hybrid natively. Or implement manually by running both searches and merging." }
        ]
      },
      {
        name: "Re-Ranking",
        items: [
          { title: "Why Re-Rank?", desc: "Bi-encoder embeddings are fast but approximate. Cross-encoders score query-document pairs directly for higher accuracy." },
          { title: "Cross-Encoder Models", desc: "Cohere Rerank, BGE-Reranker, ColBERT. Take query and document as input, output relevance score. 5-15% accuracy improvement." },
          { title: "Two-Stage Pipeline", desc: "First stage: fast retrieval of top-50-100 candidates. Second stage: rerank to get top-5-10. Balances speed and accuracy." },
          { title: "Cost Consideration", desc: "Re-ranking adds latency (50-200ms) and cost. Only rerank when precision matters more than speed." }
        ]
      },
      {
        name: "Query Transformation",
        items: [
          { title: "Why Transform Queries?", desc: "User queries are often short, ambiguous, or use different words than documents. Query transformation bridges this gap. Example: 'Python speed tips' might miss documents about 'optimizing Python performance'. Transformation improves recall 10-30%." },
          { title: "HyDE (Hypothetical Document Embeddings)", desc: "Ask LLM to generate a hypothetical answer to the query. Embed that answer instead of the query. The hypothetical doc uses document-style language. Example: Query 'best database for RAG' to HyDE answer 'Vector databases like Pinecone and Weaviate are ideal for RAG...' to better embedding." },
          { title: "Multi-Query Retrieval", desc: "Generate 3-5 query variations using an LLM. Original: 'How to deploy ML models?' Variations: 'ML model deployment best practices', 'serving machine learning in production', 'MLOps deployment strategies'. Retrieve for each, merge results with RRF. Improves recall for ambiguous queries." },
          { title: "Step-Back Prompting", desc: "For complex questions, first ask a more general question. Original: 'What was Einstein's GPA in college?' Step-back: 'What do we know about Einstein's education?' Retrieve broader context first, then answer specific question. Helps with multi-hop reasoning." },
          { title: "Query Decomposition", desc: "Break complex queries into sub-questions. 'Compare RAG and fine-tuning for knowledge-intensive tasks' becomes: 1) 'What is RAG?', 2) 'What is fine-tuning?', 3) 'When to use each for knowledge tasks?' Retrieve for each, synthesize final answer. Essential for compound questions." }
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
          { title: "PDF Extraction", desc: "PyMuPDF, pdfplumber for text extraction. Handle tables, images, multi-column layouts. OCR for scanned documents." },
          { title: "HTML Processing", desc: "Beautiful Soup, Trafilatura for clean text extraction. Remove navigation, ads, boilerplate. Preserve structure." },
          { title: "Office Documents", desc: "python-docx for Word, openpyxl for Excel, python-pptx for PowerPoint. Preserve formatting and structure metadata." },
          { title: "Structured Data", desc: "Convert databases, APIs, and structured sources to text. Include schema information for context." }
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
          { title: "Managed RAG", desc: "AWS handles chunking, embedding, vector storage. Connect to S3 and sync automatically. Minimal infrastructure management." },
          { title: "Data Sources", desc: "S3 (files), Web Crawler, Confluence, SharePoint, Salesforce. Growing list of native connectors." },
          { title: "Vector Stores", desc: "Amazon OpenSearch Serverless, Pinecone, Redis Enterprise Cloud. Choose based on existing infrastructure." },
          { title: "Pricing", desc: "Pay for embedding generation, storage, and retrieval queries. Generally cost-effective for small-medium workloads." }
        ]
      },
      {
        name: "Retrieval Evaluation Metrics",
        items: [
          { title: "Precision@k", desc: "What percentage of retrieved documents are relevant? Formula: (relevant docs in top-k) / k. Example: retrieve 10 docs, 7 are relevant = Precision@10 = 0.70 (70%). Use when you care about result quality - every irrelevant doc wastes context window and may confuse the LLM. Target: 0.8+ for production RAG systems." },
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
          { title: "Synthetic Test Generation", desc: "Use LLMs to generate query-document pairs automatically. Method: for each doc, ask GPT-4 'What questions could this doc answer?' Creates (query, doc_id) pairs at scale. 10x faster than manual annotation. Validate 10-20% manually for quality. Ragas library automates this process." },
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
        description="Master RAG pipelines from basic retrieval to advanced techniques like hybrid search, re-ranking, and query transformation. Build production-ready knowledge bases."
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
        
        <Card className="border-green-500/20 bg-green-500/5 mb-10" data-testid="table-vector-stores">
          <CardHeader>
            <CardTitle className="text-lg">Vector Stores Comparison</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Compare managed, open-source, and embedded vector databases for RAG applications. Consider scale, hybrid search needs, and existing infrastructure.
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
                    <TableHead>Pricing</TableHead>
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
            <CardTitle className="text-lg">Embedding Models Comparison</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Choose embedding models based on quality (MTEB score), cost, and deployment flexibility. Use the same model for both indexing and querying.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Dimensions</TableHead>
                    <TableHead>MTEB Score</TableHead>
                    <TableHead>Max Tokens</TableHead>
                    <TableHead>Pricing</TableHead>
                    <TableHead>Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {embeddingsComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-embedding-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.provider}</TableCell>
                      <TableCell>{row.dimensions}</TableCell>
                      <TableCell>{row.mtebScore}</TableCell>
                      <TableCell>{row.maxTokens}</TableCell>
                      <TableCell className="text-sm">{row.pricing}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.bestFor}</TableCell>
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
            <CardTitle className="text-lg">Rerankers Comparison</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Rerankers improve retrieval precision by re-scoring initial results. They add latency but typically boost relevance by 5-15%. Essential for production RAG.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Max Docs</TableHead>
                    <TableHead>Latency</TableHead>
                    <TableHead>Pricing</TableHead>
                    <TableHead>Accuracy</TableHead>
                    <TableHead>Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rerankersComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-reranker-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.type}</TableCell>
                      <TableCell>{row.maxDocs}</TableCell>
                      <TableCell>{row.latency}</TableCell>
                      <TableCell className="text-sm">{row.pricing}</TableCell>
                      <TableCell>{row.accuracy}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.bestFor}</TableCell>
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
              RAG Glossary: Key Acronyms and Metrics
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Quick reference for technical terms and evaluation metrics used in RAG systems.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-foreground border-b border-border/50 pb-1">Embedding & Retrieval Metrics</h4>
                <div className="space-y-2">
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-purple-400">MTEB Score</p>
                    <p className="text-xs text-muted-foreground">Massive Text Embedding Benchmark. A comprehensive benchmark evaluating embedding models across 56+ tasks including retrieval, classification, clustering, and semantic similarity. Scores range 0-100; higher is better. Industry standard for comparing embedding quality.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-purple-400">MRR (Mean Reciprocal Rank)</p>
                    <p className="text-xs text-muted-foreground">Measures how high the first relevant result appears. Formula: average of 1/rank across queries. MRR of 0.5 means relevant docs typically at position 2. Perfect score is 1.0.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-purple-400">NDCG (Normalized Discounted Cumulative Gain)</p>
                    <p className="text-xs text-muted-foreground">Measures ranking quality with graded relevance. Penalizes relevant results appearing lower. Range 0-1, considers position bias. Use when you have multi-level relevance judgments.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-purple-400">Precision@k / Recall@k</p>
                    <p className="text-xs text-muted-foreground">Precision: % of top-k results that are relevant. Recall: % of all relevant docs found in top-k. Trade-off: higher k improves recall but may hurt precision.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-foreground border-b border-border/50 pb-1">Model & Architecture Acronyms</h4>
                <div className="space-y-2">
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-blue-400">BGE (BAAI General Embedding)</p>
                    <p className="text-xs text-muted-foreground">Open-source embedding models from Beijing Academy of AI. BGE-large-en-v1.5 achieves top MTEB scores. Free to self-host, supports multiple languages.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-blue-400">E5 (Embeddings from bidirectional Encoder representations)</p>
                    <p className="text-xs text-muted-foreground">Microsoft's text embedding models. Strong zero-shot retrieval performance. E5-large-v2 competitive with commercial APIs.</p>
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
                <h4 className="font-semibold text-sm text-foreground border-b border-border/50 pb-1">Retrieval Techniques</h4>
                <div className="space-y-2">
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-green-400">HyDE (Hypothetical Document Embeddings)</p>
                    <p className="text-xs text-muted-foreground">Query transformation technique. LLM generates hypothetical answer, embed that instead of query. Bridges vocabulary gap between queries and documents.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-green-400">RRF (Reciprocal Rank Fusion)</p>
                    <p className="text-xs text-muted-foreground">Algorithm to merge results from multiple retrieval methods. Score = 1/(k + rank). Combines keyword and semantic search results effectively.</p>
                  </div>
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-green-400">ColBERT (Contextualized Late Interaction over BERT)</p>
                    <p className="text-xs text-muted-foreground">Reranking architecture with token-level matching. Enables fine-grained relevance scoring. Faster than cross-encoders with similar quality.</p>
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
                  <div className="p-2 rounded-md bg-background/50 border border-border/30">
                    <p className="text-sm font-medium text-orange-400">OCU (OpenSearch Compute Unit)</p>
                    <p className="text-xs text-muted-foreground">AWS billing unit for OpenSearch Serverless. Combines CPU, memory, storage. Priced ~$0.24/OCU-hour for search/indexing operations.</p>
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
