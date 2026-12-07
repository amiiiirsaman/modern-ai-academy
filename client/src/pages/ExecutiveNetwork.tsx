import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import {
  Users, CheckCircle2, ArrowLeft, Lightbulb,
  Globe, Mic, FileText, Linkedin, Calendar,
  Building2, Target, Star, MessageSquare, Award, ShieldAlert
} from "lucide-react";

const peerNetworkBenefits = [
  { benefit: "Pattern Recognition", description: "Learn from others' AI successes and failures without repeating mistakes", example: "A payer CIO shares that their member chatbot failed without a clear escalation path; you design the handoff before launch" },
  { benefit: "Vendor Intelligence", description: "Honest assessments of AI vendors and platforms beyond marketing claims", example: "A peer reports that a vendor's agent product had no per-agent identity or audit trail; you add it to your diligence list" },
  { benefit: "Regulatory Foresight", description: "Early read on how regulators and plans interpret new rules", example: "Peers compare how they are preparing for the CMS-0057-F Prior Authorization API deadline of 2027-01-01" },
  { benefit: "Client Pipeline", description: "Relationships with payer leaders who later buy advisory and delivery work", example: "A roundtable on AI in utilization management leads to a scoping conversation with a plan's COO" },
];

const aiNetworks = [
  {
    name: "Partnership on AI (PAI)",
    type: "Multi-Stakeholder Consortium",
    focus: "Responsible AI development and deployment",
    members: "Technology companies, academic institutions, civil society",
    benefits: "Research access, working groups, responsible AI frameworks",
    cost: "Membership tiers (corporate, nonprofit, academic)",
  },
  {
    name: "World Economic Forum AI Governance Alliance",
    type: "Global Initiative",
    focus: "AI governance frameworks for business and policy",
    members: "Global corporations, governments, international organizations",
    benefits: "Policy influence, global visibility, executive networking",
    cost: "WEF membership required",
  },
  {
    name: "Chief AI Officer Network (informal)",
    type: "Peer Network",
    focus: "CAIO-to-CAIO knowledge sharing",
    members: "Chief AI Officers and AI leaders, including at health plans",
    benefits: "Candid peer discussions, vendor insights",
    cost: "Invite-only, typically free",
  },
];

const healthcareBodies = [
  { organization: "Coalition for Health AI (CHAI)", why: "Health AI assurance guidance and model reporting practices; where plans, providers and vendors align on responsible health AI" },
  { organization: "AHIP", why: "The health plan trade association; conferences and working groups where payer executives meet" },
  { organization: "NAIC", why: "Insurance regulators' association; its Model Bulletin on the Use of AI Systems by Insurers (adopted December 2023, state adoption count to confirm) and its AI working group shape state expectations" },
  { organization: "HL7 Da Vinci Project", why: "FHIR implementation guides for coverage requirements and prior authorization that sit behind the CMS-0057-F APIs due 2027-01-01" },
  { organization: "CAQH", why: "Administrative simplification and operating rules for payer and provider transactions" },
];

const standardsBodies = [
  { organization: "Agentic AI Foundation (Linux Foundation)", why: "Governs MCP and A2A, the protocols agents use to reach tools and other agents" },
  { organization: "OWASP GenAI Security Project", why: "Publishes the Top 10 for LLM Applications and the Top 10 for Agentic Applications (2026), led by ASI01 Agent Goal Hijack" },
  { organization: "NIST AI Risk Management Framework", why: "AI RMF 1.0 and the Generative AI Profile (NIST AI 600-1); the US reference for AI risk programs" },
  { organization: "ISO/IEC 42001", why: "The certifiable AI management system standard clients increasingly ask about" },
];

const thoughtLeadershipChannels = [
  {
    channel: "Payer Roundtables",
    purpose: "Small, closed-door sessions with payer CIOs, COOs and heads of payment integrity",
    strategies: [
      "Pick one sharp question per session (for example, who decides when an agent drafts a denial)",
      "Invite peers from non-competing plans; keep it under Chatham House rule",
      "Follow up with a short written summary that contains no client data",
    ],
  },
  {
    channel: "Conference Speaking",
    purpose: "Visibility with buyers at AHIP and payer-focused events",
    strategies: [
      "Propose specific, decision-useful topics, not generic AI overviews",
      "Co-present with a client only with their written consent",
      "Bring a framework the audience can apply the next day",
    ],
  },
  {
    channel: "Points of View",
    purpose: "Short written positions that start client conversations",
    strategies: [
      "Write on what payers face now: CMS-0057-F, AI in utilization management, agent governance",
      "State a position and the evidence behind it; label anything unverified",
      "Publish through the firm's channels and LinkedIn",
    ],
  },
  {
    channel: "Board and Advisory Roles",
    purpose: "Deep relationships and a view of how boards think about AI",
    strategies: [
      "Start with advisory roles at health tech startups or nonprofits",
      "Clear every role with the firm for conflicts with clients",
      "Be selective: quality over quantity",
    ],
  },
];

const linkedInPrinciples = [
  { practice: "Say what you do", tip: "A headline that names the problem you solve for payers is stronger than a title." },
  { practice: "Original insight", tip: "Share your own analysis and lessons learned, not reposts." },
  { practice: "No client details", tip: "Nothing that identifies a client, their data or their results without written consent." },
];

const networkingActivities = [
  { activity: "Payer conference (AHIP and similar)", purpose: "Meet buyers, hear what plans are prioritizing", frequency: "1-3 per year" },
  { activity: "Payer roundtable", purpose: "Deep relationships with a small peer group", frequency: "Quarterly" },
  { activity: "Standards and industry working group", purpose: "Early view of rules and standards clients will need", frequency: "Ongoing" },
  { activity: "Point of view", purpose: "Start client conversations on a current issue", frequency: "When there is something new to say" },
];

export default function ExecutiveNetwork() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 4 - Chapter 47.5"
        title="Building Your Executive Network & Industry Influence"
        description="For a consulting AI leader, networks and thought leadership exist to stay current and to build the payer client pipeline."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book4">
              <Button variant="outline" size="sm" data-testid="button-back-book4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 4
              </Button>
            </Link>
          </div>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                Section 1: Why Peer Networks Matter <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Staying current and building relationships with payer leaders</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-amber-500/20" data-testid="card-peer-power">
            <CardContent className="pt-6 space-y-6">
              <div className="p-6 rounded-lg bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                <h3 className="text-lg font-semibold text-foreground mb-3">Executive Learning is Social</h3>
                <p className="text-muted-foreground">
                  Models, protocols and rules changed several times in 2026. Peers who are solving the same problems hear about
                  what works and what fails before it is written down. For a consulting AI leader, the same relationships are where
                  client work starts.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20" data-testid="card-confidentiality">
                <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                  The confidentiality rule <NewBadge />
                </h4>
                <p className="text-sm text-muted-foreground">
                  No client data and no client names in any peer network, roundtable, talk or post without the client's written
                  consent. Describe patterns, not engagements. This applies to anonymized details that could still identify a plan.
                </p>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-4 flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400" />
                  Benefits of AI Peer Networks
                </h4>
                <div className="grid gap-4 md:grid-cols-2">
                  {peerNetworkBenefits.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border">
                      <h5 className="font-medium text-foreground mb-2">{item.benefit}</h5>
                      <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                      <p className="text-xs text-amber-400 italic">Example: {item.example}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-400" />
                Section 2: Networks, Industry Bodies and Standards <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Where payer AI rules and standards are set, and where payer leaders meet</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-blue-500/20" data-testid="table-industry-councils">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Health Plan Industry Bodies <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Organization</TableHead>
                    <TableHead>Why a payer AI leader tracks it</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {healthcareBodies.map((row) => (
                    <TableRow key={row.organization}>
                      <TableCell className="font-medium">{row.organization}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.why}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="table-standards-bodies">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-400" />
                Technical Standards to Track <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Body or standard</TableHead>
                    <TableHead>Why it matters</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {standardsBodies.map((row) => (
                    <TableRow key={row.organization}>
                      <TableCell className="font-medium">{row.organization}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.why}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {aiNetworks.map((network, idx) => (
              <Card key={idx} className="border-blue-500/20" data-testid={`network-card-${idx}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{network.name}</CardTitle>
                        <CardDescription>{network.type}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline">{network.cost}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="p-3 rounded-lg bg-background/50 border border-border">
                      <span className="text-xs text-blue-400">Focus:</span>
                      <p className="text-sm text-muted-foreground">{network.focus}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-background/50 border border-border">
                      <span className="text-xs text-blue-400">Members:</span>
                      <p className="text-sm text-muted-foreground">{network.members}</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                    <span className="text-xs text-green-400">Benefits:</span>
                    <p className="text-sm text-muted-foreground">{network.benefits}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-indigo-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="w-5 h-5 text-purple-400" />
                Section 3: Thought Leadership That Builds the Pipeline <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Speak and write where payer buyers are, on the issues they face now</CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4">
            {thoughtLeadershipChannels.map((channel, idx) => (
              <Card key={idx} className="border-purple-500/20" data-testid={`channel-card-${idx}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
                      {idx === 0 && <MessageSquare className="w-5 h-5 text-white" />}
                      {idx === 1 && <Mic className="w-5 h-5 text-white" />}
                      {idx === 2 && <FileText className="w-5 h-5 text-white" />}
                      {idx === 3 && <Award className="w-5 h-5 text-white" />}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{channel.channel}</CardTitle>
                      <CardDescription>{channel.purpose}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {channel.strategies.map((strategy, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                        {strategy}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-purple-500/20" data-testid="card-linkedin">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Linkedin className="w-5 h-5 text-purple-400" />
                LinkedIn: Three Principles <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {linkedInPrinciples.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-foreground mb-2">{item.practice}</h4>
                    <p className="text-sm text-muted-foreground">{item.tip}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" data-testid="table-networking-roi">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-400" />
                Where to Spend Limited Time <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Activity</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Frequency</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {networkingActivities.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.activity}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.purpose}</TableCell>
                      <TableCell><Badge variant="outline">{row.frequency}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">Executive Takeaway <NewBadge kind="updated" /></h4>
                  <p className="text-sm text-muted-foreground">
                    Track the bodies that set payer AI rules and standards (NAIC, HL7 Da Vinci, CHAI, AHIP, CAQH) and the technical
                    ones (the Agentic AI Foundation, OWASP, NIST, ISO/IEC 42001). Spend networking time where payer buyers are:
                    roundtables, AHIP and points of view on CMS-0057-F and AI in utilization management. Never use client data or
                    client names without written consent.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
