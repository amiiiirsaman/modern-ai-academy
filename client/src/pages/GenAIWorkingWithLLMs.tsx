import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Settings, Wand2, CheckCircle2 } from "lucide-react";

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
          { title: "Top-P Definition", desc: "Limits token selection to the smallest set whose cumulative probability exceeds P. Top-P 0.9 means consider tokens until you have 90% of probability mass." },
          { title: "Low Top-P (0.1-0.5)", desc: "Very focused outputs. Only highest probability tokens considered. Good for factual, precise tasks. Similar effect to low temperature." },
          { title: "High Top-P (0.9-1.0)", desc: "More diverse vocabulary. Includes long-tail tokens. Good for creative tasks. Top-P 1.0 considers all tokens (no filtering)." },
          { title: "Temperature vs Top-P", desc: "Temperature affects the shape of the distribution; Top-P truncates it. Generally, adjust one and leave the other at default." },
          { title: "Combining Parameters", desc: "Low temp + low top-p = very focused. High temp + high top-p = very creative. Experiment to find the right balance for your use case." }
        ]
      },
      {
        name: "Max Tokens",
        items: [
          { title: "Output Length Control", desc: "Max tokens limits the length of generated output. Does not affect quality, just prevents runaway generation. Set based on expected response length." },
          { title: "Context Window Math", desc: "Total context = input tokens + output tokens. A 128K context model with 100K input tokens can only generate 28K output tokens maximum." },
          { title: "Cost Implications", desc: "You pay for all generated tokens. Setting max_tokens lower can reduce costs, but may truncate important content. Balance cost vs. completeness." },
          { title: "Reasoning Models", desc: "Models like o1 need higher limits (8K-16K) because they generate thinking tokens. Restricting max_tokens may cut off the reasoning process." },
          { title: "Streaming Consideration", desc: "With streaming, you can observe generation and stop early if needed. Useful when you don't know expected length but want to control costs." }
        ]
      },
      {
        name: "Stop Sequences",
        items: [
          { title: "Stop Sequence Definition", desc: "Tokens or strings that cause generation to halt immediately when encountered. Useful for structured outputs and preventing over-generation." },
          { title: "Common Stop Sequences", desc: "For code: ```\\n for ending code blocks. For JSON: } to stop after object completion. For lists: numbered items to stop after specific count." },
          { title: "Multiple Stop Sequences", desc: "Most APIs allow multiple stop sequences. Generation stops at the first one encountered. Use to handle multiple ending patterns." },
          { title: "Prompt Engineering Integration", desc: "Design prompts with clear ending markers, then use those as stop sequences. Example: 'End your response with [END]' then stop on '[END]'." }
        ]
      },
      {
        name: "Frequency & Presence Penalties",
        items: [
          { title: "Frequency Penalty", desc: "Reduces likelihood of repeating the same tokens. Higher values (0.5-1.0) prevent repetition. Useful for creative writing where variety matters." },
          { title: "Presence Penalty", desc: "Reduces likelihood of tokens already in the conversation. Encourages introducing new topics. Good for brainstorming and exploration." },
          { title: "When to Use", desc: "If model is repeating phrases: increase frequency penalty. If model is stuck on same topics: increase presence penalty. Start with 0.1-0.3 and adjust." },
          { title: "Trade-offs", desc: "High penalties may prevent necessary repetition (like consistent terminology) or push model to less appropriate vocabulary." }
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
          { title: "Show Your Work", desc: "Ask the model to 'show your work' or 'explain your reasoning'. This not only improves accuracy but also makes outputs more interpretable." },
          { title: "Self-Consistency", desc: "Generate multiple CoT responses and take the majority answer. Reduces errors by averaging out individual reasoning mistakes." }
        ]
      },
      {
        name: "Few-Shot Learning",
        items: [
          { title: "Few-Shot Definition", desc: "Providing 2-5 examples in the prompt to demonstrate the desired format and behavior. The model learns the pattern and applies it to new inputs." },
          { title: "Example Selection", desc: "Choose diverse examples that cover the range of expected inputs. Include edge cases. Quality matters more than quantity." },
          { title: "Format Consistency", desc: "Use consistent formatting across all examples. If you use markdown in one example, use it in all. The model mimics the exact format." },
          { title: "Example Order", desc: "Place the most relevant or complex examples last, closer to the query. Recent context has slightly more influence on generation." },
          { title: "Zero-Shot Alternative", desc: "For simple tasks, clear instructions without examples (zero-shot) may work well. Few-shot helps when the task is novel or complex." }
        ]
      },
      {
        name: "Role Prompting",
        items: [
          { title: "System Prompts", desc: "Use the system message to define persona, expertise, and constraints. 'You are an expert Python developer with 20 years of experience.'" },
          { title: "Expertise Level", desc: "Specify the expert type: 'You are a senior data scientist' vs 'You are a helpful assistant'. More specific roles yield more focused responses." },
          { title: "Constraints and Rules", desc: "Define what the model should and shouldn't do: 'Always cite sources. Never make up statistics. If unsure, say so.'" },
          { title: "Tone and Style", desc: "Specify communication style: 'Be concise and technical' or 'Explain like I'm a beginner'. Adjust for your audience." },
          { title: "Persona Consistency", desc: "Strong role definition helps maintain consistent behavior across a conversation. Revisit the role in long conversations." }
        ]
      },
      {
        name: "Structured Outputs",
        items: [
          { title: "JSON Mode", desc: "Request JSON output explicitly: 'Respond only with valid JSON matching this schema: {...}'. Many APIs have JSON mode that guarantees valid JSON." },
          { title: "Schema Specification", desc: "Provide the exact schema you expect. Include field names, types, and descriptions. The more specific, the better the compliance." },
          { title: "XML and Markdown", desc: "For complex structures, XML or Markdown can be more readable than JSON. Choose based on downstream processing needs." },
          { title: "Validation", desc: "Always validate structured outputs programmatically. Even with JSON mode, the content may not match your expected schema." },
          { title: "Function Calling", desc: "Modern APIs support function calling where the model generates structured arguments. More reliable than text-based JSON extraction." }
        ]
      },
      {
        name: "Advanced Techniques",
        items: [
          { title: "Prompt Chaining", desc: "Break complex tasks into multiple prompts, each handling one step. Pass outputs as inputs to the next step. More controllable than single-prompt approaches." },
          { title: "Tree of Thoughts", desc: "Generate multiple reasoning paths, evaluate each, and select the best. More powerful than single CoT for complex problems." },
          { title: "ReAct Pattern", desc: "Reason-Act-Observe loop where the model reasons about what to do, takes an action (like a tool call), observes the result, and continues." },
          { title: "Constitutional AI", desc: "Have the model critique and revise its own outputs based on principles. 'Now review your response and ensure it is helpful and harmless.'" },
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
        gradientColors="from-cyan-500 to-teal-500"
      >
        <div className="space-y-8">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-cyan-500/20 bg-cyan-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-1">Chapter {chapter.num}</Badge>
                      <CardTitle className="text-xl">{chapter.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" className="space-y-2">
                    {chapter.topics.map((topic, topicIdx) => (
                      <AccordionItem key={topicIdx} value={`${chapter.num}-${topicIdx}`} className="border border-border/50 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline" data-testid={`accordion-${chapter.num}-${topicIdx}`}>
                          <span className="text-left font-medium">{topic.name}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3 pt-2">
                            {topic.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex gap-3">
                                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                                <div>
                                  <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                  <span className="text-muted-foreground">{item.desc}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
