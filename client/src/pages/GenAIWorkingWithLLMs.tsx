import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Settings, Wand2, CheckCircle2, Lightbulb, AlertTriangle, Zap, Code, FileJson } from "lucide-react";

const temperatureComparison = [
  { range: "0.0 - 0.3", label: "Low", bestFor: "Factual tasks, code, data extraction", characteristics: "Deterministic, reproducible, consistent" },
  { range: "0.4 - 0.7", label: "Medium", bestFor: "General conversation, summarization", characteristics: "Balanced creativity and coherence" },
  { range: "0.8 - 1.0+", label: "High", bestFor: "Brainstorming, creative writing", characteristics: "Diverse, creative, may be inconsistent" },
];

const topPComparison = [
  { range: "0.1 - 0.5", effect: "Very focused outputs", useCase: "Factual, precise tasks", notes: "Only highest probability tokens" },
  { range: "0.6 - 0.8", effect: "Balanced vocabulary", useCase: "General purpose", notes: "Good mix of predictability and variety" },
  { range: "0.9 - 1.0", effect: "Diverse vocabulary", useCase: "Creative tasks", notes: "Includes long-tail tokens" },
];

const promptTechniques = [
  { technique: "Chain of Thought", description: "Ask model to show reasoning steps before answering", improvement: "20-40% on math/logic", example: "Let's think step by step..." },
  { technique: "Few-Shot Learning", description: "Provide 2-5 examples demonstrating desired format", improvement: "Varies by task complexity", example: "Example 1: Input → Output" },
  { technique: "Role Prompting", description: "Define persona and expertise in system message", improvement: "More focused responses", example: "You are an expert Python developer" },
  { technique: "Structured Outputs", description: "Request specific format (JSON, XML, Markdown)", improvement: "Reliable parsing", example: "Respond with valid JSON matching schema" },
];

const functionVsJsonMode = [
  { feature: "Purpose", functionCalling: "Trigger actions, use tools", jsonMode: "Return structured data" },
  { feature: "Best For", functionCalling: "Agentic workflows, tool use", jsonMode: "Data extraction, parsing" },
  { feature: "Complexity", functionCalling: "Higher (requires function definitions)", jsonMode: "Lower (just specify format)" },
  { feature: "Flexibility", functionCalling: "Can call multiple functions", jsonMode: "Single JSON object" },
  { feature: "When to Use", functionCalling: "Agent needs to take action", jsonMode: "You just need structured output" },
];

const parameterTips = [
  { tip: "Use temperature 0 for testing reproducibility", category: "Testing" },
  { tip: "Adjust one parameter at a time (temp OR top-p)", category: "Tuning" },
  { tip: "Set max_tokens based on expected response length", category: "Cost" },
  { tip: "Use stop sequences to prevent over-generation", category: "Control" },
  { tip: "Frequency penalty (0.5-1.0) reduces repetition", category: "Quality" },
  { tip: "Presence penalty encourages topic diversity", category: "Quality" },
];

const chapters = [
  {
    num: 6,
    title: "LLM Parameters and Configuration",
    icon: Settings,
    topics: [
      {
        name: "Temperature",
        items: [
          { title: "Temperature Definition", desc: "Controls randomness in token selection. Range: 0.0 (deterministic) to 2.0 (highly random). Default is typically 0.7-1.0 for most APIs." },
          { title: "Low Temperature (0.0-0.3)", desc: "Best for factual tasks, code generation, data extraction, classification. Model picks highest probability tokens consistently. Reproducible outputs." },
          { title: "Medium Temperature (0.4-0.7)", desc: "Balanced creativity and coherence. Good for general conversation, summarization, and professional writing. Most versatile setting." },
          { title: "High Temperature (0.8-1.0+)", desc: "More creative and diverse outputs. Good for brainstorming, creative writing, and exploration. May produce unexpected or inconsistent results." },
          { title: "Temperature 0 Behavior", desc: "At temperature 0, the model always picks the highest probability token. Useful for testing and reproducibility, but may feel 'robotic'." }
        ]
      },
      {
        name: "Top-P (Nucleus Sampling)",
        items: [
          { title: "Top-P Definition", desc: "Also called 'nucleus sampling'. Limits token selection to the smallest set whose cumulative probability exceeds P. Example: if top 3 tokens have probabilities 0.5, 0.3, 0.15, top-p=0.9 considers only these 3 tokens (0.5+0.3+0.15=0.95 > 0.9)." },
          { title: "How Top-P Works", desc: "1) Sort tokens by probability. 2) Accumulate probabilities from highest. 3) Stop when sum exceeds P. 4) Sample only from this 'nucleus'. Dynamic vocabulary size: varies per position based on model confidence." },
          { title: "Low Top-P (0.1-0.5)", desc: "Very focused outputs. Only highest probability tokens considered. Top-P 0.1 might select only 1-3 tokens per position. Good for factual, precise tasks where you want the 'safest' answer." },
          { title: "High Top-P (0.9-1.0)", desc: "Allows rare/unexpected tokens. Top-P 0.95 includes the long tail. Top-P 1.0 considers ALL tokens (no filtering). Good for creative writing, brainstorming, and generating diverse options." },
          { title: "Temperature vs Top-P", desc: "Temperature reshapes probabilities (flattens or sharpens). Top-P truncates the tail. Both reduce randomness but differently. Best practice: adjust ONE, leave the other at default. Don't set both low (too deterministic) or both high (incoherent)." },
          { title: "Recommended Settings", desc: "Factual/code: top-p 0.1-0.3, temp 0. Creative writing: top-p 0.9-0.95, temp 0.8-1.0. General chat: top-p 0.9, temp 0.7 (OpenAI defaults). Most APIs default to top-p=1.0 (disabled)." }
        ]
      },
      {
        name: "Max Tokens & Stop Sequences",
        items: [
          { title: "Output Length Control", desc: "Max tokens limits the length of generated output. Does not affect quality, just prevents runaway generation. Set based on expected response length." },
          { title: "Context Window Math", desc: "Total context = input tokens + output tokens. A 128K context model with 100K input tokens can only generate 28K output tokens maximum." },
          { title: "Stop Sequences", desc: "Tokens or strings that cause generation to halt immediately when encountered. Useful for structured outputs and preventing over-generation." },
          { title: "Common Stop Sequences", desc: "For code: ```\\n for ending code blocks. For JSON: } to stop after object completion. For lists: numbered items to stop after specific count." }
        ]
      },
      {
        name: "Frequency & Presence Penalties",
        items: [
          { title: "Frequency Penalty", desc: "Reduces likelihood of repeating the same tokens. Higher values (0.5-1.0) prevent repetition. Useful for creative writing where variety matters." },
          { title: "Presence Penalty", desc: "Reduces likelihood of tokens already in the conversation. Encourages introducing new topics. Good for brainstorming and exploration." },
          { title: "When to Use", desc: "If model is repeating phrases: increase frequency penalty. If model is stuck on same topics: increase presence penalty. Start with 0.1-0.3 and adjust." }
        ]
      }
    ]
  },
  {
    num: 7,
    title: "Advanced Prompt Engineering",
    icon: Wand2,
    topics: [
      {
        name: "Chain of Thought (CoT)",
        items: [
          { title: "CoT Definition", desc: "Prompting the model to show its reasoning steps before giving the final answer. Dramatically improves accuracy on complex problems." },
          { title: "Simple CoT Trigger", desc: "'Let's think step by step' can improve math accuracy by 20-40%. Even this simple phrase encourages the model to reason before answering." },
          { title: "Explicit Reasoning Steps", desc: "For complex problems, specify the steps: 'First, identify the key facts. Second, determine the relationships. Third, calculate the answer.'" },
          { title: "Self-Consistency", desc: "Generate multiple CoT responses and take the majority answer. Reduces errors by averaging out individual reasoning mistakes." }
        ]
      },
      {
        name: "Few-Shot Learning",
        items: [
          { title: "Few-Shot Definition", desc: "Providing 2-5 examples in the prompt to demonstrate the desired format and behavior. The model learns the pattern and applies it to new inputs." },
          { title: "Example Selection", desc: "Choose diverse examples that cover the range of expected inputs. Include edge cases. Quality matters more than quantity." },
          { title: "Format Consistency", desc: "Use consistent formatting across all examples. If you use markdown in one example, use it in all. The model mimics the exact format." },
          { title: "Example Order", desc: "Place the most relevant or complex examples last, closer to the query. Recent context has slightly more influence on generation." }
        ]
      },
      {
        name: "Structured Output & JSON Mode",
        items: [
          { title: "Why Structured Outputs Matter", desc: "Production applications need machine-readable outputs (JSON, XML, YAML) rather than unstructured text. LLMs naturally produce prose, but enterprise systems need structured data for integration. Example: An invoice extraction agent must return consistent JSON, not paragraphs." },
          { title: "JSON Mode Definition", desc: "JSON Mode forces the model to generate only valid JSON. Key benefit: Eliminates complex string parsing and reduces errors. Use when you need guaranteed parseable output for downstream systems." },
          { title: "OpenAI Implementation", desc: "Use response_format={'type': 'json_object'} in the API call. Model guarantees valid JSON output. Must mention 'JSON' in the prompt for best results. Works with GPT-4, GPT-4o, and GPT-3.5-turbo." },
          { title: "Anthropic Claude Approach", desc: "Claude doesn't have dedicated JSON mode. Use explicit instructions: 'Return your response as valid JSON with the following structure...' Provide a JSON schema example in the prompt. Claude follows instructions well but may occasionally include text outside the JSON." },
          { title: "Google Gemini Implementation", desc: "Use generation_config={'response_mime_type': 'application/json'} in generate_content(). Gemini will produce valid JSON. Also supports function calling for structured outputs." },
          { title: "Schema-Driven Generation", desc: "Provide a JSON schema to guarantee output structure. Pydantic models define expected types and validation. The 'instructor' library wraps OpenAI to enforce Pydantic models: response_model=Contact ensures output matches your Contact class." },
          { title: "Instructor Library Example", desc: "from instructor import from_openai; from pydantic import BaseModel; class Contact(BaseModel): name: str; email: str; phone: str. Then: client.chat.completions.create(model='gpt-4', response_model=Contact, messages=[...]). Automatic validation and retry on errors." },
          { title: "Output Validation", desc: "Always validate JSON output even with JSON mode enabled. Use Pydantic for automatic type checking. Implement retry logic: if JSON parsing fails, retry with clearer instructions. Log validation failures for prompt improvement." }
        ]
      },
      {
        name: "Function Calling vs JSON Mode",
        items: [
          { title: "Function Calling Purpose", desc: "Designed to trigger actions and use tools. Model generates structured arguments for predefined functions. Best for agentic workflows where the model needs to take action (search, API calls, database queries)." },
          { title: "JSON Mode Purpose", desc: "Designed purely for returning structured data. Model outputs a single JSON object. Best for data extraction, parsing, and transformation tasks where you just need structured output, not actions." },
          { title: "Complexity Comparison", desc: "Function Calling: Higher complexity—requires function definitions, parameter schemas, and handling function calls. JSON Mode: Lower complexity—just specify the format you want and parse the response." },
          { title: "When to Use Which", desc: "Use Function Calling when: agent needs to take actions, multiple tools available, workflow involves tool orchestration. Use JSON Mode when: you just need structured output, extracting data from text, transforming unstructured to structured data." },
          { title: "Flexibility Trade-offs", desc: "Function Calling: Can call multiple functions, supports parallel tool use, more control over behavior. JSON Mode: Single JSON object output, simpler to implement, faster to integrate. Choose based on your use case complexity." }
        ]
      },
      {
        name: "Role Prompting & System Messages",
        items: [
          { title: "System Prompts", desc: "Use the system message to define persona, expertise, and constraints. 'You are an expert Python developer with 20 years of experience.'" },
          { title: "Persona Engineering", desc: "Define the role explicitly: expertise level, communication style, constraints. More specific personas produce more consistent outputs. Example: 'You are a senior data scientist specializing in NLP, writing for a technical blog.'" },
          { title: "Constraint Setting", desc: "Set boundaries in the system prompt: what the model should and shouldn't do. Include output format requirements, length limits, and content restrictions. Constraints reduce hallucinations and off-topic responses." }
        ]
      },
      {
        name: "Advanced Techniques",
        items: [
          { title: "Prompt Chaining", desc: "Break complex tasks into multiple prompts, each handling one step. Pass outputs as inputs to the next step. More controllable than single-prompt approaches." },
          { title: "Tree of Thoughts", desc: "Generate multiple reasoning paths, evaluate each, and select the best. More powerful than single CoT for complex problems." },
          { title: "ReAct Pattern", desc: "Reason-Act-Observe loop where the model reasons about what to do, takes an action (like a tool call), observes the result, and continues." },
          { title: "Prompt Caching", desc: "Reuse common prompt prefixes across requests. Anthropic and other providers offer prompt caching for cost savings on repeated contexts." }
        ]
      },
      {
        name: "Managing Long-Context Windows",
        items: [
          { title: "The Long-Context Revolution", desc: "Context windows have grown from 4K tokens (GPT-3) to 128K (GPT-4 Turbo), 200K (Claude 3 Opus), and 2M (Gemini 1.5 Pro). This enables analyzing entire codebases, financial reports, and legal documents in a single prompt—previously impossible workflows are now routine." },
          { title: "Context Window Comparison", desc: "GPT-4: 8K/32K. GPT-4 Turbo/GPT-4o: 128K. Claude 3 Sonnet/Opus: 200K. Gemini 1.5 Pro: 2M tokens. Llama 3.1: 128K. Longer context = more cost per request, but enables document-scale analysis." },
          { title: "Needle in a Haystack Problem", desc: "Models don't have perfect recall across long contexts. The 'lost in the middle' phenomenon: information buried in the middle of a long prompt is often ignored. Models attend best to the beginning and end of context. Benchmarks show 10-30% recall degradation for mid-document facts." },
          { title: "Instruction Placement", desc: "Always place critical instructions at the very beginning or very end of the prompt. The model pays more attention to these positions. For multi-document analysis, repeat key instructions after documents. This simple technique improves accuracy by 15-25% on long-context tasks." },
          { title: "Document Formatting", desc: "Use clear structural markers: XML tags (<document>, </document>), headings, triple-dashed separators (---). Example: <instructions>Your task...</instructions><document id='1'>...</document><question>...</question>. Clear structure helps the model navigate long contexts." },
          { title: "Explicit Retrieval Prompting", desc: "Instruct the model to explicitly find and quote relevant passages before answering. Example: 'First, find all mentions of revenue in the documents and quote them. Then, summarize the revenue trend.' This forces the model to ground answers in specific text, reducing hallucinations." },
          { title: "Summarization Cascade", desc: "Use a cheaper, faster model (GPT-4o-mini, Claude 3 Haiku) to summarize long documents first. Feed the summary to a more powerful model for final analysis. Cost comparison: Full document with GPT-4 ($30/1M tokens) vs. Summarized with Haiku ($0.25/1M) then analyzed with GPT-4—80%+ savings." },
          { title: "Long Context vs RAG Decision", desc: "Even with long context, RAG is often still better. RAG retrieves only the most relevant chunks, reducing noise and cost. Use long context when: you need cross-document reasoning, context is under 50K tokens, or retrieval quality is low. Use RAG when: documents exceed context limits, you need specific facts, or cost is critical." },
          { title: "Token Counting", desc: "Count tokens before sending a prompt to avoid errors. OpenAI: tiktoken library (import tiktoken; enc.encode(text)). Anthropic: anthropic.count_tokens(). Google: count_tokens() method. Always leave 20-30% headroom for model response. Monitor token usage for cost control." }
        ]
      }
    ]
  }
];

export default function GenAIWorkingWithLLMs() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part III"
        title="Working with LLMs"
        description="Master LLM parameters like temperature and top-p. Learn advanced prompt engineering techniques including chain-of-thought, few-shot learning, and structured outputs."
      >
        <div className="space-y-8">
          {/* Temperature Comparison Table */}
          <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="table-temperature-comparison">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">Temperature Settings Comparison</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Range</TableHead>
                    <TableHead>Label</TableHead>
                    <TableHead>Best For</TableHead>
                    <TableHead>Characteristics</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {temperatureComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-temperature-${idx}`}>
                      <TableCell className="font-mono">{row.range}</TableCell>
                      <TableCell><Badge variant="outline">{row.label}</Badge></TableCell>
                      <TableCell>{row.bestFor}</TableCell>
                      <TableCell className="text-muted-foreground">{row.characteristics}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Top-P Comparison Table */}
          <Card className="border-teal-500/20 bg-teal-500/5" data-testid="table-top-p-comparison">
            <CardHeader>
              <CardTitle className="text-lg">Top-P (Nucleus Sampling) Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Range</TableHead>
                    <TableHead>Effect</TableHead>
                    <TableHead>Use Case</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topPComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-topp-${idx}`}>
                      <TableCell className="font-mono">{row.range}</TableCell>
                      <TableCell>{row.effect}</TableCell>
                      <TableCell>{row.useCase}</TableCell>
                      <TableCell className="text-muted-foreground">{row.notes}</TableCell>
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
                <CardTitle className="text-xl">Prompt Engineering Techniques</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Technique</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Improvement</TableHead>
                    <TableHead>Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {promptTechniques.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-technique-${idx}`}>
                      <TableCell className="font-medium">{row.technique}</TableCell>
                      <TableCell>{row.description}</TableCell>
                      <TableCell><Badge className="bg-green-500/20 text-green-300">{row.improvement}</Badge></TableCell>
                      <TableCell className="font-mono text-xs">{row.example}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Function Calling vs JSON Mode Comparison */}
          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-function-vs-json">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <FileJson className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">Function Calling vs JSON Mode</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Understanding when to use function calling vs JSON mode is critical for production AI applications.
              </p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead>Function Calling</TableHead>
                    <TableHead>JSON Mode</TableHead>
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
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <h4 className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4" /> OpenAI JSON Mode
                  </h4>
                  <code className="text-xs text-muted-foreground block">
                    response_format={`{"type": "json_object"}`}
                  </code>
                </div>
                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4" /> Google Gemini
                  </h4>
                  <code className="text-xs text-muted-foreground block">
                    response_mime_type: "application/json"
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
                <CardTitle className="text-lg">Quick Tips</CardTitle>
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
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">{topic.name}</h3>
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
