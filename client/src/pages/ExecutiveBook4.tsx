import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, Briefcase, MessageSquare, Handshake, Brain,
  Users, Heart, BarChart3, FileText, TrendingUp, DollarSign,
  Rocket, Globe, Building2, CheckCircle2, Sparkles
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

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
          { title: "Investor Updates", desc: "Keeping investors informed and engaged." },
          { title: "Board Management", desc: "Working effectively with investor board members." },
          { title: "Exit Planning", desc: "Preparing for IPO, acquisition, or other exit scenarios." },
          { title: "Investor Network", desc: "Leveraging investor networks for value beyond capital." }
        ]
      }
    ]
  },
  {
    num: 57,
    title: "P&L Management & Business Unit Leadership",
    icon: DollarSign,
    topics: [
      {
        name: "P&L Responsibility",
        items: [
          { title: "Revenue Management", desc: "Driving revenue growth through AI products and services." },
          { title: "Cost Management", desc: "Managing costs while maintaining AI capabilities." },
          { title: "Margin Optimization", desc: "Improving profitability through pricing and efficiency." },
          { title: "Investment Decisions", desc: "Allocating resources across AI investments." }
        ]
      },
      {
        name: "Business Leadership",
        items: [
          { title: "Strategy Development", desc: "Setting vision and strategy for AI business units." },
          { title: "Team Building", desc: "Building and developing high-performing AI teams." },
          { title: "Cross-Functional Collaboration", desc: "Working across functions to deliver results." },
          { title: "Performance Management", desc: "Managing performance to achieve business objectives." }
        ]
      }
    ]
  },
  {
    num: 58,
    title: "Process Optimization & Operational Excellence",
    icon: Rocket,
    topics: [
      {
        name: "Process Excellence",
        items: [
          { title: "Process Analysis", desc: "Mapping and analyzing AI development and deployment processes." },
          { title: "Lean Principles", desc: "Eliminating waste and improving flow in AI operations." },
          { title: "Automation Opportunities", desc: "Identifying opportunities to automate AI operations." },
          { title: "Quality Management", desc: "Ensuring consistent quality in AI outputs." }
        ]
      },
      {
        name: "Operational Excellence",
        items: [
          { title: "MLOps Maturity", desc: "Advancing MLOps capabilities for efficient AI operations." },
          { title: "Incident Management", desc: "Managing and learning from operational incidents." },
          { title: "Continuous Improvement", desc: "Systematic approach to improving AI operations." },
          { title: "Metrics and Dashboards", desc: "Tracking operational performance effectively." }
        ]
      }
    ]
  },
  {
    num: 59,
    title: "Global Team Management & Cross-Cultural Leadership",
    icon: Globe,
    topics: [
      {
        name: "Global Team Leadership",
        items: [
          { title: "Distributed Team Management", desc: "Leading teams across time zones and locations." },
          { title: "Communication Across Cultures", desc: "Effective communication with diverse team members." },
          { title: "Meeting Management", desc: "Running effective meetings across time zones." },
          { title: "Collaboration Tools", desc: "Leveraging technology for global team collaboration." }
        ]
      },
      {
        name: "Cultural Intelligence",
        items: [
          { title: "Cultural Awareness", desc: "Understanding cultural differences affecting work." },
          { title: "Adapting Leadership Style", desc: "Adjusting approach for different cultural contexts." },
          { title: "Building Inclusive Teams", desc: "Creating environments where diverse perspectives thrive." },
          { title: "Global Talent Strategy", desc: "Attracting and retaining talent globally." }
        ]
      }
    ]
  },
  {
    num: 60,
    title: "Organizational Design & Structure Optimization",
    icon: Building2,
    topics: [
      {
        name: "Organization Design",
        items: [
          { title: "AI Organization Models", desc: "Centralized, federated, and hybrid AI organizational structures." },
          { title: "Role Definition", desc: "Defining roles and responsibilities for AI functions." },
          { title: "Governance Integration", desc: "Embedding governance into organizational design." },
          { title: "Evolution Path", desc: "Planning organizational evolution as AI maturity grows." }
        ]
      },
      {
        name: "Structure Optimization",
        items: [
          { title: "Span of Control", desc: "Optimizing management layers and direct reports." },
          { title: "Cross-Functional Collaboration", desc: "Enabling effective collaboration across functions." },
          { title: "Decision Rights", desc: "Clarifying who makes which decisions." },
          { title: "Change Management", desc: "Managing organizational structure changes." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook4() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 4 of 5"
        title="Financial Mastery & Operational Excellence"
        description="Chapters 46-60: Master financial leadership, M&A strategy, P&L management, and operational excellence. Build the business acumen for executive AI leadership."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Financial Leadership Path"
            events={[
              { year: "Phase 1", title: "Crisis & Network (Ch 46-47)", description: "Crisis management, consulting networks" },
              { year: "Phase 2", title: "Communication (Ch 48-52)", description: "Presentations, negotiation, resilience" },
              { year: "Phase 3", title: "Finance (Ch 53-56)", description: "Financial statements, M&A, fundraising" },
              { year: "Phase 4", title: "Operations (Ch 57-58)", description: "P&L management, process optimization" },
              { year: "Phase 5", title: "Organization (Ch 59-60)", description: "Global teams, org design" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 4"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-amber-400", "text-orange-400"]}
            items={[
              { label: "Harvard Negotiation", values: ["Getting to Yes principles", "Ch 49"] },
              { label: "CFA Finance Fundamentals", values: ["Financial statements", "Ch 53, 54"] },
              { label: "M&A Best Practices", values: ["Due diligence, valuation", "Ch 55"] },
              { label: "Lean Six Sigma", values: ["Process optimization", "Ch 58"] },
              { label: "Hofstede Cultural Dims", values: ["Cross-cultural leadership", "Ch 59"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 4 Business Acumen Architecture"
          className="mb-10"
          layers={[
            { 
              name: "Organizational Design (Ch 59-60)", 
              components: ["Global Teams", "Cross-Cultural Leadership", "Org Structure"], 
              color: "bg-amber-500/20",
              description: "Aligns with: Galbraith Star Model, McKinsey Org Design, Hofstede Framework" 
            },
            { 
              name: "Operational Excellence (Ch 57-58)", 
              components: ["P&L Management", "Process Optimization", "MLOps Maturity"], 
              color: "bg-orange-500/20",
              description: "Aligns with: Lean Manufacturing, Six Sigma, MLOps Maturity Model" 
            },
            { 
              name: "Financial Leadership (Ch 53-56)", 
              components: ["Financial Statements", "Business Cases", "M&A", "Fundraising"], 
              color: "bg-yellow-500/20",
              description: "Aligns with: CFA Body of Knowledge, VC/PE Best Practices" 
            },
            { 
              name: "Executive Skills (Ch 48-52)", 
              components: ["Presentation Mastery", "Negotiation", "Political Savvy", "Resilience"], 
              color: "bg-red-500/20",
              description: "Aligns with: Harvard Negotiation Project, Executive Coaching Best Practices" 
            },
            { 
              name: "Leadership Foundation (Ch 46-47)", 
              components: ["Crisis Management", "Network Excellence", "Interview Mastery"], 
              color: "bg-pink-500/20",
              description: "Aligns with: Crisis Leadership Framework, MBB Interview Standards" 
            },
          ]}
        />

        <Card className="mb-10 border-amber-500/30 bg-amber-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-amber-400" />
              Industry Framework Citations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Harvard Negotiation Project</span>
                  <p className="text-xs text-muted-foreground">Interest-based negotiation methodology</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">CFA Institute</span>
                  <p className="text-xs text-muted-foreground">Financial analysis and valuation standards</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Lean Six Sigma</span>
                  <p className="text-xs text-muted-foreground">Process optimization methodology</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Galbraith Star Model</span>
                  <p className="text-xs text-muted-foreground">Organizational design framework</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Hofstede Cultural Dimensions</span>
                  <p className="text-xs text-muted-foreground">Cross-cultural leadership framework</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">MLOps Maturity Model</span>
                  <p className="text-xs text-muted-foreground">AI operations excellence framework</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-10">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <section key={chapter.num} id={`ch${chapter.num}`} data-testid={`section-chapter-${chapter.num}`}>
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="border-amber-500/50 text-amber-400">Chapter {chapter.num}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold">{chapter.title}</h2>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {chapter.topics.map((topic, topicIdx) => (
                    <Card key={topicIdx} className="border-amber-500/20 bg-amber-500/5" data-testid={`card-topic-${chapter.num}-${topicIdx}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-amber-400" />
                          {topic.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex gap-2">
                              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                              <div>
                                <span className="font-medium text-sm text-foreground">{item.title}</span>
                                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
