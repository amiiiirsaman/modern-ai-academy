import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  BookOpen, CheckCircle2, ArrowLeft, Lightbulb, AlertTriangle, 
  Brain, Target, BarChart3, Cpu, Bot, Workflow, MessageSquare,
  ArrowRight, HelpCircle, Zap
} from "lucide-react";

const keyConceptsForExecs = [
  {
    term: "Hallucinations",
    simple: "When AI confidently makes things up",
    business: "AI might generate plausible-sounding but completely false information—fake citations, invented statistics, or non-existent products. Critical for customer-facing applications where accuracy is essential.",
    question: "What is the hallucination rate for this model? How do we detect and prevent hallucinations in production?"
  },
  {
    term: "Bias",
    simple: "When AI treats groups unfairly",
    business: "AI trained on historical data may perpetuate or amplify existing biases. A hiring AI trained on past decisions may discriminate against protected groups. Can lead to legal liability and reputational damage.",
    question: "Has this model been tested for demographic bias? What fairness metrics are we tracking?"
  },
  {
    term: "Model Drift",
    simple: "When AI performance degrades over time",
    business: "Models trained on historical data become less accurate as the world changes. A fraud detection model from 2020 may miss 2024 fraud patterns. Requires ongoing monitoring and retraining.",
    question: "How do we monitor for model drift? What is our retraining cadence?"
  },
  {
    term: "Context Windows",
    simple: "How much information AI can 'remember' at once",
    business: "Measured in tokens (roughly words). GPT-4 Turbo has 128K tokens (~300 pages). Larger windows enable processing longer documents but cost more. Critical for legal document review or codebase analysis.",
    question: "What context window size do we need for our use case? How does this affect cost?"
  },
  {
    term: "Fine-tuning",
    simple: "Customizing a pre-trained model for your specific needs",
    business: "Like hiring a generalist consultant and training them on your industry. Costs $1K-$100K+ depending on approach. Improves accuracy for your domain but requires quality training data.",
    question: "Do we need fine-tuning or can we achieve goals with prompting? What data do we need?"
  },
  {
    term: "RAG (Retrieval-Augmented Generation)",
    simple: "Giving AI access to your company's documents",
    business: "Instead of AI making things up, it retrieves relevant information from your knowledge base before responding. Essential for customer support, internal Q&A, and reducing hallucinations.",
    question: "Are we using RAG? How current is the knowledge base? How do we measure retrieval quality?"
  }
];

const performanceMetrics = [
  {
    metric: "Accuracy",
    formula: "(Correct Predictions) / (Total Predictions)",
    simple: "What percentage of predictions are correct overall?",
    businessExample: "Email spam filter: 95% accuracy means 95 of 100 emails are correctly classified.",
    when: "Use when all types of errors are equally costly. Good for balanced datasets.",
    limitation: "Misleading for imbalanced data. 99% accuracy on fraud detection could mean catching 0% of actual fraud if fraud is 1% of transactions."
  },
  {
    metric: "Precision",
    formula: "(True Positives) / (True Positives + False Positives)",
    simple: "When we predict positive, how often are we right?",
    businessExample: "Fraud detection: Of 100 transactions flagged as fraud, 80 are actually fraud = 80% precision. 20 false alarms annoyed good customers.",
    when: "Use when false positives are costly. Important when you don't want to cry wolf—customer friction, wasted investigation resources.",
    limitation: "Can be gamed by being very conservative—only flag obvious cases."
  },
  {
    metric: "Recall (Sensitivity)",
    formula: "(True Positives) / (True Positives + False Negatives)",
    simple: "Of all actual positives, how many did we catch?",
    businessExample: "Cancer screening: Of 100 actual cancer cases, we detected 95 = 95% recall. 5 patients were missed (dangerous!).",
    when: "Use when false negatives are costly. Critical for medical diagnosis, security threats, fraud—missing a case is worse than a false alarm.",
    limitation: "Can be gamed by flagging everything as positive."
  },
  {
    metric: "F1-Score",
    formula: "2 × (Precision × Recall) / (Precision + Recall)",
    simple: "Balanced measure combining precision and recall",
    businessExample: "Content moderation: Need to catch harmful content (recall) without over-blocking legitimate posts (precision). F1 balances both.",
    when: "Use when you need to balance precision and recall. Good for imbalanced datasets where accuracy is misleading.",
    limitation: "Doesn't tell you which type of error is happening—need to look at precision and recall separately."
  }
];

const metricsByUseCase = [
  { useCase: "Fraud Detection", priorityMetric: "Recall (then Precision)", reason: "Missing fraud is expensive. Some false positives are acceptable if you catch more fraud.", target: "Recall > 95%, Precision > 70%" },
  { useCase: "Medical Diagnosis", priorityMetric: "Recall (Critical)", reason: "Missing a disease can be fatal. False positives lead to more tests, which is acceptable.", target: "Recall > 99%, Precision > 60%" },
  { useCase: "Spam Filtering", priorityMetric: "Precision (then Recall)", reason: "False positives (blocking real email) annoy users more than letting some spam through.", target: "Precision > 99%, Recall > 90%" },
  { useCase: "Customer Churn Prediction", priorityMetric: "F1-Score", reason: "Balance between catching at-risk customers and not wasting retention budget on loyal ones.", target: "F1 > 0.7" },
  { useCase: "Content Moderation", priorityMetric: "F1-Score (context-dependent)", reason: "Balance between removing harmful content and not censoring legitimate speech.", target: "F1 > 0.8, with human review for edge cases" },
  { useCase: "Lead Scoring", priorityMetric: "Precision", reason: "Sales team time is expensive. Don't waste it on low-quality leads.", target: "Precision > 80% for top tier" }
];

const decisionTreeNodes = [
  {
    question: "What is your primary goal?",
    icon: Target,
    options: [
      { label: "Automate repetitive, rule-based tasks", next: "rpa" },
      { label: "Predict outcomes or classify data", next: "ml" },
      { label: "Generate content or understand language", next: "genai" },
      { label: "Automate complex workflows with reasoning", next: "agentic" }
    ]
  }
];

const aiTypes = [
  {
    id: "rpa",
    name: "Robotic Process Automation (RPA)",
    icon: Workflow,
    color: "blue",
    description: "Automates repetitive, rule-based tasks by mimicking human actions on software",
    bestFor: "Data entry, form filling, report generation, system-to-system data transfer",
    examples: "Invoice processing, employee onboarding paperwork, report compilation",
    notFor: "Tasks requiring judgment, creativity, or handling exceptions",
    cost: "$5K-$50K per bot",
    timeline: "2-8 weeks",
    vendors: "UiPath, Automation Anywhere, Blue Prism"
  },
  {
    id: "ml-regression",
    name: "Traditional ML: Regression",
    icon: BarChart3,
    color: "green",
    description: "Predicts continuous numerical values based on historical patterns",
    bestFor: "Sales forecasting, price optimization, demand prediction, risk scoring",
    examples: "Predict next quarter revenue, estimate customer lifetime value, forecast inventory needs",
    notFor: "Generating text/images, understanding language, categorical decisions",
    cost: "$50K-$500K for custom model",
    timeline: "2-6 months",
    vendors: "AWS SageMaker, Google Vertex AI, Azure ML, DataRobot"
  },
  {
    id: "ml-classification",
    name: "Traditional ML: Classification",
    icon: Target,
    color: "amber",
    description: "Assigns data to predefined categories based on learned patterns",
    bestFor: "Fraud detection, churn prediction, sentiment analysis, image classification",
    examples: "Is this transaction fraudulent? Will this customer churn? Is this review positive?",
    notFor: "Open-ended questions, generating new content, complex reasoning",
    cost: "$50K-$500K for custom model",
    timeline: "2-6 months",
    vendors: "AWS SageMaker, Google Vertex AI, Azure ML, H2O.ai"
  },
  {
    id: "genai",
    name: "Generative AI (LLMs)",
    icon: MessageSquare,
    color: "purple",
    description: "Creates new content and understands/generates natural language",
    bestFor: "Content creation, summarization, Q&A, code generation, translation",
    examples: "Draft marketing copy, summarize contracts, answer customer questions, generate code",
    notFor: "Precise numerical predictions, real-time decisions, tasks requiring 100% accuracy",
    cost: "$0.001-$0.06 per 1K tokens (API) or $100K+ for fine-tuning",
    timeline: "Days for API, 1-3 months for custom",
    vendors: "OpenAI, Anthropic, Google, Meta (open source)"
  },
  {
    id: "agentic",
    name: "Agentic AI",
    icon: Bot,
    color: "rose",
    description: "Autonomous AI that can plan, reason, use tools, and complete multi-step tasks",
    bestFor: "Complex research, multi-step workflows, tasks requiring tool use and reasoning",
    examples: "Research competitor and write report, debug code across multiple files, manage project workflows",
    notFor: "Simple, single-step tasks (overkill), high-stakes decisions without oversight",
    cost: "$0.10-$10+ per task (many LLM calls)",
    timeline: "1-6 months for custom agents",
    vendors: "OpenAI Assistants, LangChain, CrewAI, AutoGen"
  }
];

const technicalQuestionsChecklist = [
  { category: "Model Selection", questions: ["Why did you choose this model over alternatives?", "What are the model's known limitations?", "Is this a proprietary or open-source model?", "What is the model's context window and is it sufficient?"] },
  { category: "Performance", questions: ["What are our accuracy/precision/recall targets?", "How does the model perform on edge cases?", "What is the latency and is it acceptable for our use case?", "How does performance vary across different user segments?"] },
  { category: "Data & Training", questions: ["What data was used to train this model?", "Do we have rights to use this training data?", "Is the training data representative of our use case?", "How often will the model need retraining?"] },
  { category: "Operations", questions: ["How will we monitor the model in production?", "What is our rollback plan if the model fails?", "Who is responsible for model maintenance?", "What is the total cost of ownership (not just API costs)?"] },
  { category: "Risk & Compliance", questions: ["Has the model been tested for bias?", "How do we ensure outputs are compliant with regulations?", "What is our liability if the model makes a mistake?", "How do we handle data privacy for model inputs?"] }
];

export default function ExecutiveTechnicalLiteracy() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 1 - Chapter 7.5"
        title="Technical Literacy for AI Executives"
        description="Evaluate AI models, understand performance metrics, and choose the right AI approach—without needing an engineering degree."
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
                <Brain className="w-5 h-5 text-purple-400" />
                Section 1: How to Evaluate AI Models (Without Being an Engineer)
              </CardTitle>
              <CardDescription>Key concepts every executive should understand to have informed AI discussions</CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4">
            {keyConceptsForExecs.map((concept, idx) => (
              <Card key={idx} className="border-purple-500/20" data-testid={`concept-card-${idx}`}>
                <CardContent className="pt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shrink-0">
                        <span className="text-white font-bold text-lg">{idx + 1}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground">{concept.term}</h3>
                        <p className="text-sm text-muted-foreground mt-1"><span className="font-medium text-foreground">Simple:</span> {concept.simple}</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background/50 border border-border">
                      <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Business Impact:</span> {concept.business}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                      <p className="text-sm"><span className="font-medium text-purple-400">Question to Ask:</span> <span className="text-muted-foreground">{concept.question}</span></p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-purple-500/20" data-testid="card-checklist">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-purple-400" />
                Technical Team Question Checklist
              </CardTitle>
              <CardDescription>Questions to ask when evaluating AI model decisions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {technicalQuestionsChecklist.map((category, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-purple-400" />
                      {category.category}
                    </h4>
                    <ul className="space-y-2">
                      {category.questions.map((q, qIdx) => (
                        <li key={qIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20 bg-gradient-to-r from-green-500/10 to-emerald-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-green-400" />
                Section 2: Understanding AI Performance Metrics
              </CardTitle>
              <CardDescription>The four metrics every executive needs to understand</CardDescription>
            </CardHeader>
          </Card>

          {performanceMetrics.map((metric, idx) => (
            <Card key={idx} className="border-green-500/20" data-testid={`metric-card-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{metric.metric}</CardTitle>
                    <CardDescription className="font-mono text-xs">{metric.formula}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <p className="text-sm"><span className="font-medium text-foreground">In Plain English:</span> <span className="text-muted-foreground">{metric.simple}</span></p>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <p className="text-sm"><span className="font-medium text-blue-400">Business Example:</span> <span className="text-muted-foreground">{metric.businessExample}</span></p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <p className="text-sm"><span className="font-medium text-green-400">When to Use:</span> <span className="text-muted-foreground">{metric.when}</span></p>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <p className="text-sm"><span className="font-medium text-amber-400">Limitation:</span> <span className="text-muted-foreground">{metric.limitation}</span></p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="border-green-500/20" data-testid="table-metrics-by-usecase">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-400" />
                Which Metric for Which Use Case?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Use Case</TableHead>
                    <TableHead>Priority Metric</TableHead>
                    <TableHead>Why</TableHead>
                    <TableHead>Target</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {metricsByUseCase.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.useCase}</TableCell>
                      <TableCell><Badge variant="outline">{row.priorityMetric}</Badge></TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.reason}</TableCell>
                      <TableCell className="text-sm">{row.target}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-amber-400" />
                Section 3: The AI Decision Tree
              </CardTitle>
              <CardDescription>When to use which type of AI for your business problem</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-amber-500/20" data-testid="decision-tree">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                Start Here: What is Your Primary Goal?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 flex flex-col gap-2">
                  <Workflow className="w-6 h-6 text-blue-400" />
                  <h4 className="font-medium text-foreground">Automate repetitive, rule-based tasks</h4>
                  <ArrowRight className="w-4 h-4 text-blue-400" />
                  <Badge className="bg-blue-500/20 text-blue-300 w-fit">RPA</Badge>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex flex-col gap-2">
                  <BarChart3 className="w-6 h-6 text-green-400" />
                  <h4 className="font-medium text-foreground">Predict outcomes or classify data</h4>
                  <ArrowRight className="w-4 h-4 text-green-400" />
                  <Badge className="bg-green-500/20 text-green-300 w-fit">Traditional ML</Badge>
                </div>
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20 flex flex-col gap-2">
                  <MessageSquare className="w-6 h-6 text-purple-400" />
                  <h4 className="font-medium text-foreground">Generate content or understand language</h4>
                  <ArrowRight className="w-4 h-4 text-purple-400" />
                  <Badge className="bg-purple-500/20 text-purple-300 w-fit">Generative AI</Badge>
                </div>
                <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20 flex flex-col gap-2">
                  <Bot className="w-6 h-6 text-rose-400" />
                  <h4 className="font-medium text-foreground">Automate complex workflows with reasoning</h4>
                  <ArrowRight className="w-4 h-4 text-rose-400" />
                  <Badge className="bg-rose-500/20 text-rose-300 w-fit">Agentic AI</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {aiTypes.map((type, idx) => {
            const Icon = type.icon;
            const colorClasses: Record<string, { border: string; bg: string; icon: string }> = {
              blue: { border: "border-blue-500/20", bg: "bg-blue-500/10", icon: "text-blue-400" },
              green: { border: "border-green-500/20", bg: "bg-green-500/10", icon: "text-green-400" },
              amber: { border: "border-amber-500/20", bg: "bg-amber-500/10", icon: "text-amber-400" },
              purple: { border: "border-purple-500/20", bg: "bg-purple-500/10", icon: "text-purple-400" },
              rose: { border: "border-rose-500/20", bg: "bg-rose-500/10", icon: "text-rose-400" }
            };
            const colors = colorClasses[type.color];
            
            return (
              <Card key={idx} className={colors.border} data-testid={`ai-type-${type.id}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${colors.icon}`} />
                    </div>
                    <CardTitle className="text-lg">{type.name}</CardTitle>
                  </div>
                  <CardDescription>{type.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <h4 className="font-medium text-green-400 mb-2 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Best For</h4>
                      <p className="text-sm text-muted-foreground">{type.bestFor}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                      <h4 className="font-medium text-amber-400 mb-2 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Not For</h4>
                      <p className="text-sm text-muted-foreground">{type.notFor}</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-foreground mb-2">Examples</h4>
                    <p className="text-sm text-muted-foreground">{type.examples}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-xs text-muted-foreground">Cost</p>
                      <p className="text-sm font-medium text-foreground">{type.cost}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-xs text-muted-foreground">Timeline</p>
                      <p className="text-sm font-medium text-foreground">{type.timeline}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-xs text-muted-foreground">Vendors</p>
                      <p className="text-sm font-medium text-foreground">{type.vendors}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          <Card className="border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-indigo-500/10">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="font-medium text-foreground mb-2">Executive Takeaway</h4>
                  <p className="text-sm text-muted-foreground">
                    You don't need to understand the math behind AI, but you do need to ask the right questions. 
                    Use this chapter as your reference for evaluating AI proposals, understanding performance reports, 
                    and choosing the right approach for business problems. When in doubt, ask your technical team to 
                    explain concepts in business terms—if they can't, that's a red flag about their own understanding.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
