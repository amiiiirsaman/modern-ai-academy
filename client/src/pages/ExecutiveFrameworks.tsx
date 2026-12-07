import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import {
  Crown, Scale, Globe, Building2, HeartPulse,
  ExternalLink, Target, Users, Shield, FileCheck2, Landmark
} from "lucide-react";
import { ComparisonDiagram } from "@/components/FlowDiagram";

type Framework = {
  name: string;
  source: string;
  url?: string;
  internal?: { href: string; label: string };
  focus: string;
  icon: typeof Crown;
  whenToUse: string;
  keyPoints: string[];
};

/** Governance and regulatory frameworks an AI leader is asked about first. Checked against the Dec 2026 dossier. */
const governanceFrameworks: Framework[] = [
  {
    name: "NIST AI RMF 1.0 and the GenAI Profile (NIST AI 600-1)",
    source: "NIST. AI RMF 1.0, January 2023; AI 600-1, July 2024. A revision has been announced; no draft was out as of 2026-10.",
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
    focus: "Voluntary US risk framework: Govern, Map, Measure, Manage",
    icon: Shield,
    whenToUse: "Structuring an AI risk register and control set for a US client. The GenAI Profile adds risks specific to generative models, such as confabulation, data leakage and harmful content.",
    keyPoints: ["Four functions: Govern, Map, Measure, Manage", "Voluntary, widely referenced by US regulators and clients", "AI 600-1 maps GenAI risks to suggested actions", "No certification: you align to it, you are not audited against it"],
  },
  {
    name: "ISO/IEC 42001:2023",
    source: "ISO/IEC, December 2023. No 2026 revision found.",
    url: "https://www.iso.org/standard/81230.html",
    focus: "Certifiable AI management system",
    icon: FileCheck2,
    whenToUse: "A client's third-party risk review asks whether your AI practice is certified, or you need a management system an auditor can test. It is to AI what ISO 27001 is to security.",
    keyPoints: ["Certifiable by an accredited auditor", "Policies, roles, AI risk and impact assessment, supplier controls", "Pairs with ISO 27001 if you already hold it", "Increasingly named in enterprise questionnaires"],
  },
  {
    name: "EU AI Act, as amended by the Digital Omnibus",
    source: "Regulation (EU) 2024/1689, amended by Regulation (EU) 2026/1744 (in force 2026-07-27)",
    url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
    focus: "Binding, risk-based EU law",
    icon: Globe,
    whenToUse: "Any output used in the EU. For a US payer book of business it rarely applies; check before assuming it does not.",
    keyPoints: ["GPAI enforcement and Article 50 transparency from 2026-08-02", "New prohibition and Art. 50(2) marking deadline 2026-12-02", "Annex III high-risk from 2027-12-02 (health and life insurance pricing and risk assessment is Annex III)", "Annex I (regulated products) from 2028-08-02"],
  },
  {
    name: "NAIC Model Bulletin on the Use of AI Systems by Insurers",
    source: "National Association of Insurance Commissioners, adopted 2023-12-04; adopted by many states (check the NAIC adoption map per client state)",
    url: "https://content.naic.org/insurance-topics/artificial-intelligence",
    focus: "What state insurance regulators expect of an insurer's AI program",
    icon: Landmark,
    whenToUse: "Any health plan client in an adopting state. It is the governance bar a payer's compliance team will hold your work to.",
    keyPoints: ["Written AI program with board or senior management accountability", "Risk management and internal controls across the AI lifecycle", "Third-party vendor oversight, including audit rights", "Regulator may request the inventory and documentation"],
  },
  {
    name: "HIPAA, BAA scope and payer AI rules",
    source: "HHS (HIPAA Privacy and Security Rules); CMS (42 CFR 422.101(c), Feb 2024 FAQ); state UM laws such as California SB 1120",
    internal: { href: "/executive/tech/security#payer-ai", label: "Security page" },
    focus: "PHI handling and who may decide medical necessity",
    icon: HeartPulse,
    whenToUse: "Any design that touches PHI or supports a coverage decision. HIPAA and the BAA decide where data may go; CMS and state law decide that a clinician, not an algorithm, makes the medical necessity call.",
    keyPoints: ["No BAA, no PHI; the BAA covers only listed services", "AI may assist; decisions rest on the individual's circumstances", "California SB 1120: licensed clinician decides when AI is used", "HITRUST and SOC 2 are how you prove your controls"],
  },
];

/** Leadership and operating-model frameworks. Unsourced ratios and benchmarks removed in the Dec 2026 refresh. */
const leadershipFrameworks: Framework[] = [
  {
    name: "Chief AI Officer role (US federal basis)",
    source: "OMB Memorandum M-25-21, April 3, 2025. Replaced M-24-10 and keeps the CAIO role, governance boards and use case inventories.",
    url: "https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf",
    focus: "What a senior AI leader is accountable for",
    icon: Crown,
    whenToUse: "Defining a CAIO or head of AI mandate. The federal memo is written for agencies, but its duties (inventory, risk practices for high-impact AI, removing barriers to adoption) are a clean template for a private-sector charter.",
    keyPoints: ["Named accountable AI leader", "AI use case inventory", "Minimum risk practices for high-impact AI", "Governance board across functions"],
  },
  {
    name: "BCG 10-20-70 rule of thumb",
    source: "Boston Consulting Group, AI at Scale approach (bcg.com). A BCG heuristic, not a measured result.",
    url: "https://www.bcg.com/capabilities/digital-technology-data/data-analytics",
    focus: "Where AI investment effort goes",
    icon: Users,
    whenToUse: "Pushing back on a budget that is all models and platform. BCG's heuristic: about 10% of effort on algorithms, 20% on technology and data, 70% on changing business processes and ways of working.",
    keyPoints: ["Use as a framing device, not a benchmark", "Most of the work is process and adoption", "Budget change management explicitly"],
  },
  {
    name: "AI operating model",
    source: "Academy Executive Tech section",
    internal: { href: "/executive/tech/operations#operating-model", label: "Operations page" },
    focus: "Who owns platform, use cases, risk and value",
    icon: Building2,
    whenToUse: "Deciding central vs federated AI teams, intake and prioritization, and how value is measured and reported.",
    keyPoints: ["Central platform, federated use cases", "One intake and risk tiering", "Value against a measured baseline"],
  },
];

const DECISION_GUIDE = [
  { label: "Build the AI risk register", values: ["NIST AI RMF 1.0 plus AI 600-1", "Common US reference; structures risks and controls"] },
  { label: "Client TPRM asks for certification", values: ["ISO/IEC 42001", "The certifiable AI management system"] },
  { label: "Outputs used in the EU", values: ["EU AI Act (Digital Omnibus dates)", "Binding law; obligations by role and risk class"] },
  { label: "Health plan client's AI governance", values: ["NAIC Model Bulletin plus state law", "What the state insurance regulator expects"] },
  { label: "PHI or a coverage decision is involved", values: ["HIPAA, BAA, CMS and state UM rules", "Where data may go; who may decide"] },
  { label: "Define the AI leader's mandate", values: ["OMB M-25-21 duties as template", "Inventory, risk practices, governance board"] },
  { label: "Design the operating model", values: ["Operations page, operating model", "Ownership, intake, value measurement"] },
];

function FrameworkCard({ framework, idx }: { framework: Framework; idx: string }) {
  const Icon = framework.icon;
  return (
    <Card className="border-amber-500/20 bg-amber-500/5" data-testid={`card-framework-${idx}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">{framework.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{framework.source}</p>
            </div>
          </div>
          {framework.url && (
            <a
              href={framework.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-amber-400 hover:underline"
              data-testid={`link-framework-${idx}`}
            >
              <ExternalLink className="w-4 h-4" />
              Source
            </a>
          )}
          {framework.internal && (
            <Link href={framework.internal.href} className="flex items-center gap-1 text-sm text-amber-400 hover:underline" data-testid={`link-framework-${idx}`}>
              {framework.internal.label}
            </Link>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-3">
          <span className="font-medium text-foreground">Focus: </span>
          {framework.focus}
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-amber-400" />
              When to use
            </h4>
            <p className="text-sm text-muted-foreground">{framework.whenToUse}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-amber-400" />
              Key points
            </h4>
            <div className="flex flex-wrap gap-1">
              {framework.keyPoints.map((point, pIdx) => (
                <Badge key={pIdx} variant="secondary" className="text-xs">
                  {point}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ExecutiveFrameworks() {
  return (
    <PageLayout>
      <ContentPage
        badge="Framework Analysis"
        title="AI Governance and Leadership Frameworks"
        description="The frameworks an AI leader at a health plan consulting firm is asked about, which question each one answers, and where the source is."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="mb-10">
          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardHeader>
              <CardTitle className="flex flex-wrap items-center gap-2">
                <Scale className="w-5 h-5 text-amber-400" />
                Which framework for which question
                <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Risk register: NIST AI RMF. Certification ask in TPRM: ISO/IEC 42001. EU exposure: the AI Act. Health plan client: NAIC
                bulletin, HIPAA and state utilization management law. Operating model: the{" "}
                <Link href="/executive/tech/operations#operating-model" className="text-amber-400 underline">
                  operating model frame
                </Link>
                .
              </p>
              <ComparisonDiagram
                title="Decision guide"
                headers={["Framework", "Why"]}
                headerColors={["text-amber-400", "text-orange-400"]}
                items={DECISION_GUIDE}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 mb-10">
          <h2 className="text-2xl font-bold flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-amber-400" />
            Governance and regulatory frameworks
            <NewBadge />
          </h2>
          {governanceFrameworks.map((f, idx) => (
            <FrameworkCard key={f.name} framework={f} idx={`gov-${idx}`} />
          ))}
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold flex flex-wrap items-center gap-2">
            <Crown className="w-6 h-6 text-amber-400" />
            Leadership and operating model
            <NewBadge kind="updated" />
          </h2>
          {leadershipFrameworks.map((f, idx) => (
            <FrameworkCard key={f.name} framework={f} idx={`lead-${idx}`} />
          ))}
        </div>

        <Card className="mt-10 border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
          <CardContent className="pt-6 text-sm text-muted-foreground">
            Deeper treatment: AI governance standards and payer AI rules on the{" "}
            <Link href="/executive/tech/security#governance" className="text-amber-400 underline">
              Security page
            </Link>
            ; the payer regulatory map on the{" "}
            <Link href="/executive/ai-playbook-health-plans#regulation" className="text-amber-400 underline">
              health plan playbook
            </Link>
            . Regulatory summaries are orientation, not legal advice.
          </CardContent>
        </Card>
      </ContentPage>
    </PageLayout>
  );
}
