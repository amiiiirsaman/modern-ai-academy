import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen, Target, Users, FileText, Download, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, AlertTriangle } from "lucide-react";

const caseStudies = [
  {
    title: "MegaCorp's AI Bias Incident Response",
    situation: "MegaCorp's HR department deployed an AI-powered resume screening tool that was found to systematically disadvantage female candidates. The bias was discovered when an internal audit showed that only 12% of candidates passed to interviews were women, despite 45% of applications coming from women. A whistleblower leaked the findings to the press.",
    task: "As the CEO, you must lead the crisis response, address the immediate harm, remediate the situation for affected candidates, and establish systems to prevent future incidents.",
    action: "1) Immediately suspended the AI screening tool within 2 hours of learning about the issue. 2) Issued a public statement acknowledging the problem and committing to transparency. 3) Hired an independent third-party auditor to investigate all AI systems. 4) Reached out personally to all candidates from the past 18 months, offering expedited re-review. 5) Established a permanent AI Ethics Board with 3 external members. 6) Implemented mandatory bias testing for all AI systems before deployment.",
    result: "The company avoided regulatory fines by demonstrating swift, good-faith response. 340 candidates were re-reviewed, with 89 receiving interview invitations. Employee resource groups praised the transparent handling. The company's Glassdoor rating actually improved post-crisis. Two years later, MegaCorp's AI governance framework became an industry standard adopted by 50+ companies.",
    lessons: ["Speed and transparency are more important than perfection", "Affected parties must be remediated, not just the system fixed", "External oversight provides credibility", "Crises can become opportunities to lead"]
  },
  {
    title: "HealthFirst's AI Clinical Decision Support Rollout",
    situation: "HealthFirst, a regional hospital network, invested $20M in an AI clinical decision support system for diagnosis assistance. Six months post-deployment, physician adoption was only 15%, with many doctors actively circumventing the system. Surveys revealed physicians felt the AI undermined their expertise and added documentation burden.",
    task: "As the Chief Medical Officer, redesign the AI implementation to achieve physician adoption while maintaining the clinical benefits of AI-assisted diagnosis.",
    action: "1) Paused mandatory AI usage and made it opt-in. 2) Formed a Physician AI Advisory Council with respected clinical leaders. 3) Redesigned the UI based on physician workflow feedback (reduced clicks from 12 to 3). 4) Changed AI positioning from 'decision maker' to 'second opinion colleague'. 5) Introduced AI-assisted documentation to reduce physician burden. 6) Created physician AI champions in each department with dedicated time.",
    result: "Adoption increased from 15% to 78% within 6 months. Physician satisfaction with the AI tool reached 4.2/5. Diagnostic accuracy improved by 12% in departments with high adoption. Documentation time decreased by 25%. HealthFirst was invited to present the turnaround case at the American Medical Informatics Association conference.",
    lessons: ["Technology adoption is a change management challenge, not a technology challenge", "User involvement in design is non-negotiable", "Positioning matters: augmentation not replacement", "Quick wins (documentation time) build trust for bigger goals (diagnosis)"]
  },
  {
    title: "DataDrive's Algorithmic Accountability Framework",
    situation: "DataDrive, a marketing analytics company, received notice that the EU AI Act would classify their customer scoring algorithms as 'high-risk' AI systems. With enforcement beginning in 18 months, they faced significant compliance requirements: explainability, human oversight, risk management, and ongoing monitoring. Competitors were lobbying for exemptions while DataDrive's legal team estimated $5M in compliance costs.",
    task: "As the Chief Product Officer, develop a compliance strategy that meets regulatory requirements while maintaining competitive advantage and potentially turning compliance into a market differentiator.",
    action: "1) Conducted full inventory of all AI systems and classified by EU AI Act risk level. 2) Prioritized high-risk systems for immediate attention (customer scoring, credit decisions). 3) Built explainability dashboards showing why each score was generated. 4) Implemented human-in-the-loop review for high-stakes decisions. 5) Created a 'Responsible AI' certification program for enterprise customers. 6) Published transparency reports and offered compliance-as-a-service to partners.",
    result: "Achieved full EU AI Act compliance 6 months before deadline. The 'Responsible AI' certification became a sales differentiator, winning 3 major enterprise deals worth $15M. Compliance costs were offset by new revenue within 18 months. DataDrive was invited to participate in EU AI Act implementation working groups. Competitors who delayed faced costly last-minute compliance scrambles.",
    lessons: ["Early compliance investment pays dividends", "Compliance can be a competitive advantage", "Transparency builds customer trust", "Regulatory engagement provides influence and insight"]
  }
];

const simulations = [
  {
    title: "AI Model Bias Discovery Simulation",
    scenario: "Your data science team just discovered that your loan approval AI has been approving loans for white applicants at twice the rate of Black applicants with identical financial profiles. The model has been in production for 8 months. 50,000 decisions have been made.",
    decisionPoints: [
      { question: "What's your first action?", options: ["Immediately suspend the model", "Investigate the root cause first", "Consult legal before any action"] },
      { question: "How do you communicate externally?", options: ["Proactive press release acknowledging the issue", "Wait for media inquiry to respond", "No external communication needed"] },
      { question: "How do you remediate affected applicants?", options: ["Automatically re-review all declined applications", "Wait for applicants to request review", "Offer expedited review for those who complain"] }
    ],
    bestPractice: "Suspend immediately to stop ongoing harm, communicate proactively to control the narrative, and automatically re-review all affected decisions rather than placing burden on victims to seek remediation."
  },
  {
    title: "Board Ethics Committee Presentation",
    scenario: "You've been asked to present your company's AI ethics framework to a newly formed Board Ethics Committee. One member is a consumer rights advocate, another is a former regulator, and a third represents institutional investors focused on ESG.",
    decisionPoints: [
      { question: "The consumer advocate asks: 'How do customers know when they're interacting with AI?'", options: ["Clear disclosure at every AI interaction", "Disclosure in terms of service", "No disclosure—AI is just a tool"] },
      { question: "The former regulator asks: 'How do you ensure ongoing compliance as regulations evolve?'", options: ["Dedicated regulatory affairs team monitoring all jurisdictions", "Rely on legal counsel for periodic reviews", "Address regulations as enforcement actions occur"] },
      { question: "The ESG investor asks: 'How do you measure and report on responsible AI metrics?'", options: ["Quarterly responsible AI report with specific KPIs", "Annual sustainability report mention", "No formal reporting mechanism"] }
    ],
    bestPractice: "Demonstrate proactive, transparent approaches across all dimensions. Board committees want to see forward-thinking governance, not reactive compliance. Specific metrics and regular reporting show accountability."
  }
];

const templates = [
  { name: "AI Bias Audit Checklist", description: "Comprehensive checklist for auditing AI systems for demographic bias, including data, model, and outcome fairness metrics.", format: "PDF/Excel", pages: 8 },
  { name: "AI Incident Response Playbook", description: "Step-by-step playbook for responding to AI incidents including communication templates, escalation paths, and remediation procedures.", format: "PDF", pages: 15 },
  { name: "Stakeholder Communication Templates", description: "Ready-to-use templates for communicating AI incidents and initiatives to employees, customers, regulators, and media.", format: "Word", pages: 12 },
  { name: "Responsible AI Metrics Dashboard", description: "Framework for measuring and reporting on responsible AI KPIs including fairness, transparency, and accountability metrics.", format: "Excel/PPT", pages: 6 }
];

const rubric = [
  { competency: "Bias Detection", novice: "Unaware of AI bias types", intermediate: "Can identify obvious biases", advanced: "Proactively audits for bias", expert: "Designs bias prevention systems" },
  { competency: "Stakeholder Communication", novice: "Avoids difficult conversations", intermediate: "Communicates when required", advanced: "Proactive transparency", expert: "Shapes stakeholder expectations" },
  { competency: "Crisis Response", novice: "Panics under pressure", intermediate: "Follows playbooks", advanced: "Leads calm, decisive response", expert: "Turns crises into opportunities" },
  { competency: "Regulatory Awareness", novice: "Unaware of AI regulations", intermediate: "Knows major regulations", advanced: "Anticipates regulatory trends", expert: "Influences regulatory development" },
  { competency: "Ethical Leadership", novice: "Ethics as compliance", intermediate: "Follows ethics guidelines", advanced: "Champions ethical AI", expert: "Sets industry ethics standards" }
];

export default function ExecutiveBook2CaseStudies() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 2"
        title="Case Studies & Exercises"
        description="Master AI governance and ethics through real-world case studies on bias incidents, stakeholder management, and regulatory compliance."
        gradientColors="from-emerald-500 to-teal-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book2">
              <Button variant="outline" size="sm" data-testid="button-back-book2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 2
              </Button>
            </Link>
          </div>

          <Card className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                Real-World Case Studies (STAR Method)
              </CardTitle>
              <CardDescription>Learn from AI governance challenges using Situation, Task, Action, Result framework</CardDescription>
            </CardHeader>
          </Card>

          {caseStudies.map((study, idx) => (
            <Card key={idx} className="border-emerald-500/20" data-testid={`case-study-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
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
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <h4 className="font-semibold text-emerald-400 mb-2 flex items-center gap-2"><Star className="w-4 h-4" /> Result</h4>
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
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Executive Simulations
              </CardTitle>
              <CardDescription>Practice ethical decision-making in high-pressure scenarios</CardDescription>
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
                Downloadable Templates & Frameworks
              </CardTitle>
              <CardDescription>Ready-to-use documents for AI governance and ethics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {templates.map((template, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium text-foreground">{template.name}</h4>
                      <Badge variant="outline">{template.format}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground flex-1">{template.description}</p>
                    <Button variant="outline" size="sm" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20" data-testid="card-rubric">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-green-400" />
                Self-Assessment Rubric: AI Governance Leadership
              </CardTitle>
              <CardDescription>Rate your proficiency across governance competencies</CardDescription>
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
