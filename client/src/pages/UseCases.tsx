import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { CaseStudyGrid } from "@/components/CaseStudy";
import TLDRBox from "@/components/TLDRBox";
import { Headphones, FileSearch, Code, Building2, Users, Scale, ClipboardCheck, ShieldCheck, Target, Network, BookOpen } from "lucide-react";

type PayerUseCase = {
  name: string;
  icon: typeof Users;
  decision: string;
  agentDoes: string;
  human: string;
  constraint: string;
};

const payerUseCases: PayerUseCase[] = [
  {
    name: "Prior authorization intake and criteria matching",
    icon: ClipboardCheck,
    decision: "Where to automate first as the FHIR prior authorization API deadline lands",
    agentDoes: "Reads the request and attachments, pulls the medical policy version in force, and lays out which criteria are met, unmet or undocumented, with citations",
    human: "A clinician decides any denial or partial approval. Auto-approval only for rules the plan has already approved for automation",
    constraint: "CMS-0057-F: FHIR Prior Authorization API due 2027-01-01 for MA, Medicaid, CHIP and QHP payers; decision timeframes of 72 hours (expedited) and 7 days (standard) since 2026-01-01. CMS WISeR tests AI-assisted prior auth in Original Medicare (2026 to 2031)",
  },
  {
    name: "Claims and payment integrity review",
    icon: FileSearch,
    decision: "Which edits and reviews move from rules-only to agent-assisted",
    agentDoes: "Flags lines against policy, coding (CPT/HCPCS, NCCI) and LCD/NCD criteria and drafts the finding with evidence",
    human: "Agent proposes, reviewer decides. No automated recoupment or denial without human sign-off",
    constraint: "Provider contracts and state prompt-pay rules; audit trail for every AI-assisted finding",
  },
  {
    name: "Appeals and grievances summarization",
    icon: Scale,
    decision: "How much reviewer time the case file prep takes today",
    agentDoes: "Builds a case timeline from the original claim, prior auth, notes and correspondence; lists the issues raised",
    human: "Appeals reviewer (a clinician where required) makes the determination",
    constraint: "Regulatory appeal timeframes; the summary must not drop member-submitted evidence",
  },
  {
    name: "Provider data management",
    icon: Network,
    decision: "Directory accuracy and credentialing cycle time",
    agentDoes: "Reconciles roster files, NPPES and contracts; proposes directory updates and flags conflicts",
    human: "Provider data team approves changes to the system of record",
    constraint: "Directory accuracy rules (No Surprises Act, MA network adequacy)",
  },
  {
    name: "Medical policy comparison",
    icon: BookOpen,
    decision: "Where the plan's policies diverge from peers and CMS coverage",
    agentDoes: "Compares criteria across policy versions, peer policies and LCDs/NCDs; produces a gap table with citations",
    human: "Medical policy committee decides changes",
    constraint: "Cite the version and effective date of every source",
  },
  {
    name: "Member service",
    icon: Headphones,
    decision: "Which call reasons an assistant can resolve without a handoff",
    agentDoes: "Answers benefits and claim-status questions from plan documents and claims data, scoped to the authenticated member",
    human: "Warm handoff to an agent for complaints, clinical questions and anything coverage-determining",
    constraint: "HIPAA minimum necessary; identity verification before any PHI; Section 1557 nondiscrimination (2024 rule covers decision support tools)",
  },
];

const illustrativeScenarios = [
  {
    company: "Scenario: contact center assist",
    industry: "Cross-industry (illustrative)",
    challenge: "Support staff spend much of each call searching account records and policy documents.",
    solution: "One agent with read-only tools for account lookup and a knowledge base; suggested answers with citations; humans send every reply.",
    results: [
      "Measure: average handle time and first-contact resolution against a control group",
      "Measure: share of suggestions used unedited",
    ],
    techStack: ["Amazon Bedrock", "Claude Sonnet 5.5", "Bedrock Managed Knowledge Base", "AgentCore"],
  },
  {
    company: "Scenario: compliance document review",
    industry: "Regulated industries (illustrative)",
    challenge: "Compliance teams read large volumes of documents by hand and risk missing issues.",
    solution: "A workflow that classifies documents, extracts risk clauses and checks them against a rule set, with a reviewer approving each flag.",
    results: [
      "Measure: recall on a labeled set of known issues (missed flags matter most)",
      "Measure: reviewer time per document",
    ],
    techStack: ["Claude Opus 5.5 on Bedrock", "Strands Agents", "AgentCore", "PostgreSQL"],
  },
  {
    company: "Scenario: ambient clinical documentation",
    industry: "Provider-side healthcare (illustrative; not a payer use case)",
    challenge: "Clinicians spend hours a day on visit notes.",
    solution: "Speech-to-text plus a model drafts the note from the visit recording; the clinician reviews and signs.",
    results: [
      "Measure: documentation time per visit and note edit rate",
      "Relevance to payers: better notes support prior auth and risk adjustment downstream",
    ],
    techStack: ["AWS HealthScribe (HIPAA eligible)", "Amazon Bedrock", "EHR integration"],
  },
  {
    company: "Scenario: legacy claims platform modernization",
    industry: "Health plan IT (illustrative)",
    challenge: "Core claims logic lives in COBOL and batch jobs that few engineers understand.",
    solution: "Agentic coding tools document the code, generate tests from production behavior, and propose refactors; engineers review every change.",
    results: [
      "Measure: test coverage of business rules before any rewrite",
      "Measure: defects found in parallel runs against the legacy system",
    ],
    techStack: ["Kiro (HIPAA eligible, excludes Kiro Web)", "AWS Transform (confirm current mainframe scope)", "Claude Agent SDK"],
  },
];

export default function UseCases() {
  return (
    <PageLayout>
      <ContentPage
        title="Use Cases"
        subtitle="How to pick agentic AI use cases, with the health plan use cases that matter most and where a human must decide."
        badge="Implementation Examples"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation/use-cases" },
          { label: "Use Cases", href: "/implementation/use-cases" },
        ]}
      >
        <TLDRBox points={[
          "Rank use cases by value x feasibility x risk, and build a workflow before an agent",
          "For health plans, the priority list is prior auth, payment integrity, appeals, provider data, medical policy and member service",
          "In every coverage-affecting use case the agent proposes and a human decides; regulators and Congress are watching AI in coverage decisions",
          "Scenarios below are illustrative, not client results; measure your own baseline before claiming a gain"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-cyan-400" />
            How to Prioritize <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Value</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Hours or dollars at stake today, measured from a baseline, not estimated from a vendor deck.</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Feasibility</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Data is reachable and governed, success can be checked on a labeled set, and the process owner is engaged.</p>
              </CardContent>
            </Card>
            <Card className="border-rose-500/30 bg-rose-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Risk</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Effect on members if wrong, PHI exposure, and regulatory scrutiny. High risk means a human decision point, not no project.</p>
              </CardContent>
            </Card>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Then choose the lightest design that works: a fixed workflow with a model step, then a single agent with tools, and multiple agents only when evaluation shows the need.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-rose-400" />
            Health Plan Use Cases <NewBadge />
          </h2>
          <p className="text-muted-foreground mb-6">
            Coverage-affecting AI draws scrutiny: the H.R. 6361 "Ban AI Denials in Medicare Act" was introduced 2025-12-02, and CMS's February 2024 Medicare Advantage FAQ says algorithms and AI may assist but coverage decisions must rest on the individual's circumstances, not a broad data set alone. Design every use case so a qualified human owns the decision and the evidence is auditable.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {payerUseCases.map((u) => (
              <Card key={u.name} className="border-border/50" data-testid={`card-payer-${u.name.split(" ")[0].toLowerCase()}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <u.icon className="w-5 h-5 text-rose-400" />
                    {u.name}
                  </CardTitle>
                  <Badge variant="outline" className="w-fit text-xs">Informs: {u.decision}</Badge>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p className="text-muted-foreground"><strong className="text-foreground">Agent does:</strong> {u.agentDoes}</p>
                  <p className="text-muted-foreground"><strong className="text-foreground">Human decides:</strong> {u.human}</p>
                  <p className="text-muted-foreground"><strong className="text-foreground">Constraint:</strong> {u.constraint}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Cross-Industry Patterns <NewBadge kind="updated" /></h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Headphones className="w-5 h-5 text-blue-400" />
                  Customer Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Retrieval over approved knowledge",
                  "Read-only account tools",
                  "Clear escalation to humans"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="w-5 h-5 text-green-400" />
                  Agentic Coding
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Codebase-aware changes and tests",
                  "Legacy documentation and modernization",
                  "Every change reviewed before merge"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileSearch className="w-5 h-5 text-orange-400" />
                  Document Processing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Extraction to a schema (structured outputs)",
                  "Classification and routing",
                  "Labeled golden set before vendor choice"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-400" />
                  Knowledge Assistants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Answers with citations",
                  "Permission-aware retrieval",
                  "Memory only where it adds value"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-cyan-400" />
                  Operations Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Text-to-SQL over curated views",
                  "Generated SQL shown with the answer",
                  "Row-level security"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <CaseStudyGrid
            title="Illustrative Scenarios (not client results)"
            caseStudies={illustrativeScenarios}
          />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Getting Started</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "AWS Marketplace: AI Agents and Tools",
                  "Bedrock AgentCore documentation and samples",
                  "Kiro IDE: agentic development at kiro.dev"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Score candidate use cases on value, feasibility and risk",
                  "Baseline the current process and build a labeled evaluation set",
                  "Pilot on synthetic or de-identified data, then under a BAA"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
