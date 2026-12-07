import ChatMarkdown from "@/components/ChatMarkdown";
import { useState, useRef, useEffect } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Send, Bot, User, Settings, Shield, Loader2, Sparkles, RotateCcw, Cpu, AlertCircle,
  Wrench, MessageSquare, ChevronDown, ChevronRight, Database, Globe, Code, FileText,
  Calculator, Search, Zap, Download, Copy, Terminal, Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { NewBadge } from "@/components/NewBadge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  blocked?: boolean;
}

/** Mirrors server/routes.ts: current Claude models ignore temperature, so only show it for other models. */
const usesTemperature = (modelId: string) =>
  !!modelId && (!/anthropic\.claude/i.test(modelId) || /claude-3/i.test(modelId)); // claude-3 IDs are legacy (retired)

interface AgentTool {
  id: string;
  name: string;
  description: string;
  icon: typeof Database;
  enabled: boolean;
  category: "data" | "web" | "code" | "utility";
}

interface AgentConfig {
  model: string;
  systemPrompt: string;
  temperature: number;
  maxTokens: number;
  tools: AgentTool[];
  guardrails: {
    blockPII: boolean;
    blockHarmful: boolean;
    blockCodeExecution: boolean;
  };
}

interface Model {
  id: string;
  name: string;
  provider: string;
}

const defaultTools: AgentTool[] = [
  { id: "knowledge_base", name: "Knowledge Base", description: "Search internal documentation and FAQs", icon: Database, enabled: true, category: "data" },
  { id: "web_search", name: "Web Search", description: "Search the internet for current information", icon: Globe, enabled: true, category: "web" },
  { id: "code_interpreter", name: "Code Interpreter", description: "Execute Python code for calculations", icon: Code, enabled: true, category: "code" },
  { id: "file_reader", name: "File Reader", description: "Read and analyze uploaded files", icon: FileText, enabled: false, category: "data" },
  { id: "calculator", name: "Calculator", description: "Perform mathematical calculations", icon: Calculator, enabled: true, category: "utility" },
  { id: "api_caller", name: "API Caller", description: "Make external API requests", icon: Zap, enabled: false, category: "web" },
];

const examplePrompts = [
  {
    title: "Agent Architecture",
    prompt: "Explain the key components of a production-ready AI agent system using AgentCore.",
    category: "Concepts",
  },
  {
    title: "RAG Implementation",
    prompt: "How do I implement a RAG pipeline using Amazon Bedrock Knowledge Bases?",
    category: "Implementation",
  },
  {
    title: "Single Agent First",
    prompt: "A health plan wants agents for claims intake. When is one agent with good tools enough, and what evidence would justify splitting it into multiple agents?",
    category: "Design",
  },
  {
    title: "Cost Optimization",
    prompt: "What are the best practices for optimizing AI agent costs in production?",
    category: "Operations",
  },
  {
    title: "Memory Systems",
    prompt: "Compare different memory architectures for conversational AI agents.",
    category: "Concepts",
  },
  {
    title: "Guardrails Setup",
    prompt: "How do I set up content filtering and safety guardrails for my agent?",
    category: "Security",
  },
  {
    title: "Prior Auth Agent (Payer)",
    prompt: "Design an agent that checks a prior authorization request against a medical policy. Which tools does it need, which are read-only, and where must a human approve?",
    category: "Health Plans",
  },
  {
    title: "Payment Integrity Controls (Payer)",
    prompt: "An agent flags claim lines for payment integrity review. List the controls needed for PHI, prompt injection from attached documents, and an audit trail for each finding.",
    category: "Health Plans",
  },
];

// Health plan identifiers the server's pattern checks do not cover. Checked in the browser
// before sending when "Block PII" is on. Pattern checks only; not Bedrock Guardrails.
const HEALTH_ID_PATTERNS: { label: string; pattern: RegExp }[] = [
  // Medicare Beneficiary Identifier: 11 characters, letters exclude S, L, O, I, B, Z
  { label: "Medicare MBI", pattern: /\b[1-9][AC-HJKMNP-RT-Y][AC-HJKMNP-RT-Y0-9]\d-?[AC-HJKMNP-RT-Y][AC-HJKMNP-RT-Y0-9]\d-?[AC-HJKMNP-RT-Y]{2}\d{2}\b/i },
  { label: "member or subscriber ID", pattern: /\b(member|subscriber|policy)\s*(id|#|no\.?|number)\s*[:#]?\s*[A-Z0-9]{6,}\b/i },
  { label: "date of birth", pattern: /\b(dob|date of birth|born)\b\s*[:\s]\s*\d{1,4}[/-]\d{1,2}[/-]\d{1,4}/i },
];

function findHealthIdentifier(text: string): string | null {
  const hit = HEALTH_ID_PATTERNS.find((p) => p.pattern.test(text));
  return hit ? hit.label : null;
}

// Static, labeled illustration of one Converse tool-use turn. Not produced by any call.
const STATIC_TRACE: { label: string; detail: string; icon: typeof Database; color: string }[] = [
  { label: "Request", detail: "messages plus toolConfig (tool names, descriptions, JSON input schemas) sent to Converse", icon: Send, color: "text-purple-400" },
  { label: "toolUse", detail: "model replies with stopReason \"tool_use\" and a toolUse block: toolUseId, tool name, JSON input (for example calculator {\"expression\": \"1250 * 0.8\"})", icon: Wrench, color: "text-blue-400" },
  { label: "Your code runs the tool", detail: "the application, not the model, executes it with least-privilege credentials and validates the input", icon: Terminal, color: "text-amber-400" },
  { label: "toolResult", detail: "next request carries a toolResult block with the same toolUseId and the output (or an error status)", icon: Database, color: "text-green-400" },
  { label: "Final answer", detail: "model replies with stopReason \"end_turn\" and text; usage reports input, output and cache tokens for each call", icon: MessageSquare, color: "text-cyan-400" },
];

const defaultSystemPrompt = `You are a helpful AI assistant focused on Agentic AI technologies. You can help users learn about:

- Amazon Bedrock and foundation models (current Claude lineup: Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2)
- AgentCore for production agent deployment (Runtime, Gateway, Identity, Policy, Evaluations)
- MCP (spec 2026-07-28, governed by the Agentic AI Foundation) and A2A 1.0
- Strands Agents framework for building agents
- Multi-agent orchestration patterns
- Memory systems and knowledge graphs
- RAG (Retrieval Augmented Generation)
- Best practices for enterprise AI

Provide accurate, educational responses with practical examples when appropriate.`;

const curriculumSystemPrompt = `You are an expert AI assistant specializing in Agentic AI education. You answer questions ONLY from the Agentic AI curriculum covered in this platform. Your knowledge includes:

CORE TOPICS:
- Amazon Bedrock: Foundation models, Managed Knowledge Base, Guardrails (Bedrock Agents Classic is legacy, in maintenance)
- AgentCore: Production agent deployment, scaling, monitoring, Policy, Evaluations, Identity
- Protocols: MCP (spec 2026-07-28, stateless) and A2A 1.0, both under the Agentic AI Foundation
- Strands Agents: Framework for building production agents
- Multi-Agent Systems: Orchestration, supervisor patterns, collaboration
- Memory Systems: Short-term, long-term, episodic memory for agents
- Knowledge Graphs: Building and querying knowledge representations
- RAG (Retrieval Augmented Generation): Vector stores, embedding, retrieval strategies
- Agent Tools: Function calling, API integration, tool selection
- Agent Guardrails: Safety, content filtering, PII protection
- Evaluation: Agent benchmarking, testing strategies

When answering:
1. Focus on concepts from the Agentic AI curriculum
2. Provide practical examples using AWS services and frameworks covered
3. Reference specific chapters or modules when relevant
4. If asked about topics outside the curriculum, politely redirect to covered topics

Be educational, clear, and practical in your explanations.`;

export default function AgentPlayground() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [showConfig, setShowConfig] = useState(true);
  const [activeTab, setActiveTab] = useState("chat");
  const [curriculumMode, setCurriculumMode] = useState(false);
  const [config, setConfig] = useState<AgentConfig>({
    // Empty until /api/models answers; the first served model becomes the default.
    model: "",
    systemPrompt: defaultSystemPrompt,
    temperature: 0.7,
    maxTokens: 2048,
    tools: defaultTools,
    guardrails: {
      blockPII: true,
      blockHarmful: true,
      blockCodeExecution: false,
    },
  });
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
          ...config,
          systemPrompt: curriculumMode ? curriculumSystemPrompt : config.systemPrompt,
          tools: config.tools.filter(t => t.enabled).map(t => t.id),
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

    if (config.guardrails.blockPII) {
      const found = findHealthIdentifier(input);
      if (found) {
        toast({
          title: "Message not sent",
          description: `It looks like it contains a ${found}. This sandbox must never receive real PHI; use synthetic data.`,
          variant: "destructive",
        });
        return;
      }
    }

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

  const handleExampleClick = (prompt: string) => {
    setInput(prompt);
  };

  const clearChat = () => {
    setMessages([]);
  };

  const toggleTool = (toolId: string) => {
    setConfig((prev) => ({
      ...prev,
      tools: prev.tools.map((t) =>
        t.id === toolId ? { ...t, enabled: !t.enabled } : t
      ),
    }));
  };

  const exportConversation = () => {
    const conversationText = messages
      .map((m) => `[${m.role.toUpperCase()}] ${m.content}`)
      .join("\n\n");
    const blob = new Blob([conversationText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `agent-conversation-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Exported", description: "Conversation saved to file" });
  };

  const copyConversation = () => {
    const conversationText = messages
      .map((m) => `[${m.role.toUpperCase()}] ${m.content}`)
      .join("\n\n");
    navigator.clipboard.writeText(conversationText);
    toast({ title: "Copied", description: "Conversation copied to clipboard" });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const enabledToolsCount = config.tools.filter((t) => t.enabled).length;

  return (
    <PageLayout>
      <ContentPage
        title="Agent Playground"
        subtitle="Test and experiment with AI agents in a live sandbox environment"
        badge="Interactive · Updated Dec 2026"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Development", href: "/development/playground" },
          { label: "Agent Playground", href: "/development/playground" },
        ]}
      >
        <div className="mb-4 rounded-lg border border-amber-500/40 bg-amber-500/5 p-4 text-sm" data-testid="playground-model-note">
          <div className="mb-2">
            <NewBadge kind="updated" />
          </div>
          <p className="text-muted-foreground">
            The server offers one model: the Bedrock model ID set in <code>BEDROCK_MODEL_ID</code>. The current
            Claude lineup is Claude Opus 5.5 (recommended default), Claude Sonnet 5.5, Claude Haiku 5.5 and Claude
            Fable 5.2 for the hardest agentic work.
          </p>
          <p className="text-muted-foreground mt-2">
            Temperature is a legacy control for current Claude models: API version 2026-10-21 removed
            <code> temperature</code>, <code>top_p</code> and <code>top_k</code>, so the slider appears only for other
            models. Current Claude is steered by <code>effort</code>; this playground does not send it yet, so the
            model runs at its default effort.
          </p>
          <p className="text-muted-foreground mt-2" data-testid="playground-simulated-note">
            <NewBadge className="mr-2" />
            <span className="text-foreground font-medium">Sandbox limits.</span> Tool toggles are not executed in this
            sandbox; responses come from the model alone. The diagram below shows what a real tool-use trace contains.
            Guardrails here are simple pattern checks on your message, not Bedrock Guardrails.
          </p>
          <p className="text-muted-foreground mt-2" data-testid="playground-phi-note">
            <NewBadge className="mr-2" />
            <span className="text-foreground font-medium">No real PHI.</span> Use synthetic member and claim data only.
            With Block PII on, messages that look like they contain a Medicare MBI, member ID or date of birth are
            stopped in the browser before they are sent.
          </p>
        </div>

        <Card className="mb-6 border-cyan-500/30 bg-cyan-500/5" data-testid="static-trace-diagram">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              What a real agent trace looks like <NewBadge />
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="text-muted-foreground mb-3">
              Static diagram of one tool-use turn with the Bedrock Converse API. This sandbox does not run tools, so it
              shows no trace for your messages; a production trace is built from these blocks, not narrated by the model.
            </p>
            <ol className="space-y-2">
              {STATIC_TRACE.map((step, i) => (
                <li key={step.label} className="flex items-start gap-2">
                  <Badge variant="outline" className="text-[10px] shrink-0">{i + 1}</Badge>
                  <step.icon className={`w-4 h-4 mt-0.5 shrink-0 ${step.color}`} />
                  <div>
                    <span className="font-medium text-foreground">{step.label}</span>
                    <span className="text-muted-foreground">: {step.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-xs text-muted-foreground mt-3">
              What to log for audit: every toolUse input, every toolResult, the stopReason and usage per call, and the
              identity the tool ran as. In a payer setting, any write (a determination, a claim adjustment) waits for a
              human approval step between 2 and 3.
            </p>
          </CardContent>
        </Card>

        <div className="flex items-center gap-2 flex-wrap mb-6" data-testid="enabled-tools-display">
          {config.tools.filter(t => t.enabled).map(tool => (
            <Badge key={tool.id} variant="outline" className="text-xs gap-1">
              <tool.icon className="w-3 h-3" />
              {tool.name}
            </Badge>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px] items-start">
            <div className="space-y-4">
              <Card className="border-border/50 flex flex-col h-[calc(100vh-320px)] min-h-[500px]">
                <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Bot className="w-5 h-5 text-purple-400" />
                    <CardTitle className="text-lg">Chat Interface</CardTitle>
                    {config.model && (
                      <Badge variant="outline" className="text-xs">
                        {models.find((m) => m.id === config.model)?.name || config.model}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {messages.length > 0 && (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={copyConversation}
                          title="Copy conversation"
                          data-testid="button-copy-conversation"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={exportConversation}
                          title="Export conversation"
                          data-testid="button-export-conversation"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearChat}
                      className="text-muted-foreground"
                      data-testid="button-clear-chat"
                    >
                      <RotateCcw className="w-4 h-4 mr-1" />
                      Clear
                    </Button>
                  </div>
                </CardHeader>

                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.length === 0 && (
                      <div className="text-center py-8">
                        <div className="flex items-center justify-center gap-3">
                          <Bot className="w-12 h-12 text-muted-foreground/50 shrink-0" />
                          <p className="text-muted-foreground">
                            Start a conversation with your AI agent
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground/70 mt-2 mb-6">
                          Configure the agent settings on the right, or try an example prompt below
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2 max-w-lg mx-auto">
                          {examplePrompts.slice(0, 4).map((example, idx) => (
                            <Button
                              key={idx}
                              variant="outline"
                              className="text-left justify-start h-auto py-3 px-4"
                              onClick={() => handleExampleClick(example.prompt)}
                              data-testid={`button-example-prompt-${idx}`}
                            >
                              <div>
                                <div className="font-medium text-sm">{example.title}</div>
                                <div className="text-xs text-muted-foreground">{example.category}</div>
                              </div>
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                    {messages.map((message, index) => (
                      <div key={index}>
                        <div
                          className={`flex gap-3 ${
                            message.role === "user" ? "justify-end" : "justify-start"
                          }`}
                          data-testid={`message-${message.role}-${index}`}
                        >
                          {message.role === "assistant" && (
                            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                              <Bot className="w-4 h-4 text-purple-400" />
                            </div>
                          )}
                          <div
                            className={`max-w-[80%] rounded-lg px-4 py-3 ${
                              message.role === "user"
                                ? "bg-purple-600 text-white"
                                : message.blocked
                                ? "bg-red-500/20 border border-red-500/30 text-red-300"
                                : "bg-muted"
                            }`}
                          >
                            {message.blocked && (
                              <div className="flex items-center gap-1 mb-1 text-xs text-red-400">
                                <AlertCircle className="w-3 h-3" />
                                Guardrail Activated
                              </div>
                            )}
                            {message.role === "assistant" ? <ChatMarkdown content={message.content} className="text-sm" /> : <p className="text-sm whitespace-pre-wrap">{message.content}</p>}
                            <div className="flex items-center justify-between mt-1 gap-2">
                              <p className="text-xs opacity-50">
                                {message.timestamp.toLocaleTimeString()}
                              </p>
                            </div>
                          </div>
                          {message.role === "user" && (
                            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                              <User className="w-4 h-4 text-blue-400" />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    {chatMutation.isPending && (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                          <Bot className="w-4 h-4 text-purple-400" />
                        </div>
                        <div className="bg-muted rounded-lg px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Thinking...</span>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                <div className="p-4 border-t border-border/50">
                  <div className="flex gap-2">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type your message..."
                      disabled={chatMutation.isPending}
                      className="flex-1"
                      data-testid="input-chat-message"
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!input.trim() || chatMutation.isPending || !config.model}
                      className="bg-gradient-to-r from-purple-600 to-blue-600"
                      data-testid="button-send-message"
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

              <Card className="border-border/50">
                <CardHeader className="py-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Search className="w-4 h-4 text-blue-400" />
                    Example Prompts
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="grid gap-2 sm:grid-cols-3">
                    {examplePrompts.map((example, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        size="sm"
                        className="text-left justify-start h-auto py-2 whitespace-normal min-w-0"
                        onClick={() => handleExampleClick(example.prompt)}
                        data-testid={`button-example-${idx}`}
                      >
                        <div className="min-w-0 break-words">
                          <div className="font-medium text-xs">{example.title}</div>
                          <div className="text-[10px] text-muted-foreground">{example.category}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col h-[calc(100vh-320px)] min-h-[500px]">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full" data-testid="config-tabs">
                <TabsList className="grid w-full grid-cols-3 h-auto gap-1 shrink-0">
                  <TabsTrigger value="chat" className="text-xs" data-testid="tab-chat">
                    <Settings className="w-3 h-3 mr-1" />
                    Config
                  </TabsTrigger>
                  <TabsTrigger value="tools" className="text-xs" data-testid="tab-tools">
                    <Wrench className="w-3 h-3 mr-1" />
                    Tools
                  </TabsTrigger>
                  <TabsTrigger value="guardrails" className="text-xs" data-testid="tab-guardrails">
                    <Shield className="w-3 h-3 mr-1" />
                    Safety
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="chat" className="mt-4 flex-1 overflow-hidden">
                  <Card className="border-border/50 h-full flex flex-col">
                    <CardHeader className="pb-3 shrink-0">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Settings className="w-4 h-4 text-blue-400" />
                          Agent Configuration
                        </CardTitle>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowConfig(!showConfig)}
                          data-testid="button-toggle-config"
                        >
                          {showConfig ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </Button>
                      </div>
                    </CardHeader>
                    {showConfig && (
                      <CardContent className="space-y-4 flex-1 overflow-y-auto">
                        <div className="space-y-2">
                          <Label className="text-sm">Model</Label>
                          {models.length === 0 ? (
                            <p className="text-xs text-amber-400" data-testid="text-no-model">
                              No model configured on the server. Set BEDROCK_MODEL_ID to a current Bedrock model ID.
                            </p>
                          ) : models.length === 1 ? (
                            <div className="flex items-center gap-2 text-sm rounded-md border border-border/50 px-3 py-2" data-testid="text-model">
                              <Cpu className="w-4 h-4 text-muted-foreground" />
                              <span>{models[0].name}</span>
                              <code className="text-xs text-muted-foreground truncate">{models[0].id}</code>
                            </div>
                          ) : (
                            <Select
                              value={config.model}
                              onValueChange={(value) =>
                                setConfig((prev) => ({ ...prev, model: value }))
                              }
                            >
                              <SelectTrigger data-testid="select-model">
                                <SelectValue placeholder="Select a model" />
                              </SelectTrigger>
                              <SelectContent>
                                {models.map((model) => (
                                  <SelectItem key={model.id} value={model.id}>
                                    <div className="flex items-center gap-2">
                                      <Cpu className="w-4 h-4 text-muted-foreground" />
                                      {model.name}
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm">System Prompt</Label>
                          <Textarea
                            value={config.systemPrompt}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                systemPrompt: e.target.value,
                              }))
                            }
                            rows={5}
                            className="text-sm resize-none"
                            data-testid="textarea-system-prompt"
                          />
                        </div>

                        {usesTemperature(config.model) && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm">Temperature (legacy models only)</Label>
                            <span className="text-xs text-muted-foreground">
                              {config.temperature.toFixed(1)}
                            </span>
                          </div>
                          <Slider
                            value={[config.temperature]}
                            onValueChange={([value]) =>
                              setConfig((prev) => ({ ...prev, temperature: value }))
                            }
                            min={0}
                            max={1}
                            step={0.1}
                            data-testid="slider-temperature"
                          />
                          <p className="text-xs text-muted-foreground">
                            0 = deterministic, 1 = maximum creativity. Not accepted by current Claude models.
                          </p>
                        </div>
                        )}

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm">Max Tokens</Label>
                            <span className="text-xs text-muted-foreground">
                              {config.maxTokens}
                            </span>
                          </div>
                          <Slider
                            value={[config.maxTokens]}
                            onValueChange={([value]) =>
                              setConfig((prev) => ({ ...prev, maxTokens: value }))
                            }
                            min={256}
                            max={4096}
                            step={256}
                            data-testid="slider-max-tokens"
                          />
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-border/50">
                          <div>
                            <Label className="text-sm flex items-center gap-2">
                              <Bot className="w-4 h-4 text-purple-400" />
                              Curriculum Mode
                            </Label>
                            <p className="text-xs text-muted-foreground">
                              Answer from Agentic AI curriculum only
                            </p>
                          </div>
                          <Switch
                            checked={curriculumMode}
                            onCheckedChange={setCurriculumMode}
                            data-testid="switch-curriculum-mode"
                          />
                        </div>
                      </CardContent>
                    )}
                  </Card>
                </TabsContent>

                <TabsContent value="tools" className="mt-4">
                  <Card className="border-border/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-purple-400" />
                        Available Tools
                      </CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">
                        Shown for design practice only: toggles are not sent to the model in this sandbox
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {["data", "web", "code", "utility"].map((category) => (
                        <div key={category}>
                          <p className="text-xs font-medium text-muted-foreground uppercase mb-2">
                            {category}
                          </p>
                          <div className="space-y-2">
                            {config.tools
                              .filter((t) => t.category === category)
                              .map((tool) => {
                                const IconComponent = tool.icon;
                                return (
                                  <div
                                    key={tool.id}
                                    className="flex items-start gap-3 p-2 rounded-md border border-border/50 hover-elevate"
                                    data-testid={`tool-item-${tool.id}`}
                                  >
                                    <Checkbox
                                      id={tool.id}
                                      checked={tool.enabled}
                                      onCheckedChange={() => toggleTool(tool.id)}
                                      data-testid={`checkbox-tool-${tool.id}`}
                                    />
                                    <div className="flex-1 min-w-0">
                                      <Label
                                        htmlFor={tool.id}
                                        className="text-sm font-medium flex items-center gap-2 cursor-pointer"
                                      >
                                        <IconComponent className="w-4 h-4 text-muted-foreground" />
                                        {tool.name}
                                      </Label>
                                      <p className="text-xs text-muted-foreground mt-0.5">
                                        {tool.description}
                                      </p>
                                    </div>
                                  </div>
                                );
                              })}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="guardrails" className="mt-4">
                  <Card className="border-border/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Shield className="w-4 h-4 text-green-400" />
                        Safety Guardrails
                      </CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">
                        Configure content filtering and safety measures
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-sm">Block PII</Label>
                          <p className="text-xs text-muted-foreground">
                            SSN, card numbers, emails, plus Medicare MBI, member ID and DOB (pattern checks only; never paste real PHI)
                          </p>
                        </div>
                        <Switch
                          checked={config.guardrails.blockPII}
                          onCheckedChange={(checked) =>
                            setConfig((prev) => ({
                              ...prev,
                              guardrails: { ...prev.guardrails, blockPII: checked },
                            }))
                          }
                          data-testid="switch-block-pii"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-sm">Block Harmful</Label>
                          <p className="text-xs text-muted-foreground">
                            Prevent dangerous content
                          </p>
                        </div>
                        <Switch
                          checked={config.guardrails.blockHarmful}
                          onCheckedChange={(checked) =>
                            setConfig((prev) => ({
                              ...prev,
                              guardrails: { ...prev.guardrails, blockHarmful: checked },
                            }))
                          }
                          data-testid="switch-block-harmful"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-sm">Block Code Execution</Label>
                          <p className="text-xs text-muted-foreground">
                            Prevent eval/exec patterns
                          </p>
                        </div>
                        <Switch
                          checked={config.guardrails.blockCodeExecution}
                          onCheckedChange={(checked) =>
                            setConfig((prev) => ({
                              ...prev,
                              guardrails: {
                                ...prev.guardrails,
                                blockCodeExecution: checked,
                              },
                            }))
                          }
                          data-testid="switch-block-code"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-yellow-500/20 bg-yellow-500/5 mt-4">
                    <CardContent className="pt-4">
                      <h4 className="font-medium text-yellow-300 text-sm mb-2">Guardrails Tips</h4>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>These toggles run simple regex checks on your latest message only</li>
                        <li>They do not inspect model output or tool results</li>
                        <li>In production use Bedrock Guardrails plus policy enforced outside the model</li>
                        <li>Regex checks miss paraphrased or indirect prompt injection</li>
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
      </ContentPage>
    </PageLayout>
  );
}
