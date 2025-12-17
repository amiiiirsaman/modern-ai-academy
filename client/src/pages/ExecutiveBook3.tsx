import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, Cloud, Briefcase, Grid3X3, Target, Users,
  Globe, FileText, Rocket, UserCheck, Mic, PenTool,
  MessageSquare, Video, Award, CheckCircle2
} from "lucide-react";

const chapters = [
  {
    num: 31,
    title: "Advanced Enterprise AI Architecture & Global Systems",
    icon: Building2,
    topics: [
      {
        name: "Architecture Principles",
        items: [
          { title: "Modularity and Composability", desc: "Designing AI systems as modular components that can be composed for different use cases." },
          { title: "Scalability and Performance", desc: "Horizontal/vertical scaling, elastic scaling, and global distribution for low latency." },
          { title: "Reliability and Resilience", desc: "Redundancy, fault tolerance, disaster recovery, and chaos engineering for AI systems." },
          { title: "Security and Privacy", desc: "Defense in depth, encryption, secure model serving, and privacy-preserving techniques." }
        ]
      },
      {
        name: "Reference Architectures",
        items: [
          { title: "Batch Processing", desc: "Large-scale data processing and model training with data lakes and distributed computing." },
          { title: "Real-Time Inference", desc: "Low-latency prediction serving with API gateways, caching, and feature stores." },
          { title: "Stream Processing", desc: "Continuous data flows with message queues and real-time feature engineering." },
          { title: "Federated Learning", desc: "Training across distributed data with secure aggregation and differential privacy." }
        ]
      }
    ]
  },
  {
    num: 32,
    title: "Multi-Cloud and Hybrid AI Architecture",
    icon: Cloud,
    topics: [
      {
        name: "Multi-Cloud Strategy",
        items: [
          { title: "Strategic Rationale", desc: "Avoiding lock-in, leveraging best capabilities, meeting compliance requirements." },
          { title: "Architecture Patterns", desc: "Abstraction layers, cloud-agnostic tooling, and consistent operations across clouds." },
          { title: "Data Management", desc: "Data gravity, replication strategies, and cross-cloud data governance." },
          { title: "Cost Optimization", desc: "Workload placement, reserved capacity, and spot instance strategies across clouds." }
        ]
      },
      {
        name: "Hybrid Considerations",
        items: [
          { title: "On-Premises Integration", desc: "Connecting cloud AI with existing on-premises systems and data." },
          { title: "Edge AI", desc: "Deploying AI at the edge for latency-sensitive applications." },
          { title: "Data Sovereignty", desc: "Meeting regulatory requirements for data location and processing." },
          { title: "Security Architecture", desc: "Zero trust and identity management across hybrid environments." }
        ]
      }
    ]
  },
  {
    num: 33,
    title: "Consulting Excellence & Methodology Mastery",
    icon: Briefcase,
    topics: [
      {
        name: "Consulting Fundamentals",
        items: [
          { title: "Client Engagement Model", desc: "Structuring engagements from scoping through delivery and transition." },
          { title: "Hypothesis-Driven Approach", desc: "Starting with hypotheses and using data to prove or disprove them." },
          { title: "Structured Communication", desc: "Pyramid principle, executive summaries, and action-oriented recommendations." },
          { title: "Deliverable Excellence", desc: "Creating high-quality, actionable deliverables that drive client outcomes." }
        ]
      },
      {
        name: "Consulting Methodologies",
        items: [
          { title: "McKinsey 7S Framework", desc: "Strategy, structure, systems, shared values, style, staff, skills alignment." },
          { title: "BCG Growth-Share Matrix", desc: "Portfolio analysis for strategic resource allocation decisions." },
          { title: "Design Thinking", desc: "Human-centered approach to problem-solving and innovation." },
          { title: "Agile Consulting", desc: "Iterative, adaptive approaches to consulting engagements." }
        ]
      }
    ]
  },
  {
    num: 34,
    title: "Structured Problem Solving & MECE Principle",
    icon: Grid3X3,
    topics: [
      {
        name: "Problem Structuring",
        items: [
          { title: "MECE Principle", desc: "Mutually Exclusive, Collectively Exhaustive - ensuring complete, non-overlapping analysis." },
          { title: "Issue Trees", desc: "Breaking complex problems into manageable, structured components." },
          { title: "Root Cause Analysis", desc: "5 Whys, fishbone diagrams, and systematic cause identification." },
          { title: "Prioritization Frameworks", desc: "Impact/effort matrices, weighted scoring, and Pareto analysis." }
        ]
      },
      {
        name: "Analysis Techniques",
        items: [
          { title: "80/20 Analysis", desc: "Focusing on the vital few factors that drive most of the impact." },
          { title: "Benchmarking", desc: "Comparing performance against peers and best practices." },
          { title: "Sensitivity Analysis", desc: "Understanding how changes in assumptions affect conclusions." },
          { title: "Synthesis", desc: "Combining analyses into coherent, actionable recommendations." }
        ]
      }
    ]
  },
  {
    num: 35,
    title: "Case Interview Mastery & Frameworks",
    icon: Target,
    topics: [
      {
        name: "Case Interview Fundamentals",
        items: [
          { title: "Case Structure", desc: "Framework selection, hypothesis development, and structured analysis." },
          { title: "Profitability Cases", desc: "Revenue and cost analysis, margin improvement, and break-even analysis." },
          { title: "Market Entry Cases", desc: "Market sizing, competitive analysis, and entry strategy." },
          { title: "M&A Cases", desc: "Valuation, synergies, integration planning, and deal structure." }
        ]
      },
      {
        name: "Advanced Techniques",
        items: [
          { title: "Quantitative Analysis", desc: "Mental math, estimation, and data interpretation in case contexts." },
          { title: "Creativity and Insight", desc: "Generating novel solutions and demonstrating business judgment." },
          { title: "Communication", desc: "Structured responses, executive summaries, and recommendation delivery." },
          { title: "Fit Integration", desc: "Demonstrating leadership, teamwork, and cultural fit throughout." }
        ]
      }
    ]
  },
  {
    num: 36,
    title: "AI Strategy Consulting & Client Engagement",
    icon: Users,
    topics: [
      {
        name: "AI Strategy Engagements",
        items: [
          { title: "AI Opportunity Assessment", desc: "Identifying and prioritizing AI use cases for client organizations." },
          { title: "AI Roadmap Development", desc: "Creating actionable implementation plans with phasing and dependencies." },
          { title: "Capability Building", desc: "Assessing and developing client AI capabilities across people, process, technology." },
          { title: "Governance Design", desc: "Establishing AI governance frameworks appropriate to client maturity." }
        ]
      },
      {
        name: "Client Management",
        items: [
          { title: "Stakeholder Alignment", desc: "Building consensus among diverse client stakeholders." },
          { title: "Expectation Management", desc: "Setting realistic expectations for AI outcomes and timelines." },
          { title: "Change Enablement", desc: "Supporting client organizations through AI-driven change." },
          { title: "Knowledge Transfer", desc: "Building client capability to sustain AI initiatives post-engagement." }
        ]
      }
    ]
  },
  {
    num: 37,
    title: "Global Business Development & Sales Excellence",
    icon: Globe,
    topics: [
      {
        name: "Business Development",
        items: [
          { title: "Pipeline Development", desc: "Building and managing opportunities from lead to close." },
          { title: "Relationship Building", desc: "Developing trusted advisor relationships with clients." },
          { title: "Account Strategy", desc: "Strategic approach to growing and deepening client relationships." },
          { title: "Cross-Selling", desc: "Identifying and pursuing additional opportunities within accounts." }
        ]
      },
      {
        name: "Sales Excellence",
        items: [
          { title: "Solution Selling", desc: "Focusing on client problems and value rather than features." },
          { title: "Competitive Positioning", desc: "Differentiating against competitors effectively." },
          { title: "Negotiation", desc: "Reaching mutually beneficial agreements on scope and terms." },
          { title: "Closing Techniques", desc: "Moving opportunities to successful close." }
        ]
      }
    ]
  },
  {
    num: 38,
    title: "Proposal Development & Value Proposition Design",
    icon: FileText,
    topics: [
      {
        name: "Proposal Excellence",
        items: [
          { title: "Win Strategy", desc: "Developing compelling themes and differentiators for proposals." },
          { title: "Executive Summary", desc: "Crafting compelling summaries that capture attention and convey value." },
          { title: "Technical Approach", desc: "Describing methodology and approach clearly and credibly." },
          { title: "Pricing Strategy", desc: "Developing pricing that balances competitiveness and profitability." }
        ]
      },
      {
        name: "Value Proposition",
        items: [
          { title: "Value Identification", desc: "Understanding and quantifying the value of proposed solutions." },
          { title: "Proof Points", desc: "Case studies, references, and evidence supporting claims." },
          { title: "Risk Mitigation", desc: "Addressing client concerns and perceived risks." },
          { title: "Call to Action", desc: "Clear next steps that move clients toward decision." }
        ]
      }
    ]
  },
  {
    num: 39,
    title: "Digital Transformation Leadership",
    icon: Rocket,
    topics: [
      {
        name: "Transformation Strategy",
        items: [
          { title: "Vision Development", desc: "Creating compelling digital future state visions." },
          { title: "Capability Roadmap", desc: "Sequencing capability development for transformation success." },
          { title: "Technology Selection", desc: "Evaluating and selecting technologies for digital transformation." },
          { title: "Operating Model Design", desc: "Designing organizations for digital success." }
        ]
      },
      {
        name: "Transformation Execution",
        items: [
          { title: "Program Management", desc: "Managing complex, multi-workstream transformation programs." },
          { title: "Change Leadership", desc: "Leading organizational change through digital transformation." },
          { title: "Value Delivery", desc: "Ensuring transformation delivers promised business value." },
          { title: "Sustainability", desc: "Building capabilities for continuous digital evolution." }
        ]
      }
    ]
  },
  {
    num: 40,
    title: "Executive Advisory & Board Consulting",
    icon: UserCheck,
    topics: [
      {
        name: "Executive Advisory",
        items: [
          { title: "C-Suite Relationships", desc: "Building trusted relationships with senior executives." },
          { title: "Strategic Counsel", desc: "Providing high-value strategic advice to executives." },
          { title: "Sounding Board", desc: "Serving as confidential advisor for executive challenges." },
          { title: "Network Leverage", desc: "Connecting executives with relevant contacts and resources." }
        ]
      },
      {
        name: "Board Engagement",
        items: [
          { title: "Board Presentations", desc: "Delivering compelling presentations to boards of directors." },
          { title: "Governance Advisory", desc: "Advising boards on AI governance and oversight." },
          { title: "Risk Committee", desc: "Supporting board risk committees on AI-related risks." },
          { title: "Strategy Review", desc: "Facilitating board strategy discussions on AI." }
        ]
      }
    ]
  },
  {
    num: 41,
    title: "Industry Analyst Relations & Thought Leadership",
    icon: Mic,
    topics: [
      {
        name: "Analyst Relations",
        items: [
          { title: "Analyst Landscape", desc: "Understanding Gartner, Forrester, IDC, and other key analysts." },
          { title: "Analyst Briefings", desc: "Conducting effective briefings with industry analysts." },
          { title: "Report Participation", desc: "Contributing to analyst reports and studies." },
          { title: "Relationship Management", desc: "Building ongoing relationships with key analysts." }
        ]
      },
      {
        name: "Thought Leadership",
        items: [
          { title: "Content Strategy", desc: "Planning thought leadership content for maximum impact." },
          { title: "Research and Insights", desc: "Developing original research and perspectives." },
          { title: "Distribution", desc: "Getting thought leadership content in front of target audiences." },
          { title: "Measurement", desc: "Tracking thought leadership impact and adjusting approach." }
        ]
      }
    ]
  },
  {
    num: 42,
    title: "Conference Speaking & Public Presence",
    icon: Mic,
    topics: [
      {
        name: "Speaking Excellence",
        items: [
          { title: "Topic Development", desc: "Identifying and developing compelling speaking topics." },
          { title: "Presentation Design", desc: "Creating visually compelling and effective presentations." },
          { title: "Delivery Techniques", desc: "Stage presence, storytelling, and audience engagement." },
          { title: "Q&A Handling", desc: "Responding effectively to audience questions." }
        ]
      },
      {
        name: "Conference Strategy",
        items: [
          { title: "Event Selection", desc: "Choosing the right conferences and events for visibility." },
          { title: "Session Proposals", desc: "Writing winning conference session proposals." },
          { title: "Panel Participation", desc: "Contributing effectively to panel discussions." },
          { title: "Networking", desc: "Maximizing networking value at conferences." }
        ]
      }
    ]
  },
  {
    num: 43,
    title: "Writing & Publishing for Executives",
    icon: PenTool,
    topics: [
      {
        name: "Writing Excellence",
        items: [
          { title: "Executive Writing Style", desc: "Clear, concise, action-oriented executive communication." },
          { title: "Article Development", desc: "Creating compelling articles for business publications." },
          { title: "White Papers", desc: "Developing substantive white papers demonstrating expertise." },
          { title: "Book Writing", desc: "Planning and executing book projects for executives." }
        ]
      },
      {
        name: "Publishing Strategy",
        items: [
          { title: "Publication Selection", desc: "Targeting appropriate publications for executive content." },
          { title: "Editorial Relationships", desc: "Building relationships with editors and publishers." },
          { title: "Social Amplification", desc: "Using social media to amplify published content." },
          { title: "Repurposing", desc: "Maximizing value from content through multiple formats." }
        ]
      }
    ]
  },
  {
    num: 44,
    title: "Media Training & Executive Communications",
    icon: Video,
    topics: [
      {
        name: "Media Skills",
        items: [
          { title: "Interview Preparation", desc: "Preparing key messages and anticipating questions." },
          { title: "On-Camera Presence", desc: "Projecting confidence and credibility on video." },
          { title: "Message Control", desc: "Bridging techniques to stay on message." },
          { title: "Crisis Communication", desc: "Media handling during organizational crises." }
        ]
      },
      {
        name: "Executive Communications",
        items: [
          { title: "Internal Communications", desc: "All-hands, town halls, and organizational messaging." },
          { title: "External Communications", desc: "Press releases, statements, and public announcements." },
          { title: "Social Media", desc: "Executive social media presence and engagement." },
          { title: "Investor Communications", desc: "Earnings calls, investor presentations, and analyst briefings." }
        ]
      }
    ]
  },
  {
    num: 45,
    title: "Building Your Executive Brand",
    icon: Award,
    topics: [
      {
        name: "Brand Strategy",
        items: [
          { title: "Brand Definition", desc: "Defining what you want to be known for as an executive." },
          { title: "Positioning", desc: "Differentiating yourself in the executive landscape." },
          { title: "Consistency", desc: "Maintaining consistent brand across all touchpoints." },
          { title: "Evolution", desc: "Evolving your brand as your career develops." }
        ]
      },
      {
        name: "Brand Building",
        items: [
          { title: "Digital Presence", desc: "LinkedIn, personal website, and online visibility." },
          { title: "Network Development", desc: "Building relationships that reinforce your brand." },
          { title: "Visibility Activities", desc: "Speaking, writing, and other visibility-building activities." },
          { title: "Reputation Management", desc: "Monitoring and managing your executive reputation." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook3() {
  return (
    <PageLayout>
      <ContentPage
        title="Consulting & Architecture Excellence"
        subtitle="Book 3: Chapters 31-45 - Mastering enterprise architecture and consulting leadership"
        badge="Book 3 of 5"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Executive Leadership", href: "/executive" },
          { label: "Book 3", href: "/executive/book3" }
        ]}
      >
        <div className="space-y-8">
          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-cyan-300 mb-3">Part IV: Enterprise Architecture & Consulting Excellence</h3>
              <p className="text-sm text-muted-foreground">
                Chapters 31-45 cover advanced AI architecture, multi-cloud strategies, consulting methodologies, 
                structured problem solving, business development, thought leadership, and executive branding.
              </p>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-cyan-500/20 bg-cyan-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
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
                        <h4 className="font-medium text-cyan-300 mb-3">{topic.name}</h4>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex items-start gap-3 bg-background/30 rounded-lg p-3">
                              <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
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
