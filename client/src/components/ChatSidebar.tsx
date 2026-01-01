import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  MessageSquare, Send, X, ChevronLeft, ChevronRight, RotateCcw, 
  Bot, User, Loader2, Sparkles, BookOpen, Code, Target, CheckCircle,
  ExternalLink, Zap, Brain, Settings2
} from "lucide-react";
import { Link } from "wouter";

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
  { id: "best-practices" as const, label: "Best Practice", icon: CheckCircle },
];

const depthLabels = ["Quick", "Standard", "Deep"];

export default function ChatSidebar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("chatSidebarOpen");
      if (saved !== null) return saved === "true";
      return window.innerWidth >= 1280;
    }
    return false;
  });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"helper" | "expert">("helper");
  const [depth, setDepth] = useState<DepthLevel>("standard");
  const [chipMode, setChipMode] = useState<ChipMode>(null);
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem("chatSidebarOpen", String(isOpen));
  }, [isOpen]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [messages]);

  const chatMutation = useMutation({
    mutationFn: async (question: string) => {
      const response = await apiRequest("POST", "/api/academy-chat", {
        question,
        pageUrl: location,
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

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed right-4 bottom-4 z-50 rounded-full shadow-lg bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
        size="icon"
        data-testid="button-open-chat"
      >
        <MessageSquare className="w-5 h-5" />
      </Button>
    );
  }

  return (
    <div className="fixed right-0 top-0 h-screen w-80 lg:w-96 bg-background border-l border-border shadow-xl z-40 flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between gap-2 p-3 border-b border-border bg-gradient-to-r from-purple-500/10 to-blue-500/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Academy Assistant</h3>
            <p className="text-xs text-muted-foreground">AI-powered help</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSettings(!showSettings)}
            className="h-8 w-8"
            data-testid="button-chat-settings"
          >
            <Settings2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNewConversation}
            className="h-8 w-8"
            data-testid="button-new-conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="h-8 w-8"
            data-testid="button-close-chat"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      {showSettings && (
        <div className="p-3 border-b border-border bg-muted/30 space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-medium flex items-center gap-2">
              <Brain className="w-3 h-3" />
              Expert Mode
            </Label>
            <Switch
              checked={mode === "expert"}
              onCheckedChange={(checked) => setMode(checked ? "expert" : "helper")}
              data-testid="switch-expert-mode"
            />
          </div>
          
          <div className="space-y-2">
            <Label className="text-xs font-medium flex items-center gap-2">
              <Zap className="w-3 h-3" />
              Answer Depth
            </Label>
            <div className="px-1">
              <Slider
                value={depthToValue(depth)}
                onValueChange={(v) => setDepth(valueToDepth(v))}
                max={2}
                step={1}
                className="w-full"
                data-testid="slider-depth"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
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
          </div>
        </div>
      )}

      <div className="p-2 border-b border-border">
        <div className="flex flex-wrap gap-1">
          {chipOptions.map((chip) => (
            <Badge
              key={chip.id}
              variant={chipMode === chip.id ? "default" : "outline"}
              className={`cursor-pointer text-xs py-1 px-2 ${chipMode === chip.id ? "bg-purple-500" : ""}`}
              onClick={() => setChipMode(chipMode === chip.id ? null : chip.id)}
              data-testid={`chip-${chip.id}`}
            >
              <chip.icon className="w-3 h-3 mr-1" />
              {chip.label}
            </Badge>
          ))}
        </div>
      </div>

      <ScrollArea className="flex-1 p-3">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-purple-400" />
            </div>
            <h4 className="font-medium mb-2">Ask me anything!</h4>
            <p className="text-sm text-muted-foreground">
              I can help you learn about Generative AI, Agentic AI, RAG, Multi-Agent Systems, and more.
            </p>
            <div className="mt-4 space-y-2 text-xs text-muted-foreground">
              <p>Try asking:</p>
              <div className="space-y-1">
                <Badge 
                  variant="outline" 
                  className="cursor-pointer text-xs"
                  onClick={() => setInput("What is RAG and how does it work?")}
                >
                  What is RAG?
                </Badge>
                <Badge 
                  variant="outline" 
                  className="cursor-pointer text-xs ml-1"
                  onClick={() => setInput("Explain single-agent vs multi-agent systems")}
                >
                  Single vs Multi-Agent
                </Badge>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.role === "assistant" && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                )}
                <div
                  className={`rounded-lg p-3 max-w-[85%] ${
                    message.role === "user"
                      ? "bg-purple-500 text-white"
                      : "bg-muted/50 text-foreground"
                  }`}
                  data-testid={`message-${message.role}-${idx}`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  {message.citations && message.citations.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-border/30">
                      <p className="text-xs text-muted-foreground mb-1">Sources:</p>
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
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-3 h-3" />
                  </div>
                )}
              </div>
            ))}
            {chatMutation.isPending && (
              <div className="flex gap-2 justify-start">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <div className="rounded-lg p-3 bg-muted/50">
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

      <form onSubmit={handleSubmit} className="p-3 border-t border-border bg-muted/30">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={chipMode ? `${chipMode === "explain" ? "What to explain" : chipMode === "design-pattern" ? "Topic for patterns" : chipMode === "code-example" ? "What to code" : "Topic for best practices"}...` : "Ask about AI Academy..."}
            className="flex-1 bg-background text-sm"
            disabled={chatMutation.isPending}
            data-testid="input-chat-message"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || chatMutation.isPending}
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
            data-testid="button-send-message"
          >
            {chatMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
