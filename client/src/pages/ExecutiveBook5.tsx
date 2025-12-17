import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, BarChart3, DollarSign, Users, Heart, Shield,
  UserPlus, Brain, Cpu, Atom, Building2, Scale,
  Award, Rocket, CheckCircle2
} from "lucide-react";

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
          { title: "AGI Considerations", desc: "Artificial general intelligence implications." },
          { title: "AI Safety", desc: "Ensuring beneficial AI as capabilities advance." },
          { title: "Regulatory Evolution", desc: "Expected regulatory changes for advanced AI." },
          { title: "Strategic Positioning", desc: "Positioning for next-generation AI opportunities." }
        ]
      }
    ]
  },
  {
    num: 72,
    title: "AI and Societal Impact",
    icon: Building2,
    topics: [
      {
        name: "Societal Implications",
        items: [
          { title: "Job Displacement", desc: "AI's impact on employment and workforce." },
          { title: "Inequality", desc: "AI's potential to increase or decrease inequality." },
          { title: "Democratic Participation", desc: "AI's impact on democracy and governance." },
          { title: "Access and Opportunity", desc: "Ensuring broad access to AI benefits." }
        ]
      },
      {
        name: "Corporate Responsibility",
        items: [
          { title: "Stakeholder Capitalism", desc: "Balancing shareholder and societal interests." },
          { title: "Responsible Deployment", desc: "Deploying AI with societal impact in mind." },
          { title: "Policy Engagement", desc: "Engaging constructively in AI policy development." },
          { title: "Philanthropy", desc: "Using AI for social good and charitable purposes." }
        ]
      }
    ]
  },
  {
    num: 73,
    title: "Responsible AI & Long-Term Thinking",
    icon: Scale,
    topics: [
      {
        name: "Responsible AI",
        items: [
          { title: "Ethics Integration", desc: "Embedding ethics throughout AI lifecycle." },
          { title: "Stakeholder Impact", desc: "Considering all stakeholders affected by AI." },
          { title: "Transparency", desc: "Appropriate transparency about AI usage and impacts." },
          { title: "Accountability", desc: "Clear accountability for AI decisions and outcomes." }
        ]
      },
      {
        name: "Long-Term Perspective",
        items: [
          { title: "Long-Term Strategy", desc: "AI strategy with multi-decade perspective." },
          { title: "Sustainability", desc: "Environmental and social sustainability in AI." },
          { title: "Legacy Thinking", desc: "Consider long-term legacy of AI decisions." },
          { title: "Future Generations", desc: "Impact on future generations and society." }
        ]
      }
    ]
  },
  {
    num: 74,
    title: "Executive Legacy & Long-Term Strategy",
    icon: Award,
    topics: [
      {
        name: "Legacy Definition",
        items: [
          { title: "Legacy Vision", desc: "Defining the legacy you want to leave." },
          { title: "Impact Areas", desc: "Business, people, industry, and societal impact." },
          { title: "Values Alignment", desc: "Ensuring legacy aligns with personal values." },
          { title: "Measurement", desc: "How to assess legacy impact over time." }
        ]
      },
      {
        name: "Legacy Building",
        items: [
          { title: "Mentoring", desc: "Developing next generation of AI leaders." },
          { title: "Giving Back", desc: "Contributing to AI community and society." },
          { title: "Industry Contribution", desc: "Advancing the state of AI practice." },
          { title: "Knowledge Sharing", desc: "Sharing lessons learned with others." }
        ]
      }
    ]
  },
  {
    num: 75,
    title: "Executive Integration & Continuous Development",
    icon: Rocket,
    topics: [
      {
        name: "Integration",
        items: [
          { title: "Leadership Philosophy", desc: "Synthesizing learnings into personal leadership philosophy." },
          { title: "Capability Integration", desc: "Combining skills into cohesive executive capability." },
          { title: "Network Leverage", desc: "Using networks effectively for continued growth." },
          { title: "Brand Consistency", desc: "Consistent executive brand across all contexts." }
        ]
      },
      {
        name: "Continuous Development",
        items: [
          { title: "Development Plan", desc: "Ongoing executive development planning." },
          { title: "Learning Commitment", desc: "Continuous learning as AI and business evolve." },
          { title: "Adaptation", desc: "Adapting leadership approach as context changes." },
          { title: "Impact Measurement", desc: "Tracking and maximizing your leadership impact." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook5() {
  return (
    <PageLayout>
      <ContentPage
        title="Future Leadership & Integration"
        subtitle="Book 5: Chapters 61-75 - Mastering the future and executive integration"
        badge="Book 5 of 5"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Executive Leadership", href: "/executive" },
          { label: "Book 5", href: "/executive/book5" }
        ]}
      >
        <div className="space-y-8">
          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-amber-300 mb-3">Part VII: Global Leadership & Organizational Excellence</h3>
                  <p className="text-sm text-muted-foreground">
                    Chapters 61-68 cover talent strategy, performance management, compensation, 
                    succession planning, culture, DEIB, employee experience, and knowledge management.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-amber-300 mb-3">Part VIII: Future of AI Leadership</h3>
                  <p className="text-sm text-muted-foreground">
                    Chapters 69-75 address future of work, emerging technologies, quantum computing, 
                    societal impact, responsible AI, legacy, and continuous development.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-amber-500/20 bg-amber-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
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
                        <h4 className="font-medium text-amber-300 mb-3">{topic.name}</h4>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex items-start gap-3 bg-background/30 rounded-lg p-3">
                              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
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
