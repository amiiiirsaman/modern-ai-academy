import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, FileText, Code, CheckCircle, Zap, Settings, 
  GitBranch, Cpu, Target, ArrowRight, Layers, Clock,
  DollarSign, Users, Terminal, Bot, Wrench
} from "lucide-react";
import { SiAmazon } from "react-icons/si";

export default function Kiro() {
  const specExample = {
    userPrompt: "Build a task management API with user authentication, CRUD operations for tasks, and team collaboration features",
    requirements: [
      "User authentication with JWT tokens",
      "CRUD operations for tasks (create, read, update, delete)",
      "Task assignment to team members",
      "Due date tracking and notifications",
      "Priority levels (low, medium, high, critical)",
      "Task status workflow (todo, in-progress, review, done)",
      "Team/project organization",
      "RESTful API design with OpenAPI documentation"
    ],
    designDoc: {
      architecture: "Node.js + Express + PostgreSQL",
      endpoints: [
        "POST /auth/register",
        "POST /auth/login",
        "GET/POST /tasks",
        "GET/PUT/DELETE /tasks/:id",
        "POST /tasks/:id/assign",
        "GET/POST /teams"
      ],
      dataModels: ["User", "Task", "Team", "Assignment"]
    },
    tasks: [
      { id: 1, name: "Set up project structure", status: "done" },
      { id: 2, name: "Configure database connection", status: "done" },
      { id: 3, name: "Implement User model & auth", status: "in-progress" },
      { id: 4, name: "Create Task CRUD endpoints", status: "pending" },
      { id: 5, name: "Add team collaboration", status: "pending" },
      { id: 6, name: "Write API documentation", status: "pending" }
    ]
  };

  return (
    <PageLayout>
      <div className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-900/40 via-amber-900/30 to-yellow-900/20 border border-orange-500/20 p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,146,60,0.15),transparent_50%)]" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                <SiAmazon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold" data-testid="text-page-title">Kiro IDE</h1>
                <p className="text-muted-foreground">Amazon's Spec-Driven Agentic AI IDE</p>
              </div>
              <Badge className="ml-auto bg-orange-500/20 text-orange-300 border-orange-500/30">
                Launched July 2025
              </Badge>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Kiro is Amazon's revolutionary AI-powered IDE that transforms how developers build software. 
              Unlike traditional code assistants, Kiro uses a spec-driven approach - turning natural language 
              into complete specifications before writing a single line of code.
            </p>
          </div>
        </div>

        {/* What Makes Kiro Different */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-orange-400" />
            What Makes Kiro Different
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-orange-500/20 bg-gradient-to-br from-orange-900/10 to-transparent">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-orange-400" />
                  Spec-Driven Development
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Describe what you want in natural language. Kiro generates detailed requirements, 
                  design documents, and task lists before any code is written.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-500/20 bg-gradient-to-br from-orange-900/10 to-transparent">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  Agent Hooks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Automated agents that trigger on file saves - auto-generating tests, 
                  documentation, and keeping everything in sync with your code.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-500/20 bg-gradient-to-br from-orange-900/10 to-transparent">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <GitBranch className="w-5 h-5 text-yellow-400" />
                  MCP Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Model Context Protocol support lets you connect external tools, APIs, 
                  databases, and services directly into your development workflow.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Interactive Spec-Driven Example */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-orange-400" />
            Spec-Driven Development in Action
          </h2>
          <Card className="border-orange-500/20">
            <CardContent className="p-6">
              <Tabs defaultValue="prompt" className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-6">
                  <TabsTrigger value="prompt" className="flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    1. Prompt
                  </TabsTrigger>
                  <TabsTrigger value="requirements" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    2. Requirements
                  </TabsTrigger>
                  <TabsTrigger value="design" className="flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    3. Design
                  </TabsTrigger>
                  <TabsTrigger value="tasks" className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    4. Tasks
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="prompt" className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-6 border border-border">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                        <Users className="w-4 h-4 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Your Natural Language Request:</p>
                        <p className="text-lg">{specExample.userPrompt}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center text-muted-foreground">
                    <ArrowRight className="w-6 h-6 animate-pulse text-orange-400" />
                    <span className="ml-2 text-sm">Kiro analyzes and generates specs...</span>
                  </div>
                </TabsContent>

                <TabsContent value="requirements" className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-6 border border-border">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-orange-400" />
                      Generated Requirements Document
                    </h3>
                    <div className="space-y-2">
                      {specExample.requirements.map((req, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                          <span className="text-sm">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="design" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-muted/50 rounded-lg p-6 border border-border">
                      <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Layers className="w-5 h-5 text-orange-400" />
                        Architecture
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">{specExample.designDoc.architecture}</p>
                      <h4 className="text-sm font-medium mb-2">Data Models:</h4>
                      <div className="flex flex-wrap gap-2">
                        {specExample.designDoc.dataModels.map((model) => (
                          <Badge key={model} variant="outline" className="bg-orange-500/10 border-orange-500/30">
                            {model}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-6 border border-border">
                      <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Code className="w-5 h-5 text-amber-400" />
                        API Endpoints
                      </h3>
                      <div className="space-y-2 font-mono text-sm">
                        {specExample.designDoc.endpoints.map((endpoint, i) => (
                          <div key={i} className="text-muted-foreground">{endpoint}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="tasks" className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-6 border border-border">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-orange-400" />
                      Generated Task List
                    </h3>
                    <div className="space-y-3">
                      {specExample.tasks.map((task) => (
                        <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-background/50">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            task.status === 'done' ? 'bg-green-500/20 text-green-400' :
                            task.status === 'in-progress' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-muted text-muted-foreground'
                          }`}>
                            {task.status === 'done' ? <CheckCircle className="w-4 h-4" /> :
                             task.status === 'in-progress' ? <Clock className="w-4 h-4" /> :
                             <span className="text-xs">{task.id}</span>}
                          </div>
                          <span className={task.status === 'done' ? 'line-through text-muted-foreground' : ''}>
                            {task.name}
                          </span>
                          <Badge className={`ml-auto ${
                            task.status === 'done' ? 'bg-green-500/20 text-green-300' :
                            task.status === 'in-progress' ? 'bg-orange-500/20 text-orange-300' :
                            'bg-muted text-muted-foreground'
                          }`}>
                            {task.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>

        {/* Key Features */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Settings className="w-6 h-6 text-orange-400" />
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bot className="w-5 h-5 text-orange-400" />
                  Steering Files
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Configure AI behavior per project with steering files. Define coding standards, 
                  preferred libraries, and project-specific rules that guide AI responses.
                </p>
                <div className="bg-muted/50 p-3 rounded-lg font-mono text-xs">
                  <div className="text-green-400"># .kiro/steering.yaml</div>
                  <div className="text-muted-foreground">language: typescript</div>
                  <div className="text-muted-foreground">framework: express</div>
                  <div className="text-muted-foreground">testing: jest</div>
                  <div className="text-muted-foreground">style: eslint-airbnb</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-amber-400" />
                  Agent Hooks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Automate repetitive tasks with event-driven hooks. Generate tests when code changes, 
                  update docs when APIs change, sync types across files.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span>On file save → Generate unit tests</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span>On API change → Update OpenAPI spec</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span>On commit → Run lint & format</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Comparison */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-orange-400" />
            Kiro vs Other AI IDEs
          </h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-semibold">Feature</th>
                      <th className="text-center p-4 font-semibold">GitHub Copilot</th>
                      <th className="text-center p-4 font-semibold">Cursor</th>
                      <th className="text-center p-4 font-semibold bg-orange-500/10">Kiro</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="p-4">Code Completion</td>
                      <td className="text-center p-4"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                      <td className="text-center p-4"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                      <td className="text-center p-4 bg-orange-500/10"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-4">Chat + Code Generation</td>
                      <td className="text-center p-4"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                      <td className="text-center p-4"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                      <td className="text-center p-4 bg-orange-500/10"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-4">Spec-Driven Development</td>
                      <td className="text-center p-4 text-muted-foreground">-</td>
                      <td className="text-center p-4 text-muted-foreground">-</td>
                      <td className="text-center p-4 bg-orange-500/10"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-4">Auto Requirements → Design → Code</td>
                      <td className="text-center p-4 text-muted-foreground">-</td>
                      <td className="text-center p-4 text-muted-foreground">-</td>
                      <td className="text-center p-4 bg-orange-500/10"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-4">Agent Hooks (Event-Driven)</td>
                      <td className="text-center p-4 text-muted-foreground">-</td>
                      <td className="text-center p-4 text-muted-foreground">-</td>
                      <td className="text-center p-4 bg-orange-500/10"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-4">MCP Protocol Support</td>
                      <td className="text-center p-4 text-muted-foreground">-</td>
                      <td className="text-center p-4"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                      <td className="text-center p-4 bg-orange-500/10"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                    </tr>
                    <tr>
                      <td className="p-4">Project Steering Files</td>
                      <td className="text-center p-4 text-muted-foreground">-</td>
                      <td className="text-center p-4"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                      <td className="text-center p-4 bg-orange-500/10"><CheckCircle className="w-5 h-5 text-green-400 mx-auto" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Pricing */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-orange-400" />
            Pricing Plans
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg">Free</CardTitle>
                <div className="text-3xl font-bold">$0</div>
                <p className="text-sm text-muted-foreground">per month</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    50 agentic interactions/month
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Basic spec generation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Community support
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-orange-500/30 bg-gradient-to-br from-orange-900/10 to-transparent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Pro</CardTitle>
                  <Badge className="bg-orange-500/20 text-orange-300">Popular</Badge>
                </div>
                <div className="text-3xl font-bold">$19</div>
                <p className="text-sm text-muted-foreground">per user/month</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    1,000 agentic interactions/month
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Full spec-driven workflow
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Agent hooks
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Priority support
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg">Pro+</CardTitle>
                <div className="text-3xl font-bold">$39</div>
                <p className="text-sm text-muted-foreground">per user/month</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    3,000 agentic interactions/month
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Everything in Pro
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Advanced MCP integrations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Enterprise support
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Models */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-orange-400" />
            Powered By
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Claude Sonnet 4.0</h3>
                    <p className="text-sm text-muted-foreground">Anthropic's latest for complex reasoning</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Claude Sonnet 3.7</h3>
                    <p className="text-sm text-muted-foreground">Fast & efficient for quick tasks</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        </div>
      </div>
    </PageLayout>
  );
}
