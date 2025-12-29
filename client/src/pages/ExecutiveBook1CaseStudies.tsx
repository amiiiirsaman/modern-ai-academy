import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "GlobalTech's AI Transformation Journey",
    situation: "GlobalTech, a $5B manufacturing company, faced declining margins and increasing competition from AI-enabled competitors. The CEO recognized the need for AI transformation but the executive team had varying levels of AI literacy, with some actively resistant to change.",
    task: "As the newly appointed Chief AI Officer, you must develop and execute an AI strategy that gains executive buy-in, addresses skill gaps, and delivers measurable business value within 18 months.",
    action: "1) Conducted AI maturity assessment across all business units. 2) Created personalized AI education tracks for each executive based on their role. 3) Identified 3 high-impact pilot projects with clear ROI potential. 4) Established an AI Center of Excellence with cross-functional representation. 5) Implemented monthly AI progress reviews with the board.",
    result: "Within 12 months: 40% reduction in quality defects through AI-powered inspection, $12M annual savings from predictive maintenance, 85% of executives rated themselves 'AI-confident', and the company was recognized as an industry AI leader.",
    lessons: ["Start with education before implementation", "Choose pilots with clear, measurable outcomes", "Make AI progress visible to build momentum", "Address resistance through involvement, not exclusion"]
  },
  {
    title: "FinServ Bank's Responsible AI Crisis",
    situation: "FinServ Bank deployed an AI-powered loan approval system that was later discovered to have significant bias against minority applicants. The issue was exposed by a journalist, causing reputational damage and regulatory scrutiny.",
    task: "As the Chief Risk Officer, you must lead the crisis response, address the immediate bias issue, and establish frameworks to prevent future incidents.",
    action: "1) Immediately suspended the biased model and reverted to human review. 2) Commissioned independent audit of all AI systems. 3) Established an AI Ethics Board with external members. 4) Implemented mandatory fairness testing for all AI models. 5) Published a public AI responsibility report with concrete commitments.",
    result: "Regulatory investigation closed with no fines after demonstrating good faith response. Customer trust scores recovered within 6 months. The bank became an industry leader in responsible AI, attracting top talent who wanted to work on ethical AI. Three competitors later adopted FinServ's AI governance framework.",
    lessons: ["Speed and transparency are critical in AI crises", "Independent oversight prevents groupthink", "Turn crises into opportunities for leadership", "Proactive governance prevents reactive firefighting"]
  },
  {
    title: "RetailCo's AI-Human Collaboration Model",
    situation: "RetailCo, a national retailer with 50,000 employees, feared that AI adoption would cause workforce unrest. Union representatives expressed concerns about job displacement. Employee surveys showed 70% anxiety about AI's impact on their roles.",
    task: "As the CHRO, design and implement an AI adoption strategy that enhances rather than replaces human workers, while maintaining employee morale and productivity.",
    action: "1) Created 'AI Ally' program positioning AI as employee augmentation. 2) Guaranteed no layoffs for 3 years for employees who completed AI upskilling. 3) Developed role-specific AI training curricula. 4) Established 'Human+AI' teams for every major project. 5) Created internal AI career pathways with clear progression.",
    result: "Employee anxiety about AI dropped from 70% to 15%. Voluntary attrition decreased by 25%. Productivity increased 35% through AI augmentation. RetailCo won 'Best Workplace for AI Adoption' award. Union became an advocate for the company's AI approach.",
    lessons: ["Communication and guarantees reduce fear", "Upskilling is cheaper than replacement", "Position AI as augmentation, not replacement", "Involve workers in AI design decisions"]
  }
];

const simulations = [
  {
    title: "Board Presentation: Justifying AI Investment",
    scenario: "You're presenting a $15M AI initiative to a skeptical board. The CFO questions ROI, the COO worries about implementation risk, and one board member is concerned about AI ethics.",
    decisionPoints: [
      { question: "The CFO asks: 'What's the payback period?'", options: ["18 months based on cost savings", "We'll measure success qualitatively", "ROI is uncertain but strategic necessity"] },
      { question: "The COO asks: 'What if it fails?'", options: ["Phased approach limits exposure to $3M", "Our vendor guarantees success", "Failure is not an option"] },
      { question: "A board member asks: 'How do we ensure ethical AI?'", options: ["Establish AI Ethics Board with external oversight", "Our team is trustworthy", "Ethics slows innovation"] }
    ],
    bestPractice: "Lead with quantified business impact, acknowledge risks with mitigation strategies, and demonstrate ethical commitment through governance structures."
  },
  {
    title: "Crisis Simulation: AI System Failure",
    scenario: "Your customer service AI has been giving incorrect information for 48 hours before anyone noticed. 5,000 customers received wrong advice about their accounts. A reporter is asking for comment.",
    decisionPoints: [
      { question: "Immediate response priority?", options: ["Fix the technical issue first", "Notify affected customers immediately", "Prepare PR statement before any action"] },
      { question: "What do you tell the reporter?", options: ["'We're investigating and will share findings'", "'No comment at this time'", "'Our AI is 99.9% accurate'"] },
      { question: "Long-term remediation?", options: ["Implement monitoring and human oversight", "Remove AI from customer service", "Blame the vendor and switch providers"] }
    ],
    bestPractice: "Prioritize customer notification over PR, be transparent with media about investigation, and use incidents to strengthen governance rather than abandon AI."
  }
];

const templates = [
  { 
    name: "AI Governance Charter Checklist", 
    description: "Comprehensive framework for establishing AI governance including roles, responsibilities, policies, and oversight mechanisms.",
    items: [
      "Define AI governance scope and objectives",
      "Identify and document AI governance roles (Executive Sponsor, AI Ethics Lead, Data Steward)",
      "Establish AI Ethics Board with at least 2 external members",
      "Create AI project approval workflow with 3 stages: proposal, review, approval",
      "Document AI risk assessment criteria and thresholds",
      "Define model monitoring and audit frequency (recommend: quarterly)",
      "Create incident response and escalation procedures",
      "Establish stakeholder communication protocols",
      "Define success metrics and KPIs for AI governance",
      "Schedule annual governance charter review and update"
    ]
  },
  { 
    name: "Executive AI Literacy Assessment", 
    description: "Self-assessment tool for executives to evaluate their AI knowledge across technical, strategic, and ethical dimensions.",
    items: [
      "Rate understanding of ML vs. deep learning vs. generative AI (1-5 scale)",
      "Assess ability to evaluate AI vendor claims and capabilities",
      "Review knowledge of AI regulatory landscape (EU AI Act, state laws)",
      "Evaluate comfort level presenting AI strategy to board",
      "Assess understanding of AI bias types and mitigation strategies",
      "Rate ability to translate business problems into AI opportunities",
      "Review knowledge of AI implementation best practices",
      "Evaluate understanding of responsible AI principles"
    ]
  },
  { 
    name: "AI Strategy Communication Toolkit", 
    description: "Templates for communicating AI strategy to different stakeholders: board, employees, customers, and regulators.",
    items: [
      "Prepare board-level AI strategy summary (2-page executive brief)",
      "Create employee FAQ addressing job security and upskilling",
      "Draft customer-facing AI transparency statement",
      "Develop regulator-ready AI documentation package",
      "Create AI benefits messaging for each stakeholder group",
      "Prepare risk acknowledgment and mitigation talking points",
      "Design visual AI roadmap for presentations",
      "Create AI success stories and case study templates"
    ]
  },
  { 
    name: "AI Risk Register Checklist", 
    description: "Structured format for identifying, assessing, and mitigating AI-related risks across the organization.",
    items: [
      "Identify all AI systems in production and development",
      "Categorize risks: operational, reputational, regulatory, strategic",
      "Assign risk severity (1-5) and likelihood (1-5) for each system",
      "Document existing controls and their effectiveness",
      "Identify risk owners and accountability",
      "Define risk mitigation actions with deadlines",
      "Establish risk monitoring frequency and triggers",
      "Create risk escalation thresholds and procedures",
      "Schedule quarterly risk register review meetings"
    ]
  }
];

const rubric = [
  { competency: "AI Strategic Vision", novice: "Limited AI awareness", intermediate: "Understands AI potential", advanced: "Develops AI strategies", expert: "Leads industry AI transformation" },
  { competency: "Executive Presence", novice: "Uncertain in AI discussions", intermediate: "Can discuss AI basics", advanced: "Commands AI conversations", expert: "Sought-after AI thought leader" },
  { competency: "Stakeholder Management", novice: "Struggles with AI skeptics", intermediate: "Manages routine concerns", advanced: "Converts skeptics to advocates", expert: "Builds coalitions for AI initiatives" },
  { competency: "Communication Clarity", novice: "Uses jargon inappropriately", intermediate: "Explains AI to peers", advanced: "Inspires diverse audiences", expert: "Shapes industry AI narrative" },
  { competency: "Ethical Leadership", novice: "Unaware of AI ethics", intermediate: "Follows ethics guidelines", advanced: "Champions responsible AI", expert: "Sets industry ethics standards" }
];

export default function ExecutiveBook1CaseStudies() {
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
        badge="Book 1"
        title="Case Studies & Exercises"
        description="Apply Executive Leadership Foundations through real-world case studies, interactive simulations, and self-assessment tools."
        gradientColors="from-purple-500 to-indigo-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book1">
              <Button variant="outline" size="sm" data-testid="button-back-book1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 1
              </Button>
            </Link>
          </div>

          <Card className="border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-indigo-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400" />
                Real-World Case Studies (STAR Method)
              </CardTitle>
              <CardDescription>Learn from actual AI transformation journeys using Situation, Task, Action, Result framework</CardDescription>
            </CardHeader>
          </Card>

          {caseStudies.map((study, idx) => (
            <Card key={idx} className="border-purple-500/20" data-testid={`case-study-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold">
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
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <h4 className="font-semibold text-purple-400 mb-2 flex items-center gap-2"><Star className="w-4 h-4" /> Result</h4>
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
                <Target className="w-5 h-5 text-amber-400" />
                Executive Simulations
              </CardTitle>
              <CardDescription>Interactive decision-making scenarios to practice executive judgment</CardDescription>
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
              <CardDescription>Track your progress implementing AI governance with these actionable checklists</CardDescription>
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
                Self-Assessment Rubric: Executive Presence
              </CardTitle>
              <CardDescription>Rate your proficiency across key competencies</CardDescription>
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
