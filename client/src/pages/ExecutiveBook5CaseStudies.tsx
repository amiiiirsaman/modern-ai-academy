import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, Rocket, Globe, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "AGI Preparedness at GlobalBank",
    situation: "GlobalBank's board asked management to present a perspective on AGI (Artificial General Intelligence) and its potential impact on the financial services industry. The CTO believed AGI was 'science fiction,' while the Chief Strategy Officer argued it could be 5-10 years away and would fundamentally disrupt banking.",
    task: "As the CEO, develop a balanced perspective on AGI that prepares the organization for multiple scenarios without distracting from near-term AI priorities.",
    action: "1) Commissioned a cross-functional 'Futures' team to study AGI scenarios. 2) Engaged external AI researchers from Stanford and MIT for independent perspectives. 3) Developed a 'pre-mortem' analysis: 'If AGI arrives in 2030, how would we wish we had prepared?' 4) Created a tiered preparedness framework: investments that pay off regardless of AGI timeline. 5) Established an 'AGI Watch' function to monitor developments and trigger responses. 6) Integrated AGI scenarios into strategic planning without making AGI-dependent bets.",
    result: "Board praised the balanced approach. The 'no-regret' investments (data infrastructure, AI talent, governance) proceeded with renewed urgency. The AGI Watch function identified an emerging capability 6 months before competitors, enabling early positioning. The CEO was invited to speak at World Economic Forum on responsible AGI preparation.",
    lessons: ["Acknowledge uncertainty while still preparing", "Focus on 'no-regret' investments that pay off across scenarios", "External expertise adds credibility to internal analysis", "Monitoring function enables adaptive response"]
  },
  {
    title: "AI-Native Competitor Disruption Response",
    situation: "A well-funded AI-native startup entered TradeCo's market with a product that automated 80% of what TradeCo's 5,000 employees did manually. The startup was growing 300% year-over-year and had just raised $500M at a $5B valuation. TradeCo's stock dropped 25% on the news.",
    task: "As the CEO, develop and execute a response strategy that addresses the immediate competitive threat while positioning TradeCo for long-term survival and success.",
    action: "1) Launched a 'Red Team' to deeply understand the competitor's capabilities and limitations. 2) Identified 3 areas where TradeCo's human expertise remained superior. 3) Announced 'TradeCo 2.0' transformation with $300M investment. 4) Acquired a smaller AI company to accelerate capability building. 5) Redeployed 2,000 employees from automated tasks to high-value advisory roles. 6) Created customer retention program emphasizing relationship and trust advantages.",
    result: "Stock recovered 15% within 6 months as investors saw credible response. Customer retention exceeded 90% due to relationship advantage. The acquisition brought critical AI talent and technology. By Year 3, TradeCo's hybrid human-AI model was outperforming the pure AI competitor on customer satisfaction. The startup's growth slowed to 50% as limitations of pure automation became apparent.",
    lessons: ["Understand competitors deeply before responding", "Leverage existing advantages rather than only playing catch-up", "Speed of response signals to market and employees", "Hybrid human-AI models can outperform pure automation"]
  },
  {
    title: "Quantum-AI Convergence Strategic Planning",
    situation: "TechVentures, a technology company, learned that quantum computing was approaching practical utility for certain AI applications. Early movers were already exploring quantum machine learning. The board asked whether TechVentures should invest in quantum-AI capabilities.",
    task: "As the Chief Technology Officer, evaluate the quantum-AI opportunity and develop a recommendation that balances near-term focus with emerging technology optionality.",
    action: "1) Assessed current quantum computing state: 5+ years from production viability for most applications. 2) Identified 3 specific use cases where quantum-AI could transform TechVentures' products. 3) Developed a 'real options' investment framework for emerging technologies. 4) Recommended limited investment: $5M for research partnership with university quantum lab. 5) Hired 2 quantum computing experts to build internal knowledge. 6) Established quarterly review to decide on scaling based on technology maturation.",
    result: "The research partnership yielded 3 patents with potential quantum-AI applications. Internal quantum expertise enabled TechVentures to evaluate acquisition targets intelligently. When a quantum breakthrough occurred 18 months later, TechVentures was positioned to move quickly while competitors scrambled. The 'real options' approach was adopted for all emerging technology investments.",
    lessons: ["Early, measured investment creates optionality", "Research partnerships are cost-effective learning vehicles", "Internal expertise enables intelligent decision-making", "Structured monitoring triggers scaling decisions"]
  }
];

const simulations = [
  {
    title: "World Economic Forum AI Panel",
    scenario: "You've been invited to speak on a WEF panel about 'AI and the Future of Work.' The panel includes an AI researcher predicting mass unemployment, a labor union leader, and a venture capitalist bullish on AI. You represent corporate leadership.",
    decisionPoints: [
      { question: "The researcher says: 'AI will eliminate 40% of jobs in 10 years.' How do you respond?", options: ["Challenge the specific number while acknowledging disruption", "Agree and emphasize need for preparation", "Dismiss as alarmist based on past technology transitions"] },
      { question: "The union leader asks: 'What is corporate commitment to workers displaced by AI?'", options: ["Describe reskilling investments and transition support", "Defer to government responsibility for safety net", "Argue that new jobs will be created"] },
      { question: "The VC says: 'Companies that don't go all-in on AI will be extinct.' Your view?", options: ["Agree on AI importance but emphasize responsible deployment", "Fully agree and commit to aggressive AI adoption", "Argue that human touch will remain valuable"] }
    ],
    bestPractice: "Take a balanced, responsible position that acknowledges disruption while emphasizing corporate responsibility for workforce transition. Avoid both denial and doom."
  },
  {
    title: "Congressional Testimony on AI Regulation",
    scenario: "You've been called to testify before Congress on AI regulation. One faction wants strict regulation to prevent harm. Another faction worries regulation will cede leadership to China. Your company is a major AI deployer.",
    decisionPoints: [
      { question: "A Senator asks: 'Should AI be regulated like pharmaceuticals?'", options: ["Support risk-based regulation matching EU AI Act approach", "Oppose regulation as premature", "Support industry self-regulation only"] },
      { question: "Another asks: 'Why shouldn't we break up Big Tech AI companies?'", options: ["Argue scale enables safety investments and competition exists", "Agree that antitrust action may be appropriate", "Dismiss concerns as uninformed"] },
      { question: "A Representative asks: 'What should be banned?'", options: ["Support bans on specific high-risk applications like social scoring", "Oppose all bans in favor of transparency", "Provide no specific recommendations"] }
    ],
    bestPractice: "Support reasonable, risk-based regulation while advocating for innovation-friendly implementation. Provide specific, actionable recommendations. Avoid extreme positions that undermine credibility."
  }
];

const templates = [
  { 
    name: "AI Futures Scenario Planning Framework", 
    description: "Template for developing and analyzing multiple AI future scenarios including AGI, quantum-AI, and regulatory futures.",
    items: [
      "Identify 3-4 key uncertainties that will shape AI future (e.g., AGI timeline, regulation)",
      "Develop 4 distinct scenarios using 2x2 matrix of uncertainties",
      "Name each scenario with memorable, descriptive title",
      "Write detailed narrative for each scenario (2-3 pages)",
      "Identify early warning indicators for each scenario",
      "Assess impact on your organization under each scenario",
      "Identify 'no-regret' moves that pay off across all scenarios",
      "Develop contingent strategies for scenario-specific responses",
      "Schedule semi-annual scenario review and refresh"
    ]
  },
  { 
    name: "Emerging Technology Investment Framework", 
    description: "Real options-based framework for making measured investments in emerging AI technologies with clear scaling triggers.",
    items: [
      "Create emerging technology radar with maturity assessment",
      "Categorize technologies: Watch, Explore, Pilot, Scale",
      "Define investment levels for each category (e.g., Watch = $0, Explore = $500K)",
      "Establish clear criteria for moving between categories",
      "Identify trigger events that would accelerate investment",
      "Calculate option value of early investment",
      "Create research partnership strategy for 'Explore' technologies",
      "Establish quarterly emerging technology review cadence",
      "Document lessons learned from previous technology bets"
    ]
  },
  { 
    name: "Competitive Disruption Response Playbook", 
    description: "Step-by-step playbook for responding to AI-native competitor disruption including assessment, strategy, and communication.",
    items: [
      "Establish competitive intelligence monitoring for AI-native entrants",
      "Create competitor assessment template (capabilities, funding, growth)",
      "Identify your sustainable competitive advantages vs. AI-native players",
      "Develop response options: compete, partner, acquire, pivot",
      "Create communication plan for employees, customers, investors",
      "Identify talent at risk of being recruited by disruptors",
      "Establish war room process for rapid response coordination",
      "Define success metrics for competitive response",
      "Schedule quarterly competitive landscape reviews"
    ]
  },
  { 
    name: "Executive Thought Leadership Toolkit", 
    description: "Templates and guides for developing AI thought leadership including speaking, writing, and media engagement.",
    items: [
      "Define your unique thought leadership position and expertise",
      "Identify 3-5 core themes for your AI thought leadership",
      "Create content calendar: speaking, writing, social media",
      "Develop speaker bio and headshot for conference submissions",
      "Prepare 3 'signature' presentations on your core themes",
      "Write 2-3 bylined articles for industry publications",
      "Build media relationship list for your industry",
      "Create social media content strategy (LinkedIn, Twitter)",
      "Track thought leadership metrics: speaking invites, media mentions"
    ]
  }
];

const rubric = [
  { competency: "Future Visioning", novice: "Focuses on current state", intermediate: "Considers near-term trends", advanced: "Develops multiple scenarios", expert: "Shapes industry future" },
  { competency: "Technology Intuition", novice: "Relies on others' expertise", intermediate: "Understands key technologies", advanced: "Anticipates convergences", expert: "Influences technology direction" },
  { competency: "Thought Leadership", novice: "Internal focus only", intermediate: "Occasional external presence", advanced: "Recognized industry voice", expert: "Global influence on AI discourse" },
  { competency: "Adaptive Strategy", novice: "Rigid long-term plans", intermediate: "Periodic plan updates", advanced: "Continuous strategy refresh", expert: "Shapes competitive dynamics" },
  { competency: "Global Perspective", novice: "Domestic focus", intermediate: "Aware of global dynamics", advanced: "Integrates global factors", expert: "Influences global AI governance" }
];

export default function ExecutiveBook5CaseStudies() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [expandedTemplates, setExpandedTemplates] = useState<Record<number, boolean>>({});

  const toggleCheck = (templateIdx: number, itemIdx: number) => {
    const key = `${templateIdx}-${itemIdx}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleExpanded = (idx: number) => {
    setExpandedTemplates(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const getCompletedCount = (templateIdx: number) => {
    return templates[templateIdx].items.filter((_, itemIdx) => 
      checkedItems[`${templateIdx}-${itemIdx}`]
    ).length;
  };

  return (
    <PageLayout>
      <ContentPage
        badge="Book 5"
        title="Case Studies & Exercises"
        description="Develop future-ready leadership through case studies on AGI preparedness, competitive disruption, and emerging technology strategy."
        gradientColors="from-rose-500 to-pink-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book5">
              <Button variant="outline" size="sm" data-testid="button-back-book5">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 5
              </Button>
            </Link>
          </div>

          <Card className="border-rose-500/20 bg-gradient-to-r from-rose-500/10 to-pink-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-rose-400" />
                Real-World Case Studies (STAR Method)
              </CardTitle>
              <CardDescription>Learn from future-focused leadership challenges using Situation, Task, Action, Result framework</CardDescription>
            </CardHeader>
          </Card>

          {caseStudies.map((study, idx) => (
            <Card key={idx} className="border-rose-500/20" data-testid={`case-study-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white font-bold">
                    {idx + 1}
                  </div>
                  <CardTitle className="text-lg">{study.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <h4 className="font-semibold text-blue-400 mb-2 flex items-center gap-2"><Target className="w-4 h-4" /> Situation</h4>
                    <p className="text-sm text-muted-foreground">{study.situation}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <h4 className="font-semibold text-amber-400 mb-2 flex items-center gap-2"><Users className="w-4 h-4" /> Task</h4>
                    <p className="text-sm text-muted-foreground">{study.task}</p>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Action</h4>
                  <p className="text-sm text-muted-foreground">{study.action}</p>
                </div>
                <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
                  <h4 className="font-semibold text-rose-400 mb-2 flex items-center gap-2"><Star className="w-4 h-4" /> Result</h4>
                  <p className="text-sm text-muted-foreground">{study.result}</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-yellow-400" /> Key Lessons</h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {study.lessons.map((lesson, lessonIdx) => (
                      <li key={lessonIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-amber-400" />
                Executive Simulations
              </CardTitle>
              <CardDescription>Practice high-stakes public leadership and policy engagement</CardDescription>
            </CardHeader>
          </Card>

          {simulations.map((sim, idx) => (
            <Card key={idx} className="border-amber-500/20" data-testid={`simulation-${idx}`}>
              <CardHeader>
                <CardTitle className="text-lg">{sim.title}</CardTitle>
                <CardDescription>{sim.scenario}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {sim.decisionPoints.map((point, pointIdx) => (
                  <div key={pointIdx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-foreground mb-3">{point.question}</h4>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {point.options.map((option, optIdx) => (
                        <div key={optIdx} className="p-2 rounded bg-muted/50 text-sm text-muted-foreground border border-border">
                          {String.fromCharCode(65 + optIdx)}. {option}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-semibold text-green-400 mb-2">Best Practice Response</h4>
                  <p className="text-sm text-muted-foreground">{sim.bestPractice}</p>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="border-blue-500/20" data-testid="card-templates">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                Interactive Checklists & Frameworks
              </CardTitle>
              <CardDescription>Track your progress with future-ready strategic planning checklists</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templates.map((template, idx) => (
                  <div key={idx} className="rounded-lg border border-border overflow-hidden" data-testid={`checklist-${idx}`}>
                    <button
                      onClick={() => toggleExpanded(idx)}
                      className="w-full p-4 flex items-center justify-between gap-4 bg-background/50 hover-elevate text-left"
                      data-testid={`button-expand-checklist-${idx}`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-medium text-foreground">{template.name}</h4>
                          <Badge variant="outline" className="text-xs">
                            {getCompletedCount(idx)}/{template.items.length} complete
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                      </div>
                      {expandedTemplates[idx] ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />
                      )}
                    </button>
                    {expandedTemplates[idx] && (
                      <div className="p-4 border-t border-border space-y-3 bg-muted/20">
                        {template.items.map((item, itemIdx) => (
                          <div 
                            key={itemIdx} 
                            className="flex items-start gap-3 p-2 rounded hover-elevate"
                            data-testid={`checklist-item-${idx}-${itemIdx}`}
                          >
                            <Checkbox
                              id={`check-${idx}-${itemIdx}`}
                              checked={checkedItems[`${idx}-${itemIdx}`] || false}
                              onCheckedChange={() => toggleCheck(idx, itemIdx)}
                              className="mt-0.5"
                              data-testid={`checkbox-${idx}-${itemIdx}`}
                            />
                            <label 
                              htmlFor={`check-${idx}-${itemIdx}`}
                              className={`text-sm cursor-pointer flex-1 ${
                                checkedItems[`${idx}-${itemIdx}`] 
                                  ? 'text-muted-foreground line-through' 
                                  : 'text-foreground'
                              }`}
                            >
                              {item}
                            </label>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20" data-testid="card-rubric">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-green-400" />
                Self-Assessment Rubric: Future-Ready Leadership
              </CardTitle>
              <CardDescription>Rate your proficiency across visionary leadership competencies</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Competency</TableHead>
                    <TableHead>Novice</TableHead>
                    <TableHead>Intermediate</TableHead>
                    <TableHead>Advanced</TableHead>
                    <TableHead>Expert</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rubric.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.competency}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.novice}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.intermediate}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.advanced}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.expert}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
