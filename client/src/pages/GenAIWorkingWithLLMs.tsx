import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Settings, Wand2, CheckCircle2, Lightbulb, Zap, Code, FileJson, Gauge } from "lucide-react";

const effortRows = [
  { vendor: "Claude (current models)", control: "effort: low, medium, high, xhigh, max", defaults: "Opus 5.5 defaults to medium, Fable 5.2 to high. Thinking cannot be turned off on Opus 5.5 or Fable 5.2.", sampling: "temperature, top_p and top_k return a 400 error (API 2026-10-21)" },
  { vendor: "OpenAI GPT-6.x", control: "reasoning effort", defaults: "low to max on GPT-6.2 Astra and Sol; none to max on GPT-6.1 Terra and GPT-6 Luna", sampling: "Check per model; reasoning models may ignore sampling knobs" },
  { vendor: "Open-weight models you host", control: "temperature, top_p, top_k, penalties", defaults: "Set by your serving stack", sampling: "Still apply; change one at a time" },
];

const promptTechniques = [
  { technique: "Chain of Thought", description: "Have the model reason before answering", improvement: "Built into current flagships via effort; explicit CoT prompts matter mainly for small or self-hosted models", example: "Raise effort, or list the reasoning steps" },
  { technique: "Few-Shot Learning", description: "Provide 2-5 examples of the desired format", improvement: "Varies by task; measure on your golden set", example: "Example 1: Input -> Output" },
  { technique: "Role Prompting", description: "Define persona, audience and constraints in the system message", improvement: "More focused responses", example: "You are a claims analyst writing for auditors" },
  { technique: "Structured Outputs", description: "Constrain output to a JSON schema", improvement: "Schema-valid JSON, no string parsing", example: "output_config.format (json_schema)" },
];

const functionVsJsonMode = [
  { feature: "Purpose", functionCalling: "Trigger actions, use tools", jsonMode: "Return structured data" },
  { feature: "Best For", functionCalling: "Agentic workflows, tool use", jsonMode: "Data extraction, parsing" },
  { feature: "Schema enforcement", functionCalling: "Strict tool use (Claude: strict: true on the tool)", jsonMode: "Schema-constrained JSON (Claude: output_config.format with json_schema)" },
  { feature: "When to Use", functionCalling: "The agent needs to take an action", jsonMode: "You only need structured output" },
];

const parameterTips = [
  { tip: "Pin model ID and effort, then re-run the golden set, for reproducibility", category: "Testing" },
  { tip: "Try one effort level lower and compare quality, latency and cost", category: "Tuning" },
  { tip: "Set max_tokens based on expected response length", category: "Cost" },
  { tip: "Use stop sequences to prevent over-generation", category: "Control" },
  { tip: "Put the stable prefix first so prompt caching can hit", category: "Cost" },
  { tip: "Validate structured output anyway, and log failures", category: "Quality" },
];

/** Added or rewritten in the December 2026 refresh. */
const NEW_TOPICS = new Set<string>([]);
const UPDATED_TOPICS = new Set(["Structured Output & JSON Mode", "Role Prompting & System Messages", "Managing Long-Context Windows", "Chain of Thought (CoT)", "Sampling Knobs (Open-Weight and Legacy Models Only)"]);

const chapters = [
  {
    num: 6,
    title: "LLM Parameters and Configuration",
    icon: Settings,
    topics: [
      {
        name: "Sampling Knobs (Open-Weight and Legacy Models Only)",
        items: [
          { title: "Temperature", desc: "Reshapes token probabilities: low is focused, high is varied. Applies to models you host and to APIs that still accept it." },
          { title: "Top-P (nucleus sampling)", desc: "Samples only from the smallest set of tokens whose probabilities sum past P. Adjust temperature or top-p, not both." },
          { title: "Frequency and presence penalties", desc: "Discourage repeated tokens or repeated topics. Start low and change one at a time." },
        ],
      },
      {
        name: "Max Tokens & Stop Sequences",
        items: [
          { title: "Output Length Control", desc: "Max tokens caps the length of generated output. It does not affect quality; it prevents runaway generation and bounds cost. Current Claude and OpenAI flagships allow up to 128K output tokens." },
          { title: "Context Window Math", desc: "Total context = input tokens + output tokens, and thinking tokens count toward output on reasoning models." },
          { title: "Stop Sequences", desc: "Strings that halt generation immediately when produced. Useful for delimited formats and preventing over-generation." },
        ],
      },
    ],
  },
  {
    num: 7,
    title: "Advanced Prompt Engineering",
    icon: Wand2,
    topics: [
      {
        name: "Chain of Thought (CoT)",
        items: [
          { title: "CoT Definition", desc: "Having the model reason through steps before giving the final answer." },
          { title: "Current practice", desc: "Built into current flagships via effort; explicit CoT prompts matter mainly for small or self-hosted models. On flagships, raise effort before adding reasoning scaffolding to the prompt." },
          { title: "Explicit Reasoning Steps", desc: "For a fixed procedure, spell out the steps: 'First, identify the key facts. Second, determine the relationships. Third, calculate the answer.'" },
          { title: "Self-Consistency", desc: "Generate several answers and take the majority. It costs a multiple of the tokens, so use it only where the golden set shows a gain." },
        ],
      },
      {
        name: "Few-Shot Learning",
        items: [
          { title: "Few-Shot Definition", desc: "Providing 2-5 examples in the prompt to demonstrate the desired format and behavior." },
          { title: "Example Selection", desc: "Choose diverse examples that cover the range of expected inputs, including edge cases. Quality matters more than quantity." },
          { title: "Format Consistency", desc: "Use consistent formatting across all examples. The model mimics the exact format." },
        ],
      },
      {
        name: "Structured Output & JSON Mode",
        items: [
          { title: "Why Structured Outputs Matter", desc: "Enterprise systems need machine-readable output. An invoice extraction step must return consistent JSON, not paragraphs. Constrained decoding is now a standard vendor feature, not a library trick." },
          { title: "Claude", desc: "Claude structured outputs are GA on the Claude API, Bedrock, Google Cloud and Microsoft Foundry. Pass a JSON schema in output_config.format (json_schema) for schema-constrained JSON, or set strict: true on tool definitions. Limits: no recursive schemas, oneOf or not; the first use of a new schema adds grammar-compile latency." },
          { title: "OpenAI", desc: "Structured Outputs (since August 2024) constrains output to your JSON schema. Responses API: text.format = {type: 'json_schema', name, schema, strict: true}; Chat Completions: response_format = {type: 'json_schema', ...}. The older json_object mode guarantees valid JSON only, not your schema: treat it as legacy." },
          { title: "Google Gemini", desc: "The Gemini API docs (Dec 2026, Interactions API) pass response_format = {type: 'text', mime_type: 'application/json', schema: {...}}. Setting only the JSON MIME type gives valid JSON without schema enforcement; always send the schema." },
          { title: "Pydantic and validation", desc: "Define the expected types once (for example a Pydantic model) and generate the schema from it. Validate every response anyway, retry on failure, and log failures for prompt improvement." },
        ],
      },
      {
        name: "Function Calling vs JSON Mode",
        items: [
          { title: "Function Calling", desc: "The model generates structured arguments for tools you define. Use it when the model needs to take an action (search, API call, database query)." },
          { title: "Structured Output", desc: "The model returns one schema-constrained object. Use it for extraction and transformation where no action is taken." },
          { title: "Rule of thumb", desc: "Action needed: tools. Data needed: structured output. Both support strict schemas on current Claude models." },
        ],
      },
      {
        name: "Role Prompting & System Messages",
        items: [
          { title: "System Prompts", desc: "Use the system message to define persona, audience and constraints: output format, length limits and what the model must not do." },
          { title: "Constraint Setting", desc: "Specific, testable constraints reduce off-topic responses. Put each constraint in the golden set so a regression shows up." },
          { title: "Documents are data, not instructions", desc: "Delimit document and tool content (for example in XML tags) and tell the model to treat it as data. Never let text inside a document trigger a tool call: indirect prompt injection is ranked first (ASI01) in the OWASP Top 10 for Agentic Applications 2026." },
        ],
      },
      {
        name: "Advanced Techniques",
        items: [
          { title: "Prompt Chaining", desc: "Break complex tasks into multiple prompts, each handling one step. More controllable and testable than one large prompt." },
          { title: "ReAct Pattern", desc: "Reason, act (call a tool), observe the result, continue. The basis of most agent loops." },
          { title: "Prompt Caching", desc: "Put the stable prefix (instructions, tools, reference documents) first. Claude cache reads cost 0.1x input on most models, 0.05x on Opus 5.5 and Sonnet 5.5, and 0.025x on Fable 5.2." },
        ],
      },
      {
        name: "Managing Long-Context Windows",
        items: [
          { title: "Where windows are now", desc: "Historical milestones: 4K tokens (2020) to 128K (2023) to 2M (2024, Google). Today's flagships (Claude Opus 5.5, GPT-6.2, Gemini 4) all offer about 1M." },
          { title: "Context Window Comparison", desc: "Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5: 1M (128K max output). GPT-6.2 Astra/Sol, GPT-6.1 Terra, GPT-6 Luna: 1.05M. Gemini 4 Carbon/Neon/Hydrogen: 1M (64K max output). Muse Spark Open (open weights): 1M. Longer context means more cost per request." },
          { title: "Lost in the Middle", desc: "Recall across long contexts is not perfect; facts buried mid-prompt are the most likely to be missed. Test recall on your own documents rather than trusting the window size." },
          { title: "Instruction Placement", desc: "Place critical instructions at the beginning or end of the prompt. For multi-document analysis, repeat the key question after the documents." },
          { title: "Document Formatting", desc: "Use clear structural markers such as XML tags: <instructions>...</instructions><document id='1'>...</document><question>...</question>." },
          { title: "Quote Before Answering", desc: "Ask the model to find and quote the relevant passages first, then answer. This grounds answers in specific text and makes them checkable." },
          { title: "Summarization Cascade", desc: "Use a small model (GPT-6 Luna or Claude Haiku 5.5, from $0.10 per 1M input) to condense long documents, then pass the result to a frontier model (GPT-6.2 Astra or Fable 5.2, $8 per 1M input). Measure the quality loss on your golden set before adopting it." },
          { title: "Long Context vs RAG Decision", desc: "1M-token windows did not replace RAG in enterprises. Use long context for reasoning over one document or a small set; use RAG for large corpora, freshness, access control and cost." },
          { title: "Token Counting", desc: "Count tokens before sending to avoid errors and budget cost. Each vendor provides a token-counting method; leave headroom for output and thinking tokens." },
        ],
      },
    ],
  },
];

export default function GenAIWorkingWithLLMs() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part III"
        title="Working with LLMs"
        description="Steer current models with effort, prompts and schemas. Covers effort controls, prompt engineering, structured outputs and long context."
      >
        <div className="space-y-8">
          {/* Effort and sampling */}
          <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="table-effort-sampling">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                  <Gauge className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">Effort and sampling (Dec 2026) <NewBadge /></CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model family</TableHead>
                    <TableHead>Control</TableHead>
                    <TableHead>Defaults and range</TableHead>
                    <TableHead>Sampling knobs</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {effortRows.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-effort-${idx}`}>
                      <TableCell className="font-medium">{row.vendor}</TableCell>
                      <TableCell className="font-mono text-xs">{row.control}</TableCell>
                      <TableCell>{row.defaults}</TableCell>
                      <TableCell className="text-muted-foreground">{row.sampling}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Prompt Engineering Techniques Table */}
          <Card className="border-purple-500/20 bg-purple-500/5" data-testid="table-prompt-techniques">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Wand2 className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">Prompt Engineering Techniques <NewBadge kind="updated" /></CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Technique</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Effect</TableHead>
                    <TableHead>Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {promptTechniques.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-technique-${idx}`}>
                      <TableCell className="font-medium">{row.technique}</TableCell>
                      <TableCell>{row.description}</TableCell>
                      <TableCell className="text-sm">{row.improvement}</TableCell>
                      <TableCell className="font-mono text-xs">{row.example}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Function Calling vs Structured Output Comparison */}
          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-function-vs-json">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <FileJson className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">Function Calling vs Structured Output <NewBadge kind="updated" /></CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead>Function Calling</TableHead>
                    <TableHead>Structured Output</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {functionVsJsonMode.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-fn-json-${idx}`}>
                      <TableCell className="font-medium">{row.feature}</TableCell>
                      <TableCell>{row.functionCalling}</TableCell>
                      <TableCell>{row.jsonMode}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                  <h4 className="font-semibold text-orange-400 mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4" /> Claude (GA)
                  </h4>
                  <code className="text-xs text-muted-foreground block">
                    output_config={`{"format": {"type": "json_schema", "schema": {...}}}`}
                  </code>
                </div>
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <h4 className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4" /> OpenAI (Responses API)
                  </h4>
                  <code className="text-xs text-muted-foreground block">
                    text.format={`{"type": "json_schema", "name": "...", "schema": {...}, "strict": true}`}
                  </code>
                </div>
                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4" /> Google Gemini
                  </h4>
                  <code className="text-xs text-muted-foreground block">
                    response_format={`{"type": "text", "mime_type": "application/json", "schema": {...}}`}
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips Grid */}
          <Card className="border-yellow-500/20 bg-yellow-500/5" data-testid="card-tips">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <CardTitle className="text-lg">Quick Tips <NewBadge kind="updated" /></CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {parameterTips.map((tip, idx) => (
                  <div key={idx} className="flex flex-row items-start gap-2 p-3 rounded-lg bg-background/50" data-testid={`tip-${idx}`}>
                    <Zap className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
                    <div>
                      <Badge variant="outline" className="mb-1 text-xs">{tip.category}</Badge>
                      <p className="text-sm text-muted-foreground">{tip.tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Chapter Content */}
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-cyan-500/20 bg-cyan-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                    <CardTitle className="text-xl leading-tight">{chapter.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chapter.topics.map((topic, topicIdx) => (
                      <div key={topicIdx} className="space-y-3">
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">
                          {topic.name}
                          {NEW_TOPICS.has(topic.name) && <> <NewBadge /></>}
                          {UPDATED_TOPICS.has(topic.name) && <> <NewBadge kind="updated" /></>}
                        </h3>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-lg bg-background/50">
                              <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                              <div>
                                <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                <span className="text-muted-foreground">{item.desc}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
