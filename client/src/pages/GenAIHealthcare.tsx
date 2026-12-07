import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Heart, Shield, Brain, CheckCircle2, Lightbulb, AlertTriangle, Scale, FileText } from "lucide-react";

// Sources: docs/investigations/industry-update-2026-12.md section 5.3;
// docs/investigations/cloud-services-2026-12.md section 4 (HIPAA eligibility);
// State UR laws: AMA issue brief, State legislative update: AI in health care; MD HB 820 (2025) text; AZ HB 2175 text.
// 45 CFR 102.3 as amended 2026-01-28 (91 FR, 2026-01688); FDA PCCP final guidance (Dec 2024);
// FDA AI-enabled device software functions draft guidance (Jan 2025); CMS MA FAQ (2024-02-06).

const tips = [
  { icon: Lightbulb, title: "What a BAA covers", desc: "Only the cloud services named as HIPAA eligible, and only if you configure them correctly. You still own minimum necessary access, encryption, logging and retention. Check that the vendor does not train on your data, and keep preview features away from PHI.", color: "text-amber-400" },
  { icon: AlertTriangle, title: "Humans decide denials", desc: "For a payer, the binding rule is that an adverse medical-necessity decision rests on a qualified clinician reviewing the individual member's circumstances (CMS MA FAQ, Feb 2024; state UR laws in California, Arizona, Maryland, Nebraska and Texas). AI may summarize and route. It does not deny, and in Texas (SB 815) it may not make an adverse determination, wholly or partly; administrative support and fraud detection remain permitted.", color: "text-red-400" },
  { icon: Scale, title: "Jan 1, 2027", desc: "CMS-0057-F FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs are due for MA, Medicaid, CHIP and QHP issuers. Prior-auth AI that ignores the API work will be rebuilt.", color: "text-green-400" },
  { icon: Heart, title: "Lead with frontier models", desc: "General frontier models under a BAA, plus retrieval over the plan's own policies, and evaluation on the plan's own labeled cases. Specialized medical models from 2020 to 2023 are history, not the default.", color: "text-pink-400" },
];

const payerUseCases = [
  { useCase: "Prior authorization", description: "Summarize the request and attached records; match against the plan's criteria; flag missing documentation", review: "Clinician makes any adverse determination; log criteria cited", maturity: "Pilot to scale" },
  { useCase: "Payment integrity", description: "Triage claims for review, extract evidence from clinical records, check coding (CPT, ICD-10, HCPCS) against documentation", review: "Coder or nurse confirms each finding before recovery", maturity: "Scale" },
  { useCase: "Appeals and grievances", description: "Summarize case history, draft decision letters with the cited criteria, track regulatory timeframes", review: "Clinician or specialist signs; letters checked for required notice language", maturity: "Pilot to scale" },
  { useCase: "Provider data management", description: "Reconcile rosters, directories and credentialing records; flag inconsistencies", review: "Sample-based QA; directory accuracy audits", maturity: "Scale" },
  { useCase: "Medical policy", description: "Compare the plan's policies with CMS NCDs and LCDs and peer plans; draft criteria checklists", review: "Medical director approves every policy change", maturity: "Scale" },
  { useCase: "Member and provider contact centers", description: "Agent assist, call summaries, self-service status lookups by voice or chat", review: "AI disclosure; escalation to a person; no adverse decisions by AI", maturity: "Pilot" },
  { useCase: "Risk adjustment and quality", description: "HEDIS chart abstraction and risk-adjustment chart review with evidence links", review: "Certified coder validates; RADV audit trail kept", maturity: "Pilot to scale" },
];

const modelApproach = [
  { layer: "Model", choice: "Frontier model under a BAA: Claude Opus 5.5 or Sonnet 5.5 on Amazon Bedrock, GPT-6.x, Gemini 4 on Google's Agent Platform", why: "Served as HIPAA eligible cloud services and kept current by the vendor; the older medical-specific models are research artifacts with no managed BAA path" },
  { layer: "Knowledge", choice: "Retrieval over the plan's own medical policies, provider manuals, contracts and benefit documents", why: "The plan's policy, not general medical knowledge, decides coverage" },
  { layer: "Evaluation", choice: "Golden set of the plan's own labeled cases; LLM-as-judge only after it agrees with clinician labels", why: "Benchmark scores do not show performance on this plan's criteria" },
  { layer: "Controls", choice: "Bedrock Guardrails or equivalent, PHI-scoped IAM, full audit logs, model and prompt version pinning", why: "Auditors and regulators will ask which model version made which recommendation" },
];

const regulatoryFramework = [
  { regulation: "CMS-0057-F", scope: "MA, Medicaid, CHIP, QHP payers", requirement: "From 2026: a specific reason on each denial and annual public reporting of prior-auth metrics (first report due 2026-03-31) for all four payer types; decision timeframes of 72 hours expedited and 7 calendar days standard for MA, Medicaid and CHIP (not QHP issuers on the FFEs). FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs due 2027-01-01 for all four.", status: "In force" },
  { regulation: "CMS-4201-F and CMS FAQ (Feb 2024)", scope: "Medicare Advantage", requirement: "Coverage decisions must rest on the individual's circumstances and Medicare coverage criteria; an algorithm alone cannot be the basis for a denial", status: "In force" },
  { regulation: "CMS WISeR model", scope: "Original Medicare, six states", requirement: "Voluntary CMMI model testing technology-assisted (including AI) prior authorization for selected services, 2026 to 2031; clinicians make final denials", status: "Running" },
  { regulation: "State UR laws (California SB 1120, Arizona HB 2175, Maryland HB 820, Nebraska LB 77, Texas SB 815)", scope: "Utilization review in each state", requirement: "Medical-necessity denials made or individually reviewed by a licensed physician or qualified professional; AI may not be the sole basis. Texas goes further: an automated decision system may not make an adverse determination wholly or partly, and the commissioner may audit its use (effective 2025-09-01, for plans delivered, issued or renewed from 2026-01-01). Maryland adds quarterly reporting of AI use in adverse decisions; Nebraska adds disclosure to providers and enrollees. Effective dates vary by state (confirm per state)", status: "Enacted 2024-2025; more states pending" },
  { regulation: "H.R. 6361 (Ban AI Denials in Medicare Act)", scope: "Medicare", requirement: "Would restrict AI in MA coverage denials", status: "Pending (introduced 2025-12-02)" },
  { regulation: "ACA Section 1557 final rule (2024)", scope: "Covered health programs, including plans", requirement: "Identify and mitigate discrimination risk in patient care decision support tools, including AI", status: "In force" },
  { regulation: "HIPAA Privacy and Security Rules", scope: "PHI", requirement: "BAA, minimum necessary, risk analysis, access controls. Penalties are inflation-adjusted in 45 CFR 102.3; the willful-neglect calendar-year cap is about $2.19M (confirm in eCFR)", status: "In force" },
  { regulation: "HIPAA Security Rule overhaul (NPRM Jan 2025)", scope: "PHI", requirement: "Would make risk analysis explicitly cover AI tools, with stricter technical safeguards", status: "Proposed; final action targeted July 2027 (to confirm in Federal Register)" },
  { regulation: "Colorado SB 26-189", scope: "Colorado consumers; insurers", requirement: "Replaces the Colorado AI Act; insurance commissioner has AI rulemaking authority", status: "Effective 2027-01-01" },
];

/** Topics added or rewritten in the December 2026 refresh. */
const UPDATED_TOPICS = new Set(["Payer Workflows and Human Review", "Regulation a Payer Must Plan For", "Provider-Side Context", "History (for reference only)"]);

const chapters = [
  {
    num: 44,
    title: "GenAI in Healthcare: the Payer View",
    icon: Heart,
    topics: [
      {
        name: "Payer Workflows and Human Review",
        items: [
          { title: "Prior authorization", desc: "AI reads the request, summarizes the clinical record, and maps evidence to each criterion in the plan's policy, with a citation to the page. Approvals that meet all criteria can be fast-tracked under the plan's rules. Anything that would lead to a denial goes to a clinician with the evidence laid out. Audit note: store the criteria version, the model version and the reviewer's decision." },
          { title: "Payment integrity", desc: "Triage claims by likely finding, extract evidence from records, and check coding against documentation. This is where review time is the main cost, so a better queue order and pre-built evidence summaries pay back directly. Audit note: every recovery must trace to a human-confirmed finding and the source documents." },
          { title: "Appeals and grievances", desc: "Assemble the case file, summarize the history, and draft the decision letter with the criteria cited. Track regulatory clocks. Audit note: the signing reviewer owns the content; the draft and the edits are both retained." },
          { title: "Provider data and medical policy", desc: "Reconcile provider rosters and directories; compare medical policies against CMS NCDs and LCDs and draft criteria checklists. Lower risk, high volume, a good first deployment. Audit note: medical director sign-off on every policy change." },
          { title: "Contact centers", desc: "Agent assist and call summaries first, then self-service for status lookups. Disclose AI use, offer a person, and keep coverage decisions out of the bot. Audit note: retain transcripts under the plan's records policy." },
          { title: "Risk adjustment and quality", desc: "Chart abstraction for HEDIS measures and risk-adjustment review, with each code linked to its supporting note. Audit note: RADV exposure means coders validate and evidence links are kept." },
        ],
      },
      {
        name: "Regulation a Payer Must Plan For",
        items: [
          { title: "Prior authorization rules", desc: "CMS-0057-F decision timeframes apply from 2026 to MA, Medicaid and CHIP (not QHP issuers on the FFEs); the FHIR APIs are due 2027-01-01 for all four, QHP issuers included. CMS WISeR runs AI-assisted prior auth in Original Medicare from 2026 to 2031, which raises scrutiny of payer AI generally." },
          { title: "AI in coverage decisions", desc: "For MA, CMS-4201-F and the February 2024 FAQ require decisions based on the individual's circumstances, not an algorithm alone. California SB 1120 and 2025 laws in Arizona, Maryland, Nebraska and Texas require clinician judgment, not AI alone, for utilization review denials. Texas SB 815 is the strictest: no automated decision system may make an adverse determination, wholly or partly, for plans delivered, issued or renewed from 2026-01-01. A multistate plan should design one control to the Texas standard, plus state-specific reporting and disclosure. H.R. 6361 would go further. A 2026 CMS rule specifically on AI in MA prior auth could not be confirmed." },
          { title: "Nondiscrimination", desc: "The 2024 Section 1557 rule requires covered entities to identify and mitigate discrimination risk in decision support tools. Practical step: test model outputs by subgroup and keep the results." },
          { title: "HIPAA", desc: "BAA with every vendor that touches PHI, minimum necessary access, risk analysis that includes AI tools. Penalties are inflation-adjusted annually in 45 CFR 102.3 (latest adjustment published 2026-01-28). The Security Rule overhaul is still proposed." },
          { title: "FDA, where it applies", desc: "FDA oversight attaches to AI that meets the device definition (for example diagnostic software), not to payer administrative tools. For device makers: the PCCP final guidance (Dec 2024) allows pre-approved model updates, and the AI-enabled device software functions draft guidance (Jan 2025) sets lifecycle expectations. Some clinical decision support is exempt from device rules when a clinician can independently review the basis." },
        ],
      },
      {
        name: "Provider-Side Context",
        items: [
          { title: "Ambient documentation", desc: "Ambient scribes are the most widely adopted provider GenAI tool. Nuance DAX is now part of Microsoft Dragon Copilot (launched March 2025); AWS HealthScribe and Epic's own tools compete. Payer relevance: richer, faster documentation changes what arrives in prior-auth and appeals packets." },
          { title: "Provider-payer friction", desc: "Providers now use AI to draft prior-auth requests and appeals. Expect higher volume and more polished submissions, which is another reason payer review needs AI support with human decisions." },
          { title: "Imaging and diagnostics", desc: "FDA-cleared AI devices are common in radiology. Payers meet them in coverage and reimbursement policy, not in operations." },
        ],
      },
      {
        name: "History (for reference only)",
        items: [
          { title: "Medical-specific models, 2020 to 2023", desc: "BioGPT, ClinicalBERT, PubMedBERT, GatorTron (8.9B parameters, trained on more than 90B words of clinical text) and Google's Med-PaLM 2 (all historical) showed that domain training helped. Current frontier models under a BAA, grounded in the plan's own documents, have replaced them as the default for payer work." },
        ],
      },
    ],
  },
];

export default function GenAIHealthcare() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XVII"
        title="GenAI in Healthcare"
        description="Generative AI for health plans: prior authorization, payment integrity, appeals, provider data, medical policy and contact centers, with the human-review rules and the 2026 to 2027 regulations that govern them."
        gradientColors="from-pink-500 to-rose-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-2"><NewBadge kind="updated" /><span className="text-xs text-muted-foreground">Rebuilt around payer workflows in the December 2026 refresh.</span></div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-pink-500/20 bg-pink-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="pt-4">
                    <div className="flex flex-row items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center shrink-0">
                        <Icon className={`w-4 h-4 ${tip.color}`} />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-foreground">{tip.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{tip.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-pink-500/20" data-testid="table-use-cases">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <FileText className="w-5 h-5 text-pink-400" />
                Payer Use Cases <NewBadge />
              </CardTitle>
              <p className="text-sm text-muted-foreground">Maturity is a judgment on readiness for production with human review, not a measured adoption rate.</p>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Use Case</TableHead>
                    <TableHead>What AI does</TableHead>
                    <TableHead>Human review and audit</TableHead>
                    <TableHead>Maturity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payerUseCases.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-usecase-${idx}`}>
                      <TableCell className="font-medium">{row.useCase}</TableCell>
                      <TableCell>{row.description}</TableCell>
                      <TableCell className="text-muted-foreground">{row.review}</TableCell>
                      <TableCell><Badge className="bg-green-500/20 text-green-300">{row.maturity}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-pink-500/20" data-testid="table-medical-models">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Brain className="w-5 h-5 text-pink-400" />
                The Current Model Approach for Payers <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Layer</TableHead>
                    <TableHead>Choice</TableHead>
                    <TableHead>Why</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {modelApproach.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-model-${idx}`}>
                      <TableCell className="font-medium">{row.layer}</TableCell>
                      <TableCell>{row.choice}</TableCell>
                      <TableCell className="text-muted-foreground">{row.why}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-red-500/20 bg-red-500/5" data-testid="table-regulations">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Shield className="w-5 h-5 text-red-400" />
                Payer Regulatory Framework (as of Dec 2026) <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Regulation</TableHead>
                    <TableHead>Scope</TableHead>
                    <TableHead>Requirement</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {regulatoryFramework.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-regulation-${idx}`}>
                      <TableCell className="font-medium">{row.regulation}</TableCell>
                      <TableCell>{row.scope}</TableCell>
                      <TableCell>{row.requirement}</TableCell>
                      <TableCell><Badge className="bg-red-500/20 text-red-300">{row.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-pink-500/20 bg-pink-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                    <CardTitle className="text-xl leading-tight">{chapter.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chapter.topics.map((topic, topicIdx) => (
                      <div key={topicIdx} className="space-y-3">
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">{topic.name}{UPDATED_TOPICS.has(topic.name) && <> <NewBadge kind="updated" /></>}</h3>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-lg bg-background/50">
                              <CheckCircle2 className="w-4 h-4 text-pink-400 mt-1 shrink-0" />
                              <div>
                                <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                <span className="text-muted-foreground">{item.desc}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
