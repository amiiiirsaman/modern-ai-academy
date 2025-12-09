import { useState, useRef, useEffect } from "react";
import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Send, Bot, User, Settings, Shield, Loader2, Sparkles, RotateCcw, Cpu, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  blocked?: boolean;
}

interface AgentConfig {
  model: string;
  systemPrompt: string;
  temperature: number;
  maxTokens: number;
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

const defaultSystemPrompt = `You are a helpful AI assistant focused on AWS Agentic AI technologies. You can help users learn about:

- Amazon Bedrock and foundation models
- AgentCore for production agent deployment
- Strands Agents framework for building agents
- Multi-agent orchestration patterns
- Memory systems and knowledge graphs
- RAG (Retrieval Augmented Generation)
- Best practices for enterprise AI

Provide accurate, educational responses with practical examples when appropriate.`;

export default function AgentPlayground() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [showConfig, setShowConfig] = useState(true);
  const [config, setConfig] = useState<AgentConfig>({
    model: "gpt-5",
    systemPrompt: defaultSystemPrompt,
    temperature: 0.7,
    maxTokens: 2048,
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

  const chatMutation = useMutation({
    mutationFn: async (userMessage: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        messages: [
          ...messages.map((m) => ({ role: m.role, content: m.content })),
          { role: "user", content: userMessage },
        ],
        config,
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

  const clearChat = () => {
    setMessages([]);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-b from-background to-background/95">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span>Home</span>
                <span>/</span>
                <span>Development</span>
                <span>/</span>
                <span className="text-foreground">Agent Playground</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                Agent Playground
              </h1>
              <p className="text-muted-foreground mt-2">
                Test and experiment with AI agents in a live sandbox environment
              </p>
            </div>
            <Badge className="bg-purple-500/20 text-purple-300">Interactive</Badge>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <Card className="border-border/50 flex flex-col h-[calc(100vh-220px)] min-h-[500px]">
              <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-purple-400" />
                  <CardTitle className="text-lg">Chat Interface</CardTitle>
                  {config.model && (
                    <Badge variant="outline" className="text-xs">
                      {models.find((m) => m.id === config.model)?.name || config.model}
                    </Badge>
                  )}
                </div>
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
              </CardHeader>

              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.length === 0 && (
                    <div className="text-center py-12">
                      <Bot className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Start a conversation with your AI agent
                      </p>
                      <p className="text-sm text-muted-foreground/70 mt-2">
                        Configure the agent settings on the right, then send a message
                      </p>
                    </div>
                  )}
                  {messages.map((message, index) => (
                    <div
                      key={index}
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
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        <p className="text-xs opacity-50 mt-1">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      {message.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                          <User className="w-4 h-4 text-blue-400" />
                        </div>
                      )}
                    </div>
                  ))}
                  {chatMutation.isPending && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4 text-purple-400" />
                      </div>
                      <div className="bg-muted rounded-lg px-4 py-3">
                        <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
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
                    disabled={!input.trim() || chatMutation.isPending}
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

            <div className="space-y-4">
              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Settings className="w-5 h-5 text-blue-400" />
                      Agent Configuration
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowConfig(!showConfig)}
                      data-testid="button-toggle-config"
                    >
                      {showConfig ? "Hide" : "Show"}
                    </Button>
                  </div>
                </CardHeader>
                {showConfig && (
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm">Model</Label>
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
                        rows={6}
                        className="text-sm resize-none"
                        data-testid="textarea-system-prompt"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Temperature</Label>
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
                        max={2}
                        step={0.1}
                        data-testid="slider-temperature"
                      />
                      <p className="text-xs text-muted-foreground">
                        Lower = more focused, Higher = more creative
                      </p>
                    </div>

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
                  </CardContent>
                )}
              </Card>

              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-400" />
                    Guardrails
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm">Block PII</Label>
                      <p className="text-xs text-muted-foreground">
                        Detect SSN, credit cards, emails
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
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
