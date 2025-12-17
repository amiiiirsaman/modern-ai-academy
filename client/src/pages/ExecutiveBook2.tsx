import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, AlertTriangle, Shield, Lock, Users, Target,
  Lightbulb, Zap, Handshake, FileText, TrendingUp,
  RefreshCw, BarChart3, CheckCircle2
} from "lucide-react";

const chapters = [
  {
    num: 16,
    title: "Sustainable AI & Environmental Impact",
    icon: Leaf,
    topics: [
      {
        name: "AI's Environmental Footprint",
        items: [
          { title: "Training Large Models", desc: "Energy-intensive phase consuming significant power. GPT-3 training estimated at ~500 metric tons CO2 equivalent." },
          { title: "Inference and Deployment", desc: "Ongoing environmental cost from billions of daily queries. Cumulative impact can be substantial." },
          { title: "Data Centers", desc: "Energy consumption for computation, cooling, networking, and storage in AI infrastructure." },
          { title: "Hardware Manufacturing", desc: "Rare earth minerals, energy-intensive manufacturing, and electronic waste considerations." }
        ]
      },
      {
        name: "Sustainable AI Strategies",
        items: [
          { title: "Model Efficiency", desc: "Pruning, quantization, distillation, and efficient architectures to reduce computational requirements." },
          { title: "Green Computing", desc: "Using renewable energy, optimizing PUE, dynamic scaling, and carbon-aware scheduling." },
          { title: "Responsible Scaling", desc: "Evaluating environmental cost versus value creation for large model training decisions." },
          { title: "ESG Integration", desc: "Aligning AI strategy with environmental, social, and governance objectives and reporting." }
        ]
      }
    ]
  },
  {
    num: 17,
    title: "AI Risk Management & Enterprise Risk Integration",
    icon: AlertTriangle,
    topics: [
      {
        name: "AI Risk Taxonomy",
        items: [
          { title: "Technical Risks", desc: "Model degradation, adversarial attacks, data quality issues, system failures, scalability limitations." },
          { title: "Operational Risks", desc: "Inadequate monitoring, documentation gaps, key person dependency, process failures." },
          { title: "Business Risks", desc: "Adoption shortfalls, competitive response, regulatory changes, reputational damage." },
          { title: "Strategic Risks", desc: "Technology obsolescence, market shifts, and misalignment with business objectives." }
        ]
      },
      {
        name: "Enterprise Risk Integration",
        items: [
          { title: "Risk Assessment", desc: "Systematic identification and evaluation of AI risks across the organization." },
          { title: "Risk Quantification", desc: "Measuring potential impact and probability for AI-related risks." },
          { title: "Mitigation Strategies", desc: "Controls, safeguards, and contingency plans for identified risks." },
          { title: "Risk Monitoring", desc: "Ongoing tracking of risk indicators and early warning systems." }
        ]
      }
    ]
  },
  {
    num: 18,
    title: "AI Crisis Response & Incident Management",
    icon: Shield,
    topics: [
      {
        name: "Incident Response",
        items: [
          { title: "Detection and Triage", desc: "Identifying AI incidents quickly and assessing severity for appropriate response." },
          { title: "Response Protocols", desc: "Documented procedures for different incident types and severity levels." },
          { title: "Communication Plans", desc: "Stakeholder notification, public communication, and regulatory reporting." },
          { title: "Recovery Procedures", desc: "System restoration, root cause analysis, and return to normal operations." }
        ]
      },
      {
        name: "Crisis Preparedness",
        items: [
          { title: "Scenario Planning", desc: "War-gaming potential AI failure scenarios and response approaches." },
          { title: "Team Readiness", desc: "Training crisis response teams and conducting regular drills." },
          { title: "Communication Templates", desc: "Pre-prepared messaging for common crisis scenarios." },
          { title: "Post-Incident Review", desc: "Learning from incidents to improve future response and prevention." }
        ]
      }
    ]
  },
  {
    num: 19,
    title: "AI Privacy & Data Protection",
    icon: Lock,
    topics: [
      {
        name: "Privacy Principles",
        items: [
          { title: "Data Minimization", desc: "Collecting and retaining only data necessary for AI purposes." },
          { title: "Purpose Limitation", desc: "Using data only for specified, legitimate purposes communicated to data subjects." },
          { title: "Consent Management", desc: "Obtaining and managing valid consent for AI data processing." },
          { title: "Data Subject Rights", desc: "Enabling access, correction, deletion, and portability of personal data." }
        ]
      },
      {
        name: "Privacy-Preserving AI",
        items: [
          { title: "Differential Privacy", desc: "Mathematical guarantees that individual data cannot be reverse-engineered from models." },
          { title: "Federated Learning", desc: "Training models across distributed data without centralizing sensitive information." },
          { title: "Anonymization", desc: "Techniques to remove identifying information while preserving analytical value." },
          { title: "Secure Computation", desc: "Encrypted computation allowing AI on sensitive data without exposure." }
        ]
      }
    ]
  },
  {
    num: 20,
    title: "Board-Level AI Oversight & Governance",
    icon: Users,
    topics: [
      {
        name: "Board AI Literacy",
        items: [
          { title: "AI Fundamentals for Directors", desc: "Essential AI concepts every board member should understand." },
          { title: "Risk Awareness", desc: "Understanding AI-specific risks requiring board attention." },
          { title: "Opportunity Recognition", desc: "Identifying strategic AI opportunities for board discussion." },
          { title: "Oversight Responsibilities", desc: "Board's fiduciary duties related to AI strategy and risk." }
        ]
      },
      {
        name: "Governance Structures",
        items: [
          { title: "Board Committee Structure", desc: "AI oversight through technology, risk, or dedicated AI committees." },
          { title: "Reporting Cadence", desc: "Regular AI updates to board with appropriate metrics and risk indicators." },
          { title: "External Expertise", desc: "Engaging AI advisors and experts to supplement board knowledge." },
          { title: "Executive Accountability", desc: "Clear management accountability for AI strategy and risk management." }
        ]
      }
    ]
  },
  {
    num: 21,
    title: "Strategic AI Implementation & Roadmap Development",
    icon: Target,
    topics: [
      {
        name: "Strategy Development",
        items: [
          { title: "Vision and Objectives", desc: "Defining AI ambition aligned with business strategy and competitive positioning." },
          { title: "Use Case Prioritization", desc: "Identifying and prioritizing AI opportunities based on value and feasibility." },
          { title: "Capability Assessment", desc: "Understanding current state and gaps in data, technology, talent, and processes." },
          { title: "Investment Planning", desc: "Resource allocation across AI initiatives based on strategic priorities." }
        ]
      },
      {
        name: "Roadmap Execution",
        items: [
          { title: "Phased Approach", desc: "Sequencing initiatives to build capabilities and deliver value over time." },
          { title: "Quick Wins", desc: "Early projects demonstrating value and building organizational momentum." },
          { title: "Scaling Plan", desc: "Strategy for expanding successful pilots to enterprise-wide deployment." },
          { title: "Governance Integration", desc: "Embedding governance throughout the implementation roadmap." }
        ]
      }
    ]
  },
  {
    num: 22,
    title: "Business Model Innovation with AI",
    icon: Lightbulb,
    topics: [
      {
        name: "AI-Enabled Business Models",
        items: [
          { title: "AI as Product", desc: "AI capabilities as standalone products or services sold to customers." },
          { title: "AI-Enhanced Products", desc: "Embedding AI to improve existing products and services." },
          { title: "AI-Enabled Operations", desc: "Using AI to transform internal operations and reduce costs." },
          { title: "Platform Models", desc: "AI-powered platforms connecting multiple stakeholders." }
        ]
      },
      {
        name: "Innovation Approach",
        items: [
          { title: "Experimentation", desc: "Rapid testing of AI business model hypotheses with minimal investment." },
          { title: "Partnerships", desc: "Leveraging external AI capabilities through strategic partnerships." },
          { title: "Acquisitions", desc: "Acquiring AI capabilities through M&A when build isn't feasible." },
          { title: "Ecosystem Development", desc: "Building AI ecosystems with partners, developers, and customers." }
        ]
      }
    ]
  },
  {
    num: 23,
    title: "AI Scalability & Performance Excellence",
    icon: Zap,
    topics: [
      {
        name: "Scaling Challenges",
        items: [
          { title: "Data Scale", desc: "Managing exponentially growing data volumes for training and inference." },
          { title: "Compute Scale", desc: "Provisioning and managing compute resources efficiently at scale." },
          { title: "Model Complexity", desc: "Handling increasingly complex models with billions of parameters." },
          { title: "Organizational Scale", desc: "Scaling AI teams, processes, and governance as adoption grows." }
        ]
      },
      {
        name: "Performance Optimization",
        items: [
          { title: "Latency Optimization", desc: "Reducing inference time for real-time applications." },
          { title: "Throughput Scaling", desc: "Increasing prediction capacity to handle growing demand." },
          { title: "Cost Efficiency", desc: "Optimizing compute costs while maintaining performance." },
          { title: "Reliability", desc: "Ensuring high availability and fault tolerance at scale." }
        ]
      }
    ]
  },
  {
    num: 24,
    title: "AI Vendor Ecosystem & Partnership Management",
    icon: Handshake,
    topics: [
      {
        name: "Vendor Landscape",
        items: [
          { title: "Cloud Providers", desc: "AWS, Azure, GCP AI services - capabilities, pricing, and strategic considerations." },
          { title: "AI Platforms", desc: "Specialized AI platforms for specific use cases and industries." },
          { title: "Point Solutions", desc: "Best-of-breed solutions for specific AI capabilities." },
          { title: "Open Source", desc: "Leveraging open source AI tools and models effectively." }
        ]
      },
      {
        name: "Partnership Strategy",
        items: [
          { title: "Build vs Buy", desc: "Framework for deciding when to build, buy, or partner for AI capabilities." },
          { title: "Vendor Evaluation", desc: "Criteria for assessing AI vendors across technology, business, and risk dimensions." },
          { title: "Contract Negotiation", desc: "Key terms for AI vendor contracts including IP, data rights, and SLAs." },
          { title: "Relationship Management", desc: "Managing strategic AI partnerships for mutual value creation." }
        ]
      }
    ]
  },
  {
    num: 25,
    title: "AI Procurement & Contract Management",
    icon: FileText,
    topics: [
      {
        name: "Procurement Process",
        items: [
          { title: "Requirements Definition", desc: "Specifying AI solution requirements clearly and measurably." },
          { title: "Vendor Selection", desc: "Structured evaluation and selection process for AI vendors." },
          { title: "Proof of Concept", desc: "Validating AI solutions before full commitment." },
          { title: "Contract Negotiation", desc: "Key commercial and legal terms for AI agreements." }
        ]
      },
      {
        name: "Contract Considerations",
        items: [
          { title: "IP Rights", desc: "Ownership of models, data, and improvements developed during engagement." },
          { title: "Data Rights", desc: "Terms governing data usage, retention, and return." },
          { title: "Performance SLAs", desc: "Service level agreements for AI system performance and availability." },
          { title: "Exit Provisions", desc: "Terms for transitioning away from vendor including data portability." }
        ]
      }
    ]
  },
  {
    num: 26,
    title: "AI Investment & Portfolio Management",
    icon: TrendingUp,
    topics: [
      {
        name: "Investment Framework",
        items: [
          { title: "Portfolio Approach", desc: "Managing AI investments as portfolio balancing risk, return, and strategic fit." },
          { title: "Stage-Gate Process", desc: "Governance checkpoints for AI investments from concept to scale." },
          { title: "Resource Allocation", desc: "Distributing investments across exploration, expansion, and exploitation." },
          { title: "Value Tracking", desc: "Measuring and reporting AI investment returns." }
        ]
      },
      {
        name: "Investment Decisions",
        items: [
          { title: "Business Case Development", desc: "Building compelling cases for AI investments with quantified value." },
          { title: "Risk-Adjusted Returns", desc: "Incorporating uncertainty and risk into AI investment analysis." },
          { title: "Opportunity Cost", desc: "Evaluating AI investments against alternative uses of capital." },
          { title: "Portfolio Rebalancing", desc: "Adjusting AI investment portfolio based on results and strategy changes." }
        ]
      }
    ]
  },
  {
    num: 27,
    title: "Change Management for AI Transformation",
    icon: RefreshCw,
    topics: [
      {
        name: "Change Fundamentals",
        items: [
          { title: "Change Vision", desc: "Compelling narrative for why AI transformation is necessary and beneficial." },
          { title: "Stakeholder Analysis", desc: "Understanding who is affected and their likely response to AI changes." },
          { title: "Resistance Management", desc: "Identifying and addressing sources of resistance to AI adoption." },
          { title: "Coalition Building", desc: "Developing network of change champions across the organization." }
        ]
      },
      {
        name: "Change Implementation",
        items: [
          { title: "Communication Strategy", desc: "Multi-channel communication plan for AI transformation." },
          { title: "Training and Enablement", desc: "Building skills and capabilities for AI-augmented work." },
          { title: "Quick Wins", desc: "Early successes that build momentum and demonstrate value." },
          { title: "Sustainability", desc: "Embedding changes so they persist and become the new normal." }
        ]
      }
    ]
  },
  {
    num: 28,
    title: "Organizational Change & Adoption Strategies",
    icon: Users,
    topics: [
      {
        name: "Adoption Frameworks",
        items: [
          { title: "User-Centered Design", desc: "Designing AI solutions with end-user adoption in mind from the start." },
          { title: "Adoption Metrics", desc: "Measuring and tracking AI adoption across the organization." },
          { title: "Feedback Loops", desc: "Capturing user feedback to improve AI solutions and adoption." },
          { title: "Incentive Alignment", desc: "Aligning incentives to encourage AI adoption and usage." }
        ]
      },
      {
        name: "Cultural Change",
        items: [
          { title: "Data Culture", desc: "Building organizational culture that values data-driven decision-making." },
          { title: "Experimentation Mindset", desc: "Encouraging experimentation and learning from AI initiatives." },
          { title: "AI Literacy", desc: "Building baseline AI understanding across the organization." },
          { title: "Trust Building", desc: "Developing appropriate trust in AI systems among users." }
        ]
      }
    ]
  },
  {
    num: 29,
    title: "Business Impact Measurement & Value Realization",
    icon: BarChart3,
    topics: [
      {
        name: "Impact Measurement",
        items: [
          { title: "Value Framework", desc: "Comprehensive framework for measuring AI value across dimensions." },
          { title: "Baseline Establishment", desc: "Measuring pre-AI state to enable before/after comparison." },
          { title: "Attribution", desc: "Isolating AI's contribution from other factors affecting outcomes." },
          { title: "Leading Indicators", desc: "Early metrics predicting ultimate AI value realization." }
        ]
      },
      {
        name: "Value Realization",
        items: [
          { title: "Benefits Tracking", desc: "Systematic tracking of realized benefits against business case." },
          { title: "Value Leakage", desc: "Identifying and addressing gaps between projected and realized value." },
          { title: "Continuous Improvement", desc: "Using measurement insights to improve AI solution value." },
          { title: "Stakeholder Reporting", desc: "Communicating AI value to executives and board." }
        ]
      }
    ]
  },
  {
    num: 30,
    title: "AI Metrics, KPIs & Performance Dashboards",
    icon: BarChart3,
    topics: [
      {
        name: "Metric Framework",
        items: [
          { title: "Business Metrics", desc: "Revenue, cost, customer satisfaction, and other business outcomes." },
          { title: "Operational Metrics", desc: "Model performance, latency, throughput, and availability." },
          { title: "Risk Metrics", desc: "Bias, drift, security, and compliance indicators." },
          { title: "Adoption Metrics", desc: "Usage, user satisfaction, and adoption trajectory." }
        ]
      },
      {
        name: "Dashboard Design",
        items: [
          { title: "Executive Dashboards", desc: "High-level views for C-suite and board consumption." },
          { title: "Operational Dashboards", desc: "Detailed views for AI operations and support teams." },
          { title: "Alerting", desc: "Automated notifications when metrics breach thresholds." },
          { title: "Drill-Down Capability", desc: "Ability to investigate underlying causes of metric changes." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook2() {
  return (
    <PageLayout>
      <ContentPage
        title="Strategic Implementation & Risk"
        subtitle="Book 2: Chapters 16-30 - Mastering AI strategy, risk management, and organizational change"
        badge="Book 2 of 5"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Executive Leadership", href: "/executive" },
          { label: "Book 2", href: "/executive/book2" }
        ]}
      >
        <div className="space-y-8">
          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-blue-300 mb-3">Part II: AI Governance & Ethics (Continued)</h3>
                  <p className="text-sm text-muted-foreground">
                    Chapters 16-20 cover sustainability, risk management, crisis response, 
                    privacy, and board-level oversight.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-300 mb-3">Part III: Strategic AI Implementation</h3>
                  <p className="text-sm text-muted-foreground">
                    Chapters 21-30 address roadmap development, business model innovation, 
                    vendor management, change management, and value measurement.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-blue-500/20 bg-blue-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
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
                        <h4 className="font-medium text-blue-300 mb-3">{topic.name}</h4>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex items-start gap-3 bg-background/30 rounded-lg p-3">
                              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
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
