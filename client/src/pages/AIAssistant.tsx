import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import { 
  Send, RotateCcw, Bot, User, Loader2, Sparkles, BookOpen, 
  Code, Target, CheckCircle, ExternalLink, Zap, Brain, ArrowLeft
} from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  citations?: Array<{ title: string; url: string; section: string }>;
}

interface ChatResponse {
  answer: string;
  citations: Array<{ title: string; url: string; section: string }>;
  hasContent: boolean;
}

type ChipMode = "explain" | "design-pattern" | "code-example" | "best-practices" | null;
type DepthLevel = "quick" | "standard" | "deep";

const chipOptions = [
  { id: "explain" as const, label: "Explain", icon: BookOpen },
  { id: "design-pattern" as const, label: "Pattern", icon: Target },
  { id: "code-example" as const, label: "Code", icon: Code },
  { id: "best-practices" as const, label: "Best Practices", icon: CheckCircle },
];

const depthLabels = ["Quick", "Standard", "Deep"];

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"helper" | "expert">("helper");
  const [depth, setDepth] = useState<DepthLevel>("standard");
  const [chipMode, setChipMode] = useState<ChipMode>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [messages]);

  const chatMutation = useMutation({
    mutationFn: async (question: string) => {
      const response = await apiRequest("POST", "/api/academy-chat", {
        question,
        pageUrl: "/assistant",
        mode,
        depth,
        history: messages.slice(-10),
        chipMode
      });
      return response.json() as Promise<ChatResponse>;
    },
    onSuccess: (data) => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: data.answer,
        citations: data.citations
      }]);
    },
    onError: (error: Error) => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: `Sorry, I encountered an error: ${error.message}. Please try again.`,
        citations: []
      }]);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || chatMutation.isPending) return;

    const question = chipMode 
      ? `${chipMode === "explain" ? "Explain" : chipMode === "design-pattern" ? "Give me design patterns for" : chipMode === "code-example" ? "Show code example for" : "Best practices for"}: ${input.trim()}`
      : input.trim();

    setMessages(prev => [...prev, { role: "user", content: input.trim() }]);
    setInput("");
    setChipMode(null);
    chatMutation.mutate(question);
  };

  const handleNewConversation = () => {
    setMessages([]);
    setChipMode(null);
  };

  const depthToValue = (d: DepthLevel): number[] => {
    if (d === "quick") return [0];
    if (d === "standard") return [1];
    return [2];
  };

  const valueToDepth = (v: number[]): DepthLevel => {
    if (v[0] === 0) return "quick";
    if (v[0] === 1) return "standard";
    return "deep";
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="button-back-home">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Academy
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg">AI Academy Assistant</h1>
              <p className="text-xs text-muted-foreground">Powered by RAG</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNewConversation}
            data-testid="button-new-conversation"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            New Chat
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  Settings
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-xs">Expert Mode</Label>
                  <Switch
                    checked={mode === "expert"}
                    onCheckedChange={(checked) => setMode(checked ? "expert" : "helper")}
                    data-testid="switch-expert-mode"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-xs flex items-center gap-2">
                    <Zap className="w-3 h-3" />
                    Answer Depth
                  </Label>
                  <Slider
                    value={depthToValue(depth)}
                    onValueChange={(v) => setDepth(valueToDepth(v))}
                    max={2}
                    step={1}
                    className="w-full"
                    data-testid="slider-depth"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    {depthLabels.map((label, i) => (
                      <span 
                        key={label} 
                        className={depth === ["quick", "standard", "deep"][i] ? "text-purple-400 font-medium" : ""}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <h3 className="font-semibold text-sm">Quick Modes</h3>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  {chipOptions.map((chip) => (
                    <Badge
                      key={chip.id}
                      variant={chipMode === chip.id ? "default" : "outline"}
                      className={`cursor-pointer justify-start py-2 px-3 ${chipMode === chip.id ? "bg-purple-500" : ""}`}
                      onClick={() => setChipMode(chipMode === chip.id ? null : chip.id)}
                      data-testid={`chip-${chip.id}`}
                    >
                      <chip.icon className="w-4 h-4 mr-2" />
                      {chip.label}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card className="h-[calc(100vh-12rem)] flex flex-col">
              <ScrollArea className="flex-1 p-4">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-8">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6">
                      <Sparkles className="w-10 h-10 text-purple-400" />
                    </div>
                    <h2 className="text-xl font-bold mb-2">Welcome to AI Academy Assistant</h2>
                    <p className="text-muted-foreground mb-6 max-w-md">
                      I can help you learn about Generative AI, Agentic AI, RAG, Multi-Agent Systems, and all topics covered in the Academy.
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      <Badge 
                        variant="outline" 
                        className="cursor-pointer py-2 px-4"
                        onClick={() => setInput("What is RAG and how does it work?")}
                      >
                        What is RAG?
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className="cursor-pointer py-2 px-4"
                        onClick={() => setInput("Explain single-agent vs multi-agent systems")}
                      >
                        Single vs Multi-Agent
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className="cursor-pointer py-2 px-4"
                        onClick={() => setInput("What are the core agent patterns?")}
                      >
                        Core Agent Patterns
                      </Badge>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message, idx) => (
                      <div
                        key={idx}
                        className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        {message.role === "assistant" && (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                            <Bot className="w-4 h-4 text-white" />
                          </div>
                        )}
                        <div
                          className={`rounded-xl p-4 max-w-[80%] ${
                            message.role === "user"
                              ? "bg-purple-500 text-white"
                              : "bg-muted text-foreground"
                          }`}
                          data-testid={`message-${message.role}-${idx}`}
                        >
                          <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                          {message.citations && message.citations.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-border/30">
                              <p className="text-xs text-muted-foreground mb-2">Sources:</p>
                              <div className="flex flex-wrap gap-1">
                                {message.citations.map((citation, cidx) => (
                                  <Link key={cidx} href={citation.url}>
                                    <Badge 
                                      variant="outline" 
                                      className="text-xs cursor-pointer hover:bg-purple-500/20"
                                    >
                                      <ExternalLink className="w-2 h-2 mr-1" />
                                      {citation.title}
                                    </Badge>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        {message.role === "user" && (
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1">
                            <User className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    ))}
                    {chatMutation.isPending && (
                      <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="rounded-xl p-4 bg-muted">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Thinking...
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </ScrollArea>

              <div className="p-4 border-t border-border">
                <form onSubmit={handleSubmit} className="flex gap-3">
                  <Input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={chipMode ? `${chipMode === "explain" ? "What to explain" : chipMode === "design-pattern" ? "Topic for patterns" : chipMode === "code-example" ? "What to code" : "Topic for best practices"}...` : "Ask anything about AI Academy..."}
                    className="flex-1"
                    disabled={chatMutation.isPending}
                    data-testid="input-chat-message"
                  />
                  <Button
                    type="submit"
                    disabled={!input.trim() || chatMutation.isPending}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                    data-testid="button-send-message"
                  >
                    {chatMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
