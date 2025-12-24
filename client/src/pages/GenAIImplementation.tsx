import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wand2, Plug, CheckCircle2, Sparkles } from "lucide-react";

const chapters = [
  {
    num: 26,
    title: "Building GenAI Applications",
    icon: Wand2,
    topics: [
      {
        name: "Application Architecture",
        items: [
          { title: "LLM as Backend", desc: "LLM replaces traditional backend logic for many tasks. Define capabilities in prompts, not code. Simpler development." },
          { title: "Orchestration Layer", desc: "Coordinate between user input, LLM calls, tools, and databases. LangChain, LlamaIndex, or custom code." },
          { title: "Stateless vs Stateful", desc: "Stateless: conversation history in each request. Stateful: maintain session on server. Trade-offs in scalability and complexity." },
          { title: "Microservices vs Monolith", desc: "Start simple (monolith), scale as needed. Separate services for different models, RAG, tools." }
        ]
      },
      {
        name: "Common Patterns",
        items: [
          { title: "Chat Interface", desc: "Most common pattern. Multi-turn conversation. Stream responses. Manage context window." },
          { title: "Document Processing", desc: "Upload document, extract information, answer questions. RAG pipeline with document-specific context." },
          { title: "Agents with Tools", desc: "LLM decides which tools to use. Execute tools, feed results back. Iterative problem solving." },
          { title: "Content Generation", desc: "Create content based on specifications. Writing, code, images, audio. Often includes editing loop." },
          { title: "Classification/Extraction", desc: "Structured output from unstructured input. Labels, entities, summaries. JSON mode for reliable parsing." }
        ]
      },
      {
        name: "Development Workflow",
        items: [
          { title: "Prototype First", desc: "Start in playground. Test prompts manually. Rapid iteration. Don't over-engineer early." },
          { title: "Evaluation Driven", desc: "Build test sets early. Automated evaluation. Measure before and after changes." },
          { title: "Incremental Complexity", desc: "Start with single LLM call. Add RAG. Add tools. Add agents. Complexity when needed." },
          { title: "User Feedback Loop", desc: "Deploy to users early. Collect feedback. Thumbs up/down, corrections. Improve based on real usage." }
        ]
      },
      {
        name: "Error Handling",
        items: [
          { title: "Model Errors", desc: "Handle API failures, rate limits, timeouts. Retry with backoff. Fallback options." },
          { title: "Output Validation", desc: "Validate LLM outputs before using. JSON parsing, schema validation. Retry on invalid output." },
          { title: "Edge Cases", desc: "LLMs can produce unexpected outputs. Defensive coding. Input validation. Output sanitization." },
          { title: "User Communication", desc: "Clear error messages. Don't expose technical details. Offer alternatives or retry options." }
        ]
      }
    ]
  },
  {
    num: 27,
    title: "Integration and APIs",
    icon: Plug,
    topics: [
      {
        name: "OpenAI API",
        items: [
          { title: "Chat Completions", desc: "Primary endpoint for text generation. System, user, assistant roles. JSON mode, function calling." },
          { title: "Embeddings", desc: "Convert text to vectors. text-embedding-3-small (1536d) and large (3072d). Batch up to 2048 inputs." },
          { title: "Assistants API", desc: "Managed conversation threads, file handling, code interpreter. Simplified agent development." },
          { title: "Streaming", desc: "Stream responses token-by-token. Event-based or SSE. Dramatically improves perceived latency." }
        ]
      },
      {
        name: "Anthropic API",
        items: [
          { title: "Messages API", desc: "Claude's primary interface. System prompts, multi-turn conversations. JSON and tool use support." },
          { title: "Tool Use", desc: "Define tools with JSON schemas. Claude decides when to use them. Return tool results for continuation." },
          { title: "Prompt Caching", desc: "Cache system prompt prefix. 90% cost reduction on cached tokens. 4+ minute minimum cache life." },
          { title: "Extended Thinking", desc: "Enable with extended_thinking parameter. Visible reasoning process. Higher accuracy on complex tasks." }
        ]
      },
      {
        name: "AWS Bedrock",
        items: [
          { title: "InvokeModel", desc: "Direct model invocation. Supports Claude, Llama, Titan, Mistral. Standardized request format." },
          { title: "Converse API", desc: "Multi-turn conversation API. Consistent across models. Tool use support." },
          { title: "Agents for Bedrock", desc: "Managed agent service. Define action groups and knowledge bases. Automatic orchestration." },
          { title: "Knowledge Bases", desc: "Managed RAG. Sync from S3, web, or connectors. Query via API or agents." }
        ]
      },
      {
        name: "Orchestration Frameworks",
        items: [
          { title: "LangChain", desc: "Popular Python/JS framework. Chains, agents, memory, retrieval. Large ecosystem, active development." },
          { title: "LlamaIndex", desc: "Data framework for LLMs. Strong on RAG and data connectors. Index, query, and agent abstractions." },
          { title: "Semantic Kernel", desc: "Microsoft's framework. .NET and Python. Enterprise focus. Copilot integration." },
          { title: "When to Use Frameworks", desc: "Complex applications with RAG, tools, agents. Simple chat apps may not need them. Evaluate trade-offs." }
        ]
      }
    ]
  }
];

export default function GenAIImplementation() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XI"
        title="Practical Implementation"
        description="Learn to build GenAI applications from architecture to integration. Explore common patterns, development workflows, and API integration with major providers."
        gradientColors="from-pink-500 to-rose-500"
      >
        <div className="space-y-10">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <section key={chapter.num} data-testid={`section-chapter-${chapter.num}`}>
                <div className="mb-6 flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold leading-tight">{chapter.title}</h2>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {chapter.topics.map((topic, topicIdx) => (
                    <Card key={topicIdx} className="border-pink-500/20 bg-pink-500/5" data-testid={`card-topic-${chapter.num}-${topicIdx}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-pink-400" />
                          {topic.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex flex-row items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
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
