import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FeatureList from "@/components/FeatureList";
import { 
  Briefcase, Code, Building2, Shield, Users, Target, ArrowRight, 
  ChevronRight, Brain, Database, Wrench, Cpu, Lock, Cloud,
  BookOpen, Lightbulb, GraduationCap
} from "lucide-react";
import { Link } from "wouter";
import TLDRBox from "@/components/TLDRBox";

export default function LearningPaths() {
  return (
    <PageLayout>
      <ContentPage
        title="Learning Paths & Skill Tracks"
        subtitle="Choose your role-based journey and discover the skills you'll build along the way."
        badge="Your Learning Guide"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/paths" },
          { label: "Learning Paths & Skill Tracks", href: "/platform/paths" },
        ]}
      >
        <TLDRBox points={[
          "Learning Paths = role-based journeys (Architect, Engineer, Product, Ops)",
          "Skill Tracks = capability buckets you become good at (Design, RAG, Tools, Models, Security, Platform)",
          "Pick a Learning Path first, then use Skill Tracks to go deeper or customize",
          "Revisit as your role evolves; many professionals eventually span two paths"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-purple-400" />
            How to Use This Page
          </h2>
          <p className="text-muted-foreground mb-6">
            This page answers two questions:
          </p>
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-purple-500/30">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  "Which path should I follow?"
                </h3>
                <p className="text-sm text-muted-foreground">
                  <strong>Learning Paths</strong> are role-based journeys with curated sequences of Academy sections.
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-400" />
                  "What skills will I build?"
                </h3>
                <p className="text-sm text-muted-foreground">
                  <strong>Skill Tracks</strong> are capability buckets to deepen or broaden your expertise.
                </p>
              </CardContent>
            </Card>
          </div>
          <Card className="border-border/50 bg-muted/30">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground text-center">
                <strong className="text-foreground">Pick a Learning Path first</strong>, then use the Skill Tracks to go deeper or customize your journey.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-purple-400" />
            Learning Paths (Role-Based Journeys)
          </h2>
          <p className="text-muted-foreground mb-6">
            Each path is a curated sequence of Academy sections and labs designed around a specific role, similar to emerging agentic AI certifications and career roadmaps.
          </p>

          <Tabs defaultValue="architect" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto gap-1 mb-6">
              <TabsTrigger value="architect" className="text-xs md:text-sm" data-testid="tab-architect">Architect & Tech Lead</TabsTrigger>
              <TabsTrigger value="engineer" className="text-xs md:text-sm" data-testid="tab-engineer">Agentic AI Engineer</TabsTrigger>
              <TabsTrigger value="product" className="text-xs md:text-sm" data-testid="tab-product">Product & Business</TabsTrigger>
              <TabsTrigger value="ops" className="text-xs md:text-sm" data-testid="tab-ops">Ops, Risk & Compliance</TabsTrigger>
            </TabsList>

            <TabsContent value="architect">
              <Card className="border-purple-500/30">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <CardTitle>1. Architect & Tech Lead Path</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">For solution architects, principal engineers, and platform leads designing end-to-end agentic systems.</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-medium mb-3">You will learn to:</h4>
                  <FeatureList features={[
                    "Define an agentic AI roadmap and choose high-impact use cases",
                    "Design multi-agent architectures, RAG and memory systems, and integration patterns",
                    "Govern security, compliance, and cost across fleets of agents"
                  ]} />

                  <h4 className="font-medium mt-6 mb-3">Suggested Sequence:</h4>
                  <div className="space-y-4">
                    <div>
                      <Badge className="bg-purple-500/20 text-purple-300 mb-2">Strategy & Vision</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/platform/vision" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Vision & Roadmap</Link>
                        <Link href="/platform/capabilities" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Capability Overview</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-purple-500/20 text-purple-300 mb-2">Core Architectures</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/architecture/single-agent" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Single-Agent Design</Link>
                        <Link href="/architecture/multi-agent" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Multi-Agent Systems</Link>
                        <Link href="/architecture/foundation" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Reference Architecture</Link>
                        <Link href="/architecture/gateways" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Gateway Patterns</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-purple-500/20 text-purple-300 mb-2">Knowledge & Data</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/advanced/memory" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Memory Systems</Link>
                        <Link href="/advanced/rag" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> RAG</Link>
                        <Link href="/advanced/knowledge-graphs" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Knowledge Graphs & KBs</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-purple-500/20 text-purple-300 mb-2">Production & Governance</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/implementation/security" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Security & Guardrails</Link>
                        <Link href="/implementation/evaluation" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Testing & Evaluation</Link>
                        <Link href="/implementation/platforms" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Enterprise Deployment</Link>
                        <Link href="/implementation/best-practices" className="text-sm text-muted-foreground hover:text-purple-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Best Practices & Future Trends</Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="engineer">
              <Card className="border-blue-500/30">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Code className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle>2. Agentic AI Engineer Path</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">For software engineers, ML engineers, and "agent developers" who build and ship agents.</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-medium mb-3">You will learn to:</h4>
                  <FeatureList features={[
                    "Build agents using runtimes, SDKs, and orchestration frameworks",
                    "Integrate tools and APIs, design prompts, and implement RAG pipelines",
                    "Monitor, debug, and iterate on agents in staging and production"
                  ]} />

                  <h4 className="font-medium mt-6 mb-3">Suggested Sequence:</h4>
                  <div className="space-y-4">
                    <div>
                      <Badge className="bg-blue-500/20 text-blue-300 mb-2">Foundations</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/services/agentcore" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Agent Runtime</Link>
                        <Link href="/services/strands" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Agent SDK</Link>
                        <Link href="/services/tools" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Tools</Link>
                        <Link href="/advanced/planning" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Planning & Reasoning</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-blue-500/20 text-blue-300 mb-2">Knowledge & Retrieval</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/advanced/rag" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> RAG</Link>
                        <Link href="/advanced/memory" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Knowledge & Memory</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-blue-500/20 text-blue-300 mb-2">Hands-on Development</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/development/playground" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Agent Playground (experimentation)</Link>
                        <Link href="/development/builder" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Agent Builder (guided builds)</Link>
                        <Link href="/development/kiro" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Kiro IDE (full-code builds)</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-blue-500/20 text-blue-300 mb-2">Ops & Reliability</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/implementation/evaluation" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Testing & Evaluation</Link>
                        <Link href="/implementation/security" className="text-sm text-muted-foreground hover:text-blue-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Security & Guardrails</Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="product">
              <Card className="border-green-500/30">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <CardTitle>3. Product & Business Leader Path</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">For product managers, business leaders, and domain experts shaping where and how agents are used.</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-medium mb-3">You will learn to:</h4>
                  <FeatureList features={[
                    "Identify high-ROI agentic use cases and prioritize pilots",
                    "Understand trade-offs between assistants, workflows, and autonomous agents",
                    "Collaborate effectively with architects and engineers on requirements and guardrails"
                  ]} />

                  <h4 className="font-medium mt-6 mb-3">Suggested Sequence:</h4>
                  <div className="space-y-4">
                    <div>
                      <Badge className="bg-green-500/20 text-green-300 mb-2">Strategy & Outcomes</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/platform/vision" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Vision & Roadmap</Link>
                        <Link href="/platform/capabilities" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Capability Overview</Link>
                        <Link href="/implementation/use-cases" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Industry Use Cases</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-green-500/20 text-green-300 mb-2">Agent Concepts (No-Code View)</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/architecture/single-agent" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Single-/Multi-Agent Design (conceptual)</Link>
                        <Link href="/advanced/planning" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Planning & Reasoning (high level)</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-green-500/20 text-green-300 mb-2">Delivery & Governance</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/implementation/getting-started" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Getting Started (implementation models)</Link>
                        <Link href="/implementation/best-practices" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Best Practices</Link>
                        <Link href="/implementation/security" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Security & Guardrails (risk and policy view)</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-green-500/20 text-green-300 mb-2">Measurement & Scaling</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/implementation/evaluation" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Testing & Evaluation (business KPIs + quality)</Link>
                        <Link href="/implementation/platforms" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Enterprise Deployment (operating model)</Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ops">
              <Card className="border-orange-500/30">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                      <CardTitle>4. Operations, Risk & Compliance Path</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">For SREs, platform ops, security, and risk/compliance teams.</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-medium mb-3">You will learn to:</h4>
                  <FeatureList features={[
                    "Operate agents safely at scale with strong observability and guardrails",
                    "Evaluate and harden agents against failures, abuse, and drift",
                    "Embed policies, audit, and compliance into agent behavior"
                  ]} />

                  <h4 className="font-medium mt-6 mb-3">Suggested Sequence:</h4>
                  <div className="space-y-4">
                    <div>
                      <Badge className="bg-orange-500/20 text-orange-300 mb-2">Agent Foundations for Ops</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/services/agentcore" className="text-sm text-muted-foreground hover:text-orange-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Core Agent Concepts (runtime, tools, memory)</Link>
                        <Link href="/architecture/multi-agent" className="text-sm text-muted-foreground hover:text-orange-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Multi-Agent Systems (supervisors, evaluators)</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-orange-500/20 text-orange-300 mb-2">Risk & Guardrails</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/implementation/security" className="text-sm text-muted-foreground hover:text-orange-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Security & Guardrails</Link>
                        <Link href="/advanced/protocols" className="text-sm text-muted-foreground hover:text-orange-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Policy & Governance patterns</Link>
                        <Link href="/implementation/evaluation" className="text-sm text-muted-foreground hover:text-orange-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Testing & Evaluation (stress, red-teaming)</Link>
                      </div>
                    </div>
                    <div>
                      <Badge className="bg-orange-500/20 text-orange-300 mb-2">Operations & Observability</Badge>
                      <div className="ml-4 space-y-1">
                        <Link href="/implementation/platforms" className="text-sm text-muted-foreground hover:text-orange-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Enterprise Deployment</Link>
                        <Link href="/implementation/best-practices" className="text-sm text-muted-foreground hover:text-orange-400 flex items-center gap-1"><ChevronRight className="w-3 h-3" /> Logging, tracing, and evaluation suites</Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-blue-400" />
            Skill Tracks (What You Become Good At)
          </h2>
          <p className="text-muted-foreground mb-6">
            Skill Tracks are capability clusters you can use to deepen or broaden skills, similar to how external programs describe agentic AI competencies.
          </p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Track A: Agent Design & Reasoning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3"><strong>Focus:</strong> Designing how agents think, plan, and cooperate.</p>
                <h5 className="text-xs font-medium text-foreground mb-2">Key Skills:</h5>
                <ul className="text-xs text-muted-foreground space-y-1 mb-3">
                  <li>Agent mental models (goals, policies, roles)</li>
                  <li>Single- vs multi-agent patterns (planner, worker, evaluator)</li>
                  <li>Task decomposition, tool selection, and self-reflection loops</li>
                </ul>
                <h5 className="text-xs font-medium text-foreground mb-2">Core Resources:</h5>
                <div className="space-y-1">
                  <Link href="/architecture/single-agent" className="text-xs text-purple-400 hover:underline block">Single-Agent Design</Link>
                  <Link href="/architecture/multi-agent" className="text-xs text-purple-400 hover:underline block">Multi-Agent Systems</Link>
                  <Link href="/advanced/planning" className="text-xs text-purple-400 hover:underline block">Planning & Reasoning</Link>
                  <Link href="/advanced/specialized-agents" className="text-xs text-purple-400 hover:underline block">Specialized Agents</Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-400" />
                  Track B: Knowledge, RAG & Memory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3"><strong>Focus:</strong> Grounding agents in your data and context.</p>
                <h5 className="text-xs font-medium text-foreground mb-2">Key Skills:</h5>
                <ul className="text-xs text-muted-foreground space-y-1 mb-3">
                  <li>Document and knowledge modeling, chunking, and indexing</li>
                  <li>RAG architectures (naive, advanced, agentic, graph, corrective, modular)</li>
                  <li>Short- and long-term memory patterns for agents</li>
                </ul>
                <h5 className="text-xs font-medium text-foreground mb-2">Core Resources:</h5>
                <div className="space-y-1">
                  <Link href="/advanced/rag" className="text-xs text-blue-400 hover:underline block">RAG</Link>
                  <Link href="/advanced/memory" className="text-xs text-blue-400 hover:underline block">Memory Systems</Link>
                  <Link href="/advanced/knowledge-graphs" className="text-xs text-blue-400 hover:underline block">Knowledge Graphs & KBs</Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-green-400" />
                  Track C: Tools, Integration & Orchestration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3"><strong>Focus:</strong> Connecting agents to real systems and orchestrating workflows.</p>
                <h5 className="text-xs font-medium text-foreground mb-2">Key Skills:</h5>
                <ul className="text-xs text-muted-foreground space-y-1 mb-3">
                  <li>Designing and implementing tools/APIs for agents</li>
                  <li>Orchestration frameworks and meta-orchestration</li>
                  <li>Error handling, retries, and idempotent workflows</li>
                </ul>
                <h5 className="text-xs font-medium text-foreground mb-2">Core Resources:</h5>
                <div className="space-y-1">
                  <Link href="/services/agentcore" className="text-xs text-green-400 hover:underline block">Agent Runtime</Link>
                  <Link href="/services/strands" className="text-xs text-green-400 hover:underline block">Agent SDK</Link>
                  <Link href="/services/tools" className="text-xs text-green-400 hover:underline block">Tools</Link>
                  <Link href="/services/frameworks" className="text-xs text-green-400 hover:underline block">Orchestration Frameworks</Link>
                  <Link href="/architecture/gateways" className="text-xs text-green-400 hover:underline block">Gateway Patterns</Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-orange-400" />
                  Track D: Models, Prompts & Customization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3"><strong>Focus:</strong> Getting the most from foundation models in an agentic context.</p>
                <h5 className="text-xs font-medium text-foreground mb-2">Key Skills:</h5>
                <ul className="text-xs text-muted-foreground space-y-1 mb-3">
                  <li>Prompt design for planning, tool use, RAG, and safety</li>
                  <li>Model selection (text vs multimodal, small vs large)</li>
                  <li>Fine-tuning, adapters, and domain adaptation</li>
                </ul>
                <h5 className="text-xs font-medium text-foreground mb-2">Core Resources:</h5>
                <div className="space-y-1">
                  <Link href="/services/bedrock" className="text-xs text-orange-400 hover:underline block">Model Platforms</Link>
                  <Link href="/services/nova" className="text-xs text-orange-400 hover:underline block">Multimodal Models</Link>
                  <Link href="/advanced/customization" className="text-xs text-orange-400 hover:underline block">Model Customization</Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lock className="w-5 h-5 text-red-400" />
                  Track E: Production, Security & Governance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3"><strong>Focus:</strong> Turning prototypes into safe, governed, and observable systems.</p>
                <h5 className="text-xs font-medium text-foreground mb-2">Key Skills:</h5>
                <ul className="text-xs text-muted-foreground space-y-1 mb-3">
                  <li>Threat modeling, prompt-injection defenses, and data protection</li>
                  <li>Policy enforcement, audit trails, and approvals</li>
                  <li>Evaluation, monitoring, and incident response for agents</li>
                </ul>
                <h5 className="text-xs font-medium text-foreground mb-2">Core Resources:</h5>
                <div className="space-y-1">
                  <Link href="/implementation/security" className="text-xs text-red-400 hover:underline block">Security & Guardrails</Link>
                  <Link href="/implementation/evaluation" className="text-xs text-red-400 hover:underline block">Testing & Evaluation</Link>
                  <Link href="/implementation/platforms" className="text-xs text-red-400 hover:underline block">Enterprise Deployment</Link>
                  <Link href="/implementation/best-practices" className="text-xs text-red-400 hover:underline block">Best Practices & Future Trends</Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-cyan-400" />
                  Track F: Platform & Multi-Cloud Engineering
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3"><strong>Focus:</strong> Building reusable, cloud-agnostic agent platforms.</p>
                <h5 className="text-xs font-medium text-foreground mb-2">Key Skills:</h5>
                <ul className="text-xs text-muted-foreground space-y-1 mb-3">
                  <li>Designing shared agent runtimes, patterns, and services</li>
                  <li>Multi-cloud abstractions and portability across AWS, Azure, GCP</li>
                  <li>Cost, performance, and reliability engineering for fleets of agents</li>
                </ul>
                <h5 className="text-xs font-medium text-foreground mb-2">Core Resources:</h5>
                <div className="space-y-1">
                  <Link href="/architecture/foundation" className="text-xs text-cyan-400 hover:underline block">Reference Architecture</Link>
                  <Link href="/architecture/gateways" className="text-xs text-cyan-400 hover:underline block">Gateway Patterns</Link>
                  <Link href="/platform/portfolio" className="text-xs text-cyan-400 hover:underline block">Technology Stacks (AWS / Azure / GCP)</Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-purple-400" />
            How to Combine Paths and Tracks
          </h2>
          
          <div className="space-y-4">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-sm flex-shrink-0">1</div>
                  <div>
                    <h4 className="font-medium">Pick one Learning Path based on your role</h4>
                    <p className="text-sm text-muted-foreground">Architect, Engineer, Product, or Ops - choose the one that matches your primary responsibilities.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm flex-shrink-0">2</div>
                  <div>
                    <h4 className="font-medium">For each major step, identify 1-2 Skill Tracks to deepen</h4>
                    <p className="text-sm text-muted-foreground">Use Skill Tracks to go deeper on specific competencies that matter most for your work.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold text-sm flex-shrink-0">3</div>
                  <div>
                    <h4 className="font-medium">Revisit as your role evolves</h4>
                    <p className="text-sm text-muted-foreground">Many professionals eventually span two paths (e.g., Architect + Ops) as agentic AI matures in their organization.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
            <CardContent className="pt-6">
              <p className="text-muted-foreground text-center">
                This integrated view keeps <strong className="text-foreground">Learning Paths as the navigation</strong> and <strong className="text-foreground">Skill Tracks as the competency model</strong>, giving learners clarity on both <em>where to go</em> and <em>what they will become good at</em>.
              </p>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
