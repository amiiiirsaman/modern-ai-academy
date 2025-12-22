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
          { title: "What are Embeddings?", desc: "Dense vector representations that capture semantic meaning. Similar concepts have similar vectors (high cosine similarity)." },
          { title: "OpenAI ada-002", desc: "1536 dimensions, $0.10 per 1M tokens. Good quality, widely used. Newer text-embedding-3 models offer better quality." },
          { title: "Cohere Embed v3", desc: "1024 dimensions with strong multilingual support. Competitive with OpenAI, good for international applications." },
          { title: "Open Source Options", desc: "BGE, E5, GTE models for self-hosting. No per-token costs but require infrastructure. Sentence-Transformers library for easy integration." },
          { title: "Embedding Dimensions", desc: "Higher dimensions capture more nuance but increase storage/compute. 768-1536 is typical. Some models offer dimensionality reduction." }
        ]
      },
      {
        name: "Vector Databases",
        items: [
          { title: "Pinecone", desc: "Fully managed, serverless vector database. Easy to scale, pay-per-use pricing. Great for getting started quickly." },
          { title: "Weaviate", desc: "Open source with hybrid search (vector + keyword). GraphQL API. Can self-host or use managed cloud." },
          { title: "Chroma", desc: "Lightweight, embedded vector database. Perfect for prototyping and small-scale applications. Python-native." },
          { title: "pgvector", desc: "PostgreSQL extension for vector similarity. Use existing Postgres infrastructure. Good for teams already on Postgres." },
          { title: "Qdrant", desc: "Open source, Rust-based for performance. Rich filtering capabilities. Good for production workloads." }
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
          { title: "HyDE (Hypothetical Document Embeddings)", desc: "Generate a hypothetical answer, embed it, retrieve with that embedding. Often finds more relevant documents than raw query." },
          { title: "Multi-Query Retrieval", desc: "Generate multiple query variations from the original. Retrieve for each, merge results. Improves recall for ambiguous queries." },
          { title: "Step-Back Prompting", desc: "First ask a more abstract question to get broad context, then ask specific question. Helps with multi-hop reasoning." },
          { title: "Query Decomposition", desc: "Break complex queries into sub-questions. Retrieve for each, synthesize answers. Essential for multi-part questions." }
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
