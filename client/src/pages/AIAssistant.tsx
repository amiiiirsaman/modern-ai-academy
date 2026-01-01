import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import { 
  Send, RotateCcw, Bot, User, Loader2, Sparkles, BookOpen, 
  Code, Target, CheckCircle, ExternalLink, Zap, Brain, Settings2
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

function formatMarkdown(text: string): JSX.Element[] {
  const elements: JSX.Element[] = [];
  const lines = text.split('\n');
  
  lines.forEach((line, lineIndex) => {
    // Skip line breaks before headings and horizontal rules
    if (lineIndex > 0 && !line.match(/^#{1,4}\s/) && !line.match(/^---+$/)) {
      elements.push(<br key={`br-${lineIndex}`} />);
    }
    
    // Handle horizontal rules
    if (line.match(/^---+$/)) {
      elements.push(<hr key={`hr-${lineIndex}`} className="my-3 border-border/50" />);
      return;
    }
    
    // Handle headings (check from most specific to least)
    const h4Match = line.match(/^####\s+(.+)$/);
    const h3Match = line.match(/^###\s+(.+)$/);
    const h2Match = line.match(/^##\s+(.+)$/);
    const h1Match = line.match(/^#\s+(.+)$/);
    
    if (h4Match) {
      elements.push(
        <h5 key={`h4-${lineIndex}`} className="font-semibold text-sm mt-3 mb-1 text-purple-400">
          {h4Match[1]}
        </h5>
      );
      return;
    }
    if (h3Match) {
      elements.push(
        <h4 key={`h3-${lineIndex}`} className="font-semibold text-sm mt-3 mb-1 text-purple-400">
          {h3Match[1]}
        </h4>
      );
      return;
    }
    if (h2Match) {
      elements.push(
        <h3 key={`h2-${lineIndex}`} className="font-semibold text-base mt-4 mb-2 text-purple-300">
          {h2Match[1]}
        </h3>
      );
      return;
    }
    if (h1Match) {
      elements.push(
        <h2 key={`h1-${lineIndex}`} className="font-bold text-lg mt-4 mb-2">
          {h1Match[1]}
        </h2>
      );
      return;
    }
    
    let processedLine = line;
    const parts: JSX.Element[] = [];
    let partIndex = 0;
    
    let lastIndex = 0;
    let match;
    
    const combinedRegex = /(\*\*(.+?)\*\*)|(`([^`]+)`)|(\*([^*]+)\*)/g;
    
    while ((match = combinedRegex.exec(processedLine)) !== null) {
      if (match.index > lastIndex) {
        parts.push(<span key={`text-${lineIndex}-${partIndex++}`}>{processedLine.slice(lastIndex, match.index)}</span>);
      }
      
      if (match[1]) {
        parts.push(<strong key={`bold-${lineIndex}-${partIndex++}`} className="font-semibold">{match[2]}</strong>);
      } else if (match[3]) {
        parts.push(<code key={`code-${lineIndex}-${partIndex++}`} className="bg-muted-foreground/20 px-1.5 py-0.5 rounded text-sm font-mono">{match[4]}</code>);
      } else if (match[5]) {
        parts.push(<em key={`italic-${lineIndex}-${partIndex++}`} className="italic">{match[6]}</em>);
      }
      
      lastIndex = match.index + match[0].length;
    }
    
    if (lastIndex < processedLine.length) {
      parts.push(<span key={`text-${lineIndex}-${partIndex++}`}>{processedLine.slice(lastIndex)}</span>);
    }
    
    if (parts.length === 0) {
      parts.push(<span key={`empty-${lineIndex}`}>{line}</span>);
    }
    
    elements.push(<span key={`line-${lineIndex}`}>{parts}</span>);
  });
  
  return elements;
}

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
    <div className="h-screen flex flex-col bg-background">
      <Navigation hideSidebar />
      
      <div className="flex-1 flex flex-col pt-16 overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 py-6">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6">
                  <Sparkles className="w-10 h-10 text-purple-400" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold mb-3">How can I help you today?</h1>
                <p className="text-muted-foreground mb-8 max-w-md">
                  Ask me anything about Generative AI, Agentic AI, RAG, Multi-Agent Systems, and all topics in the AI Academy.
                </p>
                <div className="flex flex-wrap gap-2 justify-center max-w-lg">
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer py-2 px-4 text-sm"
                    onClick={() => setInput("What is RAG and how does it work?")}
                  >
                    What is RAG?
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer py-2 px-4 text-sm"
                    onClick={() => setInput("Explain single-agent vs multi-agent systems")}
                  >
                    Single vs Multi-Agent
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer py-2 px-4 text-sm"
                    onClick={() => setInput("What are the core agent patterns?")}
                  >
                    Core Agent Patterns
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer py-2 px-4 text-sm"
                    onClick={() => setInput("How do I get started with Amazon Bedrock?")}
                  >
                    Getting Started with Bedrock
                  </Badge>
                </div>
              </div>
            ) : (
              <div className="space-y-6 pb-4">
                {messages.map((message, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-4 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.role === "assistant" && (
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div
                      className={`rounded-2xl px-4 py-3 max-w-[85%] ${
                        message.role === "user"
                          ? "bg-purple-500 text-white"
                          : "bg-muted"
                      }`}
                      data-testid={`message-${message.role}-${idx}`}
                    >
                      <div className="text-sm sm:text-base leading-relaxed">
                        {message.role === "assistant" ? formatMarkdown(message.content) : message.content}
                      </div>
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
                      <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-1">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
                {chatMutation.isPending && (
                  <div className="flex gap-4 justify-start">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="rounded-2xl px-4 py-3 bg-muted">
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
          </div>
        </div>

        <div className="flex-shrink-0 border-t border-border bg-background">
          <div className="max-w-3xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap gap-2">
                {chipOptions.map((chip) => (
                  <Badge
                    key={chip.id}
                    variant={chipMode === chip.id ? "default" : "outline"}
                    className={`cursor-pointer py-1.5 px-3 text-xs ${chipMode === chip.id ? "bg-purple-500" : ""}`}
                    onClick={() => setChipMode(chipMode === chip.id ? null : chip.id)}
                    data-testid={`chip-${chip.id}`}
                  >
                    <chip.icon className="w-3 h-3 mr-1.5" />
                    {chip.label}
                  </Badge>
                ))}
              </div>
              
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-settings">
                      <Settings2 className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm flex items-center gap-2">
                        <Brain className="w-4 h-4 text-purple-400" />
                        Expert Mode
                      </Label>
                      <Switch
                        checked={mode === "expert"}
                        onCheckedChange={(checked) => setMode(checked ? "expert" : "helper")}
                        data-testid="switch-expert-mode"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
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
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleNewConversation}
                  data-testid="button-new-conversation"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={chipMode ? `${chipMode === "explain" ? "What to explain" : chipMode === "design-pattern" ? "Topic for patterns" : chipMode === "code-example" ? "What to code" : "Topic for best practices"}...` : "Message AI Academy Assistant..."}
                className="flex-1 h-12 text-base rounded-xl bg-muted border-0 focus-visible:ring-1 focus-visible:ring-purple-500"
                disabled={chatMutation.isPending}
                data-testid="input-chat-message"
              />
              <Button
                type="submit"
                size="lg"
                disabled={!input.trim() || chatMutation.isPending}
                className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                data-testid="button-send-message"
              >
                {chatMutation.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
