import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, BarChart3, DollarSign, Users, Heart, Shield,
  UserPlus, Brain, Cpu, Atom, Building2, Scale,
  Award, Rocket, CheckCircle2, Sparkles
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

const chapters = [
  {
    num: 61,
    title: "Global Talent Strategy & Acquisition",
    icon: Globe,
    topics: [
      {
        name: "Talent Landscape",
        items: [
          { title: "AI Talent Market", desc: "Understanding global AI talent supply, demand, and competition." },
          { title: "Location Strategy", desc: "Geographic considerations for AI talent acquisition." },
          { title: "Employer Branding", desc: "Building reputation as employer of choice for AI talent." },
          { title: "Talent Pipeline", desc: "Developing ongoing sources of AI talent." }
        ]
      },
      {
        name: "Acquisition Excellence",
        items: [
          { title: "Recruiting Process", desc: "Designing effective AI recruiting processes." },
          { title: "Technical Assessment", desc: "Evaluating AI skills and potential effectively." },
          { title: "Candidate Experience", desc: "Creating positive experiences that improve close rates." },
          { title: "Competitive Offers", desc: "Developing compelling offers for top AI talent." }
        ]
      }
    ]
  },
  {
    num: 62,
    title: "Performance Management & Development Systems",
    icon: BarChart3,
    topics: [
      {
        name: "Performance Management",
        items: [
          { title: "Goal Setting", desc: "OKRs, KPIs, and goal frameworks for AI teams." },
          { title: "Feedback Systems", desc: "Continuous feedback and coaching approaches." },
          { title: "Performance Reviews", desc: "Effective review processes for AI professionals." },
          { title: "Performance Issues", desc: "Addressing underperformance constructively." }
        ]
      },
      {
        name: "Development Systems",
        items: [
          { title: "Career Paths", desc: "Defining career ladders for AI roles." },
          { title: "Development Planning", desc: "Individual development plans for AI team members." },
          { title: "Learning Programs", desc: "Structured learning and development opportunities." },
          { title: "Mentorship", desc: "Mentoring programs for AI talent development." }
        ]
      }
    ]
  },
  {
    num: 63,
    title: "Compensation Strategy & Equity Design",
    icon: DollarSign,
    topics: [
      {
        name: "Compensation Philosophy",
        items: [
          { title: "Market Positioning", desc: "Determining target percentile and competitiveness." },
          { title: "Pay Structure", desc: "Base, bonus, and long-term incentive mix." },
          { title: "Equity Programs", desc: "Stock options, RSUs, and equity incentive design." },
          { title: "Total Rewards", desc: "Comprehensive view including benefits and perks." }
        ]
      },
      {
        name: "Compensation Management",
        items: [
          { title: "Benchmarking", desc: "Using market data for competitive compensation." },
          { title: "Pay Equity", desc: "Ensuring fair pay across demographics." },
          { title: "Retention Tools", desc: "Compensation mechanisms for retention." },
          { title: "Communication", desc: "Transparent communication about compensation." }
        ]
      }
    ]
  },
  {
    num: 64,
    title: "Succession Planning & Leadership Pipeline",
    icon: Users,
    topics: [
      {
        name: "Succession Planning",
        items: [
          { title: "Critical Role Identification", desc: "Identifying roles requiring succession plans." },
          { title: "Successor Identification", desc: "Assessing potential successors for key roles." },
          { title: "Readiness Assessment", desc: "Evaluating successor readiness and gaps." },
          { title: "Development Actions", desc: "Accelerating successor development." }
        ]
      },
      {
        name: "Leadership Pipeline",
        items: [
          { title: "Pipeline Design", desc: "Building systematic leadership development." },
          { title: "High-Potential Programs", desc: "Accelerated development for high-potential leaders." },
          { title: "Stretch Assignments", desc: "Developmental assignments that build capabilities." },
          { title: "External Hiring", desc: "Balancing internal development with external hires." }
        ]
      }
    ]
  },
  {
    num: 65,
    title: "Organizational Culture & Values Leadership",
    icon: Heart,
    topics: [
      {
        name: "Culture Definition",
        items: [
          { title: "Values Articulation", desc: "Defining and communicating organizational values." },
          { title: "Culture Assessment", desc: "Measuring and understanding current culture." },
          { title: "Culture Design", desc: "Intentionally shaping culture for AI success." },
          { title: "Culture Change", desc: "Leading culture transformation when needed." }
        ]
      },
      {
        name: "Culture Leadership",
        items: [
          { title: "Leading by Example", desc: "Modeling desired cultural behaviors." },
          { title: "Recognition", desc: "Reinforcing culture through recognition." },
          { title: "Rituals and Symbols", desc: "Cultural artifacts that reinforce values." },
          { title: "Culture in M&A", desc: "Managing culture through acquisitions and mergers." }
        ]
      }
    ]
  },
  {
    num: 66,
    title: "Diversity, Equity, Inclusion & Belonging (DEIB)",
    icon: Shield,
    topics: [
      {
        name: "DEIB Strategy",
        items: [
          { title: "Business Case", desc: "Value of diversity for AI teams and outcomes." },
          { title: "Current State Assessment", desc: "Understanding diversity metrics and inclusion climate." },
          { title: "Goal Setting", desc: "Setting meaningful DEIB targets and commitments." },
          { title: "Accountability", desc: "Building accountability for DEIB outcomes." }
        ]
      },
      {
        name: "DEIB Implementation",
        items: [
          { title: "Inclusive Hiring", desc: "Reducing bias in AI talent acquisition." },
          { title: "Inclusive Leadership", desc: "Leading inclusively across differences." },
          { title: "Bias in AI", desc: "Addressing AI bias through diverse perspectives." },
          { title: "Employee Resource Groups", desc: "Supporting ERGs and affinity groups." }
        ]
      }
    ]
  },
  {
    num: 67,
    title: "Employee Experience & Engagement",
    icon: UserPlus,
    topics: [
      {
        name: "Employee Experience",
        items: [
          { title: "Experience Design", desc: "Designing positive employee experiences throughout lifecycle." },
          { title: "Onboarding", desc: "Effective onboarding for AI team members." },
          { title: "Day-to-Day Experience", desc: "Work environment, tools, and support." },
          { title: "Offboarding", desc: "Respectful separation that maintains relationships." }
        ]
      },
      {
        name: "Engagement",
        items: [
          { title: "Engagement Drivers", desc: "Understanding what drives AI professional engagement." },
          { title: "Measurement", desc: "Tracking engagement through surveys and signals." },
          { title: "Action Planning", desc: "Responding to engagement insights with action." },
          { title: "Retention", desc: "Retaining top AI talent through engagement." }
        ]
      }
    ]
  },
  {
    num: 68,
    title: "Knowledge Management & Organizational Learning",
    icon: Brain,
    topics: [
      {
        name: "Knowledge Management",
        items: [
          { title: "Knowledge Capture", desc: "Capturing AI knowledge and lessons learned." },
          { title: "Knowledge Systems", desc: "Platforms and tools for knowledge sharing." },
          { title: "Communities of Practice", desc: "Building communities around AI domains." },
          { title: "Knowledge Transfer", desc: "Ensuring knowledge transfer between team members." }
        ]
      },
      {
        name: "Learning Organization",
        items: [
          { title: "Learning Culture", desc: "Building culture of continuous learning." },
          { title: "Experimentation", desc: "Encouraging safe experimentation and learning from failure." },
          { title: "External Learning", desc: "Bringing external insights into the organization." },
          { title: "Innovation", desc: "Fostering innovation through learning and exploration." }
        ]
      }
    ]
  },
  {
    num: 69,
    title: "Future of Work & AI-Human Collaboration",
    icon: Cpu,
    topics: [
      {
        name: "Work Evolution",
        items: [
          { title: "Automation vs Augmentation", desc: "AI replacing vs enhancing human work." },
          { title: "Skills Evolution", desc: "Changing skills valued as AI advances." },
          { title: "New Roles", desc: "Emerging roles in AI-enabled organizations." },
          { title: "Organizational Structures", desc: "How organizations adapt to AI-enabled work." }
        ]
      },
      {
        name: "Human-AI Collaboration",
        items: [
          { title: "Collaboration Models", desc: "Patterns for effective human-AI teaming." },
          { title: "Trust Calibration", desc: "Appropriate human trust in AI systems." },
          { title: "Handoff Design", desc: "Seamless transitions between human and AI work." },
          { title: "Workforce Transition", desc: "Supporting workers through AI-driven change." }
        ]
      }
    ]
  },
  {
    num: 70,
    title: "Emerging AI Technologies & Trends",
    icon: Cpu,
    topics: [
      {
        name: "Technology Trends",
        items: [
          { title: "Multimodal AI", desc: "AI systems working across text, image, audio, and video." },
          { title: "Embodied AI", desc: "AI in robotics and physical systems." },
          { title: "Neuromorphic Computing", desc: "Brain-inspired computing architectures." },
          { title: "AI for Science", desc: "AI accelerating scientific discovery." }
        ]
      },
      {
        name: "Trend Implications",
        items: [
          { title: "Strategic Impact", desc: "How emerging trends affect AI strategy." },
          { title: "Investment Decisions", desc: "When to invest in emerging technologies." },
          { title: "Talent Implications", desc: "Skills needed for emerging AI technologies." },
          { title: "Competitive Dynamics", desc: "How trends reshape competitive landscape." }
        ]
      }
    ]
  },
  {
    num: 71,
    title: "Quantum Computing & Next-Gen AI",
    icon: Atom,
    topics: [
      {
        name: "Quantum Computing",
        items: [
          { title: "Quantum Fundamentals", desc: "Basic concepts of quantum computing for executives." },
          { title: "Quantum ML", desc: "Intersection of quantum computing and machine learning." },
          { title: "Timeline Expectations", desc: "Realistic timelines for quantum AI applications." },
          { title: "Strategic Preparation", desc: "Preparing for quantum impact on AI." }
        ]
      },
      {
        name: "Next-Gen AI",
        items: [
          { title: "AGI Trajectory", desc: "Progress toward artificial general intelligence." },
          { title: "Novel Architectures", desc: "Beyond transformers - emerging model architectures." },
          { title: "Compute Evolution", desc: "Future of AI compute: chips, infrastructure, efficiency." },
          { title: "Research Frontiers", desc: "Cutting-edge AI research with near-term potential." }
        ]
      }
    ]
  },
  {
    num: 72,
    title: "AI's Societal Impact & Public Policy",
    icon: Building2,
    topics: [
      {
        name: "Societal Implications",
        items: [
          { title: "Economic Impact", desc: "AI's effect on jobs, productivity, and inequality." },
          { title: "Social Effects", desc: "AI's influence on society, relationships, and well-being." },
          { title: "Democratic Implications", desc: "AI's impact on democracy, misinformation, and public discourse." },
          { title: "Global Dynamics", desc: "AI's role in geopolitics and international competition." }
        ]
      },
      {
        name: "Policy Engagement",
        items: [
          { title: "Regulatory Landscape", desc: "Current and emerging AI regulations globally." },
          { title: "Policy Advocacy", desc: "Engaging constructively in AI policy discussions." },
          { title: "Industry Self-Regulation", desc: "Role of voluntary standards and commitments." },
          { title: "Public-Private Partnership", desc: "Collaboration between industry and government." }
        ]
      }
    ]
  },
  {
    num: 73,
    title: "Responsible AI Development & Deployment",
    icon: Scale,
    topics: [
      {
        name: "Responsible Development",
        items: [
          { title: "Ethics Integration", desc: "Embedding ethical considerations in AI development." },
          { title: "Safety Practices", desc: "Ensuring AI systems are safe and reliable." },
          { title: "Inclusive Design", desc: "Designing AI for diverse users and use cases." },
          { title: "Environmental Responsibility", desc: "Minimizing AI's environmental footprint." }
        ]
      },
      {
        name: "Responsible Deployment",
        items: [
          { title: "Impact Assessment", desc: "Evaluating potential harms before deployment." },
          { title: "Monitoring and Response", desc: "Detecting and addressing issues in production." },
          { title: "Stakeholder Engagement", desc: "Including affected communities in decisions." },
          { title: "Transparency", desc: "Being open about AI capabilities and limitations." }
        ]
      }
    ]
  },
  {
    num: 74,
    title: "Executive Legacy & Long-Term Impact",
    icon: Award,
    topics: [
      {
        name: "Legacy Building",
        items: [
          { title: "Legacy Vision", desc: "Defining the lasting impact you want to create." },
          { title: "Institutional Building", desc: "Creating lasting organizational capabilities." },
          { title: "Talent Development", desc: "Developing future leaders who extend your impact." },
          { title: "Knowledge Transfer", desc: "Capturing and sharing wisdom and experience." }
        ]
      },
      {
        name: "Sustainable Impact",
        items: [
          { title: "Beyond Current Role", desc: "Continuing impact after role transitions." },
          { title: "Board Service", desc: "Contributing through board roles." },
          { title: "Mentorship", desc: "Investing in next generation of AI leaders." },
          { title: "Philanthropy", desc: "Using resources to advance AI for good." }
        ]
      }
    ]
  },
  {
    num: 75,
    title: "Capstone: Integrated AI Executive Leadership",
    icon: Rocket,
    topics: [
      {
        name: "Integration",
        items: [
          { title: "Synthesizing Skills", desc: "Bringing together all competencies for effective leadership." },
          { title: "Personal Leadership Model", desc: "Developing your unique leadership approach." },
          { title: "Continuous Development", desc: "Ongoing learning and growth as AI evolves." },
          { title: "Authentic Leadership", desc: "Leading in a way that is true to who you are." }
        ]
      },
      {
        name: "Future Readiness",
        items: [
          { title: "Adaptability", desc: "Building capacity to lead through constant change." },
          { title: "Resilience", desc: "Sustaining effectiveness through challenges." },
          { title: "Vision", desc: "Maintaining long-term perspective while executing short-term." },
          { title: "Legacy Mindset", desc: "Leading with future generations in mind." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook5() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 5 of 5"
        title="Future Leadership & Legacy"
        description="Chapters 61-75: Master talent strategy, emerging technologies, responsible AI, and executive legacy. Complete your journey to AI executive leadership excellence."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Future Leadership Path"
            events={[
              { year: "Phase 1", title: "Talent (Ch 61-64)", description: "Global talent, performance, succession" },
              { year: "Phase 2", title: "Culture (Ch 65-68)", description: "Values, DEIB, engagement, learning" },
              { year: "Phase 3", title: "Future (Ch 69-71)", description: "Future of work, emerging tech, quantum" },
              { year: "Phase 4", title: "Responsibility (Ch 72-73)", description: "Societal impact, responsible AI" },
              { year: "Phase 5", title: "Legacy (Ch 74-75)", description: "Executive legacy, capstone integration" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 5"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-amber-400", "text-orange-400"]}
            items={[
              { label: "OPM Talent Competencies", values: ["Talent acquisition & dev", "Ch 61, 62, 64"] },
              { label: "WorldatWork Total Rewards", values: ["Compensation strategy", "Ch 63"] },
              { label: "UNESCO AI Ethics", values: ["Responsible AI", "Ch 73"] },
              { label: "WEF Future of Work", values: ["Work evolution", "Ch 69"] },
              { label: "Gartner Hype Cycle", values: ["Emerging tech assessment", "Ch 70, 71"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 5 Future Leadership Architecture"
          className="mb-10"
          layers={[
            { 
              name: "Legacy & Integration (Ch 74-75)", 
              components: ["Executive Legacy", "Long-Term Impact", "Capstone Integration"], 
              color: "bg-amber-500/20",
              description: "Synthesizes all 75 chapters into integrated AI executive leadership" 
            },
            { 
              name: "Responsibility & Policy (Ch 72-73)", 
              components: ["Societal Impact", "Public Policy", "Responsible AI"], 
              color: "bg-orange-500/20",
              description: "Aligns with: UNESCO AI Ethics, IEEE Ethically Aligned Design, EU AI Act" 
            },
            { 
              name: "Emerging Technology (Ch 69-71)", 
              components: ["Future of Work", "Tech Trends", "Quantum Computing"], 
              color: "bg-yellow-500/20",
              description: "Aligns with: Gartner Hype Cycle, WEF Future of Work, IBM Quantum Roadmap" 
            },
            { 
              name: "Culture & Experience (Ch 65-68)", 
              components: ["Values Leadership", "DEIB", "Engagement", "Learning Org"], 
              color: "bg-red-500/20",
              description: "Aligns with: Great Place to Work, Gallup Q12, Senge Learning Organization" 
            },
            { 
              name: "Talent Excellence (Ch 61-64)", 
              components: ["Talent Strategy", "Performance Systems", "Compensation", "Succession"], 
              color: "bg-pink-500/20",
              description: "Aligns with: WorldatWork Total Rewards, OPM Competencies, Bersin Talent Model" 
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
                  <span className="font-medium text-sm">WorldatWork Total Rewards</span>
                  <p className="text-xs text-muted-foreground">Comprehensive compensation and benefits framework</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">WEF Future of Work</span>
                  <p className="text-xs text-muted-foreground">World Economic Forum workforce evolution insights</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Gartner Hype Cycle</span>
                  <p className="text-xs text-muted-foreground">Emerging technology maturity assessment</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">IEEE Ethically Aligned Design</span>
                  <p className="text-xs text-muted-foreground">Technical standards for responsible AI</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Senge Learning Organization</span>
                  <p className="text-xs text-muted-foreground">Fifth Discipline organizational learning</p>
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-sm">Bersin Talent Model</span>
                  <p className="text-xs text-muted-foreground">Modern talent management framework</p>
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
