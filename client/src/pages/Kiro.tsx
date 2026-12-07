import { NewBadge } from "@/components/NewBadge";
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
                GA Nov 2025; HIPAA eligible (excludes Kiro Web)
              </Badge>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Kiro is AWS's spec-driven agentic IDE and CLI: it turns a request into requirements, a design
              and a task list before writing code.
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
                  Event-driven agent actions (file create, save or delete, prompt submit, before or
                  after a tool call or spec task) that generate tests, update docs or block risky tool calls.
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
                  Steering Files <NewBadge kind="updated" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Markdown files in <code>.kiro/steering/</code> (workspace) or <code>~/.kiro/steering/</code> (global)
                  that hold standards, stack choices and rules. Optional YAML front matter sets the inclusion
                  mode: always, fileMatch, manual or auto. Kiro also reads <code>AGENTS.md</code>.
                </p>
                <div className="bg-muted/50 p-3 rounded-lg font-mono text-xs">
                  <div className="text-green-400"># .kiro/steering/tech.md</div>
                  <div className="text-muted-foreground">---</div>
                  <div className="text-muted-foreground">inclusion: always</div>
                  <div className="text-muted-foreground">---</div>
                  <div className="text-muted-foreground">## Stack</div>
                  <div className="text-muted-foreground">- TypeScript, Express, PostgreSQL; tests in Jest</div>
                  <div className="text-muted-foreground">## Rules</div>
                  <div className="text-muted-foreground">- Never log member identifiers or PHI</div>
                  <div className="text-muted-foreground">- Every endpoint needs an OpenAPI entry and a test</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-amber-400" />
                  Agent Hooks <NewBadge kind="updated" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Hooks fire on documented events (kiro.dev/docs/hooks/types): file create, save and delete,
                  prompt submit, agent stop, pre and post tool use, and pre and post spec task. There is no
                  git commit trigger.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span>File Save (src/**/*.ts) → generate or update unit tests</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span>Post Task Execution → update the OpenAPI spec and README</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span>Pre Tool Use (shell) → block commands outside an allowlist</span>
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
            Kiro vs Other AI IDEs <NewBadge kind="updated" />
          </h2>
          <Card>
            <CardContent className="p-6 space-y-3 text-sm text-muted-foreground">
              <p>
                All major AI IDEs now run agents: Claude Code, OpenAI Codex, GitHub Copilot (with MAI Code 2),
                Google Antigravity and Cursor all support MCP, project instruction files and multi-step agentic work.
                Feature checklists no longer separate them.
              </p>
              <p>
                Kiro&apos;s difference is spec-driven work: requirements (in EARS notation), a design and a task list
                are written and reviewed before code, and stay in the repo. That leaves an audit trail from requirement
                to code. Choose Claude Code or Codex when the team wants a terminal-first agent from a model vendor;
                choose Kiro when traceability and AWS billing and compliance matter more.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Status */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-orange-400" />
            Status, Dec 2026 <NewBadge />
          </h2>
          <Card className="border-orange-500/20">
            <CardContent className="p-6">
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                <li><strong>GA</strong> since Nov 2025 (IDE and Kiro CLI); iOS app released 2026-06-17.</li>
                <li><strong>HIPAA eligible</strong> on the AWS list (updated 2026-11-16), excluding Kiro Web.</li>
                <li><strong>Shared Kiro Crew</strong> (re:Invent 2026): a team agent workspace with shared memory, skills and schedules. Moves Kiro from a personal IDE to a team agent platform.</li>
                <li><strong>Enterprise billing</strong> runs through AWS (kiro.dev/docs/enterprise/billing), so it can sit under an existing AWS agreement.</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Leader and payer angle */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-orange-400" />
            For Leaders: Payer Clients and Governance <NewBadge />
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Compliance and audit</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                HIPAA eligibility excludes Kiro Web; keep PHI work in the IDE or CLI under a BAA. Spec files give
                requirement-to-code traceability that a health plan&apos;s auditors can follow.
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Governance question</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Decide which repos and which client data the agent may touch, which MCP servers are allowed, and when
                autopilot is allowed versus step-by-step approval. Default: supervised mode on client repos.
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Measure impact</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Compare against a baseline team: cycle time, escaped defects and reviewer time per change.
                Do not rely on vendor productivity claims.
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Pricing */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-orange-400" />
            Pricing <NewBadge kind="updated" />
          </h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-3 font-semibold">Plan</th>
                      <th className="text-left p-3 font-semibold">Price per month</th>
                      <th className="text-left p-3 font-semibold">Credits per month</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-b border-border"><td className="p-3">Free</td><td className="p-3">$0</td><td className="p-3">50</td></tr>
                    <tr className="border-b border-border"><td className="p-3">Pro</td><td className="p-3">$20</td><td className="p-3">1,000</td></tr>
                    <tr className="border-b border-border"><td className="p-3">Pro+</td><td className="p-3">$40</td><td className="p-3">2,000</td></tr>
                    <tr className="border-b border-border"><td className="p-3">Pro Max</td><td className="p-3">$100</td><td className="p-3">5,000</td></tr>
                    <tr className="border-b border-border"><td className="p-3">Power</td><td className="p-3">$200</td><td className="p-3">10,000</td></tr>
                    <tr><td className="p-3">Teams</td><td className="p-3">$20 per seat</td><td className="p-3">500 pooled per seat</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground p-3 border-t border-border">
                Extra credits $0.04 each. As of Dec 2026 (kiro.dev/pricing, accessed 2026-12-06); verify on kiro.dev before quoting.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Models */}
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-orange-400" />
            Powered By <NewBadge kind="updated" />
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Anthropic Claude (frontier tier)</h3>
                    <p className="text-sm text-muted-foreground">Complex reasoning and agentic coding; see the Kiro docs for the current model list</p>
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
                    <h3 className="font-semibold">Anthropic Claude (fast tier)</h3>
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
