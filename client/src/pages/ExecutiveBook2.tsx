import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, AlertTriangle, Shield, Lock, Users, Target,
  Lightbulb, Zap, Handshake, FileText, TrendingUp,
  RefreshCw, BarChart3, CheckCircle2, Globe, Sparkles
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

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
          { title: "Prioritization Frameworks", desc: "Criteria for ranking and selecting AI investments." },
          { title: "Business Case Development", desc: "Building compelling cases for AI investments." },
          { title: "Risk-Adjusted Returns", desc: "Incorporating uncertainty into investment decisions." },
          { title: "Portfolio Rebalancing", desc: "Adjusting investment mix based on performance and strategy changes." }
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
        name: "Change Leadership",
        items: [
          { title: "Change Vision", desc: "Creating compelling vision for AI-driven change." },
          { title: "Stakeholder Analysis", desc: "Understanding stakeholder attitudes and concerns about AI change." },
          { title: "Coalition Building", desc: "Building support for AI transformation across the organization." },
          { title: "Communication Strategy", desc: "Messaging and communication for AI change initiatives." }
        ]
      },
      {
        name: "Change Implementation",
        items: [
          { title: "Training and Enablement", desc: "Building skills and knowledge for AI-enhanced work." },
          { title: "Resistance Management", desc: "Addressing and overcoming resistance to AI adoption." },
          { title: "Quick Wins", desc: "Demonstrating early value to build momentum." },
          { title: "Sustaining Change", desc: "Embedding AI changes into culture and processes." }
        ]
      }
    ]
  },
  {
    num: 28,
    title: "AI Adoption & User Experience",
    icon: Users,
    topics: [
      {
        name: "Adoption Strategy",
        items: [
          { title: "User Research", desc: "Understanding user needs, concerns, and preferences for AI." },
          { title: "Adoption Roadmap", desc: "Phased approach to driving AI adoption across user groups." },
          { title: "Champions Network", desc: "Building network of AI champions to drive adoption." },
          { title: "Incentive Design", desc: "Aligning incentives to encourage AI adoption." }
        ]
      },
      {
        name: "User Experience",
        items: [
          { title: "UX Design for AI", desc: "Designing intuitive interfaces for AI-powered applications." },
          { title: "Trust Building", desc: "Building user trust in AI recommendations and decisions." },
          { title: "Feedback Loops", desc: "Capturing user feedback to improve AI systems." },
          { title: "Support and Training", desc: "Providing support for users of AI systems." }
        ]
      }
    ]
  },
  {
    num: 29,
    title: "AI Impact Measurement & Value Tracking",
    icon: BarChart3,
    topics: [
      {
        name: "Measurement Framework",
        items: [
          { title: "Impact Categories", desc: "Revenue, cost, risk, strategic, and intangible benefits measurement." },
          { title: "Baseline Establishment", desc: "Measuring pre-AI performance for comparison." },
          { title: "Attribution Methods", desc: "Isolating AI contribution from other factors." },
          { title: "Longitudinal Tracking", desc: "Tracking AI impact over time as adoption grows." }
        ]
      },
      {
        name: "Value Realization",
        items: [
          { title: "Value Leakage", desc: "Identifying and addressing sources of value leakage." },
          { title: "Value Acceleration", desc: "Strategies to accelerate AI value realization." },
          { title: "Reporting and Communication", desc: "Communicating AI value to stakeholders." },
          { title: "Continuous Improvement", desc: "Using measurement insights to improve AI initiatives." }
        ]
      }
    ]
  },
  {
    num: 30,
    title: "AI KPIs & Executive Dashboards",
    icon: BarChart3,
    topics: [
      {
        name: "KPI Framework",
        items: [
          { title: "Strategic KPIs", desc: "High-level indicators of AI strategy progress and impact." },
          { title: "Operational KPIs", desc: "Measures of AI system performance and reliability." },
          { title: "Adoption KPIs", desc: "Tracking AI usage and adoption across the organization." },
          { title: "Risk KPIs", desc: "Indicators of AI risk levels and governance compliance." }
        ]
      },
      {
        name: "Dashboard Design",
        items: [
          { title: "Executive Dashboard", desc: "High-level AI dashboard for senior leadership." },
          { title: "Operational Dashboard", desc: "Detailed monitoring for AI operations teams." },
          { title: "Alert and Threshold", desc: "Automated alerts when KPIs breach thresholds." },
          { title: "Drill-Down Capability", desc: "Ability to investigate underlying drivers of KPI changes." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook2() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 2 of 5"
        title="Strategic Governance & Implementation"
        description="Chapters 16-30: Master AI governance, risk management, strategic implementation, and value measurement. Build the organizational capabilities for sustainable AI success."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="AI Governance Maturity Path"
            events={[
              { year: "Phase 1", title: "Risk Foundation (Ch 16-18)", description: "Sustainability, risk management, crisis response" },
              { year: "Phase 2", title: "Oversight (Ch 19-21)", description: "Privacy, board governance, strategic implementation" },
              { year: "Phase 3", title: "Innovation (Ch 22-24)", description: "Business models, scalability, vendor ecosystems" },
              { year: "Phase 4", title: "Execution (Ch 25-27)", description: "Procurement, investment, change management" },
              { year: "Phase 5", title: "Measurement (Ch 28-30)", description: "Adoption, impact metrics, KPIs" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 2"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-amber-400", "text-orange-400"]}
            items={[
              { label: "ISO 42001 AI Management", values: ["Full lifecycle governance", "Ch 17, 20, 25"] },
              { label: "NIST AI RMF", values: ["Risk management framework", "Ch 17, 18, 19"] },
              { label: "EU AI Act", values: ["Risk-based compliance", "Ch 16, 19, 20"] },
              { label: "McKinsey AI Playbook", values: ["Implementation excellence", "Ch 21, 27, 28"] },
              { label: "BCG 10-20-70", values: ["People & change focus", "Ch 27, 28, 29"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 2 Governance Architecture"
          className="mb-10"
          layers={[
            { 
              name: "Measurement & Analytics (Ch 28-30)", 
              components: ["Adoption Tracking", "Impact Metrics", "KPI Dashboards"], 
              color: "bg-amber-500/20",
              description: "Aligns with: Balanced Scorecard, OKR Framework, Value Realization Methodology" 
            },
            { 
              name: "Execution & Change (Ch 25-27)", 
              components: ["Procurement", "Investment Mgmt", "Change Management"], 
              color: "bg-orange-500/20",
              description: "Aligns with: PROSCI Change Management, Stage-Gate Process, Vendor Management" 
            },
            { 
              name: "Innovation & Scale (Ch 22-24)", 
              components: ["Business Models", "Scalability", "Partner Ecosystems"], 
              color: "bg-yellow-500/20",
              description: "Aligns with: Platform Business Models, Hyperscaler Best Practices" 
            },
            { 
              name: "Oversight & Strategy (Ch 19-21)", 
              components: ["Privacy Protection", "Board Governance", "Strategic Planning"], 
              color: "bg-red-500/20",
              description: "Aligns with: GDPR, CCPA, NACD Board Oversight Guidelines" 
            },
            { 
              name: "Risk Foundation (Ch 16-18)", 
              components: ["Sustainability", "Risk Management", "Crisis Response"], 
              color: "bg-pink-500/20",
              description: "Aligns with: ESG Reporting Standards, NIST AI RMF, ISO 22301 BCM" 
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
                  <span className="font-medium text-sm">NIST AI Risk Management Framework</span>
                  <p className="text-xs text-muted-foreground">Comprehensive AI risk identification and mitigation</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">ISO 42001:2023</span>
                  <p className="text-xs text-muted-foreground">AI management system requirements standard</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">NACD Board Oversight</span>
                  <p className="text-xs text-muted-foreground">Director guidance for AI governance</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">PROSCI ADKAR Model</span>
                  <p className="text-xs text-muted-foreground">Change management for AI transformation</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Stage-Gate Process</span>
                  <p className="text-xs text-muted-foreground">Innovation portfolio management</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">GRI ESG Standards</span>
                  <p className="text-xs text-muted-foreground">Sustainability reporting for AI systems</p>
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
