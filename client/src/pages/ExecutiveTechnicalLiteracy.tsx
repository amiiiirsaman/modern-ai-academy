import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import { 
  BookOpen, CheckCircle2, ArrowLeft, Lightbulb, AlertTriangle, 
  Brain, Target, BarChart3, Cpu, Bot, Workflow, MessageSquare,
  ArrowRight, HelpCircle, Zap
} from "lucide-react";

const keyConceptsForExecs: { term: string; simple: string; business: string; question: string; fresh?: "new" | "updated" }[] = [
  {
    term: "Hallucinations",
    simple: "When AI confidently makes things up",
    business: "AI might generate plausible-sounding but false information: fake citations, invented statistics, wrong policy terms. Vendor hallucination rates do not transfer to your documents, so measure on your own cases.",
    question: "What is the unsupported-claim rate on our own golden set, and what citation check catches the rest?",
    fresh: "updated"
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
    business: "Models trained on historical data become less accurate as the world changes. A fraud model trained on 2023 data may miss 2026 fraud patterns. Requires ongoing monitoring and retraining.",
    question: "How do we monitor for model drift? What is our retraining cadence?"
  },
  {
    term: "Context Windows",
    simple: "How much information AI can 'remember' at once",
    business: "Measured in tokens (roughly words). As of December 2026 the flagships from Anthropic, OpenAI, Google and Meta all ship 1M-token windows (roughly 2,500 pages). Larger windows enable processing longer documents but cost more. Critical for legal document review or codebase analysis.",
    question: "What context window size do we need for our use case? How does this affect cost?"
  },
  {
    term: "Fine-tuning",
    simple: "Customizing a pre-trained model for your specific needs",
    business: "Like hiring a generalist consultant and training them on your industry. Usually the last lever, after prompting and retrieval: use it for format, style or a narrow domain, and only when a golden set shows the cheaper levers fall short. It needs quality training data and must be redone when the base model is retired.",
    question: "What did the golden set show with prompting and retrieval alone? What data do we need?",
    fresh: "updated"
  },
  {
    term: "RAG (Retrieval-Augmented Generation)",
    simple: "Giving AI access to your company's documents",
    business: "Instead of AI making things up, it retrieves relevant information from your knowledge base before responding. Essential for customer support, internal Q&A, and reducing hallucinations.",
    question: "Are we using RAG? How current is the knowledge base? How do we measure retrieval quality?"
  },
  {
    term: "Reasoning effort",
    simple: "How hard the model thinks before answering",
    business: "Thinking is built into every 2026 flagship and set by an effort level (low to max), not by picking a separate reasoning model. Higher effort raises accuracy, latency and cost per call.",
    question: "Which effort level does each step use, and what did the golden set show one level lower?",
    fresh: "new"
  },
  {
    term: "Evaluation set (golden set)",
    simple: "A fixed set of real cases with known right answers",
    business: "The only way to know whether a prompt, model or effort change made things better or worse. Without one, every change is a guess and quality can slide while the system appears to work.",
    question: "How many labeled cases are in our golden set, and does every release have to pass it?",
    fresh: "new"
  },
  {
    term: "Model version pinning",
    simple: "Locking each step to one model version",
    business: "Providers retire versions on their own schedule (for example OpenAI GPT-5 and o3 are deprecated and shut down 2026-12-11). A new version is a release: rerun the golden set first.",
    question: "What is our deprecation calendar per model?",
    fresh: "new"
  },
  {
    term: "Tokens and cost per outcome",
    simple: "Models bill by tokens (word pieces) in and out",
    business: "December 2026 list prices per 1M input / output tokens: small models $0.10 / $0.50, workhorse $2 / $10, frontier $4 to $8 / $20 to $40. Token cost is rarely the biggest line: OCR, platform and especially human review usually cost more. Judge every use case on cost per completed outcome.",
    question: "What is the cost per completed claim or document, broken into tokens, OCR, human review and platform?",
    fresh: "new"
  },
  {
    term: "Prompt injection",
    simple: "Hidden instructions in content the AI reads",
    business: "A fax, email or document can contain text that tells an agent to do something else. Indirect prompt injection (goal hijack, ASI01) is ranked first in the OWASP Top 10 for Agentic Applications (2026). Model hardening alone does not solve it; least-privilege tools, policy enforced outside the model, and human approval for risky actions do.",
    question: "What can this agent do if a document it reads tells it to, and which actions need a human to approve?",
    fresh: "new"
  },
  {
    term: "MCP (Model Context Protocol)",
    simple: "The standard plug for connecting AI to tools and data",
    business: "MCP is how agents reach systems such as claims platforms, document stores and search. Current spec 2026-07-28; governed by the Linux Foundation's Agentic AI Foundation, with A2A 1.0 alongside it for agent-to-agent calls. One MCP server per system can serve many agents, but its tool annotations are hints, not security controls.",
    question: "Which systems does the agent reach through MCP, and where are the permissions enforced?",
    fresh: "new"
  },
  {
    term: "Guardrails",
    simple: "Checks around the model, not inside it",
    business: "Input and output filters (PHI redaction, blocked topics, schema validation), grounding checks, and policy engines that decide which tools an agent may call (for example Amazon Bedrock Guardrails and Bedrock AgentCore Policy). They reduce risk; they do not replace evaluation or human review.",
    question: "Which guardrails run on every call, and how often do they block or flag?",
    fresh: "new"
  },
  {
    term: "Data boundary and BAA",
    simple: "Where PHI may go, and under what contract",
    business: "PHI may only flow to services covered by a Business Associate Agreement. Amazon Bedrock and Bedrock AgentCore are on the AWS HIPAA eligible list; Gemini Enterprise Agent Platform is on Google Cloud's covered list; Azure services are checked against Microsoft's scope list. Preview features are generally out of scope. The control is the boundary: private networking, logging, retention and minimum necessary data.",
    question: "Is every service in this data path covered by the BAA, and does anything send PHI outside it?",
    fresh: "new"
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
    when: "Use when false positives are costly. Important when you don't want to cry wolf: customer friction, wasted investigation resources.",
    limitation: "Can be gamed by being very conservative: only flag obvious cases."
  },
  {
    metric: "Recall (Sensitivity)",
    formula: "(True Positives) / (True Positives + False Negatives)",
    simple: "Of all actual positives, how many did we catch?",
    businessExample: "Cancer screening: Of 100 actual cancer cases, we detected 95 = 95% recall. 5 patients were missed (dangerous!).",
    when: "Use when false negatives are costly. Critical for medical diagnosis, security threats, fraud: missing a case is worse than a false alarm.",
    limitation: "Can be gamed by flagging everything as positive."
  },
  {
    metric: "F1-Score",
    formula: "2 × (Precision × Recall) / (Precision + Recall)",
    simple: "Balanced measure combining precision and recall",
    businessExample: "Content moderation: Need to catch harmful content (recall) without over-blocking legitimate posts (precision). F1 balances both.",
    when: "Use when you need to balance precision and recall. Good for imbalanced datasets where accuracy is misleading.",
    limitation: "Doesn't tell you which type of error is happening; look at precision and recall separately."
  }
];

const genAiMetrics: { metric: string; measures: string; ask: string }[] = [
  { metric: "Groundedness (unsupported-claim rate)", measures: "Share of claims in an answer that the retrieved sources support. The core RAG quality number.", ask: "What share of answers on our golden set contain an unsupported claim?" },
  { metric: "Citation accuracy", measures: "Whether the cited passage actually supports the statement it is attached to.", ask: "When the answer cites a policy section, how often is it the right section?" },
  { metric: "Extraction field accuracy", measures: "Correct values per field against golden-set labels. Report by field; an average hides the field that matters.", ask: "What is the accuracy on the fields that drive payment, such as CPT code, units and dates?" },
  { metric: "LLM-as-judge score", measures: "A model grades outputs at scale. Valid only once calibrated against human labels with chance-corrected agreement (for example Cohen's kappa), and re-checked when the judge model changes.", ask: "How well does the judge agree with our reviewers, and when was that last measured?" },
  { metric: "Task completion rate (agents)", measures: "End-to-end tasks finished correctly within allowed tools and budget. Step errors compound: 95% per step over 10 steps is about 60% end to end.", ask: "What is measured task completion on our own cases, not the vendor benchmark?" },
  { metric: "Cost per completed outcome", measures: "All-in cost (tokens, OCR, review, platform) divided by outcomes that were completed correctly.", ask: "What is it today, and what does it become at the target review rate?" },
  { metric: "Human-review rate", measures: "Share of cases routed to a person, plus the override rate when they disagree. Usually the largest cost lever.", ask: "What review rate can we safely reach, and what does the golden set say about the cases we stop reviewing?" }
];

const metricsByUseCase: { useCase: string; priorityMetric: string; reason: string; target: string; fresh?: boolean }[] = [
  { useCase: "Fraud Detection", priorityMetric: "Recall (then Precision)", reason: "Missing fraud is expensive. Some false positives are acceptable if you catch more fraud.", target: "Recall > 95%, Precision > 70%" },
  { useCase: "Medical Diagnosis", priorityMetric: "Recall (Critical)", reason: "Missing a disease can be fatal. False positives lead to more tests, which is acceptable.", target: "Recall > 99%, Precision > 60%" },
  { useCase: "Payment integrity / FWA flagging", priorityMetric: "Recall first, with a precision floor", reason: "Missed overpayments are lost dollars, but every false flag costs SIU or audit time and provider abrasion. Set the precision floor to fit review capacity.", target: "Recall set by the recovery goal; precision sized to SIU and audit capacity", fresh: true },
  { useCase: "Customer Churn Prediction", priorityMetric: "F1-Score", reason: "Balance between catching at-risk customers and not wasting retention budget on loyal ones.", target: "F1 > 0.7" },
  { useCase: "Content Moderation", priorityMetric: "F1-Score (context-dependent)", reason: "Balance between removing harmful content and not censoring legitimate speech.", target: "F1 > 0.8, with human review for edge cases" },
  { useCase: "Prior authorization auto-approval", priorityMetric: "Precision on approvals", reason: "A wrong auto-approval pays for care outside policy; a missed one just goes to a nurse. Never auto-deny: every potential denial goes to a clinician.", target: "Approval precision above 99% on the golden set; auto-denials: zero", fresh: true }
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
    cost: "Licenses per bot, plus upkeep each time a screen changes",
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
    cost: "Data preparation and labeling dominate, then monitoring and retraining",
    timeline: "Months, mostly data work (illustrative)",
    vendors: "Amazon SageMaker AI, Gemini Enterprise Agent Platform (formerly Vertex AI), Databricks"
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
    cost: "Data preparation and labeling dominate, then monitoring and retraining",
    timeline: "Months, mostly data work (illustrative)",
    vendors: "Amazon SageMaker AI, Gemini Enterprise Agent Platform (formerly Vertex AI), Databricks"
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
    cost: "$0.10 to $8 input / $0.50 to $40 output per million tokens (Dec 2026 list: small $0.10/$0.50, workhorse $2/$10, frontier $4-8/$20-40). Fine-tuning is rarely the first step.",
    timeline: "Days to a prototype; weeks to an evaluated pilot (illustrative)",
    vendors: "OpenAI, Anthropic, Google, Meta (closed); Meta Muse Spark Open, Mistral Large 4, Kimi K3.1 Pro, Amazon Ergo (open weights)"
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
    cost: "Many model calls per task: budget per completed task, with caps on steps and spend",
    timeline: "Weeks to a pilot; most of the time goes to evaluation and controls (illustrative)",
    vendors: "Claude Agent SDK, OpenAI Agents SDK, Microsoft Agent Framework, LangGraph, CrewAI"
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
        description="Evaluate AI models, understand performance metrics, and choose the right AI approach, without needing an engineering degree."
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
                        <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-foreground">
                          {concept.term}
                          {concept.fresh && <NewBadge kind={concept.fresh} className="text-[10px] px-1.5 py-0" />}
                        </h3>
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
              <CardDescription>The four classical metrics, then the GenAI and agent metrics executives are now asked about</CardDescription>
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

          <Card className="border-green-500/20" data-testid="table-genai-metrics">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-green-400" />
                GenAI and Agent Metrics <NewBadge />
              </CardTitle>
              <CardDescription>Precision and recall do not cover generated answers, extractions or agent runs. These do.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Metric</TableHead>
                    <TableHead>What it measures</TableHead>
                    <TableHead>Question to ask</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {genAiMetrics.map((row, idx) => (
                    <TableRow key={idx} data-testid={`genai-metric-${idx}`}>
                      <TableCell className="font-medium">{row.metric}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.measures}</TableCell>
                      <TableCell className="text-sm">{row.ask}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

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
                    <TableHead>Example target (illustrative)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {metricsByUseCase.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.useCase} {row.fresh && <NewBadge className="text-[10px] px-1.5 py-0" />}</TableCell>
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
                  <div className="flex items-center gap-2">
                    <Workflow className="w-6 h-6 shrink-0 text-blue-400" />
                    <h4 className="font-medium text-foreground">Automate repetitive, rule-based tasks</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 shrink-0 text-blue-400" />
                    <Badge className="bg-blue-500/20 text-blue-300 w-fit">RPA</Badge>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-6 h-6 shrink-0 text-green-400" />
                    <h4 className="font-medium text-foreground">Predict outcomes or classify data</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 shrink-0 text-green-400" />
                    <Badge className="bg-green-500/20 text-green-300 w-fit">Traditional ML</Badge>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 shrink-0 text-purple-400" />
                    <h4 className="font-medium text-foreground">Generate content or understand language</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 shrink-0 text-purple-400" />
                    <Badge className="bg-purple-500/20 text-purple-300 w-fit">Generative AI</Badge>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Bot className="w-6 h-6 shrink-0 text-rose-400" />
                    <h4 className="font-medium text-foreground">Automate complex workflows with reasoning</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 shrink-0 text-rose-400" />
                    <Badge className="bg-rose-500/20 text-rose-300 w-fit">Agentic AI</Badge>
                  </div>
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
                      <p className="text-xs text-muted-foreground">Cost driver</p>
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
                    explain concepts in business terms. If they can't, that's a red flag about their own understanding.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" data-testid="card-next-tech">
            <CardContent className="pt-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="font-medium text-foreground mb-1 flex items-center gap-2">
                  Next: how a real AI system is designed <NewBadge />
                </h4>
                <p className="text-sm text-muted-foreground">
                  The Tech section walks the 13 design steps, from the business decision to the cost per outcome.
                </p>
              </div>
              <Link href="/executive/tech">
                <Button variant="outline" size="sm" data-testid="button-next-tech">
                  Tech hub
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
