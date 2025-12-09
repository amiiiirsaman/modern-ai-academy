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
  Send,
  Bot,
  User,
  Settings,
  Shield,
  Loader2,
  Hammer,
  RotateCcw,
  Cpu,
  AlertCircle,
  Database,
  Globe,
  Code,
  Wrench,
  Save,
  Play,
  CheckCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  blocked?: boolean;
}

interface AgentConfig {
  name: string;
  description: string;
  model: string;
  systemPrompt: string;
  temperature: number;
  maxTokens: number;
  tools: string[];
  dataConnections: string[];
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

const availableTools = [
  { id: "web_search", name: "Web Search", icon: Globe, description: "Search the internet for information" },
  { id: "knowledge_base", name: "Knowledge Base", icon: Database, description: "Query enterprise documents" },
  { id: "code_interpreter", name: "Code Interpreter", icon: Code, description: "Execute Python code" },
  { id: "api_caller", name: "API Caller", icon: Wrench, description: "Make HTTP API requests" },
];

const availableDataConnections = [
  { id: "s3", name: "Amazon S3", description: "Connect to S3 buckets" },
  { id: "dynamodb", name: "DynamoDB", description: "Query DynamoDB tables" },
  { id: "opensearch", name: "OpenSearch", description: "Vector search engine" },
  { id: "rds", name: "RDS/Aurora", description: "SQL database connection" },
];

const agentTemplates = [
  {
    name: "Customer Support Agent",
    systemPrompt: `You are a helpful customer support agent. Your role is to:
- Answer questions about products and services
- Help troubleshoot common issues
- Escalate complex problems to human agents when needed
- Always maintain a professional and empathetic tone
- Never share customer personal information`,
    tools: ["knowledge_base"],
    dataConnections: ["dynamodb"],
  },
  {
    name: "Research Assistant",
    systemPrompt: `You are a research assistant that helps users find and analyze information. You should:
- Search for relevant information using available tools
- Synthesize information from multiple sources
- Provide citations for your findings
- Ask clarifying questions when the research scope is unclear
- Present findings in a clear, organized manner`,
    tools: ["web_search", "knowledge_base"],
    dataConnections: ["s3"],
  },
  {
    name: "Code Review Agent",
    systemPrompt: `You are a code review specialist. Your responsibilities include:
- Reviewing code for bugs, security issues, and best practices
- Suggesting improvements and optimizations
- Explaining complex code sections when asked
- Following language-specific coding standards
- Being constructive and educational in your feedback`,
    tools: ["code_interpreter"],
    dataConnections: [],
  },
];

export default function AgentBuilder() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [activeTab, setActiveTab] = useState("configure");
  const [agentCreated, setAgentCreated] = useState(false);
  const [config, setConfig] = useState<AgentConfig>({
    name: "",
    description: "",
    model: "gpt-5",
    systemPrompt: "",
    temperature: 0.7,
    maxTokens: 2048,
    tools: [],
    dataConnections: [],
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
        config: {
          model: config.model,
          systemPrompt: config.systemPrompt,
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

  const createAgentMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/agent/create", {
        name: config.name,
        description: config.description,
        config,
      });
      return response.json();
    },
    onSuccess: (data: any) => {
      setAgentCreated(true);
      toast({
        title: "Agent Created",
        description: `${config.name} has been created successfully!`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create agent",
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

  const applyTemplate = (template: typeof agentTemplates[0]) => {
    setConfig((prev) => ({
      ...prev,
      name: template.name,
      systemPrompt: template.systemPrompt,
      tools: template.tools,
      dataConnections: template.dataConnections,
    }));
    toast({
      title: "Template Applied",
      description: `${template.name} template has been loaded.`,
    });
  };

  const toggleTool = (toolId: string) => {
    setConfig((prev) => ({
      ...prev,
      tools: prev.tools.includes(toolId)
        ? prev.tools.filter((t) => t !== toolId)
        : [...prev.tools, toolId],
    }));
  };

  const toggleDataConnection = (connId: string) => {
    setConfig((prev) => ({
      ...prev,
      dataConnections: prev.dataConnections.includes(connId)
        ? prev.dataConnections.filter((c) => c !== connId)
        : [...prev.dataConnections, connId],
    }));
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
                <span className="text-foreground">Agent Builder</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <Hammer className="w-6 h-6 text-white" />
                </div>
                Agent Builder
              </h1>
              <p className="text-muted-foreground mt-2">
                Design, configure, and test custom AI agents with full control
              </p>
            </div>
            <div className="flex items-center gap-2">
              {agentCreated && (
                <Badge className="bg-green-500/20 text-green-300">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Agent Created
                </Badge>
              )}
              <Badge className="bg-orange-500/20 text-orange-300">Builder</Badge>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-3 border-b border-border/50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-400" />
                  Agent Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="configure" data-testid="tab-configure">Basic</TabsTrigger>
                    <TabsTrigger value="tools" data-testid="tab-tools">Tools</TabsTrigger>
                    <TabsTrigger value="data" data-testid="tab-data">Data</TabsTrigger>
                    <TabsTrigger value="guardrails" data-testid="tab-guardrails">Safety</TabsTrigger>
                  </TabsList>

                  <TabsContent value="configure" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label className="text-sm">Agent Templates</Label>
                      <div className="grid gap-2">
                        {agentTemplates.map((template) => (
                          <Button
                            key={template.name}
                            variant="outline"
                            size="sm"
                            className="justify-start text-left h-auto py-2"
                            onClick={() => applyTemplate(template)}
                            data-testid={`button-template-${template.name.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            <div>
                              <div className="font-medium">{template.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {template.tools.length} tools, {template.dataConnections.length} connections
                              </div>
                            </div>
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm">Agent Name</Label>
                      <Input
                        value={config.name}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="My Custom Agent"
                        data-testid="input-agent-name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm">Description</Label>
                      <Input
                        value={config.description}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, description: e.target.value }))
                        }
                        placeholder="Brief description of what this agent does"
                        data-testid="input-agent-description"
                      />
                    </div>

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
                        rows={8}
                        placeholder="Define how your agent should behave..."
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
                  </TabsContent>

                  <TabsContent value="tools" className="space-y-4 mt-4">
                    <p className="text-sm text-muted-foreground">
                      Select the tools your agent can use to interact with external systems.
                    </p>
                    <div className="grid gap-3">
                      {availableTools.map((tool) => {
                        const isSelected = config.tools.includes(tool.id);
                        return (
                          <div
                            key={tool.id}
                            className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                              isSelected
                                ? "border-orange-500/50 bg-orange-500/10"
                                : "border-border/50"
                            }`}
                            onClick={() => toggleTool(tool.id)}
                            data-testid={`tool-${tool.id}`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                                  isSelected ? "bg-orange-500/20" : "bg-muted"
                                }`}>
                                  <tool.icon className={`w-4 h-4 ${isSelected ? "text-orange-400" : "text-muted-foreground"}`} />
                                </div>
                                <div>
                                  <div className="font-medium text-sm">{tool.name}</div>
                                  <div className="text-xs text-muted-foreground">{tool.description}</div>
                                </div>
                              </div>
                              <Switch checked={isSelected} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </TabsContent>

                  <TabsContent value="data" className="space-y-4 mt-4">
                    <p className="text-sm text-muted-foreground">
                      Connect your agent to data sources for knowledge retrieval.
                    </p>
                    <div className="grid gap-3">
                      {availableDataConnections.map((conn) => {
                        const isSelected = config.dataConnections.includes(conn.id);
                        return (
                          <div
                            key={conn.id}
                            className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                              isSelected
                                ? "border-blue-500/50 bg-blue-500/10"
                                : "border-border/50"
                            }`}
                            onClick={() => toggleDataConnection(conn.id)}
                            data-testid={`data-${conn.id}`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                                  isSelected ? "bg-blue-500/20" : "bg-muted"
                                }`}>
                                  <Database className={`w-4 h-4 ${isSelected ? "text-blue-400" : "text-muted-foreground"}`} />
                                </div>
                                <div>
                                  <div className="font-medium text-sm">{conn.name}</div>
                                  <div className="text-xs text-muted-foreground">{conn.description}</div>
                                </div>
                              </div>
                              <Switch checked={isSelected} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </TabsContent>

                  <TabsContent value="guardrails" className="space-y-4 mt-4">
                    <p className="text-sm text-muted-foreground">
                      Configure safety guardrails to protect your agent and users.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                        <div>
                          <Label className="text-sm">Block PII</Label>
                          <p className="text-xs text-muted-foreground">
                            Detect and block personal identifiable information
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

                      <div className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                        <div>
                          <Label className="text-sm">Block Harmful Content</Label>
                          <p className="text-xs text-muted-foreground">
                            Prevent generation of dangerous or harmful content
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

                      <div className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                        <div>
                          <Label className="text-sm">Block Code Execution</Label>
                          <p className="text-xs text-muted-foreground">
                            Prevent eval/exec patterns in responses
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
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="flex gap-2 mt-6 pt-4 border-t border-border/50">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setActiveTab("configure");
                      setMessages([]);
                    }}
                    data-testid="button-test-agent"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Test Agent
                  </Button>
                  <Button
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-500"
                    onClick={() => createAgentMutation.mutate()}
                    disabled={!config.name || !config.systemPrompt || createAgentMutation.isPending}
                    data-testid="button-create-agent"
                  >
                    {createAgentMutation.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    Create Agent
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 flex flex-col h-[calc(100vh-220px)] min-h-[600px]">
              <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-orange-400" />
                  <CardTitle className="text-lg">Test Your Agent</CardTitle>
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
                        Configure your agent and test it here
                      </p>
                      <p className="text-sm text-muted-foreground/70 mt-2">
                        {config.systemPrompt
                          ? "Your agent is ready. Send a message to test it."
                          : "Add a system prompt to define your agent's behavior."}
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
                        <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
                          <Bot className="w-4 h-4 text-orange-400" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-3 ${
                          message.role === "user"
                            ? "bg-orange-600 text-white"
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
                      <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4 text-orange-400" />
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
                    placeholder={
                      config.systemPrompt
                        ? "Test your agent..."
                        : "Add a system prompt first..."
                    }
                    disabled={chatMutation.isPending || !config.systemPrompt}
                    className="flex-1"
                    data-testid="input-chat-message"
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || chatMutation.isPending || !config.systemPrompt}
                    className="bg-gradient-to-r from-orange-500 to-red-500"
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
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
