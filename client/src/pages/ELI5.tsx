import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import NewBadge from "@/components/NewBadge";
import {
  Calculator, Brain, Bot, ArrowRight, Target, Zap,
  FileText, Building, TrendingUp, Users, Scale,
  CheckCircle, XCircle, Clock, DollarSign, Shield
} from "lucide-react";

const evolutionData = [
  {
    era: "Traditional ML",
    years: "Mature and proven",
    icon: Calculator,
    color: "blue",
    analogy: "A very fast actuary that does one job",
    whatItDoes: "Learns patterns from historical, structured data to score or predict one outcome",
    examples: [
      "Score claims for overpayment or fraud, waste and abuse (FWA) risk",
      "Predict which claims will be denied or appealed",
      "Flag outlier billing patterns in a provider network",
      "Forecast member risk and utilization"
    ],
    strengths: [
      "Accurate and cheap on structured claims data",
      "Millisecond scoring at full claim volume",
      "Explainable and auditable for regulators"
    ],
    limitations: [
      "One model per task, trained on labeled history",
      "Drifts as coding, policy and contracts change",
      "Cannot read charts, contracts or policy text"
    ],
    businessValue: "Still the right tool for high-volume scoring; do not replace what works"
  },
  {
    era: "Generative AI",
    years: "Mainstream",
    icon: Brain,
    color: "purple",
    analogy: "A fast analyst who has read everything but needs a reviewer",
    whatItDoes: "Reads and writes unstructured content: medical records, contracts, policies, letters, code",
    examples: [
      "Summarize medical records for a clinical reviewer",
      "Extract terms from provider contracts and payment policies",
      "Draft appeal and correspondence letters for review",
      "Answer staff questions over the policy library, with citations (RAG)"
    ],
    strengths: [
      "Unlocks the unstructured text payers hold",
      "One model covers many tasks, no training to start",
      "Prompt and retrieval fixes are cheaper than retraining"
    ],
    limitations: [
      "Can state wrong facts confidently; needs citations and review",
      "Needs evaluation sets to prove quality, case by case",
      "Higher cost and latency per call than ML scoring"
    ],
    businessValue: "Cuts reading and drafting time in review, appeals and policy work"
  },
  {
    era: "Agentic AI",
    years: "Early production",
    icon: Bot,
    color: "green",
    analogy: "A new hire who follows a playbook, uses your systems, and escalates",
    whatItDoes: "Uses a model plus tools to plan and carry out multi-step work across systems, within set permissions",
    examples: [
      "Assemble a prior authorization packet and match it to policy criteria for a nurse to decide",
      "Investigate a flagged claim: pull history, contract and policy, write findings",
      "Reconcile provider directory data against source records",
      "Check a policy change against affected claims edits"
    ],
    strengths: [
      "Handles cases where the path varies, not just fixed scripts",
      "Connects to systems through tools (MCP is the standard)",
      "Can run long tasks and hand off to a human at set points"
    ],
    limitations: [
      "Errors compound across steps; needs step-level evals",
      "Prompt injection through documents is the top risk",
      "Needs agent identity, least-privilege access and audit logs"
    ],
    businessValue: "Moves whole case workups, not just single steps, with a human making the call"
  }
];

const comparisonMatrix = [
  { dimension: "Unit of work", ml: "One score or prediction", genai: "One response or document", agentic: "A multi-step case" },
  { dimension: "Human role", ml: "Acts on scores", genai: "Reviews each output", agentic: "Sets limits, approves key actions" },
  { dimension: "Data it uses", ml: "Structured history", genai: "Unstructured text and images", agentic: "Both, plus live systems" },
  { dimension: "Memory", ml: "None", genai: "What is in the prompt (up to about 1M tokens)", agentic: "Managed memory you control and audit" },
  { dimension: "Actions", ml: "Returns a score", genai: "Returns text", agentic: "Reads and writes to systems via tools" },
  { dimension: "How it improves", ml: "Retrain on new labels", genai: "Better prompts, retrieval, evals", agentic: "Better tools, guardrails, evals; it does not learn on its own" },
  { dimension: "Main failure mode", ml: "Drift and bias", genai: "Confident wrong answers", agentic: "Compounding errors and misuse of tools" },
];

const businessCases = [
  {
    scenario: "Rank claims for prepayment review",
    solution: "Traditional ML",
    reason: "High-volume scoring on structured claims history; cheap, fast, explainable",
    icon: Target
  },
  {
    scenario: "Summarize records for a utilization review nurse",
    solution: "Generative AI",
    reason: "Reading long unstructured charts; nurse verifies against cited pages",
    icon: FileText
  },
  {
    scenario: "Prepare a prior authorization case for decision",
    solution: "Agentic AI",
    reason: "Gathers records, checks criteria across systems; a clinician makes the determination",
    icon: Bot
  },
  {
    scenario: "Detect billing outliers across a provider network",
    solution: "Traditional ML",
    reason: "Anomaly detection on numerical data at scale",
    icon: Calculator
  },
  {
    scenario: "Compare payment policies across health plans",
    solution: "Generative AI",
    reason: "Extracting and normalizing terms from policy documents",
    icon: Brain
  },
  {
    scenario: "Work up a flagged payment integrity case",
    solution: "Agentic AI",
    reason: "Varying path across claims, contracts and policy; auditor signs off on findings",
    icon: Building
  }
];

export default function ELI5() {
  return (
    <PageLayout>
      <ContentPage
        title="Agentic AI for Executives"
        subtitle="Traditional ML, generative AI and agents: what each does, what it costs in risk, and when a payer should use it."
        badge="Executive Summary"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/eli5" },
          { label: "Agentic AI for Executives", href: "/platform/eli5" },
        ]}
      >
        <div className="mb-2"><NewBadge kind="updated" /></div>
        <TLDRBox points={[
          "Traditional ML scores structured data at volume: FWA risk, denial prediction, outlier billing",
          "Generative AI reads and writes unstructured content: records, contracts, policies, letters",
          "Agentic AI runs multi-step work across systems with tools, inside permissions you set",
          "Payers need all three; in coverage and payment decisions, a qualified human makes the call"
        ]} />

        <Tabs defaultValue="evolution" className="mb-8">
          <TabsList className="mb-6">
            <TabsTrigger value="evolution" className="gap-2" data-testid="tab-evolution">
              <TrendingUp className="w-4 h-4" />
              Three Layers
            </TabsTrigger>
            <TabsTrigger value="comparison" className="gap-2" data-testid="tab-comparison">
              <Target className="w-4 h-4" />
              Comparison
            </TabsTrigger>
            <TabsTrigger value="when-to-use" className="gap-2" data-testid="tab-when-to-use">
              <Zap className="w-4 h-4" />
              When to Use
            </TabsTrigger>
          </TabsList>

          <TabsContent value="evolution">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground flex flex-wrap items-center gap-2">Three Layers of AI <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">
                These are layers, not eras. Each new layer adds to the ones before it; none replaces them.
              </p>
              
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 hidden md:block" />
                
                <div className="space-y-8">
                  {evolutionData.map((era, index) => {
                    const Icon = era.icon;
                    const colorClasses = {
                      blue: "border-blue-500/30 bg-blue-500/5",
                      purple: "border-purple-500/30 bg-purple-500/5",
                      green: "border-green-500/30 bg-green-500/5"
                    };
                    const iconColors = {
                      blue: "text-blue-400 bg-blue-500/20",
                      purple: "text-purple-400 bg-purple-500/20",
                      green: "text-green-400 bg-green-500/20"
                    };
                    
                    return (
                      <div key={era.era} className="relative md:pl-20" data-testid={`card-era-${era.era.toLowerCase().replace(/\s+/g, '-')}`}>
                        <div className={`absolute left-5 w-6 h-6 rounded-full ${iconColors[era.color as keyof typeof iconColors]} flex items-center justify-center hidden md:flex`}>
                          <Icon className="w-3 h-3" />
                        </div>
                        
                        <Card className={colorClasses[era.color as keyof typeof colorClasses]}>
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <CardTitle className="text-xl flex items-center gap-3">
                                <Icon className={`w-6 h-6 ${iconColors[era.color as keyof typeof iconColors].split(' ')[0]} md:hidden`} />
                                {era.era}
                              </CardTitle>
                              <Badge variant="outline">{era.years}</Badge>
                            </div>
                            <p className="text-lg font-medium mt-2">Think of it as: "{era.analogy}"</p>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground mb-4">{era.whatItDoes}</p>
                            
                            <div className="grid gap-4 md:grid-cols-2 mb-4">
                              <div>
                                <h4 className="text-sm font-medium text-foreground mb-2">Real Examples</h4>
                                <ul className="text-sm space-y-1">
                                  {era.examples.map((example) => (
                                    <li key={example} className="flex items-start gap-2 text-muted-foreground">
                                      <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0 text-muted-foreground" />
                                      {example}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="text-sm font-medium text-green-400 mb-2">Strengths</h4>
                                  <ul className="text-sm space-y-1">
                                    {era.strengths.slice(0, 3).map((s) => (
                                      <li key={s} className="flex items-start gap-2 text-muted-foreground">
                                        <CheckCircle className="w-3 h-3 mt-1 flex-shrink-0 text-green-400" />
                                        {s}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="text-sm font-medium text-red-400 mb-2">Limitations</h4>
                                  <ul className="text-sm space-y-1">
                                    {era.limitations.slice(0, 3).map((l) => (
                                      <li key={l} className="flex items-start gap-2 text-muted-foreground">
                                        <XCircle className="w-3 h-3 mt-1 flex-shrink-0 text-red-400" />
                                        {l}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                            
                            <div className="border-t border-border pt-3 mt-3">
                              <div className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-yellow-400" />
                                <span className="text-sm font-medium">Business Value:</span>
                                <span className="text-sm text-muted-foreground">{era.businessValue}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="comparison">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground flex flex-wrap items-center gap-2">Side-by-Side Comparison <NewBadge kind="updated" /></h2>
              
              <Card className="border-border/50 overflow-x-auto">
                <CardContent className="pt-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-3 font-medium">Dimension</th>
                        <th className="text-left py-3 px-3 font-medium">
                          <div className="flex items-center gap-2">
                            <Calculator className="w-4 h-4 text-blue-400" />
                            Traditional ML
                          </div>
                        </th>
                        <th className="text-left py-3 px-3 font-medium">
                          <div className="flex items-center gap-2">
                            <Brain className="w-4 h-4 text-purple-400" />
                            Generative AI
                          </div>
                        </th>
                        <th className="text-left py-3 px-3 font-medium">
                          <div className="flex items-center gap-2">
                            <Bot className="w-4 h-4 text-green-400" />
                            Agentic AI
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonMatrix.map((row, index) => (
                        <tr key={row.dimension} className={index < comparisonMatrix.length - 1 ? "border-b border-border/50" : ""}>
                          <td className="py-3 px-3 font-medium">{row.dimension}</td>
                          <td className="py-3 px-3 text-muted-foreground">{row.ml}</td>
                          <td className="py-3 px-3 text-muted-foreground">{row.genai}</td>
                          <td className="py-3 px-3 text-muted-foreground">{row.agentic}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-3 mt-6">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-blue-400" />
                      Traditional ML
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Best for: High-volume, repetitive predictions where accuracy is critical
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span>Millisecond response times</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm mt-1">
                      <DollarSign className="w-4 h-4 text-blue-400" />
                      <span>Lowest cost per prediction</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-400" />
                      Generative AI
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Best for: Content creation, summarization, Q&A, and flexible language tasks
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-purple-400" />
                      <span>Seconds; longer at higher reasoning effort</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm mt-1">
                      <DollarSign className="w-4 h-4 text-purple-400" />
                      <span>Priced per token; caching and smaller models cut it</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Bot className="w-5 h-5 text-green-400" />
                      Agentic AI
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Best for: Case workups where the steps vary and span several systems
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-green-400" />
                      <span>Minutes to hours per case</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm mt-1">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      <span>Highest cost per task; justify it per case resolved</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="when-to-use">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground flex flex-wrap items-center gap-2">Choosing the Right Approach <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">
                Payer examples. Pick the simplest layer that does the job; most real systems combine them.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {businessCases.map((bCase) => {
                  const Icon = bCase.icon;
                  const solutionColors = {
                    "Traditional ML": "border-blue-500/30 bg-blue-500/5",
                    "Generative AI": "border-purple-500/30 bg-purple-500/5",
                    "Agentic AI": "border-green-500/30 bg-green-500/5"
                  };
                  const badgeColors = {
                    "Traditional ML": "bg-blue-500/20 text-blue-300 border-blue-500/30",
                    "Generative AI": "bg-purple-500/20 text-purple-300 border-purple-500/30",
                    "Agentic AI": "bg-green-500/20 text-green-300 border-green-500/30"
                  };
                  
                  return (
                    <Card 
                      key={bCase.scenario} 
                      className={solutionColors[bCase.solution as keyof typeof solutionColors]}
                      data-testid={`card-case-${bCase.scenario.toLowerCase().replace(/\s+/g, '-').slice(0, 30)}`}
                    >
                      <CardHeader className="pb-2">
                        <Badge className={`w-fit ${badgeColors[bCase.solution as keyof typeof badgeColors]}`}>
                          {bCase.solution}
                        </Badge>
                        <CardTitle className="text-base flex items-center gap-2 mt-2">
                          <Icon className="w-5 h-5 text-muted-foreground" />
                          {bCase.scenario}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{bCase.reason}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5 mt-6">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-cyan-400" />
                    The Decision Framework <NewBadge kind="updated" />
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-blue-400 font-bold">1</span>
                      </div>
                      <div>
                        <h4 className="font-medium leading-8">Is it a prediction task with historical data?</h4>
                        <p className="text-sm text-muted-foreground">
                          If yes, use Traditional ML. It is faster, cheaper and easier to audit for a single prediction.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-purple-400 font-bold">2</span>
                      </div>
                      <div>
                        <h4 className="font-medium leading-8">Does it require reading or writing documents?</h4>
                        <p className="text-sm text-muted-foreground">
                          If yes and it is one step, use Generative AI with citations back to the source and a test set that proves accuracy.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-400 font-bold">3</span>
                      </div>
                      <div>
                        <h4 className="font-medium leading-8">Does it require multiple steps across systems?</h4>
                        <p className="text-sm text-muted-foreground">
                          If the steps are the same every time, build a fixed workflow that calls a model at set points. Use an agent only when the path varies case by case.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-amber-400 font-bold">4</span>
                      </div>
                      <div>
                        <h4 className="font-medium leading-8">Could a wrong output affect a member's coverage or a provider's payment?</h4>
                        <p className="text-sm text-muted-foreground">
                          If yes, AI recommends and a qualified human decides. Log the inputs, the output and the reviewer for every case.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Key Takeaways for Executives <NewBadge kind="updated" /></h2>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-400" />
                  Investment Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Keep working ML models; they remain the best tool for scoring claims at volume
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Add GenAI where staff spend time reading records, contracts and policies
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Pilot agents on one well-bounded case type with a measured baseline
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  The Path Forward
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Define success as cost and accuracy per case, measured against today's process
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Build evaluation sets before launch; rerun them on every model or prompt change
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Run PHI only on HIPAA-eligible services covered by a BAA; all three major clouds offer them
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Scale className="w-5 h-5 text-amber-400" />
                  Payer Rules to Plan Around <NewBadge />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    CMS-0057-F: MA, Medicaid, CHIP and QHP payers must have FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs live by January 1, 2027
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    CMS WISeR model tests technology-assisted prior authorization, including AI, in Original Medicare in six states, 2026 through 2031
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    AI in coverage denials draws congressional and state scrutiny; design every adverse decision so a clinician owns it and can explain it
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
