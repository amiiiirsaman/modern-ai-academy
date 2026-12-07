import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import JumpToChapter from "@/components/JumpToChapter";
import { NewBadge } from "@/components/NewBadge";
import {
  Crown, Target, Shield, Building2, Brain, BookOpen, ArrowRight,
  BarChart3, Rocket, Boxes, Settings2, Cloud, HeartPulse, Network
} from "lucide-react";

/** The strongest content in the track: the 13-step solution architecture method. */
const execTechLinks = [
  { href: "/executive/tech/architecture", icon: Boxes, title: "Architecture", desc: "Decision and baseline, NFRs as numbers, stores by question, compute, the AI layer, integration (X12, FHIR), the design package." },
  { href: "/executive/tech/security", icon: Shield, title: "Security and identity", desc: "Data classes, trust boundaries, STRIDE, HIPAA and BAA scope, payer AI rules, agent identity, AI governance standards." },
  { href: "/executive/tech/operations", icon: Settings2, title: "Operations", desc: "Observability, release gates, resilience, cost per outcome, and the AI operating model." },
  { href: "/executive/tech/cloud", icon: Cloud, title: "Cloud services guide", desc: "Which managed service does each job on AWS, Azure, Google Cloud and Databricks, as of December 2026." },
];

/** Payer (health plan) entry points. */
const payerLinks = [
  { href: "/executive/ai-playbook-health-plans", title: "AI Playbook for Health Plans", desc: "Payer value map, the December 2026 regulatory map, governance, reference architecture, first 90 days." },
  { href: "/executive/book1#chapter-4", title: "Claims, payment integrity, provider networks", desc: "Book 1, Chapter 4: where AI fits in adjudication, overpayment recovery and network data." },
  { href: "/executive/book1#chapter-6", title: "Medical policy, prior authorization, compliance", desc: "Book 1, Chapter 6: CMS-0057-F FHIR APIs due 2027-01-01, AI in utilization management rules." },
  { href: "/executive/tech/architecture#walkthrough", title: "Running example: payer contract extraction", desc: "One provider contract from upload to claims-system configuration, step by step." },
];

/** Per book, the chapters that matter most to an AI leader at a payer consulting firm. */
const vpPicks: Record<number, { num: number; why: string }[]> = {
  1: [
    { num: 4, why: "Payer operations: claims, payment integrity, provider networks" },
    { num: 6, why: "Medical policy, prior authorization and AI-in-UM rules" },
    { num: 14, why: "US state law, EU AI Act dates, HIPAA and CMS-0057-F" },
  ],
  2: [
    { num: 17, why: "AI risk inside enterprise risk: what a payer CRO will ask" },
    { num: 25, why: "Vendor AI contracts: BAA, data use, exit terms" },
    { num: 29, why: "Value against a measured baseline, not adoption counts" },
  ],
  3: [
    { num: 31, why: "Enterprise AI architecture (go deeper on Executive Tech)" },
    { num: 36, why: "AI strategy work with health plan clients" },
    { num: 38, why: "Proposals that price risk and name the value metric" },
  ],
  4: [
    { num: 54, why: "Business case and ROI for AI investments" },
    { num: 60, why: "Organizational design for an AI practice" },
    { num: 46, why: "Leading through an AI incident" },
  ],
  5: [
    { num: 70, why: "Emerging AI technologies to track" },
    { num: 73, why: "Responsible AI as a standing practice" },
  ],
};

const executiveBooks = [
  {
    book: 1,
    title: "Executive Foundation & Presence",
    subtitle: "Chapters 1-15",
    icon: Crown,
    color: "purple",
    href: "/executive/book1",
    parts: [
      { 
        part: "I", 
        title: "Executive Foundation & Leadership Presence",
        chapters: [
          { num: 1, title: "Executive Presence & Leadership Fundamentals" },
          { num: 2, title: "Strategic Business Acumen & Quantifiable Impact" },
          { num: 3, title: "Strategic Thinking & Decision-Making Frameworks" },
          { num: 4, title: "Health Plans I: Claims, Payment Integrity and Provider Networks" },
          { num: 5, title: "Healthcare Delivery and Life Sciences" },
          { num: 6, title: "Health Plans II: Medical Policy, Prior Authorization and Compliance" },
          { num: 7, title: "Human-AI Collaboration Design & Workflow Optimization" },
          { num: 8, title: "AI Maturity Assessment & Organizational Readiness" },
          { num: 9, title: "Executive Decision Making & Crisis Preparedness" },
          { num: 10, title: "Team Leadership & Global Talent Development" },
          { num: 11, title: "Stakeholder Management & Global Influence" },
          { num: 12, title: "Executive Communication Portfolio & Personal Brand" }
        ]
      },
      {
        part: "II",
        title: "AI Governance Foundations",
        description: "Strategic policy, compliance frameworks, and responsible innovation at the organizational level.",
        chapters: [
          { num: 13, title: "Advanced AI Governance Frameworks" },
          { num: 14, title: "Regulatory Mastery & Compliance" },
          { num: 15, title: "Ethical AI & Responsible Innovation" }
        ]
      }
    ]
  },
  {
    book: 2,
    title: "Strategic Implementation & Risk",
    subtitle: "Chapters 16-30",
    icon: Target,
    color: "blue",
    href: "/executive/book2",
    parts: [
      {
        part: "III",
        title: "AI Governance & Ethics",
        description: "Strategic policy, compliance frameworks, and responsible innovation at the organizational level.",
        chapters: [
          { num: 16, title: "Sustainable AI & Environmental Impact" },
          { num: 17, title: "AI Risk Management & Enterprise Risk Integration" },
          { num: 18, title: "AI Crisis Response & Incident Management" },
          { num: 19, title: "AI Privacy & Data Protection" },
          { num: 20, title: "Board-Level AI Oversight & Governance" }
        ]
      },
      {
        part: "IV",
        title: "Strategic AI Implementation",
        chapters: [
          { num: 21, title: "Strategic AI Implementation & Roadmap Development" },
          { num: 22, title: "Business Model Innovation with AI" },
          { num: 23, title: "AI Scalability & Performance Excellence" },
          { num: 24, title: "AI Vendor Ecosystem & Partnership Management" },
          { num: 25, title: "AI Procurement & Contract Management" },
          { num: 26, title: "AI Investment & Portfolio Management" },
          { num: 27, title: "Change Management for AI Transformation" },
          { num: 28, title: "Organizational Change & Adoption Strategies" },
          { num: 29, title: "Business Impact Measurement & Value Realization" },
          { num: 30, title: "AI Metrics, KPIs & Performance Dashboards" }
        ]
      }
    ]
  },
  {
    book: 3,
    title: "Consulting & Architecture Excellence",
    subtitle: "Chapters 31-45",
    icon: Building2,
    color: "cyan",
    href: "/executive/book3",
    parts: [
      {
        part: "V",
        title: "Enterprise Architecture & Consulting Excellence",
        chapters: [
          { num: 31, title: "Advanced Enterprise AI Architecture & Global Systems" },
          { num: 32, title: "Multi-Cloud and Hybrid AI Architecture" },
          { num: 33, title: "Consulting Excellence & Methodology Mastery" },
          { num: 34, title: "Structured Problem Solving & MECE Principle" },
          { num: 35, title: "Case Interview Mastery & Frameworks" },
          { num: 36, title: "AI Strategy Consulting & Client Engagement" },
          { num: 37, title: "Global Business Development & Sales Excellence" },
          { num: 38, title: "Proposal Development & Value Proposition Design" },
          { num: 39, title: "Digital Transformation Leadership" },
          { num: 40, title: "Executive Advisory & Board Consulting" },
          { num: 41, title: "Industry Analyst Relations & Thought Leadership" },
          { num: 42, title: "Conference Speaking & Public Presence" },
          { num: 43, title: "Writing & Publishing for Executives" },
          { num: 44, title: "Media Training & Executive Communications" },
          { num: 45, title: "Building Your Executive Brand" }
        ]
      }
    ]
  },
  {
    book: 4,
    title: "Financial & Organizational Leadership",
    subtitle: "Chapters 46-60",
    icon: BarChart3,
    color: "green",
    href: "/executive/book4",
    parts: [
      {
        part: "VI",
        title: "Advanced Executive Competencies",
        chapters: [
          { num: 46, title: "Advanced Crisis Management & AI Incident Leadership" },
          { num: 47, title: "Consulting Firm Interview Mastery & Network Excellence" },
          { num: 48, title: "Executive Communication & Presentation Mastery" },
          { num: 49, title: "Negotiation Excellence for AI Leaders" },
          { num: 50, title: "Executive Decision-Making Under Uncertainty" },
          { num: 51, title: "Political Savvy & Organizational Navigation" },
          { num: 52, title: "Executive Resilience & Stress Management" }
        ]
      },
      {
        part: "VII",
        title: "Financial Acumen & Business Operations",
        chapters: [
          { num: 53, title: "Financial Statements & Business Metrics for AI Leaders" },
          { num: 54, title: "AI Business Case Development & ROI Analysis" },
          { num: 55, title: "M&A Strategy & Due Diligence for AI Acquisitions" },
          { num: 56, title: "Fundraising & Investor Relations for AI Ventures" },
          { num: 57, title: "P&L Management & Budget Optimization" },
          { num: 58, title: "Business Process Optimization & Operational Excellence" },
          { num: 59, title: "Global Team Building & Leadership" },
          { num: 60, title: "Organizational Design & Structure for AI" }
        ]
      }
    ]
  },
  {
    book: 5,
    title: "Future Leadership & Integration",
    subtitle: "Chapters 61-75",
    icon: Rocket,
    color: "amber",
    href: "/executive/book5",
    parts: [
      {
        part: "VIII",
        title: "Global Leadership & Organizational Excellence",
        chapters: [
          { num: 61, title: "Global Talent Strategy & Acquisition" },
          { num: 62, title: "Performance Management & Development Systems" },
          { num: 63, title: "Compensation Strategy & Equity Design" },
          { num: 64, title: "Succession Planning & Leadership Pipeline" },
          { num: 65, title: "Organizational Culture & Values Leadership" },
          { num: 66, title: "Diversity, Equity, Inclusion & Belonging (DEIB)" },
          { num: 67, title: "Employee Experience & Engagement" },
          { num: 68, title: "Knowledge Management & Organizational Learning" }
        ]
      },
      {
        part: "IX",
        title: "Future of AI Leadership",
        chapters: [
          { num: 69, title: "Future of Work & AI-Human Collaboration" },
          { num: 70, title: "Emerging AI Technologies & Trends" },
          { num: 71, title: "Quantum Computing & Next-Gen AI" },
          { num: 72, title: "AI and Societal Impact" },
          { num: 73, title: "Responsible AI & Long-Term Thinking" },
          { num: 74, title: "Executive Legacy & Long-Term Strategy" },
          { num: 75, title: "Executive Integration & Continuous Development" }
        ]
      }
    ]
  }
];

const colorClasses: Record<string, { border: string; bg: string; gradient: string }> = {
  purple: { border: "border-purple-500/30", bg: "bg-purple-500/10", gradient: "from-purple-500 to-purple-600" },
  blue: { border: "border-blue-500/30", bg: "bg-blue-500/10", gradient: "from-blue-500 to-blue-600" },
  cyan: { border: "border-cyan-500/30", bg: "bg-cyan-500/10", gradient: "from-cyan-500 to-cyan-600" },
  green: { border: "border-green-500/30", bg: "bg-green-500/10", gradient: "from-green-500 to-green-600" },
  amber: { border: "border-amber-500/30", bg: "bg-amber-500/10", gradient: "from-amber-500 to-amber-600" }
};

const executiveChapterMap = executiveBooks.flatMap(book => 
  book.parts.flatMap(part => 
    part.chapters.map(ch => ({
      num: ch.num,
      title: ch.title,
      href: `${book.href}#chapter-${ch.num}`
    }))
  )
);

export default function ExecutiveHome() {
  return (
    <PageLayout>
      <ContentPage
        title="AI Leadership for health plan consulting"
        badge="Executive track"
        subtitle="Start with Executive Tech for solution architecture, security and operations; use the books for leadership and governance background."
        plain
        actions={
          <>
            <Link href="/executive/tech">
              <Button size="lg" className="w-full sm:w-auto" data-testid="button-start-learning">
                <Boxes className="w-4 h-4 mr-2" />
                Start with Executive Tech
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/executive/ai-playbook-health-plans">
              <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="button-health-plan-playbook">
                <HeartPulse className="w-4 h-4 mr-2" />
                Health plan playbook
              </Button>
            </Link>
          </>
        }
      >
        <div className="space-y-12">
          <section data-testid="section-exec-tech">
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Network className="w-6 h-6" />
                  Executive Tech: solution architecture <NewBadge />
                </h2>
                <p className="mt-1 text-muted-foreground">Thirteen steps from the decision to the design package, on one running payer example. Start here.</p>
              </div>
              <Link href="/executive/tech">
                <Button variant="outline" className="shrink-0" data-testid="button-exec-tech-hub">
                  Open the hub
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {execTechLinks.map((l) => {
                const LIcon = l.icon;
                return (
                  <Link key={l.href} href={l.href}>
                    <div className="h-full cursor-pointer rounded-xl border bg-card p-5 hover-elevate" data-testid={`link-exec-tech-${l.title.split(" ")[0].toLowerCase()}`}>
                      <div className="flex items-center gap-2 font-semibold mb-1">
                        <LIcon className="w-4 h-4 section-accent" />
                        {l.title}
                        <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">{l.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section data-testid="card-payer-track">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <HeartPulse className="w-6 h-6" />
              Health plan (payer) track <NewBadge />
            </h2>
            <p className="mt-1 mb-4 text-muted-foreground">Claims and payment integrity, provider networks and contracts, medical policy and prior authorization, compliance.</p>
            <div className="grid gap-4 md:grid-cols-2">
              {payerLinks.map((l) => (
                <Link key={l.href} href={l.href}>
                  <div className="h-full cursor-pointer rounded-xl border bg-card p-5 hover-elevate">
                    <div className="flex items-center gap-2 font-semibold mb-1">
                      {l.title}
                      <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">{l.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2" data-testid="heading-curriculum">
                  <BookOpen className="w-6 h-6" />
                  The books <NewBadge kind="updated" />
                </h2>
                <p className="mt-1 text-muted-foreground">Overview-depth leadership and governance reading. For each book, the chapters to read first; every chapter is in the jump list.</p>
              </div>
              <JumpToChapter chapters={executiveChapterMap} label="Jump to Chapter..." />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {executiveBooks.map((book) => {
                const Icon = book.icon;
                const allChapters = book.parts.flatMap((p) => p.chapters);
                const picks = vpPicks[book.book] ?? [];
                return (
                  <Card key={book.book} className="hover-elevate" data-testid={`card-book-${book.book}`}>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-lg bg-muted flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 section-accent" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-muted-foreground">Book {book.book} · {book.subtitle}</p>
                          <CardTitle className="text-lg leading-snug">{book.title}</CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm font-medium text-muted-foreground">Read first</p>
                      <ul className="space-y-3">
                        {picks.map((p) => {
                          const ch = allChapters.find((c) => c.num === p.num);
                          if (!ch) return null;
                          return (
                            <li key={p.num}>
                              <Link href={`${book.href}#chapter-${p.num}`} className="text-sm font-medium hover:underline">
                                Ch {p.num}: {ch.title}
                              </Link>
                              <p className="text-sm text-muted-foreground">{p.why}</p>
                            </li>
                          );
                        })}
                      </ul>
                      <Link href={book.href}>
                        <Button variant="outline" size="sm" data-testid={`button-view-book-${book.book}`}>
                          View book
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
