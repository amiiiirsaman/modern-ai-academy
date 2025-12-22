import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, Search, FileText, CheckCircle2, Sparkles, FileQuestion, Bot, Layers } from "lucide-react";
import { FlowDiagram, ComparisonDiagram } from "@/components/FlowDiagram";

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
          { title: "Open Source: BGE, E5, GTE", desc: "BGE (BAAI): bge-large-en-v1.5, 1024 dims, top MTEB scores. E5 (Microsoft): e5-large-v2, strong zero-shot. GTE (Alibaba): gte-large, multilingual. Run on your GPUs: no per-token costs. Use sentence-transformers library. Trade-off: need infrastructure, but total control." },
          { title: "Choosing an Embedding Model", desc: "For quick start: OpenAI text-embedding-3-small. For multilingual: Cohere Embed v3. For self-hosting: BGE-large or E5. For maximum quality: text-embedding-3-large. Always use the SAME model for indexing and querying." }
        ]
      },
      {
        name: "Vector Databases",
        items: [
          { title: "Pinecone", desc: "Fully managed, serverless vector database. No infrastructure to manage. Scales to billions of vectors. Pay-per-use: ~$0.025/hr for pods. Free tier available. Best for: teams wanting zero ops, quick prototypes to production." },
          { title: "Weaviate", desc: "Open source with hybrid search (vector + BM25 keyword). GraphQL API. Supports modules for auto-vectorization. Self-host or use Weaviate Cloud. Best for: hybrid search needs, teams wanting open source with managed option." },
          { title: "Chroma", desc: "Lightweight, embedded vector database. Runs in-process with your Python app. No server needed for development. Limited scale (<1M vectors). Best for: local development, prototyping, tutorials, small apps." },
          { title: "pgvector", desc: "PostgreSQL extension adding vector similarity search. Use your existing Postgres infrastructure. Supports IVFFlat and HNSW indexes. Best for: teams already on Postgres who want to avoid new databases. Limited to Postgres's scale." },
          { title: "Qdrant", desc: "Open source, written in Rust for performance. Rich filtering with payload indexes. Supports on-disk storage for large datasets. Best for: production workloads needing performance and filtering. Self-host or use Qdrant Cloud." },
          { title: "Choosing a Vector DB", desc: "Prototyping: Chroma (simplest). Existing Postgres: pgvector. Production managed: Pinecone. Production self-hosted: Qdrant or Weaviate. Hybrid search critical: Weaviate. Consider: scale needs, ops burden, cost, filtering requirements." }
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
        name: "Quality Assurance",
        items: [
          { title: "Retrieval Evaluation", desc: "Measure precision@k, recall@k, MRR. Build test sets with known relevant documents. Automate evaluation." },
          { title: "End-to-End Evaluation", desc: "Evaluate full RAG system: does it answer questions correctly? Use human evaluation or LLM-as-judge." },
          { title: "Monitoring", desc: "Track retrieval latency, relevance scores, user feedback. Alert on degradation. Continuous improvement." },
          { title: "Debugging", desc: "Log retrieved chunks for each query. When answers are wrong, check if correct documents were retrieved." }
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
        
        <ComparisonDiagram
          title="Vector Databases Comparison"
          className="mb-10"
          headers={["Type", "Best For"]}
          headerColors={["text-blue-400", "text-purple-400"]}
          items={[
            { label: "Pinecone", values: ["Managed", "Quick start, scaling"] },
            { label: "Weaviate", values: ["Open source", "Hybrid search"] },
            { label: "Chroma", values: ["Embedded", "Prototyping"] },
            { label: "pgvector", values: ["PostgreSQL", "Existing Postgres"] },
            { label: "Qdrant", values: ["Open source", "Performance"] },
          ]}
        />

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
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline">Chapter {chapter.num}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold">{chapter.title}</h2>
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
                            <div key={itemIdx} className="flex gap-2">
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
