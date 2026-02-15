import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageLayout from "@/components/PageLayout";
import JumpToChapter from "@/components/JumpToChapter";
import { 
  Crown, Users, Target, Shield, Building2, Globe,
  TrendingUp, Brain, Briefcase, Award, BookOpen, ArrowRight,
  Sparkles, BarChart3, Scale, Lightbulb, Rocket
} from "lucide-react";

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
          { num: 4, title: "Industry Specialization - Financial Services" },
          { num: 5, title: "Industry Specialization - Healthcare & Life Sciences" },
          { num: 6, title: "Industry Specialization - Manufacturing & Retail" },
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
  const totalChapters = 75;

  return (
    <PageLayout>
      <div className="min-h-screen">
      
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-amber-500/5 to-blue-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-purple-500/20 text-purple-300 border-purple-500/30" data-testid="badge-executive-title">
              <Crown className="w-3 h-3 mr-1" />
              AI Executive Leadership Mastery
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6" data-testid="heading-executive-title">
              <span className="bg-gradient-to-r from-purple-500 via-amber-500 to-blue-500 dark:from-purple-400 dark:via-amber-400 dark:to-blue-400 bg-clip-text text-transparent">
                Executive Leadership
              </span>
              <br />
              <span className="text-gray-800 dark:text-white">for AI & Data Leaders</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8" data-testid="text-executive-description">
              Master the executive competencies required for Directors, VPs, and C-Suite AI & Data leadership roles. 
              From executive presence to global team leadership across {totalChapters} comprehensive chapters.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
              <Link href="/executive/book1">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-amber-500" data-testid="button-start-learning">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Start Learning
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/home">
                <Button size="lg" variant="outline" data-testid="button-back-home">
                  <Brain className="w-4 h-4 mr-2" />
                  Back to Academy
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4" data-testid="heading-curriculum">
            Complete Executive Curriculum
          </h2>
          <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
            5 comprehensive books covering every aspect of AI executive leadership - from foundational presence to future strategy.
          </p>
          
          <div className="flex justify-center mb-8">
            <JumpToChapter chapters={executiveChapterMap} label="Jump to Chapter..." />
          </div>
          
          <div className="space-y-8 max-w-5xl mx-auto">
            {executiveBooks.map((book) => {
              const colors = colorClasses[book.color];
              const Icon = book.icon;
              const totalBookChapters = book.parts.reduce((acc, part) => acc + part.chapters.length, 0);
              
              return (
                <Card 
                  key={book.book} 
                  className={`${colors.border} ${colors.bg} hover-elevate`}
                  data-testid={`card-book-${book.book}`}
                >
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-2">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <Badge variant="outline">Book {book.book}</Badge>
                          <Badge variant="secondary" className="text-xs">{totalBookChapters} Chapters</Badge>
                        </div>
                        <CardTitle className="text-xl">{book.title}</CardTitle>
                        <CardDescription>{book.subtitle}</CardDescription>
                      </div>
                      <Link href={book.href}>
                        <Button variant="outline" size="sm" data-testid={`button-view-book-${book.book}`}>
                          View Book
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {book.parts.map((part) => (
                        <div key={part.part} className="bg-background/50 rounded-lg p-4">
                          <h4 className="font-medium text-sm mb-1 flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">Part {part.part}</Badge>
                            {part.title}
                          </h4>
                          {(part as any).description && (
                            <p className="text-xs text-muted-foreground/70 mb-2 italic">{(part as any).description}</p>
                          )}
                          <ul className="space-y-1">
                            {part.chapters.slice(0, 4).map((ch) => (
                              <li key={ch.num} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-xs font-mono text-muted-foreground/60 shrink-0">Ch{ch.num}</span>
                                <span className="line-clamp-1">{ch.title}</span>
                              </li>
                            ))}
                            {part.chapters.length > 4 && (
                              <li className="text-xs text-muted-foreground/60 pl-8">
                                + {part.chapters.length - 4} more chapters
                              </li>
                            )}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Who This Is For</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="border-purple-500/20 bg-purple-500/5">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Directors</h3>
                <p className="text-sm text-muted-foreground">
                  Seeking to advance to VP and build executive presence
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/20 bg-blue-500/5">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">VPs</h3>
                <p className="text-sm text-muted-foreground">
                  Aiming for C-suite and strengthening strategic leadership
                </p>
              </CardContent>
            </Card>
            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mx-auto mb-4">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">C-Suite</h3>
                <p className="text-sm text-muted-foreground">
                  Current executives enhancing AI leadership capabilities
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      </div>
    </PageLayout>
  );
}
