import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Crown, Users, Brain, Target, Building2, Heart, 
  Bot, BarChart3, AlertTriangle, Globe, Handshake, 
  MessageSquare, Shield, Scale, Lightbulb, CheckCircle2, Sparkles
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

const chapters = [
  {
    num: 1,
    title: "Executive Presence & Leadership Fundamentals",
    icon: Crown,
    topics: [
      {
        name: "The Three Pillars of Executive Presence",
        items: [
          { title: "Gravitas", desc: "The substance of leadership - confidence, decisiveness, and emotional intelligence. Leaders with gravitas remain calm under pressure and make difficult decisions with clarity." },
          { title: "Communication", desc: "Ability to articulate ideas clearly, listen actively, and adapt messages to different audiences. Master multiple modes: presentations, dialogue, writing, and storytelling." },
          { title: "Appearance", desc: "Professional presentation that reinforces rather than distracts from your message. Encompasses dress, grooming, body language, and overall demeanor." },
          { title: "Developing Gravitas", desc: "Thorough preparation, deep expertise with intellectual humility, emotional regulation, consistency between words and actions, and confidence without arrogance." },
          { title: "Communication Mastery", desc: "Structured presentations, productive dialogue, clear writing, adaptive communication, active listening, and compelling storytelling." }
        ]
      },
      {
        name: "Emotional Intelligence for Executives",
        items: [
          { title: "Self-Awareness", desc: "Understanding your emotional triggers, strengths, limitations, and impact on others. Recognize when technical enthusiasm clouds business judgment." },
          { title: "Self-Management", desc: "Controlling emotional reactions and adapting behavior. Managing stress during AI project failures, maintaining optimism facing resistance." },
          { title: "Social Awareness", desc: "Understanding others' emotions, perspectives, and needs. Recognizing stakeholder concerns about AI risks like job displacement, bias, and privacy." },
          { title: "Relationship Management", desc: "Building productive relationships and influencing outcomes. Inspiring teams, resolving conflicts, building coalitions for AI initiatives." }
        ]
      },
      {
        name: "Managing Up, Down, and Across",
        items: [
          { title: "Managing Up", desc: "Building relationships with superiors, understanding their priorities, communicating proactively, bringing solutions not problems, knowing when to escalate." },
          { title: "Managing Down", desc: "Setting clear expectations, providing feedback and coaching, removing obstacles, developing future leaders. Leading specialized technical talent effectively." },
          { title: "Managing Across", desc: "Building productive peer relationships, understanding objectives, finding win-win solutions. Critical for cross-functional AI initiatives." }
        ]
      }
    ]
  },
  {
    num: 2,
    title: "Strategic Business Acumen & Quantifiable Impact",
    icon: Target,
    topics: [
      {
        name: "Business Value Creation",
        items: [
          { title: "Revenue Impact", desc: "Quantifying AI's contribution to top-line growth through new products, pricing power, and market share expansion." },
          { title: "Cost Reduction", desc: "Measuring efficiency gains from automation, process optimization, and resource allocation improvements." },
          { title: "Risk Mitigation", desc: "Valuing AI's role in fraud detection, compliance, quality assurance, and predictive maintenance." },
          { title: "Strategic Positioning", desc: "Assessing competitive advantages, market differentiation, and barriers to entry created by AI capabilities." }
        ]
      },
      {
        name: "Financial Metrics for AI",
        items: [
          { title: "ROI Calculation", desc: "Computing return on AI investments including development costs, infrastructure, talent, and ongoing operations." },
          { title: "TCO Analysis", desc: "Total cost of ownership including hidden costs: data preparation, model maintenance, governance, and technical debt." },
          { title: "Payback Period", desc: "Time to recover AI investment based on incremental value generation and cost savings." },
          { title: "NPV and IRR", desc: "Net present value and internal rate of return for comparing AI projects against other capital investments." }
        ]
      }
    ]
  },
  {
    num: 3,
    title: "Strategic Thinking & Decision-Making Frameworks",
    icon: Brain,
    topics: [
      {
        name: "Strategic Analysis Frameworks",
        items: [
          { title: "Porter's Five Forces", desc: "Analyzing competitive dynamics: supplier power, buyer power, competitive rivalry, threat of substitution, threat of new entry." },
          { title: "SWOT Analysis", desc: "Strengths, Weaknesses, Opportunities, Threats - structured approach to strategic position assessment." },
          { title: "Value Chain Analysis", desc: "Identifying where AI can create competitive advantage across primary and support activities." },
          { title: "Blue Ocean Strategy", desc: "Creating uncontested market space rather than competing in existing markets." }
        ]
      },
      {
        name: "Decision-Making Under Uncertainty",
        items: [
          { title: "Expected Value Analysis", desc: "Probability-weighted outcomes for decision evaluation. Essential for AI project portfolio management." },
          { title: "Real Options Thinking", desc: "Valuing flexibility and optionality in AI investments. Stage-gate approaches to manage uncertainty." },
          { title: "Scenario Planning", desc: "Developing multiple future scenarios to stress-test strategies and build organizational resilience." },
          { title: "Decision Trees", desc: "Structured approach to sequential decisions with uncertain outcomes." }
        ]
      }
    ]
  },
  {
    num: 4,
    title: "Industry Specialization - Financial Services",
    icon: Building2,
    topics: [
      {
        name: "AI Applications in Banking",
        items: [
          { title: "Fraud Detection", desc: "Real-time transaction monitoring, anomaly detection, and pattern recognition to prevent financial crimes." },
          { title: "Credit Risk Modeling", desc: "ML-based credit scoring, loan approval automation, and portfolio risk assessment." },
          { title: "Algorithmic Trading", desc: "Quantitative strategies, market making, and execution optimization using AI models." },
          { title: "Customer Service", desc: "Intelligent virtual assistants, personalized recommendations, and automated claims processing." }
        ]
      },
      {
        name: "Regulatory Considerations",
        items: [
          { title: "Model Risk Management", desc: "SR 11-7 compliance, model validation, and governance requirements for AI in financial services." },
          { title: "Fair Lending", desc: "ECOA, Fair Housing Act compliance. Ensuring AI credit decisions don't discriminate." },
          { title: "Explainability Requirements", desc: "Regulatory expectations for model interpretability and adverse action explanations." },
          { title: "Data Privacy", desc: "GLBA, CCPA, and other privacy regulations affecting AI data usage in financial services." }
        ]
      }
    ]
  },
  {
    num: 5,
    title: "Industry Specialization - Healthcare & Life Sciences",
    icon: Heart,
    topics: [
      {
        name: "Clinical AI Applications",
        items: [
          { title: "Diagnostic AI", desc: "Medical imaging analysis, pathology, radiology assistance. FDA-cleared AI devices and clinical validation requirements." },
          { title: "Drug Discovery", desc: "AI-accelerated compound screening, target identification, and clinical trial optimization." },
          { title: "Clinical Decision Support", desc: "Evidence-based treatment recommendations, dosing optimization, and care pathway guidance." },
          { title: "Precision Medicine", desc: "Genomics-driven personalized treatment selection and outcome prediction." }
        ]
      },
      {
        name: "Healthcare Compliance",
        items: [
          { title: "HIPAA Compliance", desc: "Protected health information handling, de-identification, and security requirements for AI systems." },
          { title: "FDA Regulations", desc: "Software as Medical Device (SaMD) classification, 510(k) clearance, and post-market surveillance." },
          { title: "Clinical Validation", desc: "Evidence requirements, clinical trials for AI, and real-world performance monitoring." },
          { title: "Interoperability", desc: "HL7 FHIR, data standards, and integration with EHR systems." }
        ]
      }
    ]
  },
  {
    num: 6,
    title: "Industry Specialization - Manufacturing & Retail",
    icon: Building2,
    topics: [
      {
        name: "Manufacturing AI",
        items: [
          { title: "Predictive Maintenance", desc: "Equipment failure prediction, maintenance scheduling optimization, and downtime reduction." },
          { title: "Quality Control", desc: "Computer vision for defect detection, process monitoring, and quality assurance automation." },
          { title: "Supply Chain Optimization", desc: "Demand forecasting, inventory optimization, and logistics route planning." },
          { title: "Digital Twins", desc: "Virtual replicas for simulation, optimization, and scenario testing." }
        ]
      },
      {
        name: "Retail AI Applications",
        items: [
          { title: "Personalization", desc: "Product recommendations, dynamic pricing, and personalized marketing at scale." },
          { title: "Demand Forecasting", desc: "Sales prediction, seasonal planning, and inventory management optimization." },
          { title: "Customer Analytics", desc: "Segmentation, lifetime value prediction, and churn prevention." },
          { title: "Store Operations", desc: "Shelf monitoring, checkout automation, and loss prevention." }
        ]
      }
    ]
  },
  {
    num: 7,
    title: "Human-AI Collaboration Design & Workflow Optimization",
    icon: Bot,
    topics: [
      {
        name: "Collaboration Patterns",
        items: [
          { title: "AI as Copilot", desc: "Human-in-the-loop designs where AI augments human decision-making rather than replacing it." },
          { title: "Automation Levels", desc: "Spectrum from full human control to full automation. Matching automation level to task risk and complexity." },
          { title: "Trust Calibration", desc: "Designing interfaces that help users appropriately trust (not over-trust or under-trust) AI recommendations." },
          { title: "Handoff Design", desc: "Seamless transitions between AI and human handling, especially for edge cases and escalations." }
        ]
      },
      {
        name: "Workflow Integration",
        items: [
          { title: "Process Analysis", desc: "Identifying where AI adds value in existing workflows. Value stream mapping for AI opportunities." },
          { title: "Change Management", desc: "Managing workforce transitions, training, and adoption for AI-augmented processes." },
          { title: "Performance Monitoring", desc: "Tracking human-AI team performance, identifying friction points, and continuous improvement." },
          { title: "Feedback Loops", desc: "Capturing human corrections to improve AI models over time." }
        ]
      }
    ]
  },
  {
    num: 8,
    title: "AI Maturity Assessment & Organizational Readiness",
    icon: BarChart3,
    topics: [
      {
        name: "Maturity Models",
        items: [
          { title: "AI Maturity Levels", desc: "From ad-hoc experimentation to industrialized AI. Assessing current state across dimensions." },
          { title: "Data Maturity", desc: "Data quality, accessibility, governance, and infrastructure readiness for AI." },
          { title: "Technical Maturity", desc: "MLOps capabilities, infrastructure, tooling, and engineering practices." },
          { title: "Organizational Maturity", desc: "Skills, culture, governance, and cross-functional collaboration for AI." }
        ]
      },
      {
        name: "Readiness Assessment",
        items: [
          { title: "Gap Analysis", desc: "Identifying gaps between current state and target AI capabilities." },
          { title: "Roadmap Development", desc: "Sequencing investments and initiatives to build AI maturity over time." },
          { title: "Resource Planning", desc: "Talent, technology, and budget requirements for AI transformation." },
          { title: "Risk Assessment", desc: "Identifying and mitigating risks in AI transformation journey." }
        ]
      }
    ]
  },
  {
    num: 9,
    title: "Executive Decision Making & Crisis Preparedness",
    icon: AlertTriangle,
    topics: [
      {
        name: "Crisis Leadership",
        items: [
          { title: "AI Incident Response", desc: "Rapid response protocols for AI failures, bias discoveries, and security breaches." },
          { title: "Communication Strategy", desc: "Stakeholder communication during AI crises - board, customers, regulators, media." },
          { title: "Decision Speed vs. Quality", desc: "Balancing speed and quality in crisis decisions. When to decide with incomplete information." },
          { title: "Recovery Planning", desc: "Post-crisis recovery, lessons learned, and resilience building." }
        ]
      },
      {
        name: "Proactive Risk Management",
        items: [
          { title: "Scenario Planning", desc: "War-gaming AI failure scenarios before they occur." },
          { title: "Early Warning Systems", desc: "Monitoring and alerting for AI system degradation and emerging risks." },
          { title: "Stakeholder Preparation", desc: "Pre-positioning with board and stakeholders for potential AI challenges." },
          { title: "Playbook Development", desc: "Documented response procedures for common AI crisis scenarios." }
        ]
      }
    ]
  },
  {
    num: 10,
    title: "Team Leadership & Global Talent Development",
    icon: Users,
    topics: [
      {
        name: "Building AI Teams",
        items: [
          { title: "Team Composition", desc: "Balancing data scientists, ML engineers, product managers, and domain experts." },
          { title: "Hiring Excellence", desc: "Identifying and attracting top AI talent in competitive markets." },
          { title: "Skills Development", desc: "Continuous learning programs, mentorship, and career pathing for AI professionals." },
          { title: "Retention Strategies", desc: "Keeping top talent engaged through meaningful work, growth opportunities, and competitive compensation." }
        ]
      },
      {
        name: "Global Leadership",
        items: [
          { title: "Distributed Teams", desc: "Leading AI teams across time zones, cultures, and geographies." },
          { title: "Cultural Intelligence", desc: "Adapting leadership style for diverse cultural contexts." },
          { title: "Remote Collaboration", desc: "Tools, practices, and rituals for effective remote AI team collaboration." },
          { title: "Knowledge Sharing", desc: "Building communities of practice and knowledge transfer across global teams." }
        ]
      }
    ]
  },
  {
    num: 11,
    title: "Stakeholder Management & Global Influence",
    icon: Handshake,
    topics: [
      {
        name: "Stakeholder Mapping",
        items: [
          { title: "Stakeholder Analysis", desc: "Identifying stakeholders, understanding interests, and assessing influence levels." },
          { title: "Engagement Strategies", desc: "Tailored approaches for different stakeholder types: sponsors, skeptics, and neutrals." },
          { title: "Coalition Building", desc: "Building support networks for AI initiatives across the organization." },
          { title: "Resistance Management", desc: "Understanding and addressing opposition to AI initiatives." }
        ]
      },
      {
        name: "Executive Influence",
        items: [
          { title: "Board Communication", desc: "Presenting AI strategy, risks, and progress to board of directors." },
          { title: "C-Suite Alignment", desc: "Building peer relationships and alignment with CEO, CFO, CTO, and other executives." },
          { title: "External Stakeholders", desc: "Managing relationships with investors, analysts, regulators, and partners." },
          { title: "Industry Leadership", desc: "Building reputation as thought leader in AI through speaking, publishing, and engagement." }
        ]
      }
    ]
  },
  {
    num: 12,
    title: "Executive Communication Portfolio & Personal Brand",
    icon: MessageSquare,
    topics: [
      {
        name: "Communication Channels",
        items: [
          { title: "Board Presentations", desc: "Crafting compelling, executive-appropriate AI updates for board meetings." },
          { title: "All-Hands Communication", desc: "Inspiring and aligning the organization around AI vision and progress." },
          { title: "External Speaking", desc: "Conference presentations, panel discussions, and podcast appearances." },
          { title: "Written Thought Leadership", desc: "Articles, whitepapers, and social media presence building credibility." }
        ]
      },
      {
        name: "Personal Brand Building",
        items: [
          { title: "Brand Strategy", desc: "Defining your executive brand - what you want to be known for in AI leadership." },
          { title: "Digital Presence", desc: "LinkedIn, Twitter/X, and other platforms for executive visibility." },
          { title: "Media Relations", desc: "Working with press, giving interviews, and managing public perception." },
          { title: "Network Development", desc: "Building relationships with other executives, investors, and industry leaders." }
        ]
      }
    ]
  },
  {
    num: 13,
    title: "Advanced AI Governance Frameworks",
    icon: Shield,
    topics: [
      {
        name: "Governance Structures",
        items: [
          { title: "AI Governance Committee", desc: "Establishing cross-functional governance bodies with clear mandates and authority." },
          { title: "Policy Framework", desc: "Developing comprehensive AI policies covering development, deployment, and monitoring." },
          { title: "Decision Rights", desc: "Clear accountability for AI decisions at different risk levels." },
          { title: "Audit and Assurance", desc: "Internal and external AI audits, compliance verification, and assurance programs." }
        ]
      },
      {
        name: "Governance Processes",
        items: [
          { title: "Model Risk Management", desc: "Lifecycle governance from development through deployment and retirement." },
          { title: "Change Management", desc: "Governance processes for model updates, retraining, and modifications." },
          { title: "Incident Management", desc: "Processes for identifying, responding to, and learning from AI incidents." },
          { title: "Third-Party Governance", desc: "Managing AI vendors, partners, and open-source components." }
        ]
      }
    ]
  },
  {
    num: 14,
    title: "Regulatory Mastery & Compliance",
    icon: Scale,
    topics: [
      {
        name: "Regulatory Landscape",
        items: [
          { title: "EU AI Act", desc: "Risk-based regulation framework, prohibited practices, high-risk AI requirements." },
          { title: "US Regulatory Approach", desc: "Sector-specific regulations, state laws (Colorado AI Act), and federal initiatives." },
          { title: "Global Regulations", desc: "China's AI regulations, Canada's AIDA, and other international frameworks." },
          { title: "Industry Regulations", desc: "Sector-specific requirements in financial services, healthcare, and other regulated industries." }
        ]
      },
      {
        name: "Compliance Implementation",
        items: [
          { title: "Compliance Program Design", desc: "Building comprehensive AI compliance programs aligned with regulatory requirements." },
          { title: "Documentation Requirements", desc: "Technical documentation, impact assessments, and audit trails." },
          { title: "Regulatory Engagement", desc: "Working with regulators, participating in rulemaking, and managing examinations." },
          { title: "Monitoring and Reporting", desc: "Ongoing compliance monitoring and required regulatory reporting." }
        ]
      }
    ]
  },
  {
    num: 15,
    title: "Ethical AI & Responsible Innovation",
    icon: Lightbulb,
    topics: [
      {
        name: "Ethical Principles",
        items: [
          { title: "Fairness and Non-Discrimination", desc: "Ensuring AI systems don't perpetuate or amplify bias across protected characteristics." },
          { title: "Transparency and Explainability", desc: "Making AI decisions understandable to affected parties and stakeholders." },
          { title: "Privacy and Data Protection", desc: "Respecting individual privacy rights in AI data collection and usage." },
          { title: "Accountability", desc: "Clear lines of responsibility for AI decisions and outcomes." }
        ]
      },
      {
        name: "Responsible Innovation",
        items: [
          { title: "Ethics by Design", desc: "Embedding ethical considerations throughout the AI development lifecycle." },
          { title: "Stakeholder Engagement", desc: "Including affected communities in AI design and deployment decisions." },
          { title: "Impact Assessment", desc: "Evaluating potential harms before deployment and monitoring actual impacts." },
          { title: "Continuous Improvement", desc: "Learning from ethical challenges and improving practices over time." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook1() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 1 of 5"
        title="Executive Foundation & Leadership Presence"
        description="Chapters 1-15: Building your leadership foundation for AI executive roles. Covers executive presence, industry specialization, governance frameworks, and ethical AI leadership."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Executive AI Leadership Journey"
            events={[
              { year: "Phase 1", title: "Foundation (Ch 1-3)", description: "Executive presence, business acumen, strategic thinking" },
              { year: "Phase 2", title: "Specialization (Ch 4-6)", description: "Industry expertise: Finance, Healthcare, Manufacturing" },
              { year: "Phase 3", title: "Integration (Ch 7-9)", description: "Human-AI collaboration, maturity assessment, crisis prep" },
              { year: "Phase 4", title: "Influence (Ch 10-12)", description: "Team leadership, stakeholder management, personal brand" },
              { year: "Phase 5", title: "Governance (Ch 13-15)", description: "AI governance, regulatory compliance, ethical AI" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 1"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-amber-400", "text-orange-400"]}
            items={[
              { label: "OPM Competencies", values: ["Ethics, Leadership, Communication", "Ch 1, 12, 15"] },
              { label: "CAIO Requirements", values: ["Strategic Vision, Change Mgmt", "Ch 2, 3, 7"] },
              { label: "McKinsey 70%", values: ["People & Change Focus", "Ch 10, 11, 12"] },
              { label: "UNESCO Ethics", values: ["Human-Centered AI", "Ch 15, 7"] },
              { label: "BCG Deploy-Reshape", values: ["Industry Applications", "Ch 4, 5, 6"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 1 Competency Architecture"
          className="mb-10"
          layers={[
            { 
              name: "Governance Layer (Ch 13-15)", 
              components: ["AI Governance", "Regulatory Compliance", "Ethics & Responsibility"], 
              color: "bg-amber-500/20",
              description: "Aligns with: EU AI Act, OPM Ethics Competency, UNESCO Human-Centered AI Framework" 
            },
            { 
              name: "Influence Layer (Ch 10-12)", 
              components: ["Team Leadership", "Stakeholder Management", "Personal Brand"], 
              color: "bg-orange-500/20",
              description: "Aligns with: CAIO Leadership Requirements, McKinsey People Focus (70% Rule)" 
            },
            { 
              name: "Operational Layer (Ch 7-9)", 
              components: ["Human-AI Collaboration", "Maturity Assessment", "Crisis Preparedness"], 
              color: "bg-yellow-500/20",
              description: "Aligns with: BCG Deploy-Reshape-Invent, IDC AI Maturity Model" 
            },
            { 
              name: "Specialization Layer (Ch 4-6)", 
              components: ["Financial Services", "Healthcare & Life Sciences", "Manufacturing & Retail"], 
              color: "bg-red-500/20",
              description: "Industry-specific: SR 11-7, HIPAA, FDA SaMD, Industry 4.0" 
            },
            { 
              name: "Foundation Layer (Ch 1-3)", 
              components: ["Executive Presence", "Business Acumen", "Strategic Thinking"], 
              color: "bg-pink-500/20",
              description: "Aligns with: Harvard Leadership Competencies, CAIO Core Skills, OPM General Competencies" 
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
                  <span className="font-medium text-sm">OPM AI Competency Model (2024)</span>
                  <p className="text-xs text-muted-foreground">U.S. Office of Personnel Management framework for AI workforce development</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">UNESCO AI Framework (2024)</span>
                  <p className="text-xs text-muted-foreground">Human-centered AI and ethics-first educational framework</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">McKinsey AI Playbook</span>
                  <p className="text-xs text-muted-foreground">70% people focus, executive immersions, change management</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">BCG 10-20-70 Framework</span>
                  <p className="text-xs text-muted-foreground">Deploy-Reshape-Invent model for AI implementation</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">CAIO Industry Standards</span>
                  <p className="text-xs text-muted-foreground">Chief AI Officer competencies from IDC, Gartner, CIO.com</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">EU AI Act (2024)</span>
                  <p className="text-xs text-muted-foreground">Risk-based regulation framework for AI governance</p>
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
