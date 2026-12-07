import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Building2, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

/** Rewritten in the December 2026 refresh. */
const UPDATED_TOPICS = new Set(["Enterprise Requirements", "Build vs Buy", "Operating Model", "Risk and Regulation"]);
/** Added in the December 2026 refresh. */
const NEW_TOPICS = new Set(["Enterprise Assistants: Seats vs API Builds"]);

/** Platform decision table, drawn from docs/investigations/cloud-services-2026-12.md section 3. */
const platformRows = [
  {
    platform: "AWS: Amazon Bedrock plus Bedrock AgentCore",
    chooseWhen: "AWS-centric payer, including Snowflake as the warehouse. Keep Snowflake as system of record; run inference on Bedrock and agents on AgentCore inside the AWS account.",
    stack: "Bedrock models (Claude, Ergo, Nova 2, OpenAI, others); AgentCore Runtime, Gateway, Identity, Policy, Evaluations; Managed Knowledge Base; Textract and Bedrock Data Automation.",
    phi: "Bedrock and AgentCore are on the AWS HIPAA eligible list under the AWS BAA. Preview services (Greenlight, Bedrock Gateway, Claude Managed Agents) are not.",
  },
  {
    platform: "Microsoft Foundry",
    chooseWhen: "Microsoft 365, Entra and Fabric-centric enterprise; OpenAI models are first-party here.",
    stack: "Foundry Models (OpenAI, Claude, MAI); Foundry Agent Service; Foundry IQ; Entra Agent ID; Purview; Agent 365 for agent governance.",
    phi: "BAA included through the Microsoft Product Terms. Per-service scope for Foundry Agent Service and Foundry IQ: to confirm on the Service Trust Portal.",
  },
  {
    platform: "Gemini Enterprise Agent Platform (formerly Vertex AI)",
    chooseWhen: "Gemini-first or BigQuery-centric analytics.",
    stack: "Gemini 4 and Model Garden; ADK 2.0; Agent Engine; RAG Engine and Vector Search; Agent Gateway.",
    phi: "Covered under the Google Cloud BAA. Keep PHI on GA products only; Google excludes pre-GA offerings.",
  },
  {
    platform: "Databricks Agent Bricks",
    chooseWhen: "Data and ML already centered on Databricks.",
    stack: "Agent Bricks, Model Serving, Vector Search, AI Functions (ai_parse_document, ai_extract), Unity Catalog governance, Unity AI Gateway.",
    phi: "Enable the compliance security profile on every PHI workspace. AI Functions, Model Serving and Vector Search are listed for PHI. Full Agent Bricks platform HIPAA coverage: UNVERIFIED.",
  },
  {
    platform: "Snowflake alongside a cloud model platform",
    chooseWhen: "Snowflake is the payer's warehouse and must stay the system of record.",
    stack: "Iceberg tables in S3; AWS Glue Data Catalog discovery of Snowflake Horizon for one catalog view; inference on Bedrock.",
    phi: "Confirm that Snowflake has its own BAA in addition to the cloud BAA.",
  },
  {
    platform: "On-premises or in-facility",
    chooseWhen: "Data cannot leave a facility.",
    stack: "Claude via AWS AI Factories (Bedrock inference in the customer's data center); Amazon Ergo open weights self-hosted.",
    phi: "Both are new: HIPAA status of AI Factories is not determined. Plan a proof of concept, not a commitment.",
  },
];

const hipaaLinks = [
  { cloud: "AWS", note: "Only listed HIPAA eligible services may process PHI (list updated 2026-11-16).", href: "https://aws.amazon.com/compliance/hipaa-eligible-services-reference/" },
  { cloud: "Azure", note: "BAA in the Product Terms; in-scope services listed on the Service Trust Portal.", href: "https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-hipaa-us" },
  { cloud: "Google Cloud", note: "Covered products list updated 2026-11-11; pre-GA excluded.", href: "https://docs.cloud.google.com/docs/security/compliance/hipaa" },
  { cloud: "Databricks", note: "Compliance security profile required; regional feature table (updated 2026-12-03).", href: "https://docs.databricks.com/aws/en/security/privacy/hipaa" },
];

const chapters = [
  {
    num: 28,
    title: "Enterprise AI Platforms",
    icon: Building2,
    topics: [
      {
        name: "Enterprise Requirements",
        items: [
          { title: "BAA Scope, Not Vendor Name", desc: "A BAA covers only the services named as in scope. Preview features are generally out of scope for PHI. The customer still owns configuration, encryption, access control and logging." },
          { title: "PHI Lives in More Places Than Data Tables", desc: "Prompts, retrieved chunks, traces, logs and evaluation datasets that contain PHI are PHI. Keep them in BAA-covered services with the same retention rules." },
          { title: "Identity and Audit", desc: "Every agent gets its own identity (AgentCore Identity, AWS IAM for agents in preview, Entra Agent ID, Google Agent Identity) so access reviews can answer which agent did what." },
          { title: "Cost Controls", desc: "Per-team spend limits and chargeback: Bedrock Gateway (gated preview) and AgentCore fleet cost visibility, Agent 365 cost management (preview), Unity AI Gateway." }
        ]
      },
      {
        name: "Enterprise Assistants: Seats vs API Builds",
        items: [
          { title: "The Seat Products", desc: "Microsoft 365 Copilot, ChatGPT Enterprise, Claude Enterprise and Gemini Enterprise. Gemini Enterprise is on the Google Cloud HIPAA covered list; confirm BAA terms for the others on each vendor's pages before any PHI use." },
          { title: "Buy Seats When", desc: "The work is general knowledge work (drafting, research, meeting notes, analysis) and the value is spread across many people." },
          { title: "Build on the API When", desc: "The work is a defined process with a measurable outcome (claims, prior auth, appeals, provider data), needs system integration, or needs evaluation and audit trails you control." },
          { title: "Avoid Paying Twice", desc: "Inventory overlapping seat licenses, and route repeatable workflows to one governed build instead of many personal prompts." }
        ]
      },
      {
        name: "Build vs Buy",
        items: [
          { title: "Managed Services", desc: "Fastest path, covered by the cloud BAA, provider handles model updates. You still own evaluation and model lifecycle (pin versions, track EOL dates)." },
          { title: "Self-Hosting Economics", desc: "GPU capacity, utilization and an operations team replace token costs. Self-hosting pays off only at sustained high volume or under data-locality constraints. Trillion-scale open-weight MoE models (Ergo, Kimi K3.1 Pro, Mistral Large 4) need multi-GPU nodes." },
          { title: "Hybrid", desc: "Managed APIs for most work; self-host a small open-weight model for a high-volume, narrow task once its evaluation passes." },
          { title: "Decision Factors", desc: "Volume, latency, data locality, team skills, compliance scope. Re-run the comparison yearly; API prices for a fixed capability have fallen fast." }
        ]
      },
      {
        name: "Operating Model",
        items: [
          { title: "CoE vs Hub-and-Spoke", desc: "A central CoE owns platform, standards, evaluation harness and vendor contracts; business-line spokes own use cases and outcomes. Start central, push delivery out as standards mature." },
          { title: "Intake and Approval Gate", desc: "One intake for every use case: data classes touched, PHI yes or no, decision impact, owner, success metric. Approval requires a passing evaluation and a named human accountable for outputs." },
          { title: "Risk Tiers", desc: "Tier use cases by impact: internal productivity, member or provider facing, coverage or payment affecting. Higher tiers require human review, fairness testing and audit logging." },
          { title: "Model and Vendor Tiers", desc: "Approved-model list by tier, pinned versions, EOL tracking, and an exit plan for each vendor." }
        ]
      },
      {
        name: "Risk and Regulation",
        items: [
          { title: "Frameworks", desc: "NIST AI RMF 1.0 with the Generative AI Profile (NIST AI 600-1); ISO/IEC 42001:2023 for an AI management system." },
          { title: "EU AI Act", desc: "GPAI enforcement and Article 50 transparency (chatbot disclosure, content marking) live since 2026-08-02. Annex III high-risk obligations apply from 2027-12-02." },
          { title: "US States and Insurance", desc: "Colorado SB 26-189, effective 2027-01-01, replaced the Colorado AI Act and gave the insurance commissioner AI rulemaking authority. No federal preemption statute." },
          { title: "CMS and Coverage Decisions", desc: "CMS-0057-F FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs due 2027-01-01. CMS WISeR tests AI-assisted prior auth in Original Medicare (2026 to 2031). AI may recommend; a licensed clinician makes adverse coverage determinations." },
          { title: "Vendor Risk", desc: "Model retirements, price changes and outages. Keep prompts, schemas and evaluations portable, and keep a tested fallback model." }
        ]
      }
    ]
  }
];

export default function GenAIEnterprise() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XII"
        title="Enterprise AI Platforms"
        description="Platform choice, HIPAA scope, enterprise assistants, operating model and regulation for a health plan AI program. As of December 2026."
        gradientColors="from-slate-500 to-zinc-500"
      >
        <div className="space-y-8">
          <Card className="border-slate-500/20 bg-slate-500/5" data-testid="card-platform-decision">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Building2 className="w-5 h-5 text-slate-400" />
                Platform Decision Table
                <NewBadge kind="updated" />
              </CardTitle>
              <p className="text-sm text-muted-foreground">Pick the platform that matches where the data and identity already live. As of 2026-12-06.</p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="py-2 pr-3 font-semibold">Platform</th>
                      <th className="py-2 pr-3 font-semibold">Choose when</th>
                      <th className="py-2 pr-3 font-semibold">Core stack</th>
                      <th className="py-2 font-semibold">PHI and BAA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {platformRows.map((row) => (
                      <tr key={row.platform} className="border-b border-border/40 align-top">
                        <td className="py-2 pr-3 font-medium text-foreground">{row.platform}</td>
                        <td className="py-2 pr-3 text-muted-foreground">{row.chooseWhen}</td>
                        <td className="py-2 pr-3 text-muted-foreground">{row.stack}</td>
                        <td className="py-2 text-muted-foreground">{row.phi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 rounded-md border border-border/50 bg-background/60 p-3">
                <p className="text-sm font-medium text-foreground">The payer rule</p>
                <p className="text-sm text-muted-foreground mt-1">A BAA covers only the services it names. Preview features are generally out of scope for PHI. The customer still owns configuration, encryption, access and logging. Check the current list before each new service:</p>
                <ul className="mt-2 space-y-1">
                  {hipaaLinks.map((l) => (
                    <li key={l.cloud} className="text-sm text-muted-foreground">
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-2">{l.cloud}</a>: {l.note}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-500/20 bg-slate-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-slate-400" />
                Explore Enterprise AI Topics
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-28"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem 
                      key={chapter.num} 
                      value={`chapter-${chapter.num}`}
                      className="border border-slate-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-slate-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-500 to-zinc-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-slate-500/10">Chapter {chapter.num}</Badge>
                          </div>
                          <span className="text-lg font-semibold text-left">{chapter.title}</span>
                          <Badge variant="secondary" className="ml-auto mr-2 shrink-0">
                            {chapter.topics.length} topics
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <Accordion type="multiple" className="space-y-2 mt-2">
                          {chapter.topics.map((topic, topicIdx) => (
                            <AccordionItem 
                              key={topicIdx} 
                              value={`topic-${chapter.num}-${topicIdx}`}
                              className="border border-border/50 rounded-md px-3 bg-muted/30"
                              data-testid={`accordion-topic-${chapter.num}-${topicIdx}`}
                            >
                              <AccordionTrigger className="hover:no-underline py-3 text-sm" data-testid={`trigger-topic-${chapter.num}-${topicIdx}`}>
                                <div className="flex items-center gap-2">
                                  <ChevronRight className="w-4 h-4 text-slate-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  {NEW_TOPICS.has(topic.name) && <NewBadge />}
                                  {UPDATED_TOPICS.has(topic.name) && <NewBadge kind="updated" />}
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-slate-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                                      <div>
                                        <span className="font-medium text-foreground text-sm">{item.title}</span>
                                        <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
