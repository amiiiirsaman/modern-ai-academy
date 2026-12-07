import ChatMarkdown from "@/components/ChatMarkdown";
import { NewBadge } from "@/components/NewBadge";
import { useState, useRef, useEffect } from "react";
import PageLayout from "@/components/PageLayout";
import PageFooterNav from "@/components/PageFooterNav";
import { RouteBreadcrumbs } from "@/components/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Send, Bot, User, Settings, Shield, Loader2, Sparkles, 
  RotateCcw, Cpu, AlertCircle, Brain, Wand2, Code, FileText 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  blocked?: boolean;
}

interface GenAIConfig {
  model: string;
  systemPrompt: string;
  temperature: number;
  maxTokens: number;
  persona: string;
  guardrails: {
    blockPII: boolean;
    blockHarmful: boolean;
  };
}

/** Mirrors server/routes.ts: current Claude models ignore temperature, so only show it for other models. */
const usesTemperature = (modelId: string) =>
  !!modelId && (!/anthropic\.claude/i.test(modelId) || /claude-3/i.test(modelId)); // claude-3 IDs are legacy (retired)

interface Model {
  id: string;
  name: string;
  provider: string;
}

const personas = [
  { 
    id: "educator", 
    name: "AI Educator", 
    icon: Brain,
    prompt: `You are an expert AI educator specializing in Generative AI. You explain complex concepts in simple terms with practical examples. Cover topics like:
- Foundation models and architectures
- Prompt engineering techniques
- Fine-tuning and training methods
- RAG (Retrieval Augmented Generation)
- LLM evaluation and benchmarking
- Production deployment best practices

Use analogies and real-world examples. Be encouraging and patient.`
  },
  { 
    id: "developer", 
    name: "GenAI Developer", 
    icon: Code,
    prompt: `You are a senior GenAI developer helping build production applications. You provide:
- Code examples in Python, JavaScript, and other languages
- API integration patterns for OpenAI, Anthropic, Google
- Best practices for prompt engineering
- Architecture recommendations for RAG systems
- Cost optimization strategies
- Error handling and monitoring guidance

Be practical and provide working code snippets when relevant.`
  },
  { 
    id: "analyst", 
    name: "Model Analyst", 
    icon: FileText,
    prompt: `You are an LLM analyst helping evaluate and compare models. You provide:
- A method for comparing models: golden sets built from the user's own cases, cost per outcome, latency, and data-handling terms
- Interpretation of benchmark types and their limits (saturated suites such as MMLU, contamination, vendor-reported scores)
- Cost-benefit reasoning for model selection and effort settings
- Use case recommendations

Do not state model prices, release dates or benchmark scores from memory: your training data may predate current models. Point the user to the Academy pages /genai/models and /genai/economics for current figures.`
  },
  { 
    id: "custom", 
    name: "Custom Persona", 
    icon: Wand2,
    prompt: "You are a helpful AI assistant."
  }
];

const defaultConfig: GenAIConfig = {
  // Empty until /api/models answers; the first served model becomes the default.
  model: "",
  systemPrompt: personas[0].prompt,
  temperature: 0.7,
  maxTokens: 2048,
  persona: "educator",
  guardrails: {
    blockPII: true,
    blockHarmful: true,
  },
};

const curriculumSystemPrompt = `You are an expert AI educator specializing in Generative AI. You answer questions ONLY from the GenAI curriculum covered in this platform. Your knowledge includes:

CORE TOPICS:
- Foundation Models: Transformer architecture, attention, mixture of experts, reasoning models with effort control
- Prompt Engineering: Zero-shot, few-shot, chain-of-thought, role prompting
- Fine-Tuning: Full fine-tuning, LoRA, QLoRA, PEFT methods
- RAG Systems: Vector databases, embeddings, retrieval strategies, chunking
- LLM Evaluation: Golden sets, LLM-as-judge calibrated to human labels (Cohen's kappa), current suites such as Terminal-Bench, SWE-bench Pro, OSWorld 2.x and HLE-Diamond (MMLU is saturated)
- Production Deployment: Model serving, scaling, latency optimization
- Safety & Ethics: Bias mitigation, content filtering, responsible AI
- AI Economics: Token pricing, cost optimization, ROI calculation
- Advanced Topics: Multimodal models, agents, reasoning capabilities
- Emerging Tech: Synthetic data, continual learning, efficient inference

When answering:
1. Focus on concepts from the Generative AI curriculum
2. Provide code examples when relevant (Python, JavaScript)
3. Do not quote model prices or benchmark scores from memory; refer to the Academy model and economics pages
4. Reference specific chapters when relevant
5. If asked about topics outside the curriculum, redirect to covered topics

Be educational, practical, and provide working examples when possible.`;

export default function GenAIPlayground() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [showConfig, setShowConfig] = useState(true);
  const [curriculumMode, setCurriculumMode] = useState(false);
  const [config, setConfig] = useState<GenAIConfig>(defaultConfig);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const { data: models = [] } = useQuery<Model[]>({
    queryKey: ["/api/models"],
  });

  useEffect(() => {
    if (models.length > 0 && !models.some((m) => m.id === config.model)) {
      setConfig((prev) => ({ ...prev, model: models[0].id }));
    }
  }, [models, config.model]);

  const chatMutation = useMutation({
    mutationFn: async (userMessage: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        messages: [
          ...messages.map((m) => ({ role: m.role, content: m.content })),
          { role: "user", content: userMessage },
        ],
        config: {
          model: config.model,
          systemPrompt: curriculumMode ? curriculumSystemPrompt : config.systemPrompt,
          temperature: config.temperature,
          maxTokens: config.maxTokens,
          guardrails: config.guardrails,
        },
      });
      return response.json();
    },
    onSuccess: (data: any) => {
      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.response,
        timestamp: new Date(),
        blocked: data.blocked,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to get response",
        variant: "destructive",
      });
    },
  });

  const handleSend = () => {
    if (!input.trim() || chatMutation.isPending) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    chatMutation.mutate(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePersonaChange = (personaId: string) => {
    const persona = personas.find(p => p.id === personaId);
    if (persona) {
      setConfig(prev => ({
        ...prev,
        persona: personaId,
        systemPrompt: persona.prompt,
      }));
    }
  };

  const clearChat = () => {
    setMessages([]);
    toast({
      title: "Chat cleared",
      description: "Conversation history has been reset",
    });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <PageLayout>
      <div className="pt-20 pb-8 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <RouteBreadcrumbs />
          <div className="flex items-center justify-between mb-6">
            <div>
              <Badge className="mb-2 bg-cyan-500/20 text-cyan-300 border-cyan-500/30">
                <Sparkles className="w-3 h-3 mr-1" />
                GenAI Playground
              </Badge>
              <h1 className="text-3xl font-bold" data-testid="playground-title">Generative AI Testing Lab</h1>
              <p className="text-muted-foreground mt-1">
                Experiment with different models, prompts, and personas to understand GenAI capabilities
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowConfig(!showConfig)}
                data-testid="button-toggle-config"
              >
                <Settings className="w-4 h-4 mr-2" />
                {showConfig ? "Hide" : "Show"} Config
              </Button>
              <Button variant="outline" size="sm" onClick={clearChat} data-testid="button-clear-chat">
                <RotateCcw className="w-4 h-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr,350px]">
            <Card className="border-border/50 flex flex-col h-[calc(100vh-200px)]" data-testid="chat-card">
              <CardHeader className="pb-3 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-base">
                        {personas.find(p => p.id === config.persona)?.name || "AI Assistant"}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground">
                        Model: {models.find((m) => m.id === config.model)?.name || config.model || "not configured"}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    <Cpu className="w-3 h-3 mr-1" />
                    {messages.length} messages
                  </Badge>
                </div>
              </CardHeader>

              <ScrollArea className="flex-1 p-4">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-8">
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center shrink-0">
                        <Sparkles className="w-8 h-8 text-cyan-400" />
                      </div>
                      <h3 className="text-lg font-semibold">Welcome to GenAI Playground</h3>
                    </div>
                    <p className="text-muted-foreground text-sm max-w-md mb-4">
                      Test different AI models and personas. Ask about foundation models, 
                      prompt engineering, RAG systems, or any GenAI topic.
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      <Badge variant="outline" className="cursor-pointer hover-elevate"
                        onClick={() => setInput("How do I build a RAG system over a health plan's medical policies?")}>
                        Build RAG
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover-elevate"
                        onClick={() => setInput("Summarize this de-identified appeal letter and list the denial reasons:\n\n")}
                        data-testid="chip-appeal-summary">
                        Appeal Summary
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover-elevate"
                        onClick={() => setInput("Draft a medical-policy criteria checklist from this policy text:\n\n")}
                        data-testid="chip-policy-checklist">
                        Policy Checklist
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover-elevate"
                        onClick={() => setInput("Classify this claim denial reason into one of: medical necessity, coding, eligibility, timely filing, duplicate. Return JSON.\n\n")}
                        data-testid="chip-denial-classify">
                        Denial Reason
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground max-w-md mt-4" data-testid="text-model-note">
                      <NewBadge className="mr-1" />
                      This chat talks to the raw configured model, which may not know late-2026 models or prices.
                      For model and price comparisons use{" "}
                      <a href="/genai/models" className="underline">/genai/models</a> and{" "}
                      <a href="/genai/economics" className="underline">/genai/economics</a>. Use only
                      de-identified or synthetic text here: this page is not a PHI environment.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                        data-testid={`message-${index}`}
                      >
                        {message.role === "assistant" && (
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4 text-white" />
                          </div>
                        )}
                        <div
                          className={`max-w-[80%] rounded-lg px-4 py-3 ${
                            message.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : message.blocked
                              ? "bg-red-500/10 border border-red-500/30"
                              : "bg-muted"
                          }`}
                        >
                          {message.blocked && (
                            <div className="flex items-center gap-2 text-red-400 text-xs mb-2">
                              <AlertCircle className="w-3 h-3" />
                              Content filtered
                            </div>
                          )}
                          {message.role === "assistant" ? <ChatMarkdown content={message.content} className="text-sm" /> : <p className="text-sm whitespace-pre-wrap">{message.content}</p>}
                        </div>
                        {message.role === "user" && (
                          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
                            <User className="w-4 h-4 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                    ))}
                    {chatMutation.isPending && (
                      <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-muted rounded-lg px-4 py-3">
                          <Loader2 className="w-4 h-4 animate-spin" />
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </ScrollArea>

              <div className="p-4 border-t border-border/50">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about GenAI concepts, models, or techniques..."
                    disabled={chatMutation.isPending}
                    className="flex-1"
                    data-testid="input-message"
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || chatMutation.isPending || !config.model}
                    className="bg-gradient-to-r from-cyan-500 to-blue-500"
                    data-testid="button-send"
                  >
                    {chatMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </Card>

            {showConfig && (
              <Card className="border-border/50 h-[calc(100vh-200px)] flex flex-col" data-testid="config-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Configuration
                   <NewBadge kind="updated" /></CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                    <div>
                      <Label className="text-sm flex items-center gap-2">
                        <Brain className="w-4 h-4 text-cyan-400" />
                        Curriculum Mode
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Answer from GenAI curriculum only
                      </p>
                    </div>
                    <Switch
                      checked={curriculumMode}
                      onCheckedChange={setCurriculumMode}
                      data-testid="switch-curriculum-mode"
                    />
                  </div>

                  <Tabs defaultValue="persona" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="persona" data-testid="tab-persona">Persona</TabsTrigger>
                      <TabsTrigger value="model" data-testid="tab-model">Model</TabsTrigger>
                      <TabsTrigger value="safety" data-testid="tab-safety">Safety</TabsTrigger>
                    </TabsList>

                    <TabsContent value="persona" className="space-y-4 mt-4">
                      <div className="grid grid-cols-2 gap-2">
                        {personas.map((persona) => {
                          const Icon = persona.icon;
                          return (
                            <Button
                              key={persona.id}
                              variant={config.persona === persona.id ? "default" : "outline"}
                              size="sm"
                              className="justify-start"
                              onClick={() => handlePersonaChange(persona.id)}
                              data-testid={`persona-${persona.id}`}
                            >
                              <Icon className="w-3 h-3 mr-2" />
                              {persona.name}
                            </Button>
                          );
                        })}
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">System Prompt</Label>
                        <Textarea
                          value={config.systemPrompt}
                          onChange={(e) => setConfig(prev => ({ ...prev, systemPrompt: e.target.value }))}
                          className="text-xs h-64 resize-none"
                          placeholder="Define how the AI should behave..."
                          data-testid="input-system-prompt"
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="model" className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label className="text-xs flex items-center gap-2">Model <NewBadge kind="updated" /></Label>
                        {models.length === 0 ? (
                          <p className="text-xs text-amber-400" data-testid="text-no-model">
                            No model configured on the server. Set BEDROCK_MODEL_ID to a current Bedrock model ID.
                          </p>
                        ) : models.length === 1 ? (
                          <div className="text-xs rounded-md border border-border/50 px-3 py-2" data-testid="text-model">
                            {models[0].name} ({models[0].provider})
                            <code className="block text-muted-foreground truncate">{models[0].id}</code>
                          </div>
                        ) : (
                          <Select
                            value={config.model}
                            onValueChange={(value) => setConfig(prev => ({ ...prev, model: value }))}
                          >
                            <SelectTrigger data-testid="select-model">
                              <SelectValue placeholder="Select model" />
                            </SelectTrigger>
                            <SelectContent>
                              {models.map((model) => (
                                <SelectItem key={model.id} value={model.id}>
                                  {model.name} ({model.provider})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                        <p className="text-xs text-muted-foreground">
                          This playground calls Amazon Bedrock, so it serves only the Bedrock model the server is
                          configured with. OpenAI API model IDs are not available here.
                        </p>
                        <p className="text-xs text-muted-foreground" data-testid="text-controls-not-sent">
                          Effort and tools are not sent from this page. Production controls to know, not exposed
                          here: effort level (thinking depth, billed as output tokens), structured outputs
                          (schema-constrained JSON) and prompt caching (stable prefix first).
                        </p>
                      </div>

                      {usesTemperature(config.model) && (
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="text-xs">Temperature (legacy and open-weight models only)</Label>
                          <span className="text-xs text-muted-foreground">{config.temperature}</span>
                        </div>
                        <Slider
                          value={[config.temperature]}
                          onValueChange={([value]) => setConfig(prev => ({ ...prev, temperature: value }))}
                          min={0}
                          max={2}
                          step={0.1}
                          data-testid="slider-temperature"
                        />
                      </div>
                      )}

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="text-xs">Max Tokens</Label>
                          <span className="text-xs text-muted-foreground">{config.maxTokens}</span>
                        </div>
                        <Slider
                          value={[config.maxTokens]}
                          onValueChange={([value]) => setConfig(prev => ({ ...prev, maxTokens: value }))}
                          min={256}
                          max={8192}
                          step={256}
                          data-testid="slider-max-tokens"
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="safety" className="space-y-4 mt-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="text-xs">Block PII</Label>
                          <p className="text-xs text-muted-foreground">Filter personal data</p>
                        </div>
                        <Switch
                          checked={config.guardrails.blockPII}
                          onCheckedChange={(checked) =>
                            setConfig(prev => ({
                              ...prev,
                              guardrails: { ...prev.guardrails, blockPII: checked },
                            }))
                          }
                          data-testid="switch-block-pii"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="text-xs">Block Harmful</Label>
                          <p className="text-xs text-muted-foreground">Filter harmful content</p>
                        </div>
                        <Switch
                          checked={config.guardrails.blockHarmful}
                          onCheckedChange={(checked) =>
                            setConfig(prev => ({
                              ...prev,
                              guardrails: { ...prev.guardrails, blockHarmful: checked },
                            }))
                          }
                          data-testid="switch-block-harmful"
                        />
                      </div>

                      <div className="pt-2 border-t border-border/30 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Shield className="w-3 h-3 text-green-400" />
                          Guardrails active: {Object.values(config.guardrails).filter(Boolean).length}/2
                        </div>
                        <p className="text-xs text-amber-400" data-testid="text-guardrail-disclaimer">
                          <NewBadge className="mr-1" />
                          Demo filter only, not a PHI control. Block PII checks three patterns (SSN, 16-digit
                          number, email) and misses Medicare MBIs, member IDs, phone numbers, dates of birth and
                          names. Production uses Amazon Bedrock Guardrails or AgentCore Policy on a BAA-covered
                          service.
                        </p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 pb-16"><PageFooterNav /></div>
    </PageLayout>
  );
}
