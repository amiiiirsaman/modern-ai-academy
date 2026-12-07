import PageLayout from "@/components/PageLayout";
import { NewBadge } from "@/components/NewBadge";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Code, MessageSquare, Search, LineChart, Workflow, Headphones, Sparkles, Rocket, ExternalLink, Zap, RefreshCw } from "lucide-react";

export default function Applications() {
  return (
    <PageLayout>
      <ContentPage
        title="AWS AI Applications"
        subtitle="Packaged AWS AI applications, their HIPAA status, and when to buy one instead of building on AgentCore."
        badge="Ready to Deploy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Applications", href: "/applications" },
        ]}
      >
        <section className="mb-12" data-testid="section-app-hipaa">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">At a Glance: HIPAA Status and Payer Use <NewBadge /></h2>
          <p className="text-muted-foreground mb-6">
            HIPAA status from the AWS HIPAA Eligible Services Reference (updated 2026-11-16). A service off the list must not touch PHI, whatever its features.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Application</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">HIPAA eligible</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Payer use</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Amazon Connect Customer", "Yes", "Member and provider contact center with self-service AI agents"],
                  ["Amazon Connect Health", "Yes", "Healthcare contact center work (feature scope to confirm with AWS)"],
                  ["AWS Quick (listed as Amazon Quick)", "Yes", "Analyst Q&A and research over medical policies, contracts and reports"],
                  ["Kiro (IDE and CLI)", "Yes, except Kiro Web", "Engineering teams building claims and analytics software"],
                  ["AWS Transform", "Check the list for each component", "Modernizing COBOL claims and enrollment systems"],
                  ["Amazon Q Business", "Yes, but in maintenance (no new customers)", "Do not start new work on it; use Quick"],
                  ["Claude Managed Agents for Amazon Bedrock", "No (preview)", "Pilot on non-PHI data only"],
                  ["Bedrock Gateway, AWS Greenlight", "No (preview)", "Pilot on non-PHI data only"],
                ].map(([a, h, u]) => (
                  <tr key={a} className="border-b border-border/50 align-top">
                    <td className="py-3 px-4 font-medium text-foreground">{a}</td>
                    <td className="py-3 px-4 text-muted-foreground">{h}</td>
                    <td className="py-3 px-4 text-muted-foreground">{u}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12" data-testid="section-buy-build">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Buy or Build: The Decision Rule <NewBadge /></h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Use a packaged application when</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "The workflow is generic (contact center, BI questions, coding help, operations triage)",
                  "The service is on the HIPAA list if PHI is involved",
                  "Differentiation comes from configuration and data, not custom logic",
                ]} />
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Build on AgentCore when</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "The workflow carries client-specific rules: medical policy, payment integrity edits, contract terms",
                  "The output is a decision about a member or claim that needs citations, policy checks and a human approver",
                  "You must control the model, the tools, the audit trail and where PHI goes",
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Kiro <NewBadge kind="updated" /></h2>
          <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <CardTitle className="text-xl">Kiro IDE and CLI</CardTitle>
                    <Badge className="bg-purple-500/20 text-purple-300">Agentic IDE</Badge>
                    <Badge variant="outline" className="text-xs">kiro.dev</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">GA 2025-11-17; HIPAA eligible except Kiro Web</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Kiro is AWS's agentic IDE and command-line tool. Its distinguishing feature is spec-driven development: the agent turns a request into written requirements, a design and a task list that a developer reviews before code is written.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3">What it does</h4>
                  <FeatureList features={[
                    "Spec-driven development (requirements, design, tasks)",
                    "Agentic coding in the IDE and the CLI",
                    "Enterprise subscriptions billed through AWS",
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex flex-wrap items-center gap-2">Shared Kiro Crew <NewBadge /></h4>
                  <FeatureList features={[
                    "Announced at re:Invent 2026",
                    "Team-shared agent workspace with shared memory, skills and schedules",
                    "Moves Kiro from an individual tool to a team agent platform",
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">AWS Quick (formerly Amazon Quick Suite) <NewBadge kind="updated" /></h2>
          <p className="text-muted-foreground mb-6">
            AWS's AI workspace for business users (renamed in Nov 2026; the HIPAA list still says Amazon Quick). re:Invent 2026 added Quick Docs, industry and legal solutions (preview) and Kiro integration under one license.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: MessageSquare, name: "Quick Chat", desc: "Conversational assistant over company data" },
              { icon: Search, name: "Quick Research", desc: "Multi-source research with citations" },
              { icon: LineChart, name: "Quick Sight", desc: "BI dashboards with natural-language questions (formerly QuickSight)" },
              { icon: Workflow, name: "Quick Flows", desc: "No-code workflows for routine tasks" },
              { icon: Zap, name: "Quick Automate", desc: "Scheduled and event-triggered automation" },
              { icon: Sparkles, name: "Quick Docs (preview)", desc: "Document productivity, added at re:Invent 2026" },
            ].map((c) => (
              <Card key={c.name} className="border-blue-500/30 bg-blue-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <c.icon className="w-5 h-5 text-blue-400" />
                    {c.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{c.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12" data-testid="section-reinvent-agents">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">re:Invent 2026 Agent Applications <NewBadge /></h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { name: "AWS Ops Agent", status: "Renamed from AWS DevOps Agent, 2026-12-02", desc: "Operations agent now covering networking (preview), FinOps, AI workload operations, code-change risk analysis and cross-team incident response." },
              { name: "Shared Kiro Crew", status: "Announced re:Invent 2026", desc: "Team agent workspace in Kiro with shared memory, skills and schedules." },
              { name: "AWS Continuum for agents", status: "Gated preview", desc: "Discovers and secures AI agents running in an AWS environment, including shadow agents nobody registered. Expect auditors to ask for this inventory." },
              { name: "Claude Managed Agents for Amazon Bedrock", status: "Preview; not HIPAA eligible yet", desc: "AWS-operated Anthropic agent harness inside your AWS account: plans, runs code, calls tools, keeps memory stores; IAM access control; data not shared with Anthropic." },
            ].map((a) => (
              <Card key={a.name} className="border-emerald-500/30 bg-emerald-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{a.name}</CardTitle>
                  <Badge variant="outline" className="w-fit text-xs">{a.status}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{a.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Contact Center and Modernization <NewBadge kind="updated" /></h2>
          <div className="space-y-6">
            <Card className="border-pink-500/30 bg-pink-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Amazon Connect Customer and Amazon Connect Health</CardTitle>
                    <Badge className="mt-1 bg-pink-500/20 text-pink-300">AI Contact Center</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Since 2026-04-28, "Amazon Connect" is the family name. The contact-center product is Amazon Connect Customer; Amazon Connect Health is also in the family. Both are on the AWS HIPAA eligible list.
                </p>
                <FeatureList features={[
                  "Agentic capabilities: predicts member needs and resolves across teams",
                  "Flags when a conversation should hand off to a human",
                  "Evaluation scores for self-service AI agents, so you can measure the bot, not just the human agents",
                  "Payer use: member benefits and claim-status calls, provider eligibility and authorization inquiries",
                ]} />
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                    <RefreshCw className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">AWS Transform</CardTitle>
                    <Badge className="mt-1 bg-emerald-500/20 text-emerald-300">Code and Mainframe Modernization</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  AI agents that analyze and convert legacy code, including mainframe COBOL, and migrate workloads (AWS Application Migration Service is now AWS Transform MGN). Speed and cost claims are vendor-reported: measure them on a pilot module before committing a client plan.
                </p>
                <FeatureList features={[
                  "Payer use: COBOL claims adjudication and enrollment systems that block new payment rules",
                  "Keep business rules traceable from old code to new, because payment integrity and audit depend on them",
                ]} />
              </CardContent>
            </Card>

            <Card className="border-amber-500/30 bg-amber-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Nova Forge</CardTitle>
                    <Badge className="mt-1 bg-amber-500/20 text-amber-300">Custom Model Training</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Amazon's service for training custom models on Nova, one of the Nova products kept after the 2026 wind-down. Pricing is set per engagement with AWS. For most payer work, retrieval and prompt design on a current model come first; custom training is a later step with a clear eval-based business case.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
