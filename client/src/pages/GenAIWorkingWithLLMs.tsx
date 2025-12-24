import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Settings, Wand2, CheckCircle2, Lightbulb, AlertTriangle, Zap } from "lucide-react";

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
        name: "Role Prompting & Structured Outputs",
        items: [
          { title: "System Prompts", desc: "Use the system message to define persona, expertise, and constraints. 'You are an expert Python developer with 20 years of experience.'" },
          { title: "JSON Mode", desc: "Request JSON output explicitly: 'Respond only with valid JSON matching this schema: {...}'. Many APIs have JSON mode that guarantees valid JSON." },
          { title: "Function Calling", desc: "Modern APIs support function calling where the model generates structured arguments. More reliable than text-based JSON extraction." }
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
