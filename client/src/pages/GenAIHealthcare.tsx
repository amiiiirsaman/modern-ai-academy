import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Heart, Shield, Brain, Building2, CheckCircle2, Lightbulb, AlertTriangle, Zap, FileText, Microscope } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "HIPAA First", desc: "All healthcare AI must be HIPAA-compliant—no exceptions. Use BAAs with cloud providers.", color: "text-amber-400" },
  { icon: AlertTriangle, title: "Human Oversight Required", desc: "FDA requires human oversight for AI-assisted diagnoses. AI suggests, doctors decide.", color: "text-red-400" },
  { icon: Zap, title: "Med-PaLM 2 Performance", desc: "Google's Med-PaLM 2 scores 86.5% on USMLE—expert-level medical knowledge.", color: "text-green-400" },
  { icon: Heart, title: "30% Documentation Savings", desc: "Nuance DAX reduces clinical documentation time by 30%+ using ambient AI.", color: "text-pink-400" },
];

const medicalModels = [
  { model: "Med-PaLM 2", provider: "Google", specialty: "General medical knowledge", performance: "86.5% USMLE, expert-level", access: "Google Cloud/Research" },
  { model: "BioGPT", provider: "Microsoft", specialty: "Biomedical literature", performance: "SOTA on PubMed QA", access: "Open Source (HuggingFace)" },
  { model: "GatorTron", provider: "NVIDIA + UF Health", specialty: "Clinical NLP", performance: "90B params, clinical text", access: "Research/Enterprise" },
  { model: "ClinicalBERT", provider: "MIT", specialty: "Clinical notes", performance: "Pre-trained on MIMIC-III", access: "Open Source" },
  { model: "PubMedBERT", provider: "Microsoft", specialty: "Biomedical abstracts", performance: "Biomedical NLP benchmark leader", access: "Open Source" },
];

const useCasesTable = [
  { useCase: "Clinical Documentation", description: "Summarize doctor-patient conversations", benefit: "30% time savings", example: "Nuance DAX, Epic ambient AI" },
  { useCase: "Discharge Summaries", description: "Generate patient discharge documents", benefit: "50% faster creation", example: "Epic + GPT-4 integration" },
  { useCase: "Medical Imaging", description: "Analyze X-rays, MRIs, CT scans", benefit: "Faster triage, fewer missed findings", example: "Google Health, Viz.ai" },
  { useCase: "Drug Discovery", description: "Analyze research, suggest molecules", benefit: "Months → weeks for initial screening", example: "Insilico Medicine, Recursion" },
  { useCase: "Patient Communication", description: "Draft treatment explanations, reminders", benefit: "Improved adherence, satisfaction", example: "MyChart AI messaging" },
];

const regulatoryFramework = [
  { regulation: "HIPAA", scope: "Patient data privacy", requirement: "PHI protection, BAAs required", penalty: "Up to $1.5M per violation category" },
  { regulation: "FDA SaMD", scope: "AI as Medical Device", requirement: "Pre-market approval for high-risk AI", penalty: "Product recalls, criminal liability" },
  { regulation: "GDPR (EU)", scope: "Data protection", requirement: "Explicit consent, data minimization", penalty: "Up to 4% of global revenue" },
  { regulation: "21 CFR Part 11", scope: "Electronic records", requirement: "Audit trails, electronic signatures", penalty: "Warning letters, consent decrees" },
];

const chapters = [
  {
    num: 44,
    title: "GenAI in Healthcare",
    icon: Heart,
    topics: [
      {
        name: "Healthcare Use Cases",
        items: [
          { title: "Clinical Documentation", desc: "Summarizing doctor-patient conversations using ambient AI that listens during appointments. Automatically generates SOAP notes (Subjective, Objective, Assessment, Plan). Reduces physician burnout—documentation is the #1 cause of burnout per AMA surveys. Nuance DAX: 30% reduction in documentation time, 70% reduction in after-hours charting." },
          { title: "Discharge Summaries", desc: "Generating comprehensive patient discharge documents from structured EHR data. Includes medication lists, follow-up instructions, warning signs. Epic + GPT-4: 50% faster discharge summary creation. Must include human review for accuracy—medication errors are a leading cause of readmissions." },
          { title: "Patient Communication", desc: "Drafting personalized treatment explanations at appropriate reading levels (6th grade recommended for patient materials). Appointment reminders, post-visit summaries, medication adherence messages. MyChart AI messaging: 40% reduction in patient call volume. Personalization improves medication adherence by 15-20%." },
          { title: "Medical Imaging Analysis", desc: "Using multimodal models (GPT-4V, Gemini) to analyze X-rays, MRIs, CT scans, pathology slides. Not replacing radiologists—augmenting them. AI flags abnormalities for human review. Viz.ai: 52% faster stroke detection. Google Health: Diabetic retinopathy screening at specialist-level accuracy." },
          { title: "Drug Discovery", desc: "Using LLMs to analyze research papers, patent literature, suggest molecular structures. Insilico Medicine: First AI-designed drug in clinical trials (2023). AlphaFold: Protein structure prediction enabling new drug targets. LLMs extract relationships from 30M+ PubMed articles—impossible for humans. Months of literature review → hours." },
          { title: "Clinical Trial Matching", desc: "Matching patients to appropriate clinical trials based on EHR data. 85% of trials fail to recruit on time—AI can help. Parse complex inclusion/exclusion criteria. Tempus, Flatiron Health: AI-powered trial matching platforms. Improves patient access to experimental treatments." }
        ]
      },
      {
        name: "Challenges & Regulations",
        items: [
          { title: "HIPAA Compliance", desc: "Health Insurance Portability and Accountability Act protects Protected Health Information (PHI). Requirements: encryption at rest/transit, access controls, audit logs, breach notification within 60 days. Business Associate Agreements (BAAs) required with all AI vendors. Cloud providers (AWS, Azure, GCP) offer HIPAA-eligible services. Violations: $100-$50,000 per violation, up to $1.5M annually per category." },
          { title: "FDA Guidelines", desc: "FDA regulates AI/ML as Software as a Medical Device (SaMD). Risk classification: Class I (low), Class II (moderate), Class III (high). 510(k) pathway for Class II devices—show substantial equivalence. De Novo pathway for novel low-to-moderate risk devices. Premarket Approval (PMA) for Class III. FDA's Predetermined Change Control Plans allow for iterative AI updates." },
          { title: "Accuracy Requirements", desc: "Medical AI demands extremely high accuracy—false negatives can be fatal. Sensitivity (catching all disease cases) often prioritized over specificity. Regulatory expectation: non-inferiority to human experts. Validation on diverse populations essential—AI can have bias. Continuous monitoring required post-deployment. 'Last-mile' human review for all clinical decisions." },
          { title: "Liability & Malpractice", desc: "Who is responsible when AI makes a medical error? Current framework: physician remains responsible—AI is a 'tool'. Potential liability: AI vendor, hospital, EHR system, physician. Malpractice insurance: unclear coverage for AI-related errors. Best practice: clear documentation that human made final decision. Emerging: AI-specific liability frameworks in development." },
          { title: "Bias & Equity", desc: "Medical AI can perpetuate healthcare disparities. Training data often underrepresents minorities, women, elderly. Dermatology AI: worse performance on darker skin tones. Pulse oximeters: overestimate oxygen in Black patients. FDA guidance requires demographic performance analysis. Mitigation: diverse training data, fairness audits, subgroup analysis." }
        ]
      },
      {
        name: "Specialized Medical Models",
        items: [
          { title: "Med-PaLM 2 (Google)", desc: "Fine-tuned on medical datasets including medical textbooks, clinical guidelines, PubMed. Achieves 86.5% on USMLE (US Medical Licensing Exam)—expert physician level. Instruction-tuned for medical Q&A with safety guardrails. Designed for medical information retrieval, not direct patient care. Available through Google Cloud for qualified healthcare organizations." },
          { title: "BioGPT (Microsoft)", desc: "GPT-2 architecture pre-trained on 15M+ PubMed abstracts. Specialized for biomedical text mining, relation extraction. State-of-the-art on PubMedQA, BC5CDR (chemical-disease relations). Open source on HuggingFace—can be fine-tuned. Best for: literature search, knowledge extraction, research assistance." },
          { title: "GatorTron (NVIDIA + UF Health)", desc: "Largest clinical language model: 8.9B parameters. Pre-trained on 90B words of clinical text from UF Health EHRs. Superior performance on clinical NLP tasks: NER, relation extraction, QA. Handles the unique language of clinical notes (abbreviations, negations). Research access through NVIDIA." },
          { title: "Domain-Specific Fine-Tuning", desc: "General LLMs (GPT-4, Claude) perform well on medical tasks but lack specialization. Fine-tuning on medical corpora improves: terminology understanding, clinical reasoning, safety awareness. Key datasets: MIMIC-III/IV (ICU data), PubMed, UpToDate, clinical guidelines. Hybrid approach: use specialized models for retrieval, general LLMs for generation." },
          { title: "Multimodal Medical Models", desc: "Combining text with medical imaging, genomics, waveforms. Google's Med-PaLM M: handles text, images, genomics. LLaVA-Med: open-source multimodal medical assistant. Key capability: interpret radiology images with clinical context. Challenge: training data with paired images and clinical notes is scarce." }
        ]
      },
      {
        name: "Real-World Implementations",
        items: [
          { title: "Nuance DAX (Microsoft)", desc: "Dragon Ambient eXperience—ambient clinical documentation. Listens to doctor-patient conversations via smartphone/device. AI generates structured clinical notes in real-time. Results: 70% reduction in after-hours documentation. 50% reduction in feelings of burnout. 83% of notes require no significant edits. Used by: 550,000+ physicians, major health systems." },
          { title: "Epic Systems + GPT-4", desc: "Epic MyChart integrated GPT-4 for patient messaging responses. Drafts responses to patient questions in Epic's EHR. Physician reviews and edits before sending. Results: 40% reduction in response time. Expanded to: discharge instructions, care gap outreach. 60%+ of Epic customers exploring AI integration." },
          { title: "Viz.ai Stroke Detection", desc: "AI analyzes CT scans for Large Vessel Occlusion (LVO) stroke. Alerts stroke team automatically—time is brain. FDA-cleared Class II medical device. Results: 52% faster treatment times. 30% reduction in door-to-puncture time. Deployed at 1,200+ hospitals." },
          { title: "PathAI Cancer Diagnosis", desc: "AI-assisted pathology for cancer diagnosis and grading. Analyzes digitized pathology slides. Improves consistency between pathologists. FDA breakthrough device designation. Results: 99.6% sensitivity for cancer detection. Partners with major labs and pharma companies." },
          { title: "Implementation Best Practices", desc: "Start with low-risk use cases (documentation, not diagnosis). Ensure HIPAA compliance from day one—no retrofitting. Involve clinicians in design and validation. Pilot with eager early adopters, then expand. Measure: time savings, accuracy, user satisfaction, patient outcomes. Plan for ongoing monitoring and model updates." }
        ]
      }
    ]
  }
];

export default function GenAIHealthcare() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XVII"
        title="GenAI in Healthcare"
        description="Explore how Generative AI is transforming healthcare through clinical documentation, medical imaging analysis, drug discovery, and patient communication—with critical attention to regulations, safety, and bias."
        gradientColors="from-pink-500 to-rose-500"
      >
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-pink-500/20 bg-pink-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="pt-4">
                    <div className="flex flex-row items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center shrink-0">
                        <Icon className={`w-4 h-4 ${tip.color}`} />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-foreground">{tip.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{tip.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-pink-500/20" data-testid="table-use-cases">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-400" />
                Healthcare AI Use Cases
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Use Case</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Benefit</TableHead>
                    <TableHead>Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {useCasesTable.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-usecase-${idx}`}>
                      <TableCell className="font-medium">{row.useCase}</TableCell>
                      <TableCell>{row.description}</TableCell>
                      <TableCell><Badge className="bg-green-500/20 text-green-300">{row.benefit}</Badge></TableCell>
                      <TableCell className="text-muted-foreground">{row.example}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-pink-500/20" data-testid="table-medical-models">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Brain className="w-5 h-5 text-pink-400" />
                Specialized Medical AI Models
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Specialty</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Access</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {medicalModels.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-model-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.provider}</TableCell>
                      <TableCell>{row.specialty}</TableCell>
                      <TableCell><Badge variant="outline">{row.performance}</Badge></TableCell>
                      <TableCell className="text-muted-foreground">{row.access}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-red-500/20 bg-red-500/5" data-testid="table-regulations">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-400" />
                Regulatory Framework
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Regulation</TableHead>
                    <TableHead>Scope</TableHead>
                    <TableHead>Requirement</TableHead>
                    <TableHead>Penalty</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {regulatoryFramework.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-regulation-${idx}`}>
                      <TableCell className="font-medium">{row.regulation}</TableCell>
                      <TableCell>{row.scope}</TableCell>
                      <TableCell>{row.requirement}</TableCell>
                      <TableCell><Badge className="bg-red-500/20 text-red-300">{row.penalty}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-pink-500/20 bg-pink-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                    <CardTitle className="text-xl leading-tight">{chapter.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chapter.topics.map((topic, topicIdx) => (
                      <div key={topicIdx} className="space-y-3">
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">{topic.name}</h3>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-lg bg-background/50">
                              <CheckCircle2 className="w-4 h-4 text-pink-400 mt-1 shrink-0" />
                              <div>
                                <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                <span className="text-muted-foreground">{item.desc}</span>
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
