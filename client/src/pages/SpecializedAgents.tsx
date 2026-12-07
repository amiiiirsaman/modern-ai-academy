import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Code, Mic, Globe, Shield, Clock, CheckCircle, AlertTriangle, Target } from "lucide-react";

const codeAgentPatterns = [
  {
    name: "Direct Execution",
    description: "Simple calculations, data loading, basic transformations: single-step problems",
    useCase: "Clear solutions that don't need iteration"
  },
  {
    name: "Iterative Refinement",
    description: "Run code, observe results, fix errors, iterate until complete",
    useCase: "Cap the attempts; stop and escalate to a person at the limit"
  },
  {
    name: "Code Review",
    description: "Agent reviews and suggests improvements: idioms, performance, readability",
    useCase: "Code quality improvement and optimization"
  },
  {
    name: "Test-Driven Development",
    description: "Write tests first, then code to pass tests, validate continuously",
    useCase: "Critical functionality, public APIs, anything a reviewer must trust"
  },
  {
    name: "Spec-Driven Development",
    description: "Requirements, design and a task list are written and reviewed before code (Kiro specs; plan modes in other agents)",
    useCase: "Client work that needs requirement-to-code traceability"
  }
];

const codingAgents = [
  { name: "Claude Code", note: "Terminal-first agent; also the Claude Agent SDK for embedding the same loop in your own app." },
  { name: "OpenAI Codex", note: "Cloud and local coding agent on the GPT-6 family." },
  { name: "GitHub Copilot", note: "Agent mode and cloud agent inside GitHub; now with MAI Code 2." },
  { name: "Google Antigravity", note: "Agent-first IDE from Google." },
  { name: "Kiro", note: "AWS spec-driven IDE and CLI; HIPAA eligible (excludes Kiro Web)." },
];

const sandboxOptions = [
  {
    name: "MicroVMs and gVisor",
    pros: ["Separate kernel boundary (Firecracker) or user-space kernel (gVisor)", "Fast startup"],
    cons: ["You operate it", "Image and network policy to maintain"],
    useCase: "Untrusted or model-written code you host yourself"
  },
  {
    name: "Managed Sandboxes",
    pros: ["Isolation operated for you", "Built into agent platforms"],
    cons: ["Check HIPAA eligibility per service", "Vendor-specific limits"],
    useCase: "AgentCore Code Interpreter, OpenAI Agents SDK native sandboxing (since Apr 2026), Claude Managed Agents sandboxes"
  },
  {
    name: "Hardened Containers",
    pros: ["Familiar tooling", "Low overhead"],
    cons: ["Share the host kernel: not a boundary for untrusted code on their own"],
    useCase: "Trusted or reviewed code, with seccomp, no root, read-only filesystem and no network egress"
  },
  {
    name: "Language-Level",
    pros: ["Fastest", "Simple"],
    cons: ["Weakest isolation; import restrictions are not a security boundary"],
    useCase: "Trusted code in development only"
  }
];

export default function SpecializedAgents() {
  return (
    <PageLayout>
      <ContentPage
        title="Specialized Agent Types"
        subtitle="Coding agents, computer and browser use agents, and voice agents: when to use each, how they are built in 2026, and the main risk to control."
        badge="Chapter 16"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced" },
          { label: "Specialized Agents", href: "/advanced/specialized-agents" },
        ]}
      >
        <TLDRBox points={[
          "Coding agents are the lead commercial use of agents in 2026 (Claude Code, OpenAI Codex, GitHub Copilot, Google Antigravity, Kiro). Main risk: unreviewed code",
          "Computer and browser use passed the OSWorld human baseline (about 72%) in early 2026. Main risk: prompt injection from web pages",
          "Voice: choose speech-to-speech for natural, low-latency calls or a cascaded STT, LLM and TTS pipeline for control and audit",
          "Run model-written code in microVMs or managed sandboxes; plain containers are not a boundary for untrusted code",
          "No vendor productivity figure transfers to your process: measure against your own baseline"
        ]} />

        <Tabs defaultValue="code" className="mb-12">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="code" data-testid="tab-code-agents">
              <Code className="w-4 h-4 mr-2" />
              Coding Agents
            </TabsTrigger>
            <TabsTrigger value="computer" data-testid="tab-computer-use">
              <Globe className="w-4 h-4 mr-2" />
              Computer Use
            </TabsTrigger>
            <TabsTrigger value="voice" data-testid="tab-voice-agents">
              <Mic className="w-4 h-4 mr-2" />
              Voice Agents
            </TabsTrigger>
          </TabsList>

          <TabsContent value="code" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Code className="w-6 h-6 text-cyan-400" />
                Coding and Code-Execution Agents <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                Code agents write code, run it, read the results, fix errors and repeat. Two kinds matter: software
                coding agents that change a codebase, and analysis agents that write throwaway code to answer a question.
                Vendor launches now headline agentic coding benchmarks (Terminal-Bench, FrontierCode) rather than SWE-bench Verified, which is saturated.
              </p>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 mb-6">
                {codingAgents.map((a) => (
                  <Card key={a.name} className="border-border/50" data-testid={`card-coding-agent-${a.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-4">
                      <h4 className="font-semibold text-sm mb-1">{a.name}</h4>
                      <p className="text-xs text-muted-foreground">{a.note}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-cyan-500/20 bg-cyan-500/5">
                  <CardHeader className="pb-2"><CardTitle className="text-base">When to use</CardTitle></CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Feature work, tests, migrations and refactors with a test suite to check against; analytics where the
                    agent writes SQL or Python and a person reviews the result.
                  </CardContent>
                </Card>
                <Card className="border-red-500/20 bg-red-500/5">
                  <CardHeader className="pb-2"><CardTitle className="text-base">Main risk: unreviewed code</CardTitle></CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Require pull-request review and passing CI for every agent change, keep production credentials out of the
                    agent&apos;s environment, pin dependencies (agents can suggest packages that do not exist), and log every command it runs.
                  </CardContent>
                </Card>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4">Code Agent Patterns</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {codeAgentPatterns.map((pattern, idx) => (
                  <Card key={pattern.name} className="border-border/50" data-testid={`card-pattern-${idx}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Badge variant="outline">{idx + 1}</Badge>
                        {pattern.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">{pattern.description}</p>
                      <p className="text-xs text-cyan-400">{pattern.useCase}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Shield className="w-5 h-5 text-red-400" />
                Sandboxing Options, Strongest First <NewBadge kind="updated" />
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {sandboxOptions.map((option) => (
                  <Card key={option.name} className="border-border/50" data-testid={`card-sandbox-${option.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{option.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {option.pros.map((pro) => (
                            <Badge key={pro} variant="outline" className="text-green-400 border-green-500/30">
                              <CheckCircle className="w-3 h-3 mr-1" />{pro}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {option.cons.map((con) => (
                            <Badge key={con} variant="outline" className="text-orange-400 border-orange-500/30">
                              <AlertTriangle className="w-3 h-3 mr-1" />{con}
                            </Badge>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">Best for: {option.useCase}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                For Payer Clients <NewBadge />
              </h3>
              <Card className="border-emerald-500/30 bg-emerald-500/5">
                <CardContent className="pt-6 text-sm text-muted-foreground space-y-2">
                  <p>
                    Analysts run claims and payment-integrity analytics through a code agent inside a sandbox that has read access
                    to a governed claims dataset and no PHI egress: no internet, no external package installs at run time, outputs
                    written back only to the governed store.
                  </p>
                  <p>
                    Measure impact against your baseline: analyst hours per study, rework found in review, and time from question to answer.
                  </p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="computer" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Globe className="w-6 h-6 text-blue-400" />
                Computer and Browser Use Agents <NewBadge />
              </h2>
              <p className="text-muted-foreground mb-6">
                These agents see a screen and operate a browser or desktop with clicks and keystrokes. They became practical in 2026:
                agents passed the OSWorld human baseline (about 72%) early in the year, Claude in Chrome went GA in August 2026, and
                Claude Opus 5.5 reports 81.8% on OSWorld 2.1 (vendor-reported). On AWS the options are AgentCore Browser and Nova Act
                (HIPAA eligible).
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-blue-500/20 bg-blue-500/5">
                  <CardHeader className="pb-2"><CardTitle className="text-base">When to use</CardTitle></CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Only where no API exists: legacy web portals and back-office screens. Prefer an API or MCP server whenever
                    one exists; screen automation is slower, costlier and breaks when the page changes.
                  </CardContent>
                </Card>
                <Card className="border-red-500/20 bg-red-500/5">
                  <CardHeader className="pb-2"><CardTitle className="text-base">Main risk: prompt injection from web pages</CardTitle></CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Any page the agent reads can carry instructions. Run it in an isolated managed browser, allowlist domains,
                    give it its own low-privilege login, and require human approval before any submit, payment or message.
                  </CardContent>
                </Card>
              </div>
              <Card className="border-emerald-500/30 bg-emerald-500/5 mt-4">
                <CardContent className="pt-6 text-sm text-muted-foreground">
                  <strong className="text-foreground">For payer clients:</strong> read-only checks on provider or state portals that have no
                  API (eligibility, credentialing status, document retrieval), with results written to a case for a person to act on.
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="voice" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Mic className="w-6 h-6 text-purple-400" />
                Voice Agents <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                Every major lab now ships dedicated real-time speech models: GPT-Realtime-2.1, Gemini 4 Live, Nova 2 Sonic and
                MAI Realtime 1. The first design decision is the architecture.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-purple-500/20 bg-purple-500/5">
                  <CardHeader className="pb-2"><CardTitle className="text-base">Speech-to-speech</CardTitle></CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>One real-time model listens and speaks. Lowest latency, natural turn-taking and interruption handling.</p>
                    <p>Tradeoffs: less control over each step, guardrails act on audio or a side transcript, model choice limited to speech models, audit needs a separate transcript.</p>
                  </CardContent>
                </Card>
                <Card className="border-purple-500/20 bg-purple-500/5">
                  <CardHeader className="pb-2"><CardTitle className="text-base">Cascaded STT, LLM and TTS</CardTitle></CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>Speech-to-text, then any LLM with tools, then text-to-speech. Text exists at every step for logging, redaction and policy checks, and each component can be chosen for HIPAA eligibility.</p>
                    <p>Tradeoffs: more latency and more integration work; needs streaming at each stage to feel natural.</p>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Clock className="w-5 h-5 text-orange-400" />
                Latency <NewBadge kind="updated" />
              </h3>
              <Card className="border-orange-500/20 bg-orange-500/5">
                <CardContent className="pt-6 text-sm text-muted-foreground space-y-2">
                  <p>
                    <strong className="text-foreground">Design goal (not a standard):</strong> first audio back in under one second after the caller stops speaking.
                    Tune it with recordings from real callers.
                  </p>
                  <p>
                    Levers: stream speech recognition and synthesis, start speaking before the full answer is ready, use a small-tier
                    model for the conversational turn and hand slow lookups to a tool with a short filler phrase.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                For Payer Clients <NewBadge />
              </h3>
              <Card className="border-emerald-500/30 bg-emerald-500/5">
                <CardContent className="pt-6 text-sm text-muted-foreground space-y-2">
                  <p>
                    <strong className="text-foreground">Use cases:</strong> member services and provider-line calls for claim status,
                    prior-auth status, ID cards and benefit questions, built on Amazon Connect Health (HIPAA eligible).
                  </p>
                  <p>
                    <strong className="text-foreground">Controls:</strong> verify identity before disclosing PHI; disclose that the caller is
                    speaking with AI; follow state call-recording consent rules (some states require consent from all parties); hand off to a
                    person on request or on any complaint, grievance or appeal.
                  </p>
                  <p>
                    <strong className="text-foreground">Measure</strong> against your baseline: containment without a callback, transfer rate, handle time and complaint rate.
                  </p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
