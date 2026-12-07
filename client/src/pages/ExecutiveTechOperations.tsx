import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import TLDRBox from "@/components/TLDRBox";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  Activity,
  Building2,
  DollarSign,
  Eye,
  GitBranch,
  LifeBuoy,
  ListChecks,
  PenTool,
  Repeat,
  Target,
} from "lucide-react";
import {
  Callout,
  ConceptGrid,
  Connects,
  QAList,
  RefTable,
  SectionHeading,
  SubHeading,
  SubSteps,
  TECH_ROUTES,
  THREE_READY_ANSWERS,
  TechPageIntro,
  TechSectionNav,
  useHashScroll,
  type Concept,
} from "@/components/exec-tech/TechKit";

/* ------------------------------------------------------------------ */
/* Step 9 Observability                                                */
/* ------------------------------------------------------------------ */

const SLX: string[][] = [
  ["SLI", "The measurement itself, such as p95 latency"],
  ["SLO", "Our internal target for that measurement"],
  ["SLA", "The contractual promise, usually looser than the SLO, with a penalty attached"],
  ["Logs", "What happened, as events. Good for forensics."],
  ["Metrics", "Numbers over time. Good for alerting and trends."],
  ["Traces", "One request's path across services. Good for finding the slow stage."],
];

const SIGNALS: string[][] = [
  ["1 Infrastructure", "CPU, memory, errors, saturation", "Worker memory above 85% for 10 minutes"],
  ["2 Pipeline", "Throughput, queue depth, retries, stage duration", "Queue age above 2 hours during the backlog"],
  ["3 AI calls", "Tokens, cost, latency, time to first token, 429s", "Cost per contract up 30% week over week"],
  ["4 Output quality", "Sampled accuracy, confidence distribution, override rate", "Reviewer override rate above 10% for one client"],
  ["5 Business", "Contracts processed, cycle time, value", "Weekly report to the client sponsor"],
];

const SEVERITY: string[][] = [
  ["Sev 1", "Down or data exposed. All hands.", "Any sign of cross-tenant data"],
  ["Sev 2", "Major function broken, no workaround", "Extraction stopped for all clients"],
  ["Sev 3", "Degraded, workaround exists", "One contract type failing, manual path available"],
  ["Sev 4", "Minor or cosmetic", "Dashboard label wrong"],
];

const LOGS: string[][] = [
  ["Purpose", "Debugging and performance", "Evidence of who did what"],
  ["Who reads", "Engineers", "Security, auditors, the client"],
  ["Content rule", "No sensitive data; redact", "Actions and identities, tamper-proof"],
  ["Retention", "Short, days to weeks", "Long, per contract and regulation"],
];

const STEP9_CONCEPTS: Concept[] = [
  {
    term: "SLI vs SLO vs SLA",
    what: "The SLI is the measurement, the SLO is our internal target, the SLA is the contractual promise.",
    why: "Set the SLA looser than the SLO so there is room before a penalty. The numbers come straight from step 2.",
    ask: "What are our SLOs, and how far are they from what we promised in the SLA?",
  },
  {
    term: "Output quality is a signal layer",
    what: "Sampled accuracy against the golden set, the confidence distribution, and the reviewer override rate.",
    why: "Infrastructure monitoring will say the system is healthy while the answers get quietly worse. This is the layer most teams skip.",
    answer: "The override rate is the cheapest early warning.",
  },
  {
    term: "Alert ownership and runbooks",
    what: "Every alert has a named owner and a runbook that says what to do when it fires.",
    why: "An alert nobody owns gets muted. Dashboards nobody owns are decoration.",
    ask: "For our top five alerts, who is the owner and where is the runbook?",
  },
  {
    term: "Audit logs, separate from operational logs",
    what: "Operational logs are for debugging and kept short. Audit logs are evidence of who did what, tamper-proof, kept per contract and regulation.",
    why: "They have different readers, content rules and retention. Mixing them puts sensitive data in debug logs and debugging noise in evidence.",
  },
  {
    term: "Log retention",
    what: "How long each log type is kept and what it may contain.",
    why: "Logs quietly accumulate sensitive data. A debug log storing full prompts with contract text, kept forever, is a breach waiting for a date.",
    ask: "Do any of our logs store full prompts or outputs, and when are they deleted?",
  },
];

/* ------------------------------------------------------------------ */
/* Step 10 Release                                                     */
/* ------------------------------------------------------------------ */

const ENVS: string[][] = [
  ["Local", "Developer machine, fast iteration"],
  ["Dev", "Shared integration of in-progress work"],
  ["Test / QA", "Formal testing against acceptance criteria"],
  ["Staging / UAT", "Mirrors production; client sign-off happens here"],
  ["Production", "Live. Explicit promotion, never automatic for client-facing work."],
  ["DR", "Standby, and only real if you test the failover"],
];

const RELEASE: string[][] = [
  ["Big bang", "Everyone at once. Simple and risky."],
  ["Rolling", "Instance by instance. No extra infrastructure, slower rollback."],
  ["Blue-green", "Two environments, switch traffic. Instant rollback, double cost briefly."],
  ["Canary", "Small percentage first, watch, then widen. Best risk control; suits AI changes."],
  ["Feature flag", "Ship the code dark, enable per tenant. Decouples deploy from release."],
];

const PIPELINE: string[][] = [
  ["Commit", "Pull request with review", "No approving reviewer"],
  ["Build and unit test", "Compile, package, run unit tests", "Any test fails"],
  ["Security scans", "Static analysis, dependency scan, secrets scan", "Critical finding or a committed secret"],
  ["Deploy to dev", "Infrastructure as code applies the environment", "Drift or failed apply"],
  ["Integration tests", "Components together, with real services", "A contract or integration test fails"],
  ["Evaluation gate", "Golden set run against the change", "Accuracy below the frozen baseline"],
  ["Staging", "Production-like, client UAT", "Business does not accept"],
  ["Production", "Canary or blue-green with explicit approval", "Error rate or quality drops during canary"],
];

const ROLLBACK: string[][] = [
  ["Rollback plan", "Written before release: what triggers it, who decides, how long it takes"],
  ["Expand and contract", "Add the new column first, migrate, switch readers, then remove the old one. Every step is reversible."],
  ["Backward-compatible APIs", "New fields optional, old ones kept until consumers move; version when that is impossible"],
  ["Feature flags as a kill switch", "Turn a feature off per tenant without a deploy"],
];

const STEP10_CONCEPTS: Concept[] = [
  {
    term: "Evaluation gate in the pipeline",
    what: "The golden set runs automatically on every change and blocks the release if accuracy falls below the frozen baseline.",
    why: "Without it the build is green, the system appears to work, and quality degrades with nobody noticing.",
    answer: "An engineer improves the rate prompt. Accuracy rises on facility contracts but drops 2 points on professional ones. The gate blocks it, instead of wrong payments surfacing a month later.",
  },
  {
    term: "Prompts versioned as code",
    what: "Prompts live in the repository, go through pull requests, and are tested like code. Model versions are pinned per step.",
    why: "An unversioned prompt edited in a console is an untested production change with no rollback.",
    answer: "A prompt change goes exactly like code: pull request, evaluation against the frozen baseline, staging, then a canary on one tenant before everyone.",
  },
  {
    term: "No production data below production",
    what: "Lower environments use synthetic or de-identified data.",
    why: "Otherwise you have quietly extended your compliance boundary to every developer laptop.",
    ask: "Is there any copy of production data in dev or test today?",
  },
  {
    term: "Database rollback",
    what: "Code rolls back in seconds; data schemas do not unless you design for it (expand and contract).",
    why: "A rollback plan that ignores the database is not a rollback plan.",
  },
];

const TESTING: string[][] = [
  ["Unit", "One function behaves correctly in isolation"],
  ["Integration", "Components work together, including the database"],
  ["Contract", "Our API still matches what consumers expect"],
  ["End to end", "A full user journey works"],
  ["Regression", "What used to work still works"],
  ["Load and stress", "Behavior at peak and past it"],
  ["Security / pen test", "It resists an attacker, not just a user"],
  ["UAT", "The business accepts it. The commercial gate."],
  ["Evaluation set", "AI-specific. Real cases with known answers, run before and after every change."],
];

const PRACTICES: string[][] = [
  ["Infrastructure as code", "Terraform or CDK define environments; no manual console changes"],
  ["Trunk-based development", "Small changes merged often behind feature flags; fewer painful merges"],
  ["Configuration over code", "New contract types added by configuration, tested by the same gate"],
];

const STEP9_SUBSTEPS = [
  { n: "9.1", title: "Define healthy", text: "Turn the step 2 numbers into SLIs and SLOs, and the contractual ones into SLAs." },
  { n: "9.2", title: "Instrument logs, metrics and traces", text: "Logs for forensics, metrics for alerting, traces to find the slow stage." },
  { n: "9.3", title: "Watch every layer", text: "Infrastructure, pipeline, AI calls, output quality and business. The quality layer is the one most teams skip." },
  { n: "9.4", title: "Alert with owners and runbooks", text: "An alert nobody owns gets muted." },
  { n: "9.5", title: "Respond to incidents", text: "Severity sets who is woken, how fast, and how often the client hears from you." },
  { n: "9.6", title: "Keep audit logs separate", text: "Security evidence and debugging data have different owners and retention." },
];

const STEP10_SUBSTEPS = [
  { n: "10.1", title: "Define environments and the data rule", text: "Each has a purpose; no production data below production." },
  { n: "10.2", title: "Automate the pipeline", text: "Every stage can block, including security scans and the evaluation gate." },
  { n: "10.3", title: "Layer the tests", text: "Fast unit tests at the bottom, few slow end-to-end tests at the top, the golden set for AI." },
  { n: "10.4", title: "Choose the release strategy", text: "Canary for AI changes, blue-green when you need instant rollback." },
  { n: "10.5", title: "Treat AI artifacts as code", text: "Prompts versioned, models pinned, configuration tested." },
  { n: "10.6", title: "Plan the rollback, including the database", text: "Code rolls back in seconds; data schemas do not unless you design for it." },
];

const STEP11_SUBSTEPS = [
  { n: "11.1", title: "List the failure modes", text: "Per component: what fails, how you detect it, what the impact is. Model throttling, bad input, region outage, accidental deletion." },
  { n: "11.2", title: "Pick the tier from RTO and RPO", text: "The contract numbers from step 2 decide how much to spend." },
  { n: "11.3", title: "Apply patterns to each failure", text: "Timeouts and backoff for throttling, dead-letter queues for bad input, idempotency so retries are safe." },
  { n: "11.4", title: "Choose the DR strategy", text: "Backup and restore suits most back-office work; active-active only when minutes of downtime cost real money." },
  { n: "11.5", title: "Test it", text: "An untested recovery plan is a guess." },
];

const STEP12_SUBSTEPS = [
  { n: "12.1", title: "Define the unit of value", text: "Cost per contract processed, not cost per API call." },
  { n: "12.2", title: "Build cost per unit from the lines", text: "Include people time; it is usually the biggest line." },
  { n: "12.3", title: "Pull the levers, largest line first", text: "Usually review time, then inference." },
  { n: "12.4", title: "Choose pricing commitments", text: "On-demand while volume is unknown, commitments once the baseline is steady." },
  { n: "12.5", title: "Govern with FinOps", text: "Tags, anomaly alerts, showback." },
  { n: "12.6", title: "Look at total cost of ownership", text: "Build cost is a fraction of what a system costs over three years." },
];

/* ------------------------------------------------------------------ */
/* Step 11 Resilience                                                  */
/* ------------------------------------------------------------------ */

const RES_TERMS: string[][] = [
  ["Vertical scaling", "A bigger machine. Simple, has a ceiling."],
  ["Horizontal scaling", "More machines. Needs stateless services to work."],
  ["Stateless vs stateful", "Stateless keeps no session on the instance, so any instance can serve any request. This is what makes horizontal scaling possible."],
  ["RTO", "How long until we are back. A time target."],
  ["RPO", "How much data we can afford to lose. A data target."],
  ["High availability", "Surviving a component failure with no downtime. A design property."],
  ["Disaster recovery", "Coming back after losing a region or a dataset. A plan, and it must be tested."],
  ["Active-active", "Both regions serving. Expensive, no failover delay."],
  ["Active-passive", "Standby takes over. Cheaper, has a failover gap."],
];

const PATTERNS: string[][] = [
  ["Timeout", "Stop waiting after a set time", "Model call abandoned after 120 seconds, then retried"],
  ["Retry with backoff and jitter", "Retry with growing, randomized waits", "On a 429 from the model, wait 2, 4, 8 seconds, randomized so workers do not retry in sync"],
  ["Circuit breaker", "Stop calling something that is failing", "After repeated failures, pause calls to the model for a minute"],
  ["Bulkhead", "Isolate resources so one failure does not sink all", "Each large client has its own worker pool"],
  ["Dead-letter queue", "Park messages that keep failing", "A corrupt PDF goes aside for a human, the rest keep flowing"],
  ["Idempotency", "Safe to repeat", "Reprocessing a contract overwrites, never duplicates"],
  ["Graceful degradation", "Reduced service instead of none", "If the model is down, search still works on already extracted data"],
  ["Fallback", "A second path", "Secondary model region or model when the primary throttles"],
];

const DR: string[][] = [
  ["Backup and restore", "Restore from backups into a new environment", "Hours", "Lowest"],
  ["Pilot light", "Core data replicated, minimal services ready to start", "Tens of minutes", "Low"],
  ["Warm standby", "A scaled-down full copy running", "Minutes", "Medium"],
  ["Multi-site active-active", "Both regions serving live traffic", "Near zero", "Highest"],
];

const RES_TESTS: string[][] = [
  ["Restore drill", "Backups actually restore, and how long it really takes against the RTO"],
  ["Failover test", "Standby takes over; measure the gap"],
  ["Game day", "The team handles a staged incident using only the runbook"],
  ["Chaos testing", "Deliberately kill components in staging to confirm patterns work"],
];

const STEP11_CONCEPTS: Concept[] = [
  {
    term: "Model throttling is the first failure",
    what: "Under load, the model provider returns 429s long before your own infrastructure struggles.",
    why: "Design for it: queue, back off with jitter, circuit-break, and catch up. The client sees a slower day, not an incident.",
    answer: "The provider throttles for an hour during the backlog. Jobs wait in the queue, retries back off, nothing is lost. That is why this workload does not need active-active.",
  },
  {
    term: "Retries require idempotency",
    what: "Every operation that can be retried must be safe to run twice.",
    why: "The retry that saves you also creates duplicate records and double payments if the operation is not idempotent.",
    ask: "If this step runs twice for the same contract, what happens?",
  },
  {
    term: "RTO and RPO choose the DR strategy",
    what: "Agree recovery time and data-loss targets in the contract, then pick the cheapest strategy that meets them.",
    why: "Backup and restore suits most back-office work. Active-active is only for when minutes of downtime cost real money. Multi-AZ is cheap; multi-region roughly doubles cost and complexity.",
  },
  {
    term: "Recovery testing",
    what: "Restore drills, failover tests and game days, with the actual recovery time recorded.",
    why: "A backup you have never restored is a hope, not a plan.",
    ask: "When did we last restore from backup, and how long did it actually take against the RTO?",
  },
];

/* ------------------------------------------------------------------ */
/* Step 12 Cost                                                        */
/* ------------------------------------------------------------------ */

const COST_LINES: string[][] = [
  ["AI inference", "Tokens in and out, model size", "Right-size model per step, route easy work to small models, cache repeated prompts, batch mode for non-urgent work"],
  ["OCR", "Pages processed", "Do not re-OCR unchanged files; hash and skip"],
  ["Compute", "Hours running, size", "Scale to zero when idle, savings plans for steady base load, spot for interruptible batch"],
  ["Storage", "Volume and tier", "Lifecycle rules move old files to archive tiers"],
  ["Data transfer", "Data leaving the cloud or crossing regions", "Keep processing in-region, private endpoints"],
  ["Licenses and tools", "Seats and platforms", "Consolidate, review quarterly"],
  ["People", "Review time, support, on-call", "Usually the largest line. Accuracy improvements shrink it."],
];

const PRICING: string[][] = [
  ["On-demand", "Pay as you go, no commitment", "Unpredictable or new workloads"],
  ["Savings plans / reserved", "Commit to usage for a discount", "Steady baseline you are sure of"],
  ["Spot", "Spare capacity, deep discount, can be reclaimed", "Interruptible batch jobs"],
  ["Batch inference", "Submit model jobs to run later at a discount", "Backlogs where nobody is waiting"],
  ["Provisioned throughput", "Reserved model capacity", "High, steady volume that hits rate limits"],
];

const FINOPS: string[][] = [
  ["Tagging", "Every resource tagged by client, product, environment"],
  ["Budgets and anomaly alerts", "Told within a day when spend jumps"],
  ["Showback / chargeback", "Each product or client sees its own cost"],
  ["Unit economics", "Cost per contract, per page, per user, tracked over time"],
];

const TCO: string[][] = [
  ["Build", "Design, engineering, testing", "Data remediation and client review time"],
  ["Run", "Cloud, models, licenses", "Peak volume and retries"],
  ["Operate", "Support, on-call, monitoring", "Second operator and runbook upkeep"],
  ["Change", "Enhancements, model upgrades", "Re-evaluation every time a model version retires"],
  ["Exit", "Data export and deletion", "Contractual obligations at termination"],
];

const STEP12_CONCEPTS: Concept[] = [
  {
    term: "Cost per outcome, built from lines",
    what: "Cost per contract = OCR pages times page price, plus tokens times token price, plus review minutes times reviewer rate.",
    why: "In almost every version of this math, review minutes dominate. The biggest lever is not a cheaper model, it is higher accuracy so fewer items need a person.",
    answer: "That reframes the cost conversation from cloud bills to quality.",
  },
  {
    term: "On-demand vs provisioned vs batch",
    what: "On-demand while volume is unknown. Provisioned throughput for high, steady volume that hits rate limits. Batch inference at a discount for backlogs nobody is waiting on.",
    why: "The same workload can cost very different amounts depending on the commitment chosen. Commit once the baseline is steady.",
  },
  {
    term: "FinOps tagging and anomaly alerts",
    what: "Every resource tagged by client, product and environment; budgets and anomaly alerts; showback per product or client.",
    why: "Without tags, cost cannot be attributed, so unit economics are guesses. Without alerts, you read about overspend on the month-end bill.",
    ask: "Can we see cost per contract by client this week, not last month?",
  },
  {
    term: "Three-year TCO",
    what: "Build, run, operate, change and exit, over three years.",
    why: "Build cost is a fraction of what a system costs over three years. The forgotten lines are data remediation, peak and retries, the second operator, re-evaluation at every model retirement, and exit obligations.",
  },
  {
    term: "Never price fixed fee on per-call cost",
    what: "Fixed-fee pricing based on average per-call model cost.",
    why: "Peak volume, retries and review time are where the margin disappears.",
    answer: "Price on cost per outcome with review time included, sized for peak, with the volume and accuracy assumptions written into the statement of work.",
  },
];

/* ------------------------------------------------------------------ */
/* Operating model                                                     */
/* ------------------------------------------------------------------ */

const PORTFOLIO: string[][] = [
  ["Margin improvement in delivery", "AI inside work the firm already sells", "Highest resistance, because it changes how consultants deliver. Needs the most communication and senior air cover."],
  ["Accelerators", "Reusable engines for a recurring business need", "Agree the concept before building. The challenge is discoverability and reuse, not resistance."],
  ["Internal operations", "The same engines pointed at the firm's own overhead", "Lowest client risk, fastest adoption, often self-funding. Surface these first to build credibility."],
  ["Client advisory", "Helping clients build their own AI capability", "Episodic, needs pipeline discipline; codify each engagement into a reusable playbook."],
  ["Partner rather than build", "Where a vendor already owns the category", "The least mature discipline in most firms, because the skill is choosing not to build."],
];

const LIFECYCLE: string[][] = [
  ["1 Idea and input", "The business surfaces the problem and the priority. The idea gets classified. Nothing is built from an AI team hunch."],
  ["2 Development", "Short sprints with the business consulted throughout, not briefed at the end."],
  ["3 Testing", "Business subject matter experts validate against real cases, not synthetic ones. They define what correct looks like."],
  ["4 Adoption", "It becomes the default way of working for that team, not an option sitting next to the old way."],
  ["5 Value capture", "Hours, margin and quality measured against the baseline taken at the start."],
];

const FRAME_FIT: string[][] = [
  ["Portfolio classification", "What kind of thing you are building, and how hard adoption will be", "You under-communicate to the group that resists most"],
  ["Delivery lifecycle", "One path every solution travels", "Every project invents its own process"],
  ["Ownership", "A name on each phase", "Nobody makes the call; adoption becomes everybody's job and therefore nobody's"],
  ["Change adoption", "Moves it from tested to used", "Good engines sit unused"],
  ["Value realization", "Proves it was worth doing", "Savings are always disputed"],
  ["Rate card", "Makes the value commercial", "Savings never reach pricing or margin"],
  ["Reuse", "Makes the next one cheaper", "A projects business instead of a products business"],
  ["Operating model rules", "Standing rules with named owners", "Every gate is renegotiated per project"],
];

const OPMODEL_CONCEPTS: Concept[] = [
  {
    term: "One product team, not an internal vendor",
    what: "The business and the AI team sit in the same room and iterate every sprint, instead of the AI team taking orders.",
    why: "Most AI programs fail on adoption, not technology. The internal-vendor model produces engines nobody asked to change their work for.",
  },
  {
    term: "The business owns adoption",
    what: "The AI team facilitates adoption; the business is accountable for it. One accountable owner per phase, plus a dedicated adoption role across the lifecycle.",
    why: "If the AI team owns adoption, it does not happen: it has no authority over how another team delivers. The dedicated adoption role is the single biggest structural fix. The reverse holds for development: it is the AI team's, with the business consulted, not co-responsible for a build it is not resourced to run.",
    ask: "For this engine, who in the business is accountable for adoption, by name?",
    fresh: "updated",
  },
  {
    term: "Change adoption, senior-led and weighted",
    what: "Communication at two levels (project: what changes tomorrow; enterprise: why it is happening), led by Managing Directors and practice leaders. Messages differ by department and by seniority; one message does not serve everyone.",
    why: "An AI team announcing a change to somebody else's delivery process gets ignored, and should be. Effort goes to the hardest bucket, margin improvement in delivery, not evenly.",
    fresh: "updated",
  },
  {
    term: "Value realization in four steps",
    what: "Baseline historical effort before building; map resources per step; test accuracy on real cases; confirm with the business where humans stay in the loop.",
    why: "The baseline is the step everyone skips and the only reason savings get argued about later. A saving that costs quality is not a saving.",
  },
  {
    term: "Engines in the rate card",
    what: "Engines are priced into the rate card, grounded in a before-and-after on time and accuracy, owned jointly by solution leaders, finance and the AI team.",
    why: "It is the commercial mechanism that makes adoption stick: the saving shows up in how work is priced and staffed.",
    ask: "Which engines are in the rate card today, and who signed the before-and-after behind each?",
  },
  {
    term: "Reuse economics",
    what: "An engine built for one problem is pointed at the next with configuration, not a rebuild. A policy configuration pipeline becomes a benefits engine; a document extraction agent works across document types.",
    why: "The second deployment costs a fraction of the first. That is the difference between a products business and a projects business.",
  },
  {
    term: "Standing rules with named owners",
    what: "Intake, prioritization and sign-off gates; who is consulted, when and in what format; sprint cadence and demos; quality standard and signer; how work enters the rate card.",
    why: "Rules with a named owner run; general expectations do not.",
    answer: "Name the gaps rather than hide them: dedicated subject matter experts instead of borrowed ones, and response-time service levels between the business and the AI team.",
  },
];

/* ------------------------------------------------------------------ */
/* Areas people miss                                                   */
/* ------------------------------------------------------------------ */

const MISSED: string[][] = [
  ["Schema drift", "The client changes a field and tells nobody. A new rate exhibit layout silently drops a column.", "Contract tests on inbound data that fail loudly"],
  ["Data quality ownership", "Remediation is real work. 8% of scans unreadable: who rescans?", "Treat remediation as a scope question in the statement of work"],
  ["Log retention", "Logs quietly accumulate sensitive data. A debug log storing full prompts with contract text, kept forever.", "Redact operational logs; set retention per log type"],
  ["Credential expiry", "Found through a support ticket. The client's SSO certificate expires on a Monday morning.", "Monitor expiry dates like any other metric"],
  ["The second operator", "If only the builder can run it, it is not finished.", "Test: could someone else handle a Sev 2 tonight with the runbook alone?"],
  ["Decision rationale", "The diagram says what; only the rationale says whether it still applies.", "Decision records with rejected options"],
  ["Exit and portability", "What happens to data at termination.", "Export in an open format and a deletion certificate, agreed in the contract"],
  ["Who carries the pager", "Support model before go-live.", "Sev 1 response in 1 hour, agreed and staffed, not promised and hoped for"],
  ["Peak, not average", "Design for the spike. Renewal season sends a year of amendments in six weeks.", "Size capacity and quota for the peak week"],
  ["Model deprecation", "Providers retire model versions. A pinned model reaches end of life.", "The golden set is what lets you switch safely"],
];

/* ------------------------------------------------------------------ */
/* Whiteboard and angles                                               */
/* ------------------------------------------------------------------ */

const WHITEBOARD: { title: string; text: string }[] = [
  { title: "Clarify the decision and users", text: "Two or three questions, not ten." },
  { title: "State the numbers", text: "Volume, latency, accuracy, availability. Say your assumptions out loud." },
  { title: "Draw the boundaries before the boxes", text: "Trust lines first; they decide where components may sit." },
  { title: "High-level flow", text: "Five or six boxes, left to right." },
  { title: "Go deep on one part", text: "Ideally the hardest one, and say why it is hardest." },
  { title: "Name the bottleneck and the failure mode", text: "Then the trade-offs you made and what you rejected." },
];

const ANGLES: { angle: string; testing: string; question: string; answer: string; steps: string }[] = [
  {
    angle: "CIO",
    testing: "Risk, ownership, operating cost",
    question: "Who runs this at 2 a.m. and what does it cost a year?",
    answer: "A named on-call rotation with severities and runbooks a second operator can follow, Sev 1 response agreed and staffed before go-live. Cost is modeled per contract including review time, with a three-year TCO covering run, operate, change and exit.",
    steps: "Steps 9, 11, 12",
  },
  {
    angle: "Security",
    testing: "Boundaries and controls",
    question: "Show me where PHI goes.",
    answer: "I start from the data flow diagram with trust boundaries. Contracts are confidential, sample claims are PHI and are de-identified before they leave the client. I name every place data lands, including model invocation logs; everything is private-network only and the provider does not train on inputs.",
    steps: "Steps 3, 8",
  },
  {
    angle: "Scale",
    testing: "Bottlenecks",
    question: "What breaks at 10 times the volume?",
    answer: "Concurrency against model rate limits, before compute or money. Fixed costs spread; variable costs scale linearly unless routing and caching change. The levers are batch inference, provisioned throughput, routing easy work to small models, and quota planned for the peak.",
    steps: "Steps 2, 5, 6",
  },
  {
    angle: "Failure",
    testing: "Calm under bad news",
    question: "The model is down during the backlog. Now what?",
    answer: "Work waits in the queue, retries back off with jitter, a circuit breaker pauses calls, and nothing is lost because processing is idempotent. When capacity returns the pipeline catches up. For time-critical paths, a fallback region or model already tested against the golden set.",
    steps: "Step 11",
  },
  {
    angle: "Change",
    testing: "Safe evolution",
    question: "How do you ship a prompt change without breaking accuracy?",
    answer: "Exactly like code: pull request, golden set against the frozen baseline in the pipeline, staging, then a canary on one tenant before everyone. If accuracy drops on any segment, the gate blocks it.",
    steps: "Steps 6, 10",
  },
  {
    angle: "Integration",
    testing: "Enterprise realism",
    question: "Their claims system has no API.",
    answer: "We do not write into it. We deliver a configuration file in their format to a staging location; their team reconciles, approves and loads. Every row carries the contract citation so a disputed rate traces in seconds.",
    steps: "Step 7",
  },
  {
    angle: "Commercial",
    testing: "Consulting economics",
    question: "How do you price this fixed fee without losing money?",
    answer: "Non-functional requirements as numbers at scoping, cost per outcome including human review time, sized for peak and retries, with volume and accuracy assumptions written into the contract. Never on average per-call model cost.",
    steps: "Steps 2, 12",
  },
  {
    angle: "Leadership",
    testing: "Scale beyond you",
    question: "Who else on your team could defend this design?",
    answer: "Anyone with the artifact: decision records with rejected options, the NFR matrix, the threat model, runbooks and the cost model. If it only works with me in the room, it is not finished.",
    steps: "Step 13",
  },
];

export default function ExecutiveTechOperations() {
  useHashScroll();
  return (
    <PageLayout>
      <ContentPage
        badge="Executive Tech"
        title="Operations and Cost"
        description="Steps 9 to 12, the operating model frame, the areas people miss, and a drill for the eight angles a CIO, security lead or partner will come at you from."
        breadcrumbs={[{ label: "Executive", href: "/executive" }, { label: "Tech", href: TECH_ROUTES.hub }, { label: "Operations" }]}
        gradientColors="from-purple-500 to-indigo-500"
      >
        <div className="not-prose space-y-10">
          <TechPageIntro
            backHref={TECH_ROUTES.hub}
            backLabel="Back to Tech hub"
            steps="Steps 9 to 12, frame, drill"
            jumpLinks={[
              { id: "step-9", label: "9 Observability" },
              { id: "step-10", label: "10 Release" },
              { id: "step-11", label: "11 Resilience" },
              { id: "step-12", label: "12 Cost" },
              { id: "operating-model", label: "Operating model" },
              { id: "missed", label: "Areas people miss" },
              { id: "whiteboard", label: "Whiteboard method" },
              { id: "angles", label: "Angles drill" },
            ]}
          />

          <TLDRBox
            points={[
              "Watch five layers. Output quality is the one most teams skip, and the reviewer override rate is the cheapest early warning.",
              "Every change, including a prompt or model version, passes an evaluation gate against a frozen baseline before it ships.",
              "Queue-driven and idempotent means an outage pauses work instead of losing it. Retries without idempotency create double payments.",
              "Measure cost per outcome, including human review time. Never price fixed fee on per-call cost.",
              "The business owns adoption; the AI team facilitates. Engines go into the rate card on a signed before-and-after.",
            ]}
          />

          {/* ============ Step 9 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-9"
              stepLabel="Step 9"
              icon={Eye}
              title="Observability"
              description="How we know it works, and know before the client does."
              core="An AI system can be healthy on every infrastructure dashboard while giving wrong answers. Degradation should be something you raise, not something the client finds."
            />
            <SubSteps items={STEP9_SUBSTEPS} fresh="new" />
            <Connects>
              SLOs come from step 2, the quality signals reuse the evaluation set from step 6, alert thresholds trigger the resilience
              patterns of step 11, and cost per call feeds step 12.
            </Connects>
            <ConceptGrid items={STEP9_CONCEPTS} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Service levels and telemetry" headers={["Term", "Means"]} rows={SLX} />
              <RefTable title="Operational logs vs audit logs" headers={["", "Operational logs", "Audit logs"]} rows={LOGS} />
            </div>
            <RefTable title="The five signal layers" headers={["Layer", "Watch", "Running example alert"]} rows={SIGNALS} />
            <RefTable
              title="Incident severity"
              headers={["Severity", "Means", "Example"]}
              rows={SEVERITY}
              note="Behind each: a runbook, an on-call rotation, a status update cadence, and a blameless postmortem that produces a fix, not a culprit."
            />
            <Callout kind="example">
              <p>
                Infrastructure is green and pipeline throughput is normal, but the reviewer override rate for one client jumps from 3% to
                14%. Cause: the client started sending a new amendment template. Without the quality layer nothing would have alerted, and
                the client would have found it in their payments.
              </p>
            </Callout>
            <QAList
              fresh="new"
              items={[
                { q: "What tools?", a: "Cloud-native metrics and tracing for infrastructure and pipeline, and an LLM tracing tool such as Langfuse for prompts, tokens and outputs. The tool matters less than having all three layers." },
              ]}
            />
            <Callout kind="trap">
              <p>Dashboards nobody owns. Every alert needs a named owner and a runbook, or it becomes noise people mute.</p>
            </Callout>
          </section>

          {/* ============ Step 10 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-10"
              stepLabel="Step 10"
              icon={GitBranch}
              title="Release and environments"
              description="How change gets to production safely. The goal is that change is boring."
              core="Every change, whether code, infrastructure, prompt or model version, travels the same automated path and proves it did not make things worse before it reaches a client."
            />
            <SubSteps items={STEP10_SUBSTEPS} fresh="new" />
            <Connects>
              The evaluation gate (10.2) is the step 6 golden set, canary health (10.4) is read from step 9 signals, infrastructure as
              code makes the step 11 restore repeatable, and the test layers prove the step 2 numbers.
            </Connects>
            <ConceptGrid items={STEP10_CONCEPTS} />
            <RefTable title="A delivery pipeline, stage by stage" headers={["Stage", "What happens", "Blocks the release if"]} rows={PIPELINE} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Environments" headers={["Environment", "Purpose"]} rows={ENVS} />
              <RefTable title="Release strategies" headers={["Strategy", "How it works"]} rows={RELEASE} />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Testing" headers={["Type", "Proves"]} rows={TESTING} fresh="new" />
              <RefTable title="Practices worth naming" headers={["Practice", "Means"]} rows={PRACTICES} fresh="new" />
            </div>
            <RefTable title="Rollback and schema changes" headers={["Practice", "Means"]} rows={ROLLBACK} />
            <QAList
              fresh="new"
              items={[
                { q: "Blue-green or canary?", a: "Canary when you need to see real behavior on a slice of traffic, which suits AI changes. Blue-green when you need instant full rollback, such as an infrastructure change." },
                { q: "How do you release a prompt change?", a: "Exactly like code: pull request, evaluation run against the frozen baseline, staging, then a canary on one tenant before everyone." },
              ]}
            />
            <Callout kind="trap">
              <p>No evaluation gate. The build is green, the system appears to work, and quality degrades with nobody noticing.</p>
            </Callout>
          </section>

          {/* ============ Step 11 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-11"
              stepLabel="Step 11"
              icon={LifeBuoy}
              title="Resilience"
              description="What happens when parts fail."
              core="Be honest about the tier. Queue-driven and idempotent means an outage pauses work instead of losing it, which suits most back-office workloads and avoids paying for multi-region. Agree recovery objectives in the contract and test the restore."
            />
            <SubSteps items={STEP11_SUBSTEPS} fresh="new" />
            <Connects>
              RTO and RPO come from step 2, queues from step 5 do most of the work, alerts from step 9 trigger the response, and
              infrastructure as code from step 10 is what makes a rebuild fast.
            </Connects>
            <ConceptGrid items={STEP11_CONCEPTS} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Scaling and recovery vocabulary" headers={["Term", "Means"]} rows={RES_TERMS} fresh="updated" note="Do not confuse HA with DR. HA is a design property; DR is a tested plan." />
              <RefTable title="Proving resilience" headers={["Test", "What it proves"]} rows={RES_TESTS} />
            </div>
            <RefTable title="Resilience patterns" headers={["Pattern", "What it does", "Running example"]} rows={PATTERNS} />
            <RefTable title="Disaster recovery strategies" headers={["Strategy", "How", "Recovery time", "Cost"]} rows={DR} />
            <Callout kind="trap">
              <p>Retries without idempotency. The retry that saves you also creates duplicate records and double payments.</p>
            </Callout>
          </section>

          {/* ============ Step 12 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-12"
              stepLabel="Step 12"
              icon={DollarSign}
              title="Cost model"
              description="What it costs per outcome, and the levers."
              core="Cost is an architecture property, not a finance afterthought. Define the unit the client values, build cost per unit from the lines, attack the largest line first, then pick commitments and guardrails so the number stays where you modeled it."
            />
            <SubSteps items={STEP12_SUBSTEPS} fresh="new" />
            <Connects>
              Volume from step 2 drives every line, model choice from step 6 drives inference, caching from step 5 and batch mode cut
              it, and the baseline from step 1 is what cost per contract is compared against to prove the value.
            </Connects>
            <ConceptGrid items={STEP12_CONCEPTS} />
            <RefTable title="Where the money goes" headers={["Cost line", "Driver", "Lever"]} rows={COST_LINES} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Pricing models" headers={["Model", "Means", "Fits"]} rows={PRICING} />
              <RefTable title="FinOps practices" headers={["Practice", "Means"]} rows={FINOPS} />
            </div>
            <RefTable title="Three-year total cost of ownership" headers={["Line", "Includes", "Often forgotten"]} rows={TCO} />
            <QAList
              items={[
                { q: "How would you cut the cost by 40%?", a: "Measure cost per outcome first, then go after the largest line: usually human review, then inference. Route by difficulty, cache, batch the backlog, and push accuracy up to reduce review." },
                { q: "What are your unit economics at 10 times the volume?", a: "Fixed costs spread, variable costs scale linearly unless you change routing and caching, and rate limits become the constraint before money does." },
              ]}
            />
            <Callout kind="trap">
              <p>Pricing a fixed-fee deal on per-call cost. Peak volume, retries and review time are where the margin disappears.</p>
            </Callout>
          </section>

          {/* ============ Operating model ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="operating-model"
              icon={Building2}
              title="The operating model frame"
              description="Most AI programs fail on adoption, not technology. Each element answers a different question: what do we build, how, who owns it, how do people start using it, and how do we prove it was worth it."
              core="The shift to lead with: from the AI team as an internal vendor to one product team, where the business and the AI team sit in the same room and iterate every sprint."
            />
            <ConceptGrid items={OPMODEL_CONCEPTS} />
            <SubHeading>Portfolio types: what kind of idea is this?</SubHeading>
            <RefTable
              headers={["Type", "What it is", "Adoption path"]}
              rows={PORTFOLIO}
              note="The order is deliberate: from highest value and highest resistance down to least mature. Knowing which bucket you are in tells you who has to lead the change."
            />
            <SubHeading>Delivery lifecycle: five phases</SubHeading>
            <RefTable
              headers={["Phase", "What happens"]}
              rows={LIFECYCLE}
              note="Adoption is designed in from phase one, not bolted on at the end. Phase four fails whenever phases one and three were done to people rather than with them."
            />
            <SubHeading>How they fit together, and what you lose without each</SubHeading>
            <RefTable headers={["Element", "What it gives you", "Pull it out and"]} rows={FRAME_FIT} />
          </section>

          {/* ============ Areas people miss ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="missed"
              icon={ListChecks}
              title="Areas people miss"
              description="None of these show up in a demo. All of them show up in the first six months."
            />
            <RefTable headers={["Area", "What happens", "What to have in place"]} rows={MISSED} />
          </section>

          {/* ============ Whiteboard ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="whiteboard"
              icon={PenTool}
              title="The whiteboard method"
              description="When someone says 'design X on the whiteboard', run the same six moves every time."
            />
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {WHITEBOARD.map((w, i) => (
                <Card key={w.title} className="border-border/60">
                  <CardContent className="pt-5 flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shrink-0">
                      <span className="text-white font-bold text-sm">{i + 1}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{w.title}</p>
                      <p className="text-sm text-muted-foreground">{w.text}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* ============ Angles drill ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="angles"
              icon={Target}
              title="Drill: same system, eight angles"
              description="Expect the questioner to switch angles mid-answer to see if you can follow. Read the question, answer out loud, then compare with the strong answer."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {ANGLES.map((a) => (
                <Card key={a.angle} className="border-purple-500/20" data-testid={`angle-${a.angle.toLowerCase()}`}>
                  <CardContent className="pt-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-purple-600 text-white hover:bg-purple-600">{a.angle}</Badge>
                      <span className="text-xs text-muted-foreground">Testing: {a.testing}</span>
                      <Badge variant="outline" className="ml-auto text-xs">
                        {a.steps}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground">"{a.question}"</p>
                    <details className="group rounded-md border border-emerald-500/20 bg-emerald-500/10 p-2.5">
                      <summary className="cursor-pointer text-sm font-medium text-emerald-300">Show the strong answer</summary>
                      <p className="text-sm text-muted-foreground mt-2">{a.answer}</p>
                    </details>
                  </CardContent>
                </Card>
              ))}
            </div>
            <QAList items={THREE_READY_ANSWERS} title="And the three answers to have ready" />
          </section>

          <Callout kind="line" title="Related">
            <p>
              The step-by-step design (steps 1 to 7 and 13) is on the{" "}
              <Link href={TECH_ROUTES.architecture} className="text-purple-300 underline">
                Architecture page
              </Link>
              ; boundaries, identity and agents are on{" "}
              <Link href={TECH_ROUTES.security} className="text-purple-300 underline">
                Security and identity
              </Link>
              .
            </p>
          </Callout>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Activity className="w-4 h-4" />
            <Repeat className="w-4 h-4" />
            Numbers on this page are illustrative and come from the running example, chosen to show the reasoning.
          </div>

          <TechSectionNav current={TECH_ROUTES.operations} />
        </div>
      </ContentPage>
    </PageLayout>
  );
}
