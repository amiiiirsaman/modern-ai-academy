import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, Shield, CheckCircle2, Lightbulb, AlertTriangle, Zap, Eye, UserCheck, RefreshCw, FileText, Workflow, Scale } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "High-Stakes = HITL Required", desc: "Financial, medical, legal, and infrastructure tasks need human approval before execution.", color: "text-amber-400" },
  { icon: AlertTriangle, title: "Confidence Thresholds", desc: "Escalate to humans when agent confidence < 80%. Low confidence = high risk of errors.", color: "text-red-400" },
  { icon: Zap, title: "Active Learning Loop", desc: "Human corrections become training data. Each review improves the agent over time.", color: "text-green-400" },
  { icon: Shield, title: "Audit Everything", desc: "Log all human decisions for compliance. Build audit trails from day one.", color: "text-blue-400" },
];

const hitlPatterns = [
  { pattern: "Review & Approve", trigger: "Before any agent action executes", human: "Explicit approval required", example: "AI drafts refund email → manager clicks 'Send'", risk: "High" },
  { pattern: "Exception Handling", trigger: "Low confidence or edge cases", human: "Handle escalated cases", example: "Billing dispute → human agent takes over", risk: "Medium" },
  { pattern: "Active Learning", trigger: "All corrections collected", human: "Correct agent outputs", example: "Code review agent learns from developer edits", risk: "Low" },
  { pattern: "Spot Check", trigger: "Random sampling of outputs", human: "Audit random selections", example: "QA reviews 10% of agent responses daily", risk: "Medium" },
  { pattern: "Threshold Gate", trigger: "Dollar amount or severity", human: "Approve above threshold", example: "Auto-approve < $500, human review > $500", risk: "Medium" },
];

const useCases = [
  { domain: "Financial", useCase: "Wire transfer approval", risk: "Fraud, errors", hitlType: "Review & Approve", automation: "AI flags, human approves" },
  { domain: "Medical", useCase: "AI-assisted diagnosis", risk: "Patient safety", hitlType: "Review & Approve", automation: "AI suggests, doctor decides" },
  { domain: "Legal", useCase: "Contract clause drafting", risk: "Liability", hitlType: "Review & Approve", automation: "AI drafts, lawyer reviews" },
  { domain: "Infrastructure", useCase: "Code deployments", risk: "Outages", hitlType: "Review & Approve", automation: "AI generates, engineer approves" },
  { domain: "Customer Service", useCase: "Complex complaint handling", risk: "Customer churn", hitlType: "Exception Handling", automation: "Bot escalates edge cases" },
  { domain: "Content Moderation", useCase: "Sensitive content review", risk: "Legal, reputation", hitlType: "Threshold Gate", automation: "AI flags, human reviews flagged" },
];

const tools = [
  { category: "Annotation Platforms", tools: "Labelbox, Scale AI, Prodigy, Snorkel", purpose: "Creating feedback datasets from human corrections", pricing: "$0.01-$1 per annotation" },
  { category: "Review Queue UIs", tools: "Streamlit, Retool, Appsmith, Internal tools", purpose: "Building approval interfaces for human reviewers", pricing: "Free - $50/user/mo" },
  { category: "Workflow Orchestration", tools: "Temporal, Prefect, Airflow, Step Functions", purpose: "Managing approval workflows and escalations", pricing: "Open source - cloud pricing" },
  { category: "Audit & Compliance", tools: "Datadog, Splunk, custom logging", purpose: "Recording decisions for compliance/improvement", pricing: "Volume-based" },
];

const sections = [
  {
    title: "Why HITL is Essential for Agents",
    icon: Shield,
    items: [
      { title: "Full Autonomy is Risky", desc: "For high-stakes tasks, allowing agents to act without oversight creates unacceptable risk. A single automated error in finance, healthcare, or infrastructure can cause massive damage. McKinsey estimates 30% of AI project failures stem from over-automation without proper guardrails." },
      { title: "Safety Net Function", desc: "HITL provides a critical safety net that catches agent errors before they cause harm. Think of it like a pilot and autopilot—automation handles routine work, humans handle exceptions and critical decisions. This hybrid approach combines AI efficiency with human judgment." },
      { title: "Quality Assurance", desc: "Human review ensures output quality meets standards. Agents can hallucinate, miss context, or produce technically correct but inappropriate responses. HITL catches these issues. Studies show HITL systems achieve 95%+ accuracy vs 70-80% for fully automated systems on complex tasks." },
      { title: "Trust Building", desc: "Users and stakeholders trust AI systems more when they know humans are involved. HITL builds confidence during the critical early deployment phase. As the system proves reliable, automation can gradually increase while maintaining oversight for high-risk decisions." },
      { title: "Regulatory Compliance", desc: "Many industries legally require human oversight. GDPR Article 22: right to human review of automated decisions. FDA requires human oversight for medical AI. Financial regulations mandate human approval for large transactions. HITL isn't optional—it's often required." }
    ]
  },
  {
    title: "Common HITL Design Patterns",
    icon: Workflow,
    items: [
      { title: "Pattern 1: Review & Approve", desc: "The agent proposes an action or generates a final output. A human must explicitly approve before execution. Nothing happens without human confirmation. Example: AI agent drafts a customer refund email, but a support manager must click 'Send'. Best for: high-stakes, irreversible actions." },
      { title: "Pattern 2: Exception Handling", desc: "The agent operates autonomously for routine tasks but escalates to a human when: confidence score is below threshold (e.g., < 80%), an error occurs, or an edge case is detected that the agent wasn't trained for. Example: Customer service bot handles routine questions but escalates complex billing disputes to a human agent. Best for: high-volume, mostly routine tasks." },
      { title: "Pattern 3: Active Learning", desc: "Human corrections and feedback are systematically collected. This feedback creates fine-tuning datasets. The agent improves over time based on human input. Example: A code review agent suggests changes, developers accept/reject/modify, agent learns from corrections. Creates a virtuous cycle of continuous improvement." },
      { title: "Pattern 4: Spot Check Auditing", desc: "The agent operates autonomously, but humans randomly audit a percentage of outputs. This maintains quality without reviewing everything. Example: QA team reviews 10% of AI-generated support responses daily. Statistical sampling catches systematic issues. Balances efficiency with quality assurance." },
      { title: "Pattern 5: Threshold-Based Gates", desc: "Define thresholds that determine automation vs. human review. Common thresholds: dollar amount (< $500 auto-approve), confidence score (> 90% auto-approve), customer tier (VIP always human), action type (delete always human). Enables intelligent automation that knows its limits." }
    ]
  },
  {
    title: "Implementing HITL in AgentCore",
    icon: Zap,
    items: [
      { title: "Gateway Policy Controls", desc: "Use AgentCore's gateway to enforce HITL policies. Configure which agent actions require approval. Set confidence thresholds for escalation. Route different action types to different approval queues. Gateway logs all decisions for audit. Policy example: 'If action_type == FINANCIAL and amount > 1000, require_approval(level=MANAGER)'." },
      { title: "Approval Workflow Setup", desc: "Define approval workflows with clear escalation paths. Level 1: Agent auto-approves low-risk. Level 2: Line reviewer approves medium-risk. Level 3: Manager approves high-risk. Level 4: Executive approves critical. Each level has SLAs and timeout handling. If approver unavailable, escalate up or queue for next available." },
      { title: "Confidence Score Integration", desc: "Agents should output confidence scores with every action. Integrate confidence into routing logic: > 95% confidence → auto-approve. 80-95% → spot check queue. 60-80% → review queue. < 60% → mandatory human handling. Calibrate thresholds based on observed accuracy at each confidence level." },
      { title: "Code Example: Approval Workflow", desc: "action = agent.propose_action(context). if action.requires_approval(): approval = await approval_queue.submit(action, reviewer='manager', timeout='4h'). if approval.status == 'approved': action.execute(). elif approval.status == 'rejected': handle_rejection(action, approval.feedback). else: escalate_timeout(action)." },
      { title: "Feedback Loop Integration", desc: "When humans modify agent outputs, capture the delta. Store: original output, human corrections, correction reason. Use corrections as training data. Weekly: retrain or fine-tune on accumulated corrections. Monthly: review correction patterns to improve prompts/policies. This closes the active learning loop." }
    ]
  },
  {
    title: "Tools & Platforms for HITL",
    icon: FileText,
    items: [
      { title: "Annotation Platforms", desc: "Labelbox: Enterprise-grade annotation with active learning. Scale AI: Managed annotation workforce + platform. Prodigy: Developer-focused annotation tool (local). Snorkel: Programmatic labeling + human annotation. Use these to create structured feedback datasets from human corrections. Cost: $0.01-$1 per annotation depending on complexity." },
      { title: "Review Queue UIs", desc: "Build simple interfaces where humans review and approve agent outputs. Streamlit: Python-based, quick prototyping, free. Retool: Low-code, integrates with DBs/APIs, $50/user. Appsmith: Open-source alternative to Retool. Key features needed: action preview, approve/reject buttons, feedback text field, audit log display." },
      { title: "Workflow Orchestration", desc: "Manage approval workflows and escalations programmatically. Temporal: Durable workflows, handles failures, open source. Prefect: Python-native, good for data pipelines. AWS Step Functions: Managed, integrates with AWS. Features: timeout handling, retry logic, parallel approvals, state persistence." },
      { title: "Audit & Compliance Logging", desc: "Record every human decision for compliance and continuous improvement. Log: timestamp, reviewer ID, action, decision, reasoning. Store immutably—append-only logs or blockchain. Datadog, Splunk for searchable audit logs. Build dashboards: approval rates, time-to-decision, rejection reasons. Use for compliance audits and model improvement." },
      { title: "Building a Complete HITL System", desc: "Combine these components: Agent generates action → Gateway evaluates policy → If HITL required: action → approval queue → Reviewer sees action in UI → Reviewer approves/rejects with feedback → Action executes or returns to agent → All decisions logged → Corrections fed back for training. Start simple, add sophistication as needed." }
    ]
  }
];

export default function HITLWorkflows() {
  return (
    <PageLayout>
      <ContentPage
        badge="Production & Ops"
        title="Human-in-the-Loop (HITL) Workflows"
        description="Design and implement human oversight patterns for AI agents. Learn when and how to require human approval, handle exceptions, and build continuous improvement loops."
        gradientColors="from-blue-500 to-indigo-500"
      >
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-blue-500/20 bg-blue-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="pt-4">
                    <div className="flex flex-row items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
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

          <Card className="border-blue-500/20" data-testid="table-patterns">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Workflow className="w-5 h-5 text-blue-400" />
                HITL Design Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pattern</TableHead>
                    <TableHead>Trigger</TableHead>
                    <TableHead>Human Role</TableHead>
                    <TableHead>Example</TableHead>
                    <TableHead>Risk Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hitlPatterns.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-pattern-${idx}`}>
                      <TableCell className="font-medium">{row.pattern}</TableCell>
                      <TableCell>{row.trigger}</TableCell>
                      <TableCell>{row.human}</TableCell>
                      <TableCell className="text-muted-foreground">{row.example}</TableCell>
                      <TableCell>
                        <Badge className={row.risk === "High" ? "bg-red-500/20 text-red-300" : row.risk === "Medium" ? "bg-yellow-500/20 text-yellow-300" : "bg-green-500/20 text-green-300"}>
                          {row.risk}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="table-use-cases">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Scale className="w-5 h-5 text-blue-400" />
                HITL Use Cases by Domain
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Domain</TableHead>
                    <TableHead>Use Case</TableHead>
                    <TableHead>Risk</TableHead>
                    <TableHead>HITL Type</TableHead>
                    <TableHead>Automation Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {useCases.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-usecase-${idx}`}>
                      <TableCell className="font-medium">{row.domain}</TableCell>
                      <TableCell>{row.useCase}</TableCell>
                      <TableCell className="text-muted-foreground">{row.risk}</TableCell>
                      <TableCell><Badge variant="outline">{row.hitlType}</Badge></TableCell>
                      <TableCell>{row.automation}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="table-tools">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                Tools & Platforms for HITL
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Tools</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Pricing</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tools.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-tool-${idx}`}>
                      <TableCell className="font-medium">{row.category}</TableCell>
                      <TableCell>{row.tools}</TableCell>
                      <TableCell>{row.purpose}</TableCell>
                      <TableCell className="text-muted-foreground">{row.pricing}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {sections.map((section, sectionIdx) => {
            const Icon = section.icon;
            return (
              <Card key={sectionIdx} className="border-blue-500/20 bg-blue-500/5" data-testid={`card-section-${sectionIdx}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-xl leading-tight">{section.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {section.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-lg bg-background/50">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                        <div>
                          <span className="font-medium text-foreground">{item.title}:</span>{" "}
                          <span className="text-muted-foreground">{item.desc}</span>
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
