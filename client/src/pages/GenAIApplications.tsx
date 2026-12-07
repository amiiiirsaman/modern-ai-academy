import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, CheckCircle2, FileText, Headphones, Monitor, Code2, Sparkles } from "lucide-react";
import RelatedContent from "@/components/RelatedContent";
import { NewBadge } from "@/components/NewBadge";

type Decision = "Adopt now" | "Pilot" | "Watch";

type Topic = {
  name: string;
  decision: Decision;
  why: string;
  items: { title: string; desc: string }[];
};

type Chapter = {
  num: number;
  title: string;
  icon: typeof Bot;
  topics: Topic[];
};

const decisionStyle: Record<Decision, string> = {
  "Adopt now": "bg-emerald-600 text-white hover:bg-emerald-600",
  Pilot: "bg-amber-500 text-black hover:bg-amber-500",
  Watch: "bg-slate-500 text-white hover:bg-slate-500",
};

// Sources: docs/investigations/industry-update-2026-12.md sections 2 and 4;
// docs/investigations/cloud-services-2026-12.md section 4 (HIPAA eligibility, list updated 2026-11-16).
const chapters: Chapter[] = [
  {
    num: 35,
    title: "Application Frontiers for a Payer-Focused Practice (Dec 2026)",
    icon: Sparkles,
    topics: [
      {
        name: "Document intelligence: claims, appeals, medical records",
        decision: "Adopt now",
        why: "Mature, measurable, and the bulk of payer back-office work is documents. Start here.",
        items: [
          { title: "What it does", desc: "Parse and extract from claim attachments, appeal letters, medical records and policy PDFs into structured fields, then summarize for a reviewer. Structured outputs (schema-constrained JSON) are now a GA vendor feature, so extraction no longer depends on prompt tricks." },
          { title: "Payer example", desc: "Payment-integrity clinical review: pull diagnoses, procedures, dates of service and supporting notes from a record packet and map them to the claim lines under review. A coder or nurse decides; the model prepares." },
          { title: "Stack", desc: "Amazon Textract and Bedrock Data Automation for parsing; a Claude or Nova 2 model on Bedrock for extraction. Bedrock and Textract are on the AWS HIPAA eligible list; confirm feature-level scope with the account team." },
          { title: "Risk note", desc: "Errors are silent: a missed field looks like a clean record. Measure field-level accuracy against a labeled sample from the plan's own documents before go-live, and keep the source page link on every extracted value." },
        ],
      },
      {
        name: "Coding agents",
        decision: "Adopt now",
        why: "The lead commercial use case in 2026. Delivery teams that do not use them will be slower and more expensive than competitors who do.",
        items: [
          { title: "What it does", desc: "Agents that read a repository, write and run code and tests, and open changes for review: Claude Code, OpenAI Codex, GitHub Copilot, Google Antigravity, Kiro." },
          { title: "Payer example", desc: "Claim-edit rule migration, SQL for payment-integrity data mining, FHIR API work for CMS-0057-F (due 2027-01-01), and test-data pipelines." },
          { title: "Stack", desc: "Pick tools the client can approve. Kiro is on the AWS HIPAA eligible list (excluding Kiro Web); for the others, keep PHI out of the coding environment and use synthetic or de-identified data." },
          { title: "Risk note", desc: "Code review and branch protection stay mandatory. Agents can run commands, so sandbox them and give them least-privilege credentials." },
        ],
      },
      {
        name: "Real-time voice agents",
        decision: "Pilot",
        why: "Every major lab now ships a real-time voice model, and contact centers are a large payer cost line. Disclosure and escalation design decide whether it works.",
        items: [
          { title: "What it does", desc: "Speech-to-speech agents that hold a natural conversation, look up data through tools and hand off to a person. Current models: GPT-Realtime-2.1, Gemini 4 Live, Nova 2 Sonic, MAI Realtime 1." },
          { title: "Payer example", desc: "Provider line: claim status, eligibility and prior-auth status checks. Member line: ID card requests, benefits questions, routing. Start with provider calls, which are more structured and lower risk." },
          { title: "Stack", desc: "Amazon Connect Customer (HIPAA eligible) with a Bedrock model, or the client's existing contact-center platform. Confirm the voice model itself is in BAA scope before any member call carries PHI." },
          { title: "Risk note", desc: "EU AI Act Article 50 (from 2026-08-02) requires telling people they are talking to AI; several US states have similar disclosure rules. Never let a voice agent communicate an adverse benefit decision." },
        ],
      },
      {
        name: "Computer-use and browser agents",
        decision: "Pilot",
        why: "Capability crossed a threshold in 2026, but reliability on long workflows and prompt injection from web content are still open problems.",
        items: [
          { title: "What it does", desc: "Agents that operate screens and browsers the way a person does. The OSWorld human baseline (about 72%) was passed in early 2026; Claude in Chrome reached GA in August 2026." },
          { title: "Payer example", desc: "Provider portal lookups, pulling records from legacy screens with no API, and reconciling provider directory data across portals. Useful where an API would take a year to get." },
          { title: "Stack", desc: "AgentCore Browser on AWS, or vendor browser agents in a managed, logged environment. Treat it as a bridge until a proper API exists." },
          { title: "Risk note", desc: "Agent goal hijack (indirect prompt injection) is first on the OWASP Agentic Top 10 (2026). Run read-only first, with an allowlist of sites and human approval for any write or submit action." },
        ],
      },
    ],
  },
  {
    num: 36,
    title: "On the Horizon",
    icon: Bot,
    topics: [
      {
        name: "Robotics and physical AI",
        decision: "Watch",
        why: "Vision-language-action models are advancing fast (Gemini Robotics, NVIDIA GR00T, Physical Intelligence pi models, Figure Helix; current versions to confirm on vendor pages), but there is no near-term use in payer operations. Track it for client conversations only.",
        items: [],
      },
    ],
  },
];

const topicIcons = [FileText, Code2, Headphones, Monitor];

export default function GenAIApplications() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XVI"
        title="Cutting-Edge Applications"
        description="The 2026 generative AI application frontiers that matter for a health plan practice: document intelligence, coding agents, voice agents and computer-use agents. Each card ends in a decision: adopt now, pilot, or watch."
        gradientColors="from-cyan-500 to-blue-500"
      >
        <div className="space-y-10">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <section key={chapter.num} data-testid={`section-chapter-${chapter.num}`}>
                <div className="mb-6 flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold leading-tight">{chapter.title}</h2>
                  <NewBadge kind="updated" />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {chapter.topics.map((topic, topicIdx) => {
                    const TopicIcon = chapter.num === 35 ? topicIcons[topicIdx] ?? Sparkles : Bot;
                    return (
                      <Card key={topicIdx} className="border-cyan-500/20 bg-cyan-500/5" data-testid={`card-topic-${chapter.num}-${topicIdx}`}>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                            <span className="flex items-center gap-2 min-w-0">
                              <TopicIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                              <span>{topic.name}</span>
                            </span>
                            <Badge className={decisionStyle[topic.decision]}>{topic.decision}</Badge>
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">Decision: </span>
                            {topic.why}
                          </p>
                        </CardHeader>
                        {topic.items.length > 0 && (
                          <CardContent>
                            <div className="space-y-3">
                              {topic.items.map((item, itemIdx) => (
                                <div key={itemIdx} className="flex flex-row items-start gap-2">
                                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                                  <div>
                                    <span className="font-medium text-sm text-foreground">{item.title}</span>
                                    <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        )}
                      </Card>
                    );
                  })}
                </div>
              </section>
            );
          })}

          <RelatedContent
            links={[
              { text: "Payer use cases and regulation in detail: GenAI in Healthcare", href: "/genai/healthcare" },
              { text: "Agent controls (identity, policy, approvals): Multi-Agent Systems", href: "/architecture/multi-agent" },
            ]}
          />
        </div>
      </ContentPage>
    </PageLayout>
  );
}
