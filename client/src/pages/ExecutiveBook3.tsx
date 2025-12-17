import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, Cloud, Briefcase, Grid3X3, Target, Users,
  Globe, FileText, Rocket, UserCheck, Mic, PenTool,
  MessageSquare, Video, Award, CheckCircle2, Sparkles
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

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
          { title: "Content Strategy", desc: "Developing thought leadership content plan." },
          { title: "Research Publications", desc: "Original research and insights that build credibility." },
          { title: "Point of View Development", desc: "Distinctive perspectives on AI trends and challenges." },
          { title: "Content Distribution", desc: "Amplifying thought leadership across channels." }
        ]
      }
    ]
  },
  {
    num: 42,
    title: "Conference Speaking & Industry Events",
    icon: Mic,
    topics: [
      {
        name: "Speaking Excellence",
        items: [
          { title: "Topic Development", desc: "Identifying compelling topics that attract audiences." },
          { title: "Presentation Craft", desc: "Creating engaging, memorable presentations." },
          { title: "Delivery Mastery", desc: "Commanding presence and audience engagement techniques." },
          { title: "Q&A Handling", desc: "Managing audience questions with confidence and insight." }
        ]
      },
      {
        name: "Event Strategy",
        items: [
          { title: "Event Selection", desc: "Choosing events with highest strategic value." },
          { title: "Speaking Proposals", desc: "Crafting proposals that get accepted." },
          { title: "Networking", desc: "Maximizing relationship-building at events." },
          { title: "Follow-Up", desc: "Converting event connections into opportunities." }
        ]
      }
    ]
  },
  {
    num: 43,
    title: "Publishing & Content Creation",
    icon: PenTool,
    topics: [
      {
        name: "Publishing Strategy",
        items: [
          { title: "Platform Selection", desc: "Choosing appropriate platforms for different content types." },
          { title: "Content Calendar", desc: "Systematic approach to content creation and distribution." },
          { title: "Quality Standards", desc: "Maintaining high-quality content that builds reputation." },
          { title: "SEO and Discoverability", desc: "Ensuring content reaches intended audiences." }
        ]
      },
      {
        name: "Content Types",
        items: [
          { title: "Articles and Blogs", desc: "Regular written content demonstrating expertise." },
          { title: "Whitepapers", desc: "In-depth analysis on specific AI topics." },
          { title: "Books and eBooks", desc: "Long-form content establishing thought leadership." },
          { title: "Social Media", desc: "Engaging content for professional social platforms." }
        ]
      }
    ]
  },
  {
    num: 44,
    title: "Media Training & Public Relations",
    icon: Video,
    topics: [
      {
        name: "Media Relations",
        items: [
          { title: "Media Landscape", desc: "Understanding journalists, publications, and media cycles." },
          { title: "Story Pitching", desc: "Crafting and pitching stories to media outlets." },
          { title: "Interview Preparation", desc: "Preparing for media interviews with key messages." },
          { title: "Crisis Communications", desc: "Managing media during challenging situations." }
        ]
      },
      {
        name: "Media Skills",
        items: [
          { title: "On-Camera Presence", desc: "Appearing confident and credible on video." },
          { title: "Sound Bites", desc: "Delivering memorable, quotable statements." },
          { title: "Bridging Techniques", desc: "Steering conversations toward key messages." },
          { title: "Handling Tough Questions", desc: "Responding to challenging or hostile questions." }
        ]
      }
    ]
  },
  {
    num: 45,
    title: "Executive Brand Building & Personal Positioning",
    icon: Award,
    topics: [
      {
        name: "Brand Strategy",
        items: [
          { title: "Brand Definition", desc: "Defining what you want to be known for in AI leadership." },
          { title: "Differentiation", desc: "Standing out from other AI executives and thought leaders." },
          { title: "Authenticity", desc: "Building a brand that is true to who you are." },
          { title: "Consistency", desc: "Maintaining consistent brand across channels and interactions." }
        ]
      },
      {
        name: "Brand Building",
        items: [
          { title: "Digital Presence", desc: "Building and maintaining online executive presence." },
          { title: "Network Building", desc: "Strategic networking to build reputation and opportunities." },
          { title: "Awards and Recognition", desc: "Pursuing recognition that reinforces brand positioning." },
          { title: "Brand Protection", desc: "Managing reputation and addressing brand threats." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook3() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 3 of 5"
        title="Consulting Excellence & Thought Leadership"
        description="Chapters 31-45: Master consulting methodologies, business development, and executive branding. Build your reputation as a leading voice in AI strategy and implementation."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Consulting Excellence Path"
            events={[
              { year: "Phase 1", title: "Architecture (Ch 31-32)", description: "Enterprise AI systems, multi-cloud strategy" },
              { year: "Phase 2", title: "Methodology (Ch 33-35)", description: "Consulting frameworks, MECE, case interviews" },
              { year: "Phase 3", title: "Client Work (Ch 36-38)", description: "AI strategy consulting, business development" },
              { year: "Phase 4", title: "Leadership (Ch 39-41)", description: "Digital transformation, board advisory" },
              { year: "Phase 5", title: "Brand (Ch 42-45)", description: "Speaking, publishing, executive brand" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 3"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-amber-400", "text-orange-400"]}
            items={[
              { label: "McKinsey 7S", values: ["Strategy alignment", "Ch 33, 39"] },
              { label: "BCG Growth Matrix", values: ["Portfolio analysis", "Ch 33, 38"] },
              { label: "TOGAF Enterprise", values: ["Architecture patterns", "Ch 31, 32"] },
              { label: "Pyramid Principle", values: ["Structured communication", "Ch 33, 48"] },
              { label: "Solution Selling", values: ["Client engagement", "Ch 37, 38"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 3 Consulting & Brand Architecture"
          className="mb-10"
          layers={[
            { 
              name: "Executive Brand (Ch 42-45)", 
              components: ["Conference Speaking", "Publishing", "Media Relations", "Brand Building"], 
              color: "bg-amber-500/20",
              description: "Aligns with: Personal Branding Frameworks, Executive Visibility Best Practices" 
            },
            { 
              name: "Advisory Excellence (Ch 39-41)", 
              components: ["Digital Transformation", "Board Consulting", "Analyst Relations"], 
              color: "bg-orange-500/20",
              description: "Aligns with: NACD Advisory Standards, Gartner Analyst Relations" 
            },
            { 
              name: "Business Development (Ch 36-38)", 
              components: ["AI Strategy Consulting", "Sales Excellence", "Proposal Development"], 
              color: "bg-yellow-500/20",
              description: "Aligns with: Solution Selling, SPIN Selling, Challenger Sales" 
            },
            { 
              name: "Consulting Methods (Ch 33-35)", 
              components: ["Hypothesis-Driven", "MECE Principle", "Case Interview Mastery"], 
              color: "bg-red-500/20",
              description: "Aligns with: McKinsey Problem Solving, BCG Case Method" 
            },
            { 
              name: "Technical Foundation (Ch 31-32)", 
              components: ["Enterprise Architecture", "Multi-Cloud Strategy", "Hybrid Systems"], 
              color: "bg-pink-500/20",
              description: "Aligns with: TOGAF, AWS/Azure/GCP Well-Architected Frameworks" 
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
                  <span className="font-medium text-sm">McKinsey 7S Framework</span>
                  <p className="text-xs text-muted-foreground">Organizational alignment methodology</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">TOGAF Enterprise Architecture</span>
                  <p className="text-xs text-muted-foreground">Standard for enterprise AI systems design</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Pyramid Principle (Minto)</span>
                  <p className="text-xs text-muted-foreground">Structured executive communication</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Challenger Sale Method</span>
                  <p className="text-xs text-muted-foreground">Insight-based client engagement</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Design Thinking (IDEO)</span>
                  <p className="text-xs text-muted-foreground">Human-centered problem solving</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Well-Architected Frameworks</span>
                  <p className="text-xs text-muted-foreground">AWS, Azure, GCP best practices</p>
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
