import PageLayout from "@/components/PageLayout";
import { NewBadge } from "@/components/NewBadge";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Globe, BarChart3, DollarSign, Users, Heart, Shield,
  UserPlus, Brain, Cpu, Atom, Building2, Scale,
  Award, Rocket, CheckCircle2, Sparkles, ArrowRight,
  Quote, ListOrdered, Lightbulb, BookOpen, Target, FileText, Bot, AlertTriangle
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

export default function ExecutiveBook5() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 5 of 5"
        title="Future Leadership & Integration"
        description="Chapters 61-75: Master the future of AI leadership, emerging technologies, societal impact, and executive integration across all competencies."
        gradientColors="from-cyan-500 to-blue-500"
      >
        <div className="mb-10">
          <Link href="/executive/book5/cases">
            <Button 
              size="lg" 
              className="h-auto w-full whitespace-normal py-4 text-base leading-snug sm:py-6 sm:text-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white gap-3" 
              data-testid="link-case-studies"
            >
              <Target className="w-6 h-6" />
              Start with Practical Application: Case Studies & Exercises
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Future Leadership Mastery"
            events={[
              { year: "Phase 1", title: "AI Delivery Team (Ch 61-68)", description: "Scarce roles, work-sample hiring, retention" },
              { year: "Phase 2", title: "Future Work (Ch 69-71)", description: "AI-human collaboration, emerging tech, quantum" },
              { year: "Phase 3", title: "Society (Ch 72-73)", description: "Societal impact, responsible AI" },
              { year: "Phase 4", title: "Integration (Ch 74-75)", description: "Institution and development checklist" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 5"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-cyan-400", "text-blue-400"]}
            items={[
              { label: "Future of Work", values: ["AI-Human Collaboration", "Ch 69"] },
              { label: "Gartner Trends", values: ["Emerging Technologies", "Ch 70, 71"] },
              { label: "UNESCO AI Ethics", values: ["Societal Impact", "Ch 72, 73"] },
              { label: "AI Talent", values: ["AI Delivery Team", "Ch 61-68"] },
              { label: "Executive Development", values: ["Legacy & Growth", "Ch 74, 75"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 5 Future Leadership Stack"
          layers={[
            { title: "Executive Integration", subtitle: "Chapters 74-75", color: "from-purple-500/20 to-purple-600/20", items: ["Institution", "Successors", "Staying Current"] },
            { title: "Societal Responsibility", subtitle: "Chapters 72-73", color: "from-red-500/20 to-red-600/20", items: ["AI Impact", "Responsible AI", "Long-Term Thinking"] },
            { title: "Future of AI", subtitle: "Chapters 69-71", color: "from-blue-500/20 to-blue-600/20", items: ["AI-Human Collab", "Emerging Tech", "Quantum AI"] },
            { title: "AI Delivery Team", subtitle: "Chapters 61-68", color: "from-cyan-500/20 to-cyan-600/20", items: ["Scarce Roles", "Work-Sample Hiring", "Retention"] },
          ]}
        />

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-cyan-500/50 text-cyan-400">
            Part VII: Chapters 61-68
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Building the AI Delivery Team</h2>
          <p className="text-muted-foreground">
            Hire, assess and keep the people who can ship and evaluate AI for health plans.
          </p>
        </div>

        <Card className="mb-8 border-cyan-500/20" id="chapter-61" data-testid="chapter-61">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                <UserPlus className="w-5 h-5 text-cyan-400" />
              </div>
              <Badge variant="outline" className="border-cyan-500/30">Chapters 61-68</Badge>
              <NewBadge kind="updated" />
            </div>
            <CardTitle className="text-xl">Building the AI Delivery Team</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-cyan-400 mb-2">Scarce roles</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• GenAI engineers who can ship and evaluate in regulated settings, not only prototype</li>
                  <li>• Domain labelers (claims, coding, clinical review, payment integrity) who build golden sets</li>
                  <li>• Agent operations: monitoring, cost, incident response</li>
                  <li>• AI governance and model risk: inventory, approvals, regulator questions</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-cyan-400 mb-2">Hiring</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Work sample over whiteboard: give a small extraction task with real-looking (synthetic) documents</li>
                  <li>• Score how they prove it works: golden set, baseline, error analysis</li>
                  <li>• Test PHI judgment: BAA scope, minimum necessary, what never goes to a model</li>
                  <li>• Benchmark pay for AI roles against current market data, not general engineering bands</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-cyan-400 mb-2">Retention and growth</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Interesting problems and reusable accelerators people can put their name on</li>
                  <li>• A technical career track that does not require managing people</li>
                  <li>• Stay interviews with the people you cannot lose</li>
                  <li>• Runbooks, post-mortems and decision logs so knowledge outlives any one person</li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Interview questions for AI talent: Book 4, Chapter 47. Operating model and roles: /executive/tech/operations.
            </p>
          </CardContent>
        </Card>

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-blue-500/50 text-blue-400">
            Part VIII: Chapters 69-75
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Future of AI Leadership</h2>
          <p className="text-muted-foreground">
            Prepare for emerging technologies, societal impact, and build lasting executive legacy.
          </p>
        </div>

        <Card className="mb-8 border-blue-500/20" id="chapter-69" data-testid="chapter-69">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-indigo-500/20">
                <Brain className="w-5 h-5 text-blue-400" />
              </div>
              <Badge variant="outline" className="border-blue-500/30">Chapter 69</Badge>
            </div>
            <CardTitle className="text-xl">Future of Work & AI-Human Collaboration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              AI is fundamentally reshaping how work is performed, what skills are valued, and how 
              humans and machines collaborate. Leaders must prepare organizations for this transformation.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-69-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-69-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">69.1</Badge>
                    <span>The Evolving Nature of Work</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Automation</h4>
                      <p className="text-sm text-muted-foreground">
                        Replacing human tasks entirely: robotic process automation, 
                        autonomous decision-making, self-service systems.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Augmentation</h4>
                      <p className="text-sm text-muted-foreground">
                        Enhancing human capabilities: intelligent tools, decision support, 
                        productivity amplification.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-blue-500/20 bg-blue-500/5">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <ListOrdered className="w-4 h-4 text-blue-400" />
                      Skills Evolution
                    </h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-sm font-medium text-red-400 mb-2">Declining Skills</p>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                          <li>Routine cognitive tasks</li>
                          <li>Data entry and processing</li>
                          <li>Basic pattern recognition</li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-400 mb-2">Rising Skills</p>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                          <li>Creative and strategic thinking</li>
                          <li>Emotional intelligence</li>
                          <li>AI collaboration and oversight</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-blue-400">Executive Tips: AI-Human Collaboration</h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Augment first:</strong> Start with AI tools that enhance human work before automating roles entirely</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Reskilling budget:</strong> Fund workforce transition from AI savings as an explicit line in the business case</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Human-in-the-loop:</strong> Design AI systems where humans make final decisions for high-stakes outputs</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Change management:</strong> most stalled AI programs stall on adoption, not technology; the business owns adoption</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mb-8">
          <Card className="border-indigo-500/20" id="chapter-70" data-testid="chapter-70">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Cpu className="w-5 h-5 text-indigo-400" />
                <Badge variant="outline" className="border-indigo-500/30">Ch 70</Badge>
              </div>
              <CardTitle className="text-lg">Emerging AI Technologies <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">The Dec 2026 developments that change what a health plan client can automate or where it can run models.</p>
              <div className="grid gap-x-8 gap-y-4 md:grid-cols-2 xl:grid-cols-3">
                <div className="space-y-1">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Multimodal:</strong> Claude Opus 5.5 / Fable 5.2 and GPT-6.2 take text and images and return text; Gemini 4 also takes audio and video. Voice runs on dedicated real-time models (GPT-Realtime-2.1, Gemini 4 Live, Nova 2 Sonic).</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• For payer documents (faxes, attachments, scanned records), test one multimodal model against OCR + LLM on your golden set and choose on accuracy and cost per page.</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Computer use and browser agents:</strong> agents that operate screens and web portals, not just APIs</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Models passed the OSWorld human baseline (about 72%) in early 2026; Claude in Chrome went GA in August 2026; Amazon Bedrock AgentCore includes a managed Browser tool</p>
                    <p>• Payer angle: provider portals, state Medicaid sites and legacy screens with no API. Pilot read-only lookups first; keep writes behind human approval</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Open-weight models:</strong> run inside the client's VPC or data center</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Gemma 4 (April 2026, Apache 2.0), Qwen4-35B-A3B (December 2026), OpenAI gpt-oss-120b and gpt-oss-20b</p>
                    <p>• Fit for high-volume, narrow tasks (classification, extraction) where PHI must stay in place; the client then owns patching, evaluation and serving cost</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Claude on-premises:</strong> AWS AI Factories, announced 2026-12-02</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Claude inference through Bedrock in the customer's own data center; AWS deploys and operates the hardware</p>
                    <p>• General availability and HIPAA eligibility: to confirm. Treat as a proof of concept for workloads that cannot leave a facility, not a commitment</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Watch only:</strong> AI4Science (AlphaFold DB holds over 200M predicted structures), robotics and neuromorphic chips have little near-term bearing on payer operations.</span>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20">
                <p className="text-xs text-muted-foreground"><strong>Test:</strong> track a technology when it changes a client decision or cost within two years; otherwise watch, do not invest.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chapter 70.5 - Strategic Implications of Agentic AI */}
        <Card className="mb-8 border-orange-500/20" id="chapter-70-5" data-testid="chapter-70-5">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20">
                <Bot className="w-5 h-5 text-orange-400" />
              </div>
              <Badge variant="outline" className="border-orange-500/30">Chapter 70.5</Badge>
            </div>
            <CardTitle className="text-xl">Strategic Implications of Agentic AI</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Use an agent only where the path depends on the case; otherwise use a fixed workflow, and measure task completion on your own cases.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-1" className="border-orange-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Quote className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Section 1: From Generative AI to Agentic AI</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Generative AI produces content on request. Agentic AI pursues a goal across steps: it plans, calls tools and acts on the results. It improves over time only if you build memory and evaluation loops around it. <NewBadge kind="updated" />
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>The Capability Shift</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Generative AI:</strong> Produces an answer, draft or extraction when asked. A person starts each task and checks the output. <NewBadge className="ml-1" kind="updated" /></p>
                        <p>• <strong>Agentic AI:</strong> Pursues a goal across steps: plans, calls tools (search, APIs, databases), checks results and continues. Current building blocks: Claude Agent SDK and Claude Managed Agents, OpenAI Agents SDK on the Responses API, Amazon Bedrock AgentCore, Microsoft Agent Framework, Google ADK 2.0.</p>
                        <p>• <strong>Key difference:</strong> Generative AI answers "What should I write?" Agentic AI answers "What should I do?"; then does it.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Agent Architecture Basics (Dec 2026) <NewBadge kind="updated" /></span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Reasoning:</strong> built into current flagship models and steered by an effort setting (adaptive thinking); no separate planning framework to build</p>
                        <p>• <strong>Tool use:</strong> calls APIs, claims and eligibility systems, search and code, through least-privilege tool permissions</p>
                        <p>• <strong>Memory:</strong> managed agent memory with access control, for example AgentCore Memory with Cedar-governed, tenant-partitioned access, so one client's or member's data never reaches another's session</p>
                        <p>• <strong>Evaluation loop:</strong> score outputs against a golden set and review failures; this, not the agent itself, is what makes it improve</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Current State (Dec 2026) <NewBadge kind="updated" /></span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Reliability:</strong> step errors compound (95% per step over 10 steps is about 60% end to end); measure task completion on your own golden set</p>
                        <p>• <strong>Best use cases:</strong> Research, data analysis, code generation, scheduling, document processing</p>
                        <p>• <strong>Not ready for:</strong> High-stakes autonomous decisions, customer-facing without guardrails, regulatory compliance</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-2" className="border-orange-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <ListOrdered className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Section 2: Agentic Business Models</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Agents don't just improve existing processes; they enable entirely new business models based on autonomous execution at scale.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Automated Consulting & Professional Services</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Market analysis agents:</strong> Continuous competitive intelligence, real-time market sizing, automated SWOT updates</p>
                        <p>• <strong>Document review agents:</strong> contract and policy review that drafts findings with citations for a consultant to verify; the saving depends on the review rate you can safely reach</p>
                        <p>• <strong>Disruption risk:</strong> Entry-level consulting roles (research, slide creation) automated first. Senior judgment remains valuable.</p>
                        <p>• <strong>New model:</strong> "Consulting-as-a-Service" with continuous monitoring vs. project-based engagements</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Health Plan Operations <NewBadge /></span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Prior authorization intake:</strong> agents assemble the request from the CMS-0057-F Prior Authorization API (due 2027-01-01 for MA, Medicaid, CHIP and QHP issuers) and attachments, check completeness, match coverage criteria and route the case with cited evidence.</p>
                        <p>• <strong>Claims pend resolution:</strong> agents gather the missing information (eligibility, contract terms, coding edits), propose a resolution and queue it for an examiner.</p>
                        <p>• <strong>Payment integrity review:</strong> agents pull records and contract terms for flagged claims and draft the audit finding; the auditor decides.</p>
                        <p>• <strong>Guardrail:</strong> an agent may approve where policy allows, but any adverse determination (denial, reduction, recoupment) goes to a qualified human reviewer. Congress is watching AI denials (H.R. 6361, introduced 2025-12-02).</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Autonomous Customer Operations</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Member and provider service agents:</strong> Benefits, eligibility and claim-status questions answered from plan documents with citations; hand off to a person on disputes <NewBadge kind="updated" /></p>
                        <p>• <strong>Provider data agents:</strong> Roster intake, directory validation and outreach to fix mismatches</p>
                        <p>• <strong>Limits:</strong> No agent issues an adverse determination; it prepares the case for a clinician or reviewer</p>
                        <p>• <strong>Metric shift:</strong> From "cost per agent" to "cost per resolution", measured against a pre-launch baseline</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-3" className="border-orange-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Section 3: Managing a Hybrid Workforce (Humans + AI Agents)</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Agents change who does the work, not who is accountable. Every agent has a named human owner, a scope of permitted actions and an escalation path.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>New Organizational Structures</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Agent-Human pods:</strong> Small teams where humans set goals, agents execute, humans review. Set the ratio from measured review load, not a fixed rule.</p>
                        <p>• <strong>Agent operations team:</strong> New function responsible for agent deployment, monitoring, and improvement. Like DevOps but for AI agents.</p>
                        <p>• <strong>Prompt engineers → Agent architects:</strong> Role evolution from crafting prompts to designing agent systems and workflows.</p>
                        <p>• <strong>Escalation hierarchies:</strong> Clear pathways from agent → human → senior human for edge cases and failures.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>New Performance Metrics</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Agent productivity:</strong> Tasks completed/hour, success rate, cost per task, improvement velocity</p>
                        <p>• <strong>Human productivity:</strong> Shift from "tasks completed" to "agent effectiveness managed"; how well do you leverage agents?</p>
                        <p>• <strong>Hybrid team metrics:</strong> Time-to-resolution, quality scores, customer satisfaction; not individual attribution</p>
                        <p>• <strong>Warning:</strong> Old metrics create perverse incentives. Don't measure humans on tasks agents should do.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>New Leadership Skills Required</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Agent fluency:</strong> Understanding agent capabilities, limitations, and appropriate use cases</p>
                        <p>• <strong>Orchestration thinking:</strong> Designing workflows that combine human judgment with agent execution</p>
                        <p>• <strong>Failure management:</strong> Agents fail differently than humans. Building resilient systems, not just resilient teams.</p>
                        <p>• <strong>Ethics navigation:</strong> When should an agent decide? When must a human? No playbook exists; judgment is essential.</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-4" className="border-orange-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Section 4: The New Risk Landscape</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Autonomous systems introduce risks that don't exist with traditional software or even generative AI. These require new frameworks and constant vigilance.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Emergent Behavior Risks</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Goal misalignment:</strong> Agent optimizes for metric, not intent. "Maximize engagement" → agent creates addictive content.</p>
                        <p>• <strong>Unexpected strategies:</strong> Agents find paths humans did not anticipate, including ones that bypass the intent of a rule.</p>
                        <p>• <strong>Interaction effects:</strong> Multiple agents interacting can create emergent behaviors no single agent would exhibit.</p>
                        <p>• <strong>Mitigation:</strong> Extensive testing, sandbox environments, kill switches, human checkpoints for high-stakes actions.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Cascading Failure Risks</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Single point of failure:</strong> All agents using same LLM? One model failure = total system failure.</p>
                        <p>• <strong>Error propagation:</strong> Agent A's mistake feeds Agent B's input. Errors compound faster than humans can catch.</p>
                        <p>• <strong>Speed amplification:</strong> Agents execute faster than humans can monitor. A bug at 3 AM processes 10,000 transactions before anyone notices.</p>
                        <p>• <strong>Mitigation:</strong> Circuit breakers, anomaly detection, rate limiting, multi-model redundancy, mandatory human review thresholds.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Accountability Gaps</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Legal liability:</strong> Who's responsible when an agent makes a harmful decision? Developer? Deployer? Operator? Unclear in most jurisdictions.</p>
                        <p>• <strong>Audit trails:</strong> Agent reasoning is often opaque. "Why did you do that?" may not have a clear answer.</p>
                        <p>• <strong>Insurance gaps:</strong> review professional liability and cyber policies for AI exclusions before an agent takes actions on client systems. <NewBadge className="ml-1" kind="updated" /></p>
                        <p>• <strong>Mitigation:</strong> Comprehensive logging, explainability requirements, clear human accountability chains, conservative deployment scope.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Security & Adversarial Risks</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Goal hijack:</strong> Indirect prompt injection through documents, emails, faxes and tickets the agent reads. Ranked first (ASI01) in the OWASP Top 10 for Agentic Applications (2026), with tool misuse (ASI02) next. Model hardening alone does not solve it. <NewBadge className="ml-1" kind="updated" /></p>
                        <p>• <strong>Data poisoning:</strong> Corrupted training or memory data leads to compromised agent decisions</p>
                        <p>• <strong>Agent impersonation:</strong> Attackers creating fake agents that appear legitimate to users or other agents</p>
                        <p>• <strong>Mitigation:</strong> least-privilege tools; policy enforced outside the model (Amazon Bedrock AgentCore Policy, written in Cedar); human approval for high-risk actions; sandboxed execution.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>2026 Controls: Identity and Audit <NewBadge /></span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Agent identity:</strong> each agent gets its own identity, so access reviews can answer "which agent did this": Microsoft Entra Agent ID, Amazon Bedrock AgentCore Identity (and AWS IAM for agents, in preview), Google Agent Identity on Gemini Enterprise Agent Platform.</p>
                        <p>• <strong>Traces for audit:</strong> OpenTelemetry GenAI semantic conventions record each model call and tool call (agent and tool spans). Widely emitted, though the conventions are still in Development status.</p>
                        <p>• <strong>Tool protocol:</strong> MCP tool annotations are hints, not enforcement; enforce permissions in the policy layer.</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="p-4 rounded-lg bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-orange-400">Executive Action Items: Agentic AI Readiness</h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Identify 3-5 pilot use cases:</strong> Start with low-stakes, high-volume tasks where agent failure is recoverable</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Establish agent governance:</strong> Define approval processes, monitoring requirements, and kill-switch protocols before deployment</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Redesign roles proactively:</strong> Don't wait for displacement; start transitioning employees to agent-augmented roles now</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Build the AgentOps function:</strong> Hire or develop the team that will deploy, monitor, and improve your agent workforce</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card className="border-purple-500/20" id="chapter-71" data-testid="chapter-71">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Atom className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 71</Badge>
              </div>
              <CardTitle className="text-lg">Quantum Computing & AI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">What quantum computing means for AI and for cryptography, as of Dec 2026.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>QML:</strong> Quantum kernels, variational circuits for ML speedups</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Potential exponential speedups for specific problem classes</p>
                    <p>• As of Dec 2026, no production quantum advantage for enterprise ML has been demonstrated; treat claims as research</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Optimization:</strong> QAOA, annealing for NP-hard problems</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Portfolio optimization, logistics routing, drug molecule simulation</p>
                    <p>• D-Wave annealing: vendor reports production pilots for narrow optimization use cases (to confirm)</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Hybrid:</strong> Classical preprocessing + quantum core + classical post</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Near-term practical approach: use quantum for specific subroutines</p>
                    <p>• Cloud quantum: IBM, Google, IonQ, Amazon Braket; experiment today</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Security:</strong> Post-quantum cryptography migration is the part to act on <NewBadge className="ml-1" kind="updated" /></span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• "Harvest now, decrypt later"; adversaries storing encrypted data</p>
                    <p>• NIST finalized FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) in August 2024; inventory cryptography protecting long-lived PHI and plan the migration</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-muted-foreground"><strong>Leader action:</strong> ask the client's security team for its post-quantum migration plan; do not fund quantum ML.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-rose-500/20" id="chapter-72" data-testid="chapter-72">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-5 h-5 text-rose-400" />
                <Badge variant="outline" className="border-rose-500/30">Ch 72</Badge>
              </div>
              <CardTitle className="text-lg">AI and Societal Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">The workforce, fraud and regulatory effects a health plan client will ask about.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <span><strong>Jobs:</strong> Goldman Sachs (March 2023) estimated generative AI could expose the equivalent of 300M full-time jobs globally to automation; reskilling is critical</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Roles current in 2026: AI evaluation and golden-set labeling leads, agent operations, AI governance and model risk</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <span><strong>Synthetic media:</strong> deepfakes and fabricated documents <NewBadge className="ml-1" kind="updated" /></span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Payer angle: deepfake voices and synthetic documents in member and provider identity checks; require provenance and call-back verification</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <span><strong>Governance:</strong> EU AI Act dates, US state laws, NIST AI RMF <NewBadge className="ml-1" kind="updated" /></span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• EU AI Act: GPAI enforcement and Article 50 transparency from 2026-08-02; Annex III high-risk from 2027-12-02 and Annex I from 2028-08-02 (Digital Omnibus, Reg. (EU) 2026/1744). High-risk systems need a risk management system, documentation, logging, human oversight and a conformity assessment</p>
                    <p>• Annex III point 5(c), risk assessment and pricing in life and health insurance, is the category closest to health plan clients</p>
                    <p>• US: EO 14110 (Oct 2023) was rescinded on 2025-01-20. No federal statute preempts state law; EO 14365 drives DOJ litigation against state AI laws. Colorado SB 26-189 takes effect 2027-01-01; California SB 53 in force since 2026-01-01; Texas TRAIGA in effect</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-rose-500/10 border border-rose-500/20">
                <p className="text-xs text-muted-foreground"><strong>Leader action:</strong> map each client AI use to the EU AI Act and state-law categories above before it reaches members.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8 border-green-500/20" id="chapter-73" data-testid="chapter-73">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                <Scale className="w-5 h-5 text-green-400" />
              </div>
              <Badge variant="outline" className="border-green-500/30">Chapter 73</Badge>
            </div>
            <CardTitle className="text-xl">Responsible AI & Long-Term Stewardship</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Responsible AI on a payer engagement is a short list of controls you can show an auditor, not a values statement.
            </p>

            <div className="p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-400">Responsible AI Checklist <NewBadge /></h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Model inventory:</strong> every AI system in use, with owner, model and version, data touched and risk tier; review it quarterly</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Red-teaming:</strong> test each system before launch and after any model change for prompt injection, bias across member populations and failure modes</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Human on adverse determinations:</strong> a licensed clinician or qualified reviewer makes every denial or adverse coverage decision; the model drafts, it does not decide</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Kill switches:</strong> a documented, tested way to stop each system and fall back to the manual process</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Incident reporting:</strong> report AI incidents to the client and to your governance committee under the contract terms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8 border-amber-500/20" id="chapter-74" data-testid="chapter-74">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-yellow-500/20">
                <Award className="w-5 h-5 text-amber-400" />
              </div>
              <Badge variant="outline" className="border-amber-500/30">Chapters 74-75</Badge>
              <NewBadge kind="updated" />
            </div>
            <CardTitle className="text-xl">Institution and Continuous Development: Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 md:grid-cols-2" id="chapter-75" data-testid="chapter-75">
              {[
                ["Institution test", "Would the AI practice keep shipping without you? If not, document the platform, the evals and the decision rights."],
                ["Successors", "Name two or three people who could run the practice, and give them real scope now."],
                ["Write it down", "A one-page AI point of view and delivery standard that new hires read in week one."],
                ["Stay current", "A weekly hour on vendor release notes, retirement calendars and regulator dockets."],
                ["Stay hands-on", "Build or run one small AI project a year so your technical judgment stays real."],
                ["Feedback", "An annual 360 from peers, reports and client sponsors."],
              ].map(([t, d]) => (
                <div key={t} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground"><strong>{t}:</strong> {d}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-r from-cyan-500/5 to-blue-500/5">
          <div className="flex items-start gap-4">
            <Quote className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
            <div>
              <blockquote className="text-lg text-muted-foreground italic mb-3">
                "The journey to AI executive leadership mastery is continuous. The 75 chapters across 
                5 books provide a comprehensive foundation; but true mastery comes from application, 
                reflection, and ongoing development."
              </blockquote>
              <p className="text-sm text-cyan-400">Congratulations on completing the AI Executive Leadership Mastery series!</p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-6 rounded-lg border border-purple-500/20 bg-gradient-to-r from-purple-500/5 to-pink-500/5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-semibold text-lg">Explore More</h3>
              <p className="text-muted-foreground">
                Review framework comparisons and continue your learning journey
              </p>
            </div>
            <a href="/executive/frameworks" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors" data-testid="link-frameworks">
              View Executive Frameworks
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
