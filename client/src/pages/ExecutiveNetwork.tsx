import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Users, CheckCircle2, ArrowLeft, Lightbulb, 
  Globe, Mic, FileText, Linkedin, Calendar,
  Building2, Target, Star, MessageSquare, Award
} from "lucide-react";

const peerNetworkBenefits = [
  { benefit: "Pattern Recognition", description: "Learn from others' AI successes and failures without repeating mistakes", example: "A peer shares that their AI chatbot deployment failed due to lack of escalation paths—you add that feature before launch" },
  { benefit: "Vendor Intelligence", description: "Get honest assessments of AI vendors and platforms beyond marketing claims", example: "Network member reveals that Vendor X's support is poor post-sale—you negotiate better SLAs" },
  { benefit: "Talent Insights", description: "Understand what AI talent looks like and where to find it", example: "Learn that the best ML engineers come from specific programs or companies" },
  { benefit: "Regulatory Foresight", description: "Early warning on AI regulations and compliance trends", example: "Peer in EU shares how they're preparing for AI Act—you get 12-month head start" },
  { benefit: "Benchmark Data", description: "Compare your AI maturity, spending, and outcomes against peers", example: "Discover your AI team size is 50% below industry average for your revenue" },
  { benefit: "Career Advancement", description: "Access to board positions, advisory roles, and leadership opportunities", example: "Peer recommends you for CAIO role at growing company" }
];

const aiNetworks = [
  {
    name: "Partnership on AI (PAI)",
    type: "Multi-Stakeholder Consortium",
    focus: "Responsible AI development and deployment",
    members: "Amazon, Google, Microsoft, IBM, academic institutions, civil society",
    benefits: "Research access, working groups, policy influence, responsible AI frameworks",
    cost: "Membership tiers (corporate, nonprofit, academic)",
    website: "partnershiponai.org"
  },
  {
    name: "AI Infrastructure Alliance",
    type: "Industry Consortium",
    focus: "AI/ML infrastructure and tooling ecosystem",
    members: "MLOps vendors, cloud providers, enterprises",
    benefits: "Technical standards, interoperability, vendor relationships",
    cost: "Membership-based",
    website: "ai-infrastructure.org"
  },
  {
    name: "World Economic Forum AI Governance Alliance",
    type: "Global Initiative",
    focus: "AI governance frameworks for business and policy",
    members: "Global corporations, governments, international organizations",
    benefits: "Policy influence, global visibility, executive networking",
    cost: "WEF membership required",
    website: "weforum.org"
  },
  {
    name: "Chief AI Officer Network (informal)",
    type: "Peer Network",
    focus: "CAIO-to-CAIO knowledge sharing",
    members: "Chief AI Officers from Fortune 500 and growth companies",
    benefits: "Candid peer discussions, job referrals, vendor insights",
    cost: "Invite-only, typically free",
    website: "Various (LinkedIn groups, Slack communities)"
  },
  {
    name: "Industry-Specific AI Councils",
    type: "Vertical Networks",
    focus: "AI applications in specific industries",
    members: "AI leaders in healthcare, finance, retail, manufacturing",
    benefits: "Domain-specific insights, regulatory knowledge, use case sharing",
    cost: "Varies by organization",
    website: "Various industry associations"
  }
];

const industryCouncils = [
  { industry: "Healthcare", organization: "HIMSS AI Forum", focus: "Clinical AI, regulatory compliance, interoperability" },
  { industry: "Financial Services", organization: "IIF AI Working Group", focus: "Risk management, regulatory, fraud detection" },
  { industry: "Retail", organization: "NRF AI Council", focus: "Customer experience, supply chain, personalization" },
  { industry: "Manufacturing", organization: "MLC AI Committee", focus: "Predictive maintenance, quality, automation" },
  { industry: "Legal", organization: "ILTA AI Group", focus: "Legal research, contract analysis, e-discovery" }
];

const thoughtLeadershipChannels = [
  {
    channel: "Conference Speaking",
    effort: "High",
    reach: "500-5,000 per event",
    credibility: "Very High",
    strategies: [
      "Start with panels before solo keynotes",
      "Target industry conferences first, then broader AI events",
      "Propose specific, actionable topics (not generic AI overviews)",
      "Build relationships with conference organizers",
      "Create a speaker one-pager with topics and credentials"
    ],
    topConferences: "AI Summit, Gartner Data & Analytics, O'Reilly AI, industry-specific events"
  },
  {
    channel: "Publishing & Writing",
    effort: "Medium-High",
    reach: "1,000-100,000+ per article",
    credibility: "High",
    strategies: [
      "Start with LinkedIn articles to build a track record",
      "Pitch to Harvard Business Review, MIT Sloan Management Review",
      "Write for industry publications (healthcare, finance, etc.)",
      "Co-author with academics for research credibility",
      "Turn internal learnings into publishable case studies"
    ],
    topOutlets: "HBR, MIT SMR, Forbes Tech Council, industry journals"
  },
  {
    channel: "LinkedIn Presence",
    effort: "Medium",
    reach: "100-50,000+ per post",
    credibility: "Medium-High",
    strategies: [
      "Post 2-3 times per week consistently",
      "Share original insights, not just retweets",
      "Comment thoughtfully on others' posts",
      "Use storytelling—lessons learned, mistakes made",
      "Engage with comments within first hour"
    ],
    topOutlets: "Personal profile, LinkedIn newsletters, LinkedIn Live"
  },
  {
    channel: "Podcasts & Media",
    effort: "Low-Medium",
    reach: "1,000-500,000 per appearance",
    credibility: "Medium-High",
    strategies: [
      "Start with niche AI podcasts, build to mainstream business",
      "Prepare 3-5 key messages and pivot to them",
      "Have a compelling personal story ready",
      "Follow up with hosts to build relationships",
      "Create a media kit with bio, headshot, topics"
    ],
    topOutlets: "AI-focused podcasts, business podcasts, industry media"
  },
  {
    channel: "Board & Advisory Roles",
    effort: "Low (ongoing)",
    reach: "Targeted, high-value",
    credibility: "Very High",
    strategies: [
      "Start with advisory roles at startups",
      "Join nonprofit boards with AI focus",
      "Leverage network for introductions",
      "Be selective—quality over quantity",
      "Ensure no conflicts with primary role"
    ],
    topOutlets: "AI startups, AI-focused nonprofits, university advisory boards"
  }
];

const linkedInBestPractices = [
  { practice: "Profile Optimization", tip: "Headline should say what you do for AI, not just title. 'Driving AI Transformation at Fortune 500 | Former McKinsey' > 'Chief AI Officer'" },
  { practice: "Content Mix", tip: "40% original insights, 30% industry commentary, 20% company wins, 10% personal/career" },
  { practice: "Posting Cadence", tip: "2-3 posts per week, ideally Tuesday-Thursday mornings. Consistency beats frequency." },
  { practice: "Engagement", tip: "Spend 15 min/day commenting on others' posts. Comments often get more visibility than posts." },
  { practice: "Storytelling", tip: "Share failures and learnings, not just successes. Vulnerability builds connection." },
  { practice: "Call to Action", tip: "End posts with questions to drive comments. Algorithm rewards engagement." }
];

const networkingROI = [
  { activity: "Industry Conference", timeInvest: "2-3 days", expectedReturn: "3-5 meaningful connections, 1-2 actionable insights", frequency: "2-4 per year" },
  { activity: "Peer Dinner/Roundtable", timeInvest: "3-4 hours", expectedReturn: "Deep relationship with 5-10 peers", frequency: "Quarterly" },
  { activity: "LinkedIn Engagement", timeInvest: "15-30 min/day", expectedReturn: "Brand building, inbound opportunities", frequency: "Daily" },
  { activity: "Advisory Board Role", timeInvest: "2-4 hours/month", expectedReturn: "Learning, network expansion, compensation", frequency: "Ongoing" },
  { activity: "Consortium Membership", timeInvest: "4-8 hours/month", expectedReturn: "Industry influence, early insights, vendor access", frequency: "Ongoing" }
];

export default function ExecutiveNetwork() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 4 - Chapter 47.5"
        title="Building Your Executive Network & Industry Influence"
        description="Leverage peer networks, join AI consortiums, and build thought leadership to accelerate your career and organizational impact."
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
                Section 1: The Power of Peer Networks in AI
              </CardTitle>
              <CardDescription>Why executive learning is social and peer-driven</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-amber-500/20" data-testid="card-peer-power">
            <CardContent className="pt-6 space-y-6">
              <div className="p-6 rounded-lg bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                <h3 className="text-lg font-semibold text-foreground mb-3">Executive Learning is Social</h3>
                <p className="text-muted-foreground mb-4">
                  AI moves too fast for traditional learning. By the time a book is published, the technology has evolved. 
                  By the time a course is developed, best practices have changed. The most effective AI executives learn 
                  from peers who are solving similar problems in real-time.
                </p>
                <div className="grid gap-2 sm:grid-cols-3">
                  <div className="p-3 rounded-lg bg-background/50">
                    <div className="text-2xl font-bold text-amber-400">73%</div>
                    <div className="text-sm text-muted-foreground">of executives say peer networks are their primary AI learning source</div>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50">
                    <div className="text-2xl font-bold text-amber-400">2.4x</div>
                    <div className="text-sm text-muted-foreground">faster AI adoption at companies with strong executive networks</div>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50">
                    <div className="text-2xl font-bold text-amber-400">$1.2M</div>
                    <div className="text-sm text-muted-foreground">average savings from avoiding peers' documented AI mistakes</div>
                  </div>
                </div>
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
                Section 2: Key AI Executive Networks & Consortiums
              </CardTitle>
              <CardDescription>Major organizations and communities for AI leaders</CardDescription>
            </CardHeader>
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

          <Card className="border-blue-500/20" data-testid="table-industry-councils">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Industry-Specific AI Councils
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Industry</TableHead>
                    <TableHead>Organization</TableHead>
                    <TableHead>Focus Areas</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {industryCouncils.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.industry}</TableCell>
                      <TableCell>{row.organization}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.focus}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-indigo-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="w-5 h-5 text-purple-400" />
                Section 3: Building Your Thought Leadership Platform
              </CardTitle>
              <CardDescription>Strategies for speaking, publishing, and building influence</CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4">
            {thoughtLeadershipChannels.map((channel, idx) => (
              <Card key={idx} className="border-purple-500/20" data-testid={`channel-card-${idx}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
                        {idx === 0 && <Mic className="w-5 h-5 text-white" />}
                        {idx === 1 && <FileText className="w-5 h-5 text-white" />}
                        {idx === 2 && <Linkedin className="w-5 h-5 text-white" />}
                        {idx === 3 && <MessageSquare className="w-5 h-5 text-white" />}
                        {idx === 4 && <Award className="w-5 h-5 text-white" />}
                      </div>
                      <CardTitle className="text-lg">{channel.channel}</CardTitle>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant="outline">Effort: {channel.effort}</Badge>
                      <Badge variant="outline">Reach: {channel.reach}</Badge>
                      <Badge className="bg-purple-500/20 text-purple-300">Credibility: {channel.credibility}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-foreground mb-2 text-sm">Strategies</h4>
                    <ul className="space-y-1">
                      {channel.strategies.map((strategy, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                          {strategy}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                    <span className="text-xs text-purple-400">Top Outlets:</span>
                    <p className="text-sm text-muted-foreground">{channel.topOutlets}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-purple-500/20" data-testid="card-linkedin">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Linkedin className="w-5 h-5 text-purple-400" />
                LinkedIn Best Practices for AI Executives
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {linkedInBestPractices.map((item, idx) => (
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
                Networking Activities ROI
              </CardTitle>
              <CardDescription>Where to invest your limited time</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Activity</TableHead>
                    <TableHead>Time Investment</TableHead>
                    <TableHead>Expected Return</TableHead>
                    <TableHead>Frequency</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {networkingROI.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.activity}</TableCell>
                      <TableCell>{row.timeInvest}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.expectedReturn}</TableCell>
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
                  <h4 className="font-medium text-foreground mb-2">Executive Takeaway</h4>
                  <p className="text-sm text-muted-foreground">
                    Your network is your net worth in AI leadership. The field moves too fast for solo learning—peer networks 
                    provide real-time intelligence on what's working, what's failing, and where the market is heading. Join 
                    at least one AI consortium for industry credibility and one informal peer group for candid conversations. 
                    Build your thought leadership platform systematically: start with LinkedIn, add speaking, then publishing. 
                    Invest 10-15% of your professional development time in networking activities. The relationships you build 
                    today become the opportunities, insights, and influence you'll leverage tomorrow.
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
