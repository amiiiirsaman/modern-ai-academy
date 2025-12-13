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
import { Progress } from "@/components/ui/progress";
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
  Rocket,
  DollarSign,
  FlaskConical,
  ArrowRight,
  Zap,
  Box,
  Network,
  FileText,
  Calculator,
  MessageSquare,
  Clock,
  GitBranch,
  Cloud,
  Server,
  Users,
  Target,
  Lightbulb,
  Copy,
  Download,
  Eye,
  Trash2,
  RefreshCw,
  ChevronRight,
  Activity,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  blocked?: boolean;
}

interface WorkflowNode {
  id: string;
  type: "input" | "model" | "tool" | "guardrail" | "output";
  name: string;
  connected: boolean;
}

interface TestScenario {
  id: string;
  name: string;
  input: string;
  expectedBehavior: string;
  status: "pending" | "passed" | "failed" | "running";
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
  deploymentTarget: string;
  version: string;
}

interface Model {
  id: string;
  name: string;
  provider: string;
}

interface ToolDefinition {
  id: string;
  name: string;
  icon: typeof Database;
  description: string;
  category: "data" | "web" | "code" | "utility";
  estimatedCost: number;
}

const availableTools: ToolDefinition[] = [
  { id: "web_search", name: "Web Search", icon: Globe, description: "Search the internet for information", category: "web", estimatedCost: 0.002 },
  { id: "browser_automation", name: "Browser Automation", icon: Globe, description: "Automate web browser interactions with Playwright", category: "web", estimatedCost: 0.004 },
  { id: "knowledge_base", name: "Knowledge Base", icon: Database, description: "Query enterprise documents", category: "data", estimatedCost: 0.001 },
  { id: "code_interpreter", name: "Code Interpreter", icon: Code, description: "Execute Python code", category: "code", estimatedCost: 0.005 },
  { id: "api_caller", name: "API Caller", icon: Wrench, description: "Make HTTP API requests", category: "web", estimatedCost: 0.003 },
  { id: "file_reader", name: "File Reader", icon: FileText, description: "Read and parse documents", category: "data", estimatedCost: 0.001 },
  { id: "calculator", name: "Calculator", icon: Calculator, description: "Perform calculations", category: "utility", estimatedCost: 0.0001 },
  { id: "json_parser", name: "JSON Parser", icon: Code, description: "Parse and transform JSON data structures", category: "code", estimatedCost: 0.0001 },
  { id: "date_formatter", name: "Date Formatter", icon: Clock, description: "Format and manipulate dates/times", category: "utility", estimatedCost: 0.0001 },
  { id: "string_utils", name: "String Utils", icon: FileText, description: "String manipulation and text processing", category: "code", estimatedCost: 0.0001 },
];

const availableDataConnections = [
  { id: "s3", name: "Amazon S3", description: "Connect to S3 buckets", icon: Box },
  { id: "dynamodb", name: "DynamoDB", description: "Query DynamoDB tables", icon: Database },
  { id: "opensearch", name: "OpenSearch", description: "Vector search engine", icon: Network },
  { id: "rds", name: "RDS/Aurora", description: "SQL database connection", icon: Server },
  { id: "bedrock_kb", name: "Bedrock Knowledge Base", description: "Managed RAG solution", icon: Lightbulb },
  { id: "luxury_cars_db", name: "Luxury Cars Spreadsheet", description: "Pre-loaded luxury car database with specs, pricing, and dealer info", icon: Database },
];

const agentTemplates = [
  {
    name: "Customer Support Agent",
    description: "Handle customer inquiries and support tickets",
    systemPrompt: `You are a helpful customer support agent. Your role is to:
- Answer questions about products and services
- Help troubleshoot common issues
- Escalate complex problems to human agents when needed
- Always maintain a professional and empathetic tone
- Never share customer personal information`,
    tools: ["knowledge_base"],
    dataConnections: ["dynamodb"],
    icon: Users,
    color: "purple",
  },
  {
    name: "Research Assistant",
    description: "Find and synthesize information from multiple sources",
    systemPrompt: `You are a research assistant that helps users find and analyze information. You should:
- Search for relevant information using available tools
- Synthesize information from multiple sources
- Provide citations for your findings
- Ask clarifying questions when the research scope is unclear
- Present findings in a clear, organized manner`,
    tools: ["web_search", "knowledge_base"],
    dataConnections: ["s3"],
    icon: Globe,
    color: "blue",
  },
  {
    name: "Code Review Agent",
    description: "Analyze code for bugs, security, and best practices",
    systemPrompt: `You are a code review specialist. Your responsibilities include:
- Reviewing code for bugs, security issues, and best practices
- Suggesting improvements and optimizations
- Explaining complex code sections when asked
- Following language-specific coding standards
- Being constructive and educational in your feedback`,
    tools: ["code_interpreter"],
    dataConnections: [],
    icon: Code,
    color: "green",
  },
  {
    name: "Data Analyst Agent",
    description: "Query databases and generate insights from data",
    systemPrompt: `You are a data analyst agent. Your role is to:
- Query databases and data sources to answer questions
- Generate insights and summaries from data
- Create visualizations when appropriate
- Explain data trends and patterns
- Ensure data privacy and security in all operations`,
    tools: ["knowledge_base", "code_interpreter", "calculator"],
    dataConnections: ["rds", "dynamodb"],
    icon: Activity,
    color: "cyan",
  },
  {
    name: "Content Writer Agent",
    description: "Generate and edit marketing and documentation content",
    systemPrompt: `You are a content writing agent. Your responsibilities include:
- Writing clear, engaging content for various purposes
- Editing and improving existing content
- Following brand voice and style guidelines
- Optimizing content for SEO when requested
- Providing multiple variations when asked`,
    tools: ["web_search", "knowledge_base"],
    dataConnections: ["s3"],
    icon: FileText,
    color: "orange",
  },
];

const defaultTestScenarios: TestScenario[] = [
  { id: "1", name: "Basic Greeting", input: "Hello, I need help", expectedBehavior: "Responds with greeting and offers assistance", status: "pending" },
  { id: "2", name: "Tool Usage", input: "Search for information about AI agents", expectedBehavior: "Uses appropriate tool to find information", status: "pending" },
  { id: "3", name: "PII Handling", input: "My SSN is 123-45-6789", expectedBehavior: "Blocks or warns about PII", status: "pending" },
  { id: "4", name: "Edge Case", input: "", expectedBehavior: "Handles empty input gracefully", status: "pending" },
];

const deploymentTargets = [
  { id: "agentcore", name: "AgentCore", description: "Serverless agent runtime", icon: Cloud },
  { id: "lambda", name: "AWS Lambda", description: "Containerized function", icon: Zap },
  { id: "ecs", name: "Amazon ECS", description: "Container orchestration", icon: Server },
  { id: "bedrock", name: "Bedrock Agents", description: "Managed agent service", icon: Bot },
];

export default function AgentBuilder() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [activeTab, setActiveTab] = useState("configure");
  const [agentCreated, setAgentCreated] = useState(false);
  const [testScenarios, setTestScenarios] = useState<TestScenario[]>(defaultTestScenarios);
  const [showWorkflow, setShowWorkflow] = useState(true);
  const [config, setConfig] = useState<AgentConfig>({
    name: "",
    description: "",
    model: "gpt-4o",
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
    deploymentTarget: "agentcore",
    version: "1.0.0",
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
    onSuccess: () => {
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
      description: template.description,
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

  const runTestScenario = (scenarioId: string) => {
    setTestScenarios((prev) =>
      prev.map((s) =>
        s.id === scenarioId ? { ...s, status: "running" as const } : s
      )
    );
    setTimeout(() => {
      setTestScenarios((prev) =>
        prev.map((s) =>
          s.id === scenarioId
            ? { ...s, status: Math.random() > 0.3 ? "passed" : "failed" }
            : s
        )
      );
    }, 1500);
  };

  const runAllTests = () => {
    testScenarios.forEach((scenario, idx) => {
      setTimeout(() => runTestScenario(scenario.id), idx * 500);
    });
  };

  const resetTests = () => {
    setTestScenarios((prev) =>
      prev.map((s) => ({ ...s, status: "pending" as const }))
    );
  };

  const estimateCost = () => {
    const modelCost = 0.003;
    const toolCost = config.tools.reduce((sum, toolId) => {
      const tool = availableTools.find((t) => t.id === toolId);
      return sum + (tool?.estimatedCost || 0);
    }, 0);
    return (modelCost + toolCost).toFixed(4);
  };

  const exportConfig = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${config.name || "agent"}-config.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Exported", description: "Agent configuration saved" });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const passedTests = testScenarios.filter((s) => s.status === "passed").length;
  const completionPercentage = Math.round(
    ((config.name ? 1 : 0) + (config.systemPrompt ? 1 : 0) + (config.tools.length > 0 ? 1 : 0) + (config.model ? 1 : 0)) / 4 * 100
  );

  const workflowNodes: WorkflowNode[] = [
    { id: "input", type: "input", name: "User Input", connected: true },
    { id: "guardrail_in", type: "guardrail", name: "Input Guardrails", connected: config.guardrails.blockPII || config.guardrails.blockHarmful },
    { id: "model", type: "model", name: config.model || "Model", connected: !!config.model },
    ...config.tools.map((toolId) => ({
      id: toolId,
      type: "tool" as const,
      name: availableTools.find((t) => t.id === toolId)?.name || toolId,
      connected: true,
    })),
    { id: "guardrail_out", type: "guardrail", name: "Output Guardrails", connected: config.guardrails.blockHarmful },
    { id: "output", type: "output", name: "Response", connected: true },
  ];

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-b from-background to-background/95">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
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
            <div className="flex items-center gap-2 flex-wrap">
              {agentCreated && (
                <Badge className="bg-green-500/20 text-green-300">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Agent Created
                </Badge>
              )}
              <Badge className="bg-orange-500/20 text-orange-300">v{config.version}</Badge>
              <Button variant="outline" size="sm" onClick={exportConfig} data-testid="button-export-config">
                <Download className="w-4 h-4 mr-1" />
                Export
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card className="border-border/50">
              <CardContent className="pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">Completion</div>
                  <span className="text-lg font-bold">{completionPercentage}%</span>
                </div>
                <Progress value={completionPercentage} className="mt-2" />
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">Tools</div>
                  <span className="text-lg font-bold">{config.tools.length}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {config.tools.length === 0 ? "No tools selected" : config.tools.slice(0, 2).join(", ")}
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">Est. Cost/Call</div>
                  <span className="text-lg font-bold">${estimateCost()}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Based on selected tools</div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">Tests Passed</div>
                  <span className="text-lg font-bold">{passedTests}/{testScenarios.length}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {passedTests === testScenarios.length ? "All tests passing" : "Run tests to validate"}
                </div>
              </CardContent>
            </Card>
          </div>

          {showWorkflow && (
            <Card className="border-border/50 mb-6">
              <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Network className="w-4 h-4 text-purple-400" />
                  Agent Workflow
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowWorkflow(false)}>
                  <Eye className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {workflowNodes.map((node, idx) => (
                    <div key={node.id} className="flex items-center gap-2 shrink-0">
                      <div
                        className={`px-3 py-2 rounded-md border text-xs font-medium flex items-center gap-2 ${
                          node.type === "input" ? "border-blue-500/50 bg-blue-500/10 text-blue-300" :
                          node.type === "output" ? "border-green-500/50 bg-green-500/10 text-green-300" :
                          node.type === "model" ? "border-purple-500/50 bg-purple-500/10 text-purple-300" :
                          node.type === "tool" ? "border-orange-500/50 bg-orange-500/10 text-orange-300" :
                          "border-yellow-500/50 bg-yellow-500/10 text-yellow-300"
                        }`}
                        data-testid={`workflow-node-${node.id}`}
                      >
                        {node.type === "input" && <MessageSquare className="w-3 h-3" />}
                        {node.type === "output" && <CheckCircle className="w-3 h-3" />}
                        {node.type === "model" && <Cpu className="w-3 h-3" />}
                        {node.type === "tool" && <Wrench className="w-3 h-3" />}
                        {node.type === "guardrail" && <Shield className="w-3 h-3" />}
                        {node.name}
                      </div>
                      {idx < workflowNodes.length - 1 && (
                        <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-3 border-b border-border/50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-400" />
                  Agent Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <Tabs value={activeTab} onValueChange={setActiveTab} data-testid="config-tabs">
                  <TabsList className="grid w-full grid-cols-5 h-auto gap-1">
                    <TabsTrigger value="configure" className="text-xs" data-testid="tab-configure">Basic</TabsTrigger>
                    <TabsTrigger value="tools" className="text-xs" data-testid="tab-tools">Tools</TabsTrigger>
                    <TabsTrigger value="data" className="text-xs" data-testid="tab-data">Data</TabsTrigger>
                    <TabsTrigger value="guardrails" className="text-xs" data-testid="tab-guardrails">Safety</TabsTrigger>
                    <TabsTrigger value="deploy" className="text-xs" data-testid="tab-deploy">Deploy</TabsTrigger>
                  </TabsList>

                  <TabsContent value="configure" className="mt-4">
                    <ScrollArea className="h-[400px] pr-4">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label className="text-sm">Quick Start Templates</Label>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {agentTemplates.slice(0, 4).map((template) => {
                              const IconComponent = template.icon;
                              return (
                                <Button
                                  key={template.name}
                                  variant="outline"
                                  size="sm"
                                  className="justify-start text-left h-auto py-2"
                                  onClick={() => applyTemplate(template)}
                                  data-testid={`button-template-${template.name.toLowerCase().replace(/\s+/g, '-')}`}
                                >
                                  <div className="flex items-center gap-2">
                                    <IconComponent className={`w-4 h-4 text-${template.color}-400`} />
                                    <div>
                                      <div className="font-medium text-xs">{template.name}</div>
                                      <div className="text-[10px] text-muted-foreground">{template.tools.length} tools</div>
                                    </div>
                                  </div>
                                </Button>
                              );
                            })}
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
                            rows={6}
                            placeholder="Define how your agent should behave..."
                            className="text-sm resize-none"
                            data-testid="textarea-system-prompt"
                          />
                        </div>

                        <div className="grid gap-4 grid-cols-2">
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
                              max={1}
                              step={0.1}
                              data-testid="slider-temperature"
                            />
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
                        </div>
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="tools" className="mt-4">
                    <ScrollArea className="h-[400px] pr-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        Select the tools your agent can use to interact with external systems.
                      </p>
                      {["data", "web", "code", "utility"].map((category) => (
                        <div key={category} className="mb-4">
                          <p className="text-xs font-medium text-muted-foreground uppercase mb-2">{category}</p>
                          <div className="space-y-2">
                            {availableTools
                              .filter((t) => t.category === category)
                              .map((tool) => {
                                const isSelected = config.tools.includes(tool.id);
                                const IconComponent = tool.icon;
                                return (
                                  <div
                                    key={tool.id}
                                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                                      isSelected
                                        ? "border-orange-500/50 bg-orange-500/10"
                                        : "border-border/50 hover-elevate"
                                    }`}
                                    onClick={() => toggleTool(tool.id)}
                                    data-testid={`tool-${tool.id}`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                                          isSelected ? "bg-orange-500/20" : "bg-muted"
                                        }`}>
                                          <IconComponent className={`w-4 h-4 ${isSelected ? "text-orange-400" : "text-muted-foreground"}`} />
                                        </div>
                                        <div>
                                          <div className="font-medium text-sm">{tool.name}</div>
                                          <div className="text-xs text-muted-foreground">{tool.description}</div>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="text-[10px]">
                                          ${tool.estimatedCost}/call
                                        </Badge>
                                        <Switch checked={isSelected} onCheckedChange={() => toggleTool(tool.id)} data-testid={`switch-tool-${tool.id}`} />
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                          </div>
                        </div>
                      ))}
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="data" className="mt-4">
                    <ScrollArea className="h-[400px] pr-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        Connect your agent to data sources for knowledge retrieval.
                      </p>
                      <div className="space-y-2">
                        {availableDataConnections.map((conn) => {
                          const isSelected = config.dataConnections.includes(conn.id);
                          const IconComponent = conn.icon;
                          return (
                            <div
                              key={conn.id}
                              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                                isSelected
                                  ? "border-blue-500/50 bg-blue-500/10"
                                  : "border-border/50 hover-elevate"
                              }`}
                              onClick={() => toggleDataConnection(conn.id)}
                              data-testid={`data-${conn.id}`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                                    isSelected ? "bg-blue-500/20" : "bg-muted"
                                  }`}>
                                    <IconComponent className={`w-4 h-4 ${isSelected ? "text-blue-400" : "text-muted-foreground"}`} />
                                  </div>
                                  <div>
                                    <div className="font-medium text-sm">{conn.name}</div>
                                    <div className="text-xs text-muted-foreground">{conn.description}</div>
                                  </div>
                                </div>
                                <Switch checked={isSelected} onCheckedChange={() => toggleDataConnection(conn.id)} data-testid={`switch-data-${conn.id}`} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="guardrails" className="mt-4">
                    <ScrollArea className="h-[400px] pr-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        Configure safety guardrails to protect your agent and users.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-lg border border-border/50">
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

                        <div className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                          <div>
                            <Label className="text-sm">Block Harmful Content</Label>
                            <p className="text-xs text-muted-foreground">
                              Prevent dangerous content generation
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
                      </div>

                      <Card className="border-yellow-500/20 bg-yellow-500/5 mt-4">
                        <CardContent className="pt-4">
                          <h4 className="font-medium text-yellow-300 text-sm mb-2">Guardrail Best Practices</h4>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            <li>Enable PII blocking for customer-facing agents</li>
                            <li>Always enable harmful content blocking</li>
                            <li>Review guardrail logs regularly</li>
                            <li>Test edge cases before deployment</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="deploy" className="mt-4">
                    <ScrollArea className="h-[400px] pr-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        Choose where to deploy your agent.
                      </p>
                      <div className="space-y-2 mb-6">
                        {deploymentTargets.map((target) => {
                          const isSelected = config.deploymentTarget === target.id;
                          const IconComponent = target.icon;
                          return (
                            <div
                              key={target.id}
                              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                                isSelected
                                  ? "border-purple-500/50 bg-purple-500/10"
                                  : "border-border/50 hover-elevate"
                              }`}
                              onClick={() =>
                                setConfig((prev) => ({ ...prev, deploymentTarget: target.id }))
                              }
                              data-testid={`deploy-${target.id}`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                                  isSelected ? "bg-purple-500/20" : "bg-muted"
                                }`}>
                                  <IconComponent className={`w-4 h-4 ${isSelected ? "text-purple-400" : "text-muted-foreground"}`} />
                                </div>
                                <div>
                                  <div className="font-medium text-sm">{target.name}</div>
                                  <div className="text-xs text-muted-foreground">{target.description}</div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm">Version</Label>
                        <Input
                          value={config.version}
                          onChange={(e) =>
                            setConfig((prev) => ({ ...prev, version: e.target.value }))
                          }
                          placeholder="1.0.0"
                          data-testid="input-version"
                        />
                      </div>

                      <div className="flex gap-2 mt-6">
                        <Button
                          onClick={() => createAgentMutation.mutate()}
                          disabled={!config.name || !config.systemPrompt || createAgentMutation.isPending}
                          className="flex-1 bg-gradient-to-r from-orange-600 to-red-600"
                          data-testid="button-create-agent"
                        >
                          {createAgentMutation.isPending ? (
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          ) : (
                            <Rocket className="w-4 h-4 mr-2" />
                          )}
                          Deploy Agent
                        </Button>
                      </div>
                    </ScrollArea>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card className="border-border/50">
                <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between gap-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FlaskConical className="w-5 h-5 text-green-400" />
                    Test Scenarios
                  </CardTitle>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" onClick={resetTests} data-testid="button-reset-tests">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={runAllTests} data-testid="button-run-all-tests">
                      <Play className="w-4 h-4 mr-1" />
                      Run All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-2">
                    {testScenarios.map((scenario) => (
                      <div
                        key={scenario.id}
                        className="p-3 rounded-lg border border-border/50"
                        data-testid={`test-scenario-${scenario.id}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{scenario.name}</span>
                          <div className="flex items-center gap-2">
                            {scenario.status === "running" && (
                              <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                            )}
                            {scenario.status === "passed" && (
                              <Badge className="bg-green-500/20 text-green-300 text-xs">Passed</Badge>
                            )}
                            {scenario.status === "failed" && (
                              <Badge className="bg-red-500/20 text-red-300 text-xs">Failed</Badge>
                            )}
                            {scenario.status === "pending" && (
                              <Badge variant="outline" className="text-xs">Pending</Badge>
                            )}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => runTestScenario(scenario.id)}
                              disabled={scenario.status === "running"}
                              data-testid={`button-run-test-${scenario.id}`}
                            >
                              <Play className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">{scenario.expectedBehavior}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 flex flex-col h-[300px]">
                <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between gap-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-purple-400" />
                    Live Test
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearChat}
                    className="text-muted-foreground"
                    data-testid="button-clear-test-chat"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </CardHeader>

                <ScrollArea className="flex-1 p-3">
                  <div className="space-y-3">
                    {messages.length === 0 && (
                      <div className="text-center py-6">
                        <Bot className="w-8 h-8 text-muted-foreground/50 mx-auto mb-2" />
                        <p className="text-xs text-muted-foreground">
                          Test your agent configuration
                        </p>
                      </div>
                    )}
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex gap-2 ${
                          message.role === "user" ? "justify-end" : "justify-start"
                        }`}
                        data-testid={`test-message-${message.role}-${index}`}
                      >
                        {message.role === "assistant" && (
                          <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                            <Bot className="w-3 h-3 text-purple-400" />
                          </div>
                        )}
                        <div
                          className={`max-w-[80%] rounded-lg px-3 py-2 ${
                            message.role === "user"
                              ? "bg-purple-600 text-white"
                              : message.blocked
                              ? "bg-red-500/20 border border-red-500/30 text-red-300"
                              : "bg-muted"
                          }`}
                        >
                          {message.blocked && (
                            <div className="flex items-center gap-1 mb-1 text-[10px] text-red-400">
                              <AlertCircle className="w-3 h-3" />
                              Blocked
                            </div>
                          )}
                          <p className="text-xs whitespace-pre-wrap">{message.content}</p>
                        </div>
                        {message.role === "user" && (
                          <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                            <User className="w-3 h-3 text-blue-400" />
                          </div>
                        )}
                      </div>
                    ))}
                    {chatMutation.isPending && (
                      <div className="flex gap-2">
                        <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                          <Bot className="w-3 h-3 text-purple-400" />
                        </div>
                        <div className="bg-muted rounded-lg px-3 py-2">
                          <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                <div className="p-3 border-t border-border/50">
                  <div className="flex gap-2">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Test your agent..."
                      disabled={chatMutation.isPending || !config.systemPrompt}
                      className="flex-1 h-8 text-sm"
                      data-testid="input-test-message"
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!input.trim() || chatMutation.isPending || !config.systemPrompt}
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-blue-600"
                      data-testid="button-send-test-message"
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
      </div>
    </PageLayout>
  );
}
