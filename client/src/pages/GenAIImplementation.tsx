import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wand2, Plug, CheckCircle2, Sparkles } from "lucide-react";

/** Rewritten in the December 2026 refresh (facts corrected, payer guidance added). */
const UPDATED_TOPICS = new Set([
  "Application Architecture",
  "Common Patterns",
  "OpenAI API",
  "Anthropic API",
  "AWS Bedrock",
  "Orchestration Frameworks",
]);
/** Added in the December 2026 refresh. */
const NEW_TOPICS = new Set(["Payer Example: Prior-Auth Packet Summarizer", "Google and Microsoft APIs"]);

const chapters = [
  {
    num: 26,
    title: "Building GenAI Applications",
    icon: Wand2,
    topics: [
      {
        name: "Application Architecture",
        items: [
          { title: "Split the Work: Code for Rules, Model for Language", desc: "Business rules, benefit logic and adjudication stay in deterministic code that you can test and audit. Use the model for language tasks: reading, summarizing, classifying, drafting. Do not move rules into prompts in regulated work." },
          { title: "Validate Before the System of Record", desc: "Every model output is checked against a schema and the business rules before it is written to a claims, care management or CRM system. Failed checks retry or route to a person." },
          { title: "Orchestration Layer", desc: "Coordinates user input, model calls, tools and data. Use a framework native to your cloud (see Orchestration Frameworks) or plain code for simple flows." },
          { title: "Stateless vs Stateful", desc: "Stateless: send history with each request (simplest to scale). Stateful: the platform keeps session or memory (Responses plus Conversations API, AgentCore Memory). Decide where conversation data, which may be PHI, is stored and for how long." }
        ]
      },
      {
        name: "Common Patterns",
        items: [
          { title: "Chat Interface", desc: "Multi-turn conversation with streaming. Manage the context window and log every turn for audit." },
          { title: "Document Processing", desc: "Extract fields from claims, EOBs, faxes and clinical notes, then answer questions or route. OCR and layout first (Textract, Bedrock Data Automation), the model second." },
          { title: "Agents with Tools", desc: "The model picks tools, the runtime executes them and returns results. Tools reach systems through MCP servers with least-privilege permissions and a policy layer outside the model." },
          { title: "Classification and Extraction", desc: "Use structured outputs (schema-constrained decoding), now standard across vendors: at Anthropic, output_config.format with json_schema and strict tool use. Constrain codes to valid code sets in the schema." },
          { title: "Content Generation", desc: "Drafts of letters, summaries and reports, always with an edit and approval step when the output reaches a member or provider." }
        ]
      },
      {
        name: "Payer Example: Prior-Auth Packet Summarizer",
        items: [
          { title: "Flow", desc: "Fax or portal packet arrives, Textract or Bedrock Data Automation extracts text and fields, the model summarizes clinical facts against the cited medical policy criteria, and a nurse reviewer sees the summary with links back to the source pages." },
          { title: "Controls", desc: "Runs only on HIPAA-eligible services under the AWS BAA (Bedrock, Textract, AgentCore). Output is schema-validated. The model never approves or denies; a licensed clinician makes adverse determinations." },
          { title: "Measure", desc: "Golden set of labeled packets scored by clinical reviewers: criteria-match accuracy, missed-fact rate, reviewer minutes per case. Gate every model or prompt change on it." },
          { title: "Interop", desc: "CMS-0057-F requires FHIR Prior Authorization APIs from impacted payers by 2027-01-01, so plan for structured requests to arrive alongside faxes." }
        ]
      },
      {
        name: "Development Workflow",
        items: [
          { title: "Prototype First", desc: "Test prompts on real, de-identified examples before building infrastructure." },
          { title: "Evaluation Driven", desc: "Build the golden set early. Measure before and after every model, prompt or retrieval change." },
          { title: "Incremental Complexity", desc: "Single call, then retrieval, then tools, then agents. Add each layer only when the evaluation shows the need." },
          { title: "User Feedback Loop", desc: "Capture corrections from reviewers as labeled data, not just thumbs up or down." }
        ]
      },
      {
        name: "Error Handling",
        items: [
          { title: "Model Errors", desc: "Handle API failures, throttling and timeouts with retry and backoff. Keep a fallback model that has passed the same evaluation." },
          { title: "Output Validation", desc: "Schema validation plus business-rule checks. Retry on invalid output, then route to a person." },
          { title: "Edge Cases", desc: "Validate inputs, sanitize outputs, and treat retrieved documents as untrusted (prompt injection)." },
          { title: "User Communication", desc: "Clear messages, no technical detail, and a path to a human." }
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
          { title: "Responses API", desc: "OpenAI's recommended base for new builds: text, tools, files and reasoning effort in one endpoint, with the Conversations API for managed state. It replaced the Assistants API, retired 2026-08-26." },
          { title: "Chat Completions", desc: "Still served for existing code. New work should start on Responses." },
          { title: "Structured Outputs and Function Calling", desc: "Schema-constrained outputs and tool definitions. Prefer them to free-text parsing." },
          { title: "Embeddings", desc: "Use the current embedding model in OpenAI's model docs and check its dimensions and price there. Switching embedding models means re-embedding the corpus." }
        ]
      },
      {
        name: "Anthropic API",
        items: [
          { title: "Messages API", desc: "Claude's primary interface: system prompt, multi-turn messages, tool use, structured outputs." },
          { title: "Structured Outputs and Tool Use", desc: "GA on the Claude API, Bedrock, Google Cloud and Microsoft Foundry: output_config.format with json_schema, and strict tool use. No recursive schemas, oneOf or not; the first use of a schema adds compile latency." },
          { title: "Prompt Caching", desc: "Default TTL 5 minutes, optional 1 hour. Writes cost 1.25x base input (5 min) or 2x (1 h). Reads cost 0.1x on most models, 0.05x on Opus 5.5 and Sonnet 5.5, and 0.025x on Fable 5.2. Minimum cacheable prompt 512 tokens. Put the stable prefix (instructions, policy text) first." },
          { title: "Adaptive Thinking and Effort", desc: "Current Claude models think adaptively; steer depth and cost with the effort setting. Fixed thinking budgets are not accepted on models after the 4.6 generation, and temperature, top_p and top_k were removed in API version 2026-10-21." }
        ]
      },
      {
        name: "AWS Bedrock",
        items: [
          { title: "Converse API", desc: "Preferred API: one request shape across Claude, Amazon Ergo, Nova 2, Mistral, OpenAI and other Bedrock models, with tool use. InvokeModel remains for model-specific features." },
          { title: "Amazon Bedrock AgentCore", desc: "Where new agent builds start: Runtime, Gateway (tools, including MCP targets), Identity, Memory, Policy, Evaluations, Observability. HIPAA eligible. Bedrock Agents Classic has taken no new customers since 2026-07-30." },
          { title: "Knowledge Bases", desc: "Bedrock Managed Knowledge Base (GA 2026-06-17, auto-sync scheduling 2026-09-04) is fully managed RAG with managed vector storage and connectors. Use configurable Knowledge Bases with S3 Vectors or OpenSearch when you need control over chunking and search." },
          { title: "Document Extraction", desc: "Textract for deterministic OCR, forms and tables; Bedrock Data Automation for schema-driven extraction across documents, images and audio. Build a labeled golden set of claims, EOBs and faxes before choosing." }
        ]
      },
      {
        name: "Google and Microsoft APIs",
        items: [
          { title: "Gemini Enterprise Agent Platform", desc: "The former Vertex AI: Gemini 4 and Model Garden models, ADK 2.0 for agents, Agent Engine for deployment. Google excludes pre-GA products from PHI use." },
          { title: "Microsoft Foundry", desc: "Foundry Models (OpenAI, Claude, MAI and others), Foundry Agent Service as the managed agent runtime, Foundry IQ for retrieval, Entra Agent ID for agent identity." },
          { title: "Portability", desc: "Keep prompts, schemas, evaluations and MCP tool servers cloud-neutral, so a model or cloud change is a configuration change plus an evaluation run." }
        ]
      },
      {
        name: "Orchestration Frameworks",
        items: [
          { title: "Rule of Thumb", desc: "MCP for tool integration; pick the agent framework native to your cloud. Plain code is fine for a single call or a fixed pipeline." },
          { title: "Vendor SDKs", desc: "Claude Agent SDK (Claude Code's agent loop as a library: tools, hooks, subagents, MCP, permissions). OpenAI Agents SDK on the Responses API. Google ADK 2.0 (graph workflows). AWS Strands Agents, which deploys to AgentCore. Microsoft Agent Framework, which superseded Semantic Kernel agents and AutoGen (archived)." },
          { title: "LangGraph 1.x", desc: "The LangChain agent runtime: graphs, per-call human approvals, built-in MCP. LangChain AgentExecutor is deprecated; new LangChain agents mean LangGraph." },
          { title: "LlamaIndex", desc: "Strong on document parsing, extraction and RAG pipelines (Workflows 1.0)." },
          { title: "MCP", desc: "The standard for connecting agents to tools and data. Current spec 2026-07-28 (stateless). Governed by the Agentic AI Foundation under the Linux Foundation." }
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
        description="How to build GenAI applications for regulated work: architecture, common patterns, a payer example, and the current APIs and frameworks on AWS, OpenAI, Anthropic, Google and Microsoft. As of December 2026."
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
                          {NEW_TOPICS.has(topic.name) && <NewBadge />}
                          {UPDATED_TOPICS.has(topic.name) && <NewBadge kind="updated" />}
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
