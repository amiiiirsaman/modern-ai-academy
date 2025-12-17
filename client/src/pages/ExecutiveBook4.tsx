import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, Briefcase, MessageSquare, Handshake, Brain,
  Users, Heart, BarChart3, FileText, TrendingUp, DollarSign,
  Rocket, Globe, Building2, CheckCircle2
} from "lucide-react";

const chapters = [
  {
    num: 46,
    title: "Advanced Crisis Management & AI Incident Leadership",
    icon: AlertTriangle,
    topics: [
      {
        name: "Crisis Leadership",
        items: [
          { title: "Crisis Assessment", desc: "Rapidly assessing crisis severity and determining appropriate response level." },
          { title: "Decision Making Under Pressure", desc: "Making high-quality decisions with incomplete information and time pressure." },
          { title: "Team Mobilization", desc: "Quickly assembling and directing crisis response teams." },
          { title: "Stakeholder Management", desc: "Managing diverse stakeholder expectations during crisis." }
        ]
      },
      {
        name: "AI-Specific Incidents",
        items: [
          { title: "Model Failures", desc: "Responding to AI model performance degradation or complete failure." },
          { title: "Bias Discovery", desc: "Managing discovery and remediation of AI bias issues." },
          { title: "Security Breaches", desc: "Responding to AI-related security incidents and data breaches." },
          { title: "Regulatory Violations", desc: "Handling regulatory investigations and compliance failures." }
        ]
      }
    ]
  },
  {
    num: 47,
    title: "Consulting Firm Interview Mastery & Network Excellence",
    icon: Briefcase,
    topics: [
      {
        name: "MBB Interview Preparation",
        items: [
          { title: "Case Interview Mastery", desc: "Advanced techniques for McKinsey, BCG, and Bain case interviews." },
          { title: "Personal Experience Interview", desc: "Telling compelling leadership stories with impact and authenticity." },
          { title: "Fit Assessment", desc: "Demonstrating cultural fit and partnership potential." },
          { title: "Partner Interviews", desc: "Handling senior partner interviews with gravitas." }
        ]
      },
      {
        name: "Network Building",
        items: [
          { title: "Alumni Networks", desc: "Leveraging consulting firm alumni for opportunities and insights." },
          { title: "Industry Networks", desc: "Building relationships across AI and technology leadership." },
          { title: "Referral Generation", desc: "Creating value that generates referrals and recommendations." },
          { title: "Network Maintenance", desc: "Maintaining and nurturing professional relationships over time." }
        ]
      }
    ]
  },
  {
    num: 48,
    title: "Executive Communication & Presentation Mastery",
    icon: MessageSquare,
    topics: [
      {
        name: "Presentation Excellence",
        items: [
          { title: "Audience Analysis", desc: "Understanding and adapting to different executive audiences." },
          { title: "Story Structure", desc: "Creating compelling narrative arcs that drive action." },
          { title: "Visual Design", desc: "Creating visually effective executive presentations." },
          { title: "Delivery Mastery", desc: "Commanding presence and engaging delivery techniques." }
        ]
      },
      {
        name: "Communication Contexts",
        items: [
          { title: "Board Presentations", desc: "Presenting to boards with appropriate level and focus." },
          { title: "Investor Pitches", desc: "Communicating AI value to investors and analysts." },
          { title: "All-Hands Meetings", desc: "Inspiring and aligning large organizational audiences." },
          { title: "Media Appearances", desc: "Representing the organization effectively in media contexts." }
        ]
      }
    ]
  },
  {
    num: 49,
    title: "Negotiation Excellence for AI Leaders",
    icon: Handshake,
    topics: [
      {
        name: "Negotiation Fundamentals",
        items: [
          { title: "Preparation", desc: "Thorough preparation including BATNA, interests, and options." },
          { title: "Interest-Based Negotiation", desc: "Moving beyond positions to underlying interests for win-win outcomes." },
          { title: "Value Creation", desc: "Expanding the pie before dividing it through creative options." },
          { title: "Tactics and Counter-Tactics", desc: "Recognizing and responding to negotiation tactics." }
        ]
      },
      {
        name: "AI-Specific Negotiations",
        items: [
          { title: "Vendor Negotiations", desc: "Negotiating with AI vendors on pricing, terms, and SLAs." },
          { title: "Partnership Deals", desc: "Structuring AI partnerships with appropriate risk sharing." },
          { title: "Talent Negotiations", desc: "Competing for and retaining top AI talent." },
          { title: "Budget Negotiations", desc: "Securing resources for AI initiatives internally." }
        ]
      }
    ]
  },
  {
    num: 50,
    title: "Executive Decision-Making Under Uncertainty",
    icon: Brain,
    topics: [
      {
        name: "Decision Frameworks",
        items: [
          { title: "Probabilistic Thinking", desc: "Thinking in probabilities rather than certainties for better decisions." },
          { title: "Expected Value Analysis", desc: "Calculating probability-weighted outcomes for decision evaluation." },
          { title: "Option Value", desc: "Recognizing and valuing flexibility and optionality in decisions." },
          { title: "Reversibility", desc: "Distinguishing reversible from irreversible decisions." }
        ]
      },
      {
        name: "Cognitive Excellence",
        items: [
          { title: "Bias Recognition", desc: "Identifying cognitive biases that affect decision quality." },
          { title: "Red Teaming", desc: "Actively seeking disconfirming evidence and alternative views." },
          { title: "Decision Hygiene", desc: "Process improvements that reduce noise in decisions." },
          { title: "Post-Mortem Analysis", desc: "Learning from decisions regardless of outcomes." }
        ]
      }
    ]
  },
  {
    num: 51,
    title: "Political Savvy & Organizational Navigation",
    icon: Users,
    topics: [
      {
        name: "Organizational Politics",
        items: [
          { title: "Power Mapping", desc: "Understanding formal and informal power structures." },
          { title: "Coalition Building", desc: "Building alliances to advance AI initiatives." },
          { title: "Influence Without Authority", desc: "Driving outcomes without direct control." },
          { title: "Conflict Navigation", desc: "Managing political conflicts productively." }
        ]
      },
      {
        name: "Strategic Positioning",
        items: [
          { title: "Visibility Management", desc: "Strategic visibility with senior leadership." },
          { title: "Credit and Blame", desc: "Navigating attribution dynamics professionally." },
          { title: "Sponsor Relationships", desc: "Building and maintaining executive sponsorship." },
          { title: "Succession Positioning", desc: "Positioning for advancement opportunities." }
        ]
      }
    ]
  },
  {
    num: 52,
    title: "Executive Resilience & Stress Management",
    icon: Heart,
    topics: [
      {
        name: "Resilience Building",
        items: [
          { title: "Stress Management", desc: "Techniques for managing executive-level stress effectively." },
          { title: "Recovery Practices", desc: "Building recovery time into demanding schedules." },
          { title: "Support Systems", desc: "Building networks of support for challenging times." },
          { title: "Perspective Maintenance", desc: "Keeping perspective during setbacks and challenges." }
        ]
      },
      {
        name: "Sustainable Performance",
        items: [
          { title: "Energy Management", desc: "Managing energy across physical, emotional, mental, spiritual dimensions." },
          { title: "Boundary Setting", desc: "Establishing appropriate work-life boundaries." },
          { title: "Delegation", desc: "Effective delegation to manage workload." },
          { title: "Renewal Practices", desc: "Activities that renew energy and capability." }
        ]
      }
    ]
  },
  {
    num: 53,
    title: "Financial Statements & Business Metrics for AI Leaders",
    icon: BarChart3,
    topics: [
      {
        name: "Financial Statements",
        items: [
          { title: "Income Statement", desc: "Understanding P&L structure: revenue, COGS, operating expenses, net income." },
          { title: "Balance Sheet", desc: "Assets, liabilities, equity and their implications for AI investments." },
          { title: "Cash Flow Statement", desc: "Operating, investing, financing cash flows and AI impact." },
          { title: "Financial Ratios", desc: "Profitability, efficiency, liquidity, and leverage ratios." }
        ]
      },
      {
        name: "AI-Specific Metrics",
        items: [
          { title: "Model Performance Metrics", desc: "Accuracy, precision, recall, AUC and business implications." },
          { title: "Operational Metrics", desc: "Latency, throughput, availability, and cost per prediction." },
          { title: "Business Impact Metrics", desc: "Revenue lift, cost savings, customer satisfaction improvements." },
          { title: "Adoption Metrics", desc: "Usage rates, user satisfaction, and adoption trajectory." }
        ]
      }
    ]
  },
  {
    num: 54,
    title: "AI Business Case Development & ROI Analysis",
    icon: FileText,
    topics: [
      {
        name: "Business Case Structure",
        items: [
          { title: "Executive Summary", desc: "Compelling summary of opportunity, approach, and expected value." },
          { title: "Problem Statement", desc: "Clear articulation of business problem being addressed." },
          { title: "Solution Description", desc: "Proposed AI solution and implementation approach." },
          { title: "Financial Analysis", desc: "Costs, benefits, ROI, payback period, and NPV analysis." }
        ]
      },
      {
        name: "Value Quantification",
        items: [
          { title: "Benefit Categories", desc: "Revenue, cost, risk, and strategic benefits quantification." },
          { title: "Assumption Documentation", desc: "Clearly stated and justified assumptions." },
          { title: "Sensitivity Analysis", desc: "Understanding how changes in assumptions affect outcomes." },
          { title: "Risk-Adjusted Returns", desc: "Incorporating uncertainty into financial projections." }
        ]
      }
    ]
  },
  {
    num: 55,
    title: "M&A Strategy & Due Diligence for AI Acquisitions",
    icon: TrendingUp,
    topics: [
      {
        name: "M&A Strategy",
        items: [
          { title: "Acquisition Rationale", desc: "Strategic reasons for AI acquisitions: capability, talent, technology, market." },
          { title: "Target Identification", desc: "Systematic approach to identifying potential acquisition targets." },
          { title: "Valuation Approaches", desc: "Methods for valuing AI companies and capabilities." },
          { title: "Deal Structure", desc: "Structuring deals to manage risk and align incentives." }
        ]
      },
      {
        name: "Due Diligence",
        items: [
          { title: "Technical Due Diligence", desc: "Evaluating AI technology, models, data, and infrastructure." },
          { title: "Talent Assessment", desc: "Assessing key AI talent and retention risks." },
          { title: "IP Evaluation", desc: "Understanding intellectual property and competitive moat." },
          { title: "Integration Planning", desc: "Planning for successful post-acquisition integration." }
        ]
      }
    ]
  },
  {
    num: 56,
    title: "Fundraising & Investor Relations for AI Ventures",
    icon: DollarSign,
    topics: [
      {
        name: "Fundraising",
        items: [
          { title: "Funding Strategy", desc: "Determining funding needs, timing, and investor types." },
          { title: "Pitch Development", desc: "Creating compelling pitch decks and narratives." },
          { title: "Investor Targeting", desc: "Identifying and approaching appropriate investors." },
          { title: "Term Negotiation", desc: "Negotiating term sheets and closing rounds." }
        ]
      },
      {
        name: "Investor Relations",
        items: [
          { title: "Investor Communication", desc: "Regular updates and transparent communication with investors." },
          { title: "Board Management", desc: "Working effectively with investor board members." },
          { title: "Milestone Management", desc: "Setting and achieving milestones that build investor confidence." },
          { title: "Exit Preparation", desc: "Preparing for eventual exit through IPO or acquisition." }
        ]
      }
    ]
  },
  {
    num: 57,
    title: "P&L Management & Budget Optimization",
    icon: BarChart3,
    topics: [
      {
        name: "P&L Ownership",
        items: [
          { title: "Revenue Management", desc: "Driving revenue through AI products and services." },
          { title: "Cost Management", desc: "Managing AI infrastructure, talent, and vendor costs." },
          { title: "Margin Optimization", desc: "Improving profitability through efficiency and pricing." },
          { title: "Forecasting", desc: "Accurate financial forecasting for planning and decisions." }
        ]
      },
      {
        name: "Budget Excellence",
        items: [
          { title: "Budget Planning", desc: "Developing comprehensive AI budgets aligned with strategy." },
          { title: "Resource Allocation", desc: "Prioritizing investments across AI initiatives." },
          { title: "Variance Analysis", desc: "Understanding and managing budget variances." },
          { title: "Cost Optimization", desc: "Continuous improvement in AI cost efficiency." }
        ]
      }
    ]
  },
  {
    num: 58,
    title: "Business Process Optimization & Operational Excellence",
    icon: Rocket,
    topics: [
      {
        name: "Process Optimization",
        items: [
          { title: "Process Analysis", desc: "Identifying AI opportunities in business processes." },
          { title: "Lean Principles", desc: "Applying lean thinking to AI-enabled process improvement." },
          { title: "Automation Strategy", desc: "Determining optimal automation levels for different processes." },
          { title: "Continuous Improvement", desc: "Building culture of ongoing process enhancement." }
        ]
      },
      {
        name: "Operational Excellence",
        items: [
          { title: "Service Quality", desc: "Maintaining high service quality in AI operations." },
          { title: "Efficiency Metrics", desc: "Tracking and improving operational efficiency." },
          { title: "Reliability", desc: "Ensuring consistent, reliable AI system operations." },
          { title: "Scalability", desc: "Building operations that scale with growing demand." }
        ]
      }
    ]
  },
  {
    num: 59,
    title: "Global Team Building & Leadership",
    icon: Globe,
    topics: [
      {
        name: "Global Teams",
        items: [
          { title: "Team Design", desc: "Designing effective globally distributed AI teams." },
          { title: "Cultural Intelligence", desc: "Leading across cultural differences effectively." },
          { title: "Communication", desc: "Overcoming time zone and communication challenges." },
          { title: "Collaboration Tools", desc: "Leveraging technology for global collaboration." }
        ]
      },
      {
        name: "Global Leadership",
        items: [
          { title: "Virtual Leadership", desc: "Leading effectively in virtual and hybrid environments." },
          { title: "Inclusion", desc: "Creating inclusive environments for global team members." },
          { title: "Development", desc: "Developing talent across global locations." },
          { title: "Performance Management", desc: "Managing performance fairly across geographies." }
        ]
      }
    ]
  },
  {
    num: 60,
    title: "Organizational Design & Structure for AI",
    icon: Building2,
    topics: [
      {
        name: "AI Organization Models",
        items: [
          { title: "Centralized Model", desc: "Central AI team serving the entire organization." },
          { title: "Decentralized Model", desc: "AI capabilities embedded in business units." },
          { title: "Federated Model", desc: "Hybrid approach with central platform and embedded teams." },
          { title: "Center of Excellence", desc: "AI CoE providing expertise and governance." }
        ]
      },
      {
        name: "Organizational Design",
        items: [
          { title: "Role Definition", desc: "Defining AI roles and career paths." },
          { title: "Team Composition", desc: "Balancing data scientists, engineers, and business partners." },
          { title: "Reporting Structure", desc: "Optimal reporting relationships for AI teams." },
          { title: "Evolution", desc: "Evolving AI organization as maturity increases." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook4() {
  return (
    <PageLayout>
      <ContentPage
        title="Financial & Organizational Leadership"
        subtitle="Book 4: Chapters 46-60 - Mastering financial acumen and organizational excellence"
        badge="Book 4 of 5"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Executive Leadership", href: "/executive" },
          { label: "Book 4", href: "/executive/book4" }
        ]}
      >
        <div className="space-y-8">
          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-green-300 mb-3">Part V: Advanced Executive Competencies</h3>
                  <p className="text-sm text-muted-foreground">
                    Chapters 46-52 cover crisis management, interview mastery, communication, 
                    negotiation, decision-making, organizational politics, and resilience.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-green-300 mb-3">Part VI: Financial Acumen & Business Operations</h3>
                  <p className="text-sm text-muted-foreground">
                    Chapters 53-60 address financial statements, business cases, M&A, 
                    fundraising, P&L management, and organizational design.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-green-500/20 bg-green-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline">Chapter {chapter.num}</Badge>
                  </div>
                  <CardTitle className="text-xl">{chapter.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chapter.topics.map((topic, topicIdx) => (
                      <div key={topicIdx}>
                        <h4 className="font-medium text-green-300 mb-3">{topic.name}</h4>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex items-start gap-3 bg-background/30 rounded-lg p-3">
                              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                              <div>
                                <span className="font-medium text-sm text-foreground">{item.title}</span>
                                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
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
