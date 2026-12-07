/**
 * AI Playbook for Health Plans (/executive/ai-playbook-health-plans).
 *
 * Sources: docs/investigations/industry-update-2026-12.md (section 5),
 * docs/investigations/cloud-services-2026-12.md (section 4), and primary
 * regulator pages checked on 2026-12-06 (CMS fact sheets, Texas Legislature,
 * Arizona Legislature, California Senate, ASTP/ONC). Items not confirmed on a
 * primary source are marked "to confirm" on the page.
 */
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import TLDRBox from "@/components/TLDRBox";
import type { ReactNode } from "react";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import {
  Briefcase,
  CalendarClock,
  Gauge,
  HelpCircle,
  Landmark,
  Layers,
  ShieldCheck,
  Target,
} from "lucide-react";
import {
  Callout,
  ConceptGrid,
  QAList,
  RefTable,
  SectionHeading,
  SubHeading,
  TECH_ROUTES,
  TechPageIntro,
  TechSectionNav,
  useHashScroll,
  type Concept,
} from "@/components/exec-tech/TechKit";

const ROUTE = "/executive/ai-playbook-health-plans";

const TBC = () => (
  <span className="ml-1 rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[11px] font-medium text-amber-300">
    to confirm
  </span>
);

const linkCls = "text-purple-300 underline";

/* ================================================================== */
/* 1. The mandate                                                      */
/* ================================================================== */

const MANDATE: Concept[] = [
  {
    term: "Client AI delivery",
    what: "Owns the quality bar for every AI component the firm ships to health plan clients: architecture review, evaluation evidence, security posture, and the handoff.",
    why: "Clients buy outcomes in payment integrity, prior authorization and policy work. One bad AI-assisted denial with the firm's name on it costs more than any single engagement earns.",
    ask: "Which live client deliverables contain a model, and who signed off on each one's evaluation?",
  },
  {
    term: "Internal AI platform and tools",
    what: "The shared stack consultants use: approved models, a governed retrieval layer over firm knowledge, agent tooling, and reusable accelerators.",
    why: "Reuse is where margin comes from. A platform turns each engagement's work into an asset instead of a one-off.",
    ask: "What did the last three engagements reuse from the platform, and what did they rebuild?",
  },
  {
    term: "Governance",
    what: "AI inventory, risk tiering, approval gates, model and prompt versioning, vendor and BAA review, and incident handling.",
    why: "Health plan clients will ask for it in TPRM reviews, and state regulators increasingly ask plans to prove human review of AI-assisted decisions.",
  },
  {
    term: "Talent and literacy",
    what: "Hiring and growing AI engineers and architects, and raising AI literacy across consultants and client-facing leaders.",
    why: "Adoption fails on people, not models. Consultants who can frame a payer problem as an AI pattern are the scarce skill.",
  },
  {
    term: "Value tracking",
    what: "A baseline before every build, modeled versus realized savings after go-live, and cost per transaction tracked monthly.",
    why: "The CFO question is always 'what did we actually save'. Without a baseline, no answer is credible.",
    ask: "For each AI deliverable, what was the baseline, and who owns measuring the realized number?",
  },
];

/* ================================================================== */
/* 2. Where AI creates value                                           */
/* ================================================================== */

const VALUE_ROWS: ReactNode[][] = [
  [
    "Payment integrity and claims editing",
    "Classic ML for pre-pay flagging; extraction from contracts and fee schedules; RAG over payment policy to explain an edit",
    "Analyst confirms any edit or recovery before it reaches the provider",
    "False positives that hit provider abrasion and appeals; edits that drift from the contract",
  ],
  [
    "Prior authorization",
    "Extraction from clinical documents; policy RAG to match criteria; agents to assemble the case file",
    "AI may approve or route; a clinician makes every adverse medical necessity decision",
    "State laws and CMS rules against algorithm-only denials; 72 hour and 7 day decision clocks",
  ],
  [
    "Medical policy and coverage analysis",
    "RAG across policies, CMS NCDs and LCDs, and clinical guidelines; comparison and gap analysis across plans",
    "Policy owner approves every change to coverage criteria",
    "Outdated source documents; citations that do not support the claim",
  ],
  [
    "Provider data and network adequacy",
    "Extraction and entity resolution across rosters and directories; classic ML for match scoring",
    "Data steward resolves low-confidence matches",
    "Directory errors with regulatory exposure; wrong merges of distinct providers",
  ],
  [
    "Appeals and grievances",
    "Classification and summarization of case files; drafting of response letters with cited sources",
    "Reviewer decides the outcome and signs the letter",
    "Draft language that commits the plan to a position it has not taken; missed deadlines",
  ],
  [
    "Member and provider service",
    "Conversational agents with read-only tools over eligibility, claims status and benefits; call summarization",
    "Handoff to a person for disputes, clinical questions and complaints",
    "Wrong benefit answers; PHI disclosed to an unverified caller",
  ],
  [
    "Risk adjustment and quality (Stars, HEDIS)",
    "Extraction from charts to suggest codes and gap closures; classic ML to target outreach",
    "Certified coder validates every submitted code; quality team validates measure evidence",
    "Unsupported diagnosis codes and RADV audit exposure; gaming of measures",
  ],
  [
    "Fraud, waste and abuse",
    "Classic ML and graph analytics for anomaly detection; LLMs to summarize evidence for investigators",
    "Investigator decides referral; legal reviews before action",
    "Bias against provider groups; weak evidence trails that fail in recovery",
  ],
];

/* ================================================================== */
/* 3. Regulatory map                                                   */
/* ================================================================== */

const CMS_0057: ReactNode[][] = [
  ["Who", "Medicare Advantage organizations, state Medicaid and CHIP fee-for-service programs, Medicaid managed care plans, CHIP managed care entities, QHP issuers on the Federally Facilitated Exchanges"],
  ["2026-01-01: decision clocks", "72 hours for expedited and 7 calendar days for standard prior authorization requests (QHP issuers on the FFEs excluded)"],
  ["2026-01-01: denial reasons", "A specific reason for every prior authorization denial, however the request was submitted (drugs excluded)"],
  ["2026-03-31: public metrics", "First annual posting of prior authorization metrics on the payer's website"],
  ["2027-01-01: four APIs", "Patient Access (adds prior authorization data), Provider Access, Payer-to-Payer, and Prior Authorization API (covered items, documentation rules, requests and responses), all FHIR based"],
  ["Provider side", "MIPS Electronic Prior Authorization attestation measure from the CY 2027 performance period"],
];

const REG_ROWS: ReactNode[][] = [
  [
    "AI in Medicare Advantage coverage decisions",
    "CMS FAQ to MA organizations (2024-02-06): algorithms may assist, but decisions must rest on the individual's medical history, physician recommendations and clinical notes (42 CFR 422.101(c)); a predicted length of stay cannot alone end post-acute care; tools may not change publicly posted coverage criteria.",
    "CMS CY 2026 MA final rule (2025-04-04) did not finalize the proposed AI guardrails and said it may address them in future rulemaking. No newer CMS rule specific to AI in MA prior authorization found.",
  ],
  [
    "CMS WISeR model",
    "CMS Innovation Center model testing technology-assisted, including AI, prior authorization in Original Medicare, 2026-01-01 to 2031-12-31, in six states (dossier, via DLA Piper and Georgetown CHIR).",
    "Signals CMS itself accepts AI-assisted review with clinician decisions on denials.",
  ],
  [
    "Congress",
    "H.R. 6361, \"Ban AI Denials in Medicare Act\", introduced 2025-12-02 (dossier). Not enacted.",
    "Watch, do not plan around.",
  ],
  [
    "California SB 1120 (Physicians Make Decisions Act)",
    "Effective 2025-01-01. Only a licensed physician or qualified health professional may deny, delay or modify care on medical necessity grounds; AI tools must use the enrollee's own records, not group data alone; tools are open to inspection; applies to delegated groups (California Senate District 13).",
    "Applies to health plans and disability insurers regulated in California.",
  ],
  [
    "Texas SB 815",
    "A utilization review agent may not use an automated decision system to make, wholly or partly, an adverse determination; administrative support and fraud detection uses are allowed; the commissioner may audit. Effective 2025-09-01 for plans issued or renewed on or after 2026-01-01 (Texas Legislature, enrolled text).",
    "The clearest statutory line: AI can support, not decide.",
  ],
  [
    "Arizona HB 2175 (Laws 2025, ch. 165)",
    "A medical director must individually review medical necessity claim denials with independent judgment, and sign written prior authorization denials. Effective 2026-07-01 (Arizona Legislature signed summary). Final text dropped explicit AI wording.",
    "Same effect as an AI rule: no denial without a named clinician.",
  ],
  [
    "Other 2026 state AI and prior authorization laws",
    <>Reported 2026 enactments include Maryland HB 1563 (AI adverse decision reporting), Alabama SB 63, Iowa HF 2635, Washington SB 5395, Utah SB 319, Georgia SB 444 and Colorado HB 1139. Secondary sources only.<TBC /></>,
    "Most require clinician review of AI-assisted denials; some add disclosure. Track by state of each client's book.",
  ],
  [
    "Colorado SB 26-189",
    "Repealed and reenacted the Colorado AI Act; main provisions effective 2027-01-01; gives the insurance commissioner rulemaking authority on AI (dossier, Finnegan).",
    <>Insurance rulemaking scope and timing<TBC /></>,
  ],
  [
    "NAIC Model Bulletin on AI Systems by Insurers (2023)",
    <>Requires a written AI program, governance, risk controls and third-party vendor oversight. Adopted by roughly half the states (NAIC adoption map, May 2026).<TBC /></>,
    "In adopting states, the regulator expects to see the AI inventory and vendor diligence.",
  ],
  [
    "HIPAA",
    <>Privacy and Security Rules apply to PHI in prompts, outputs, logs and vector indexes. The Security Rule overhaul proposed in January 2025 is still not final; reported target July 2027.<TBC /></>,
    "Treat AI tools as in scope of the risk analysis now.",
  ],
  [
    "Section 1557, 45 CFR 92.210 (HHS OCR, 2024 rule)",
    <>Covered entities, including health insurance issuers that receive federal financial assistance, must not discriminate through patient care decision support tools, must make reasonable efforts to identify tools that use race, color, national origin, sex, age or disability, and must mitigate the risk. Compliance date 2025-05-01 (Federal Register, 2024-05-06). No rescission found; current enforcement posture<TBC /></>,
    "Keep a list of tools that use protected attributes, with the mitigation for each.",
  ],
  [
    "ONC/ASTP HTI-1 and HTI-5",
    "HTI-1 required certified EHR developers to expose source attributes for decision support interventions from 2025-01-01. HTI-5 final rule (October 2026, effective 2026-12-28) removes the source attribute and predictive DSI risk management requirements (ASTP/ONC fact sheet; Akin Gump, McDermott).",
    "Do not rely on EHR vendors for model cards; require them in contracts.",
  ],
  [
    "Industry prior authorization pledge (2025-06-23)",
    "AHIP and BCBSA plans, with HHS and CMS, committed to answer at least 80% of electronic prior authorization approvals in real time by 2027 and to standardize electronic prior authorization by 2027-01-01. Voluntary.",
    "Creates client demand for automated approval paths with audit trails.",
  ],
  [
    "EU AI Act",
    "Only relevant for EU operations. AI for risk assessment and pricing in life and health insurance is high risk (Annex III); high-risk obligations now apply from 2027-12-02 after the Digital Omnibus (dossier, European Commission).",
    "Not a factor for US payer work.",
  ],
];

/* ================================================================== */
/* 4. Governance                                                       */
/* ================================================================== */

const GOVERNANCE: Concept[] = [
  {
    term: "AI inventory",
    what: "One register of every model, prompt, agent and vendor AI feature in use: owner, use case, data class, model version, and whether it touches a member decision.",
    why: "Every regulator and client review starts here. It is also how you find every use of a model when the provider retires it.",
    ask: "Can we produce the inventory for one client in an hour?",
  },
  {
    term: "Risk tiering",
    what: "Tier 1: affects a member or provider decision (prior auth, claims, appeals). Tier 2: drafts work a person finishes. Tier 3: internal productivity.",
    why: "Tier sets the gate. Tier 1 needs clinician review, golden-set evidence, bias review and an audit trail; Tier 3 needs an approved tool and a data rule.",
  },
  {
    term: "Model and prompt versioning",
    what: "Pin the model version and keep prompts in source control with an id that is logged on every call.",
    why: "When a decision is challenged months later, you must show exactly which model and prompt produced the recommendation.",
  },
  {
    term: "Evaluation gates",
    what: "A golden set labeled by qualified people, with a stated sampling rule and agreement between labelers; release only when accuracy clears a floor, and rerun on every model or prompt change.",
    why: "An LLM judge is only trusted after it is scored against human labels. Without a golden set, 'it looks right' is the evidence.",
    ask: "What is the accuracy against human labels, on how many cases, and when was it last rerun?",
  },
  {
    term: "BAAs and PHI with model providers",
    what: "AWS: Bedrock and Bedrock AgentCore are on the HIPAA eligible list (updated 2026-11-16). Azure: the BAA is in the Product Terms by default; per-service scope for Foundry components is on the Service Trust Portal. Google Cloud: the Gemini Enterprise Agent Platform (formerly Vertex AI) is covered (list updated 2026-11-11). Databricks: compliance security profile on every PHI workspace.",
    why: "A BAA covers only listed services. Preview features are generally out of scope, and new agent services often are not yet listed.",
    ask: "Is every service in this data flow on the provider's current HIPAA list, including logging and the vector store?",
  },
  {
    term: "Audit trails for member-affecting decisions",
    what: "For each recommendation: inputs, retrieved sources, model and prompt version, output, confidence, the human reviewer, and their final decision.",
    why: "State laws and CMS expect a named clinician behind every denial. The trail is how you prove it, and how you answer an appeal.",
  },
];

/* ================================================================== */
/* 5. Reference architecture                                           */
/* ================================================================== */

const ARCH_ROWS: ReactNode[][] = [
  ["Intake and OCR", "Faxes, PDFs, portal uploads, X12 278 and FHIR requests land in encrypted storage; OCR adds text with layout", "Amazon Textract or Bedrock Data Automation; Azure Document Intelligence or Content Understanding; Google Document AI; Databricks ai_parse_document"],
  ["Extraction", "A model pulls fields with page citations and confidence; code validates them", "Bedrock, Microsoft Foundry, Gemini Enterprise Agent Platform, Databricks Model Serving"],
  ["Policy RAG", "Medical and payment policy indexed with effective dates and versions; retrieval filtered by line of business and state", "Bedrock Knowledge Bases, Foundry IQ, Agent Platform RAG Engine, Databricks Vector Search"],
  ["Agent orchestration with tools", "A workflow engine owns the case; agents call read-only tools (eligibility, claims history, policy lookup); rules enforced outside the model", "Bedrock AgentCore with AgentCore Policy, Foundry Agent Service, Agent Platform, Agent Bricks"],
  ["Human review queue", "Low confidence, any adverse recommendation, and a random sample go to clinicians or analysts; their decision is final and logged", "Plan's own UM or case management system, or a purpose-built queue"],
  ["Evaluation and monitoring", "Golden-set regression on every change; drift, accuracy against reviewer overrides, latency and cost per case", "AgentCore Evaluations, Foundry evaluations and tracing, Agent Platform evaluation, MLflow and LakeWatch"],
  ["Data platform", "Claims, eligibility, provider and policy data with lineage and access control; outputs flow back for reporting", "Databricks with Unity Catalog, or Snowflake; Iceberg tables as the shared format"],
];

/* ================================================================== */
/* 6. First 90 days                                                    */
/* ================================================================== */

const NINETY: ReactNode[][] = [
  [
    "Days 1 to 30: listen and inventory",
    "Meet practice leaders and three to five client teams. Build the AI inventory and tier it. Read every active AI deliverable's evaluation evidence. Map which clients sit in states with AI utilization review laws.",
    "Inventory v1; top five risks; a one-page view of where AI already earns money",
  ],
  [
    "Days 31 to 60: set the rails",
    "Publish the tiering policy and release gates. Stand up golden sets for the two highest-value use cases. Agree the approved model and cloud list with security, including BAA scope. Pick two reusable accelerators (for example policy RAG and document extraction).",
    "Governance policy approved; evaluation harness running; platform backlog",
  ],
  [
    "Days 61 to 90: prove value",
    "Ship one Tier 2 use case to production with baseline and value tracking. Launch AI literacy for client-facing leaders. Present the first monthly AI scorecard to leadership.",
    "One measured production win; scorecard; 12-month roadmap with funding ask",
  ],
];

/* ================================================================== */
/* 7. Metrics                                                          */
/* ================================================================== */

const METRICS: ReactNode[][] = [
  ["Adoption", "Active users and share of eligible work items touched by AI, by team", "Tools no one uses are cost, not value"],
  ["Accuracy against human labels", "Precision and recall on the golden set; reviewer override rate in production", "The only accuracy number a regulator or client accepts"],
  ["Cycle time", "Median and 90th percentile time per case, before and after", "Prior authorization clocks are now regulated (72 hours, 7 days)"],
  ["Cost per transaction", "Model, infrastructure and review labor per case or document", "Shows whether savings survive scale"],
  ["Savings realized versus modeled", "Realized savings against the business case, with the baseline stated", "Keeps the portfolio honest and funds the next build"],
  ["Incidents", "Wrong outputs that reached a client or member, PHI exposures, and time to contain", "A falling count is the evidence that governance works"],
];

/* ================================================================== */
/* 8. Questions                                                        */
/* ================================================================== */

const QUESTIONS = [
  { q: "Who makes the final call on an adverse decision, and how is that recorded?", a: "A named, licensed clinician for any medical necessity denial, with the model's recommendation, sources and the reviewer's decision stored together." },
  { q: "What is your accuracy against human labels, on how many cases, and who labeled them?", a: "A golden set with a stated sampling rule, labeled by qualified reviewers with measured agreement, rerun on every model or prompt change." },
  { q: "Which model and version runs this, and what happens when the provider retires it?", a: "Pinned version, logged on every call, with a tested migration path and a regression run before switching." },
  { q: "Is every service that touches PHI on the cloud provider's current HIPAA list?", a: "Yes, checked against the dated list, including logs, the vector store and any agent runtime. Preview features are excluded." },
  { q: "Does the tool use any protected attribute, directly or by proxy?", a: "Documented review of input variables under Section 1557, with the mitigation for each flagged variable." },
  { q: "How does this support CMS-0057-F?", a: "Decision clocks and specific denial reasons today; FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs by 2027-01-01." },
  { q: "What is the baseline, and who measures realized savings?", a: "A measured baseline before go-live and a named owner who reports realized against modeled monthly." },
  { q: "What stops a document from instructing the agent?", a: "Document text is treated as data, tools are read-only by default, business rules are enforced outside the model, and writes need human approval." },
];

export default function ExecutiveHealthPlanPlaybook() {
  useHashScroll();
  return (
    <PageLayout>
      <ContentPage
        badge="Executive Tech"
        title="AI Playbook for Health Plans"
        description="What an AI leader at a payer-focused consulting firm owns, where AI creates value for health plans, the rules as of December 2026, and how to govern, build, measure and start."
        breadcrumbs={[{ label: "Executive", href: "/executive" }, { label: "Tech", href: TECH_ROUTES.hub }, { label: "Health Plan Playbook" }]}
        gradientColors="from-purple-500 to-indigo-500"
      >
        <div className="not-prose space-y-10" data-testid="page-ai-playbook-health-plans">
          <TechPageIntro
            backHref={TECH_ROUTES.hub}
            backLabel="Back to Tech hub"
            jumpLinks={[
              { id: "mandate", label: "1 Mandate" },
              { id: "value", label: "2 Where AI creates value" },
              { id: "regulation", label: "3 Regulatory map" },
              { id: "governance", label: "4 Governance" },
              { id: "architecture", label: "5 Reference architecture" },
              { id: "first-90", label: "6 First 90 days" },
              { id: "metrics", label: "7 Metrics" },
              { id: "questions", label: "8 Questions to ask" },
            ]}
          />

          <TLDRBox
            points={[
              "The job is five things: client AI delivery, the internal platform, governance, talent, and proving value against a baseline.",
              "In payer work AI supports decisions; a clinician makes every adverse medical necessity call. California, Texas and Arizona now say so in statute.",
              "CMS-0057-F decision clocks and denial reasons apply from 2026-01-01; the four FHIR APIs are due 2027-01-01.",
              "Govern by tier: anything that affects a member decision needs golden-set evidence, bias review, a named reviewer and a full audit trail.",
              "A BAA covers only the services on the provider's current HIPAA list. New agent and preview services often are not on it.",
              "Report adoption, accuracy against human labels, cycle time, cost per transaction, realized savings and incidents.",
            ]}
          />

          {/* ============ 1 Mandate ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="mandate"
              icon={Briefcase}
              title="1. The mandate"
              description="What an AI leader owns at a consulting firm whose largest practice serves health plans."
              core="Own the quality and the economics of every AI component the firm ships or uses. Delivery, platform, governance, talent and value are one job, because each fails without the others."
            />
            <ConceptGrid items={MANDATE} />
            <Callout kind="line">
              <p>
                My job is to make AI a reliable part of how we deliver for health plans: governed well enough that a client's compliance team
                signs off, reused enough that each engagement starts ahead, and measured well enough that we can say what it saved.
              </p>
            </Callout>
          </section>

          {/* ============ 2 Value ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="value"
              icon={Target}
              title="2. Where AI creates value for health plans"
              description="Eight payer domains. For each: the pattern that fits, where the human sits, and what goes wrong first."
              core="Most payer value comes from extraction and retrieval over documents and policy, plus classic ML on claims. Agents earn their place where a case needs several lookups; they never make the adverse call."
            />
            <RefTable title="Use cases, patterns, review points and risks" headers={["Domain", "AI pattern", "Human in the loop", "Main risk"]} rows={VALUE_ROWS} />
            <Callout kind="trap">
              <p>
                Pitching "AI denials" or "automated adjudication of medical necessity". Approvals and routing can be automated; adverse medical
                necessity decisions belong to a clinician in every framework above.
              </p>
            </Callout>
          </section>

          {/* ============ 3 Regulation ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="regulation"
              icon={Landmark}
              title="3. The regulatory map, December 2026"
              description="Checked against primary sources on 2026-12-06 where available. Items marked 'to confirm' rest on secondary sources."
              core="The direction is consistent across CMS and the states: AI may assist, decisions rest on the individual's records, a clinician owns every denial, and the plan must be able to show it."
            />
            <SubHeading>CMS Interoperability and Prior Authorization Final Rule (CMS-0057-F)</SubHeading>
            <RefTable
              headers={["Item", "Requirement (CMS fact sheet, 2024-01-17)"]}
              rows={CMS_0057}
              note="The prior authorization decision clocks and API work are where AI extraction and policy matching directly shorten cycle time."
            />
            <SubHeading>AI in coverage decisions, state law, civil rights and transparency</SubHeading>
            <RefTable title="Rules that shape payer AI" headers={["Rule", "What it says (source)", "So what"]} rows={REG_ROWS} />
            <div className="text-xs text-muted-foreground">Regulatory summaries are orientation, not legal advice. Confirm obligations and dates with counsel.</div>
          </section>

          {/* ============ 4 Governance ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="governance"
              icon={ShieldCheck}
              title="4. Governance and operating model"
              description="The minimum system that lets a payer's compliance team, and a state regulator, say yes."
              core="Inventory everything, tier by impact on members, pin and log versions, gate releases on human-labeled evaluation, keep PHI inside BAA-covered services, and record who decided."
            />
            <ConceptGrid items={GOVERNANCE} />
            <Callout kind="line">
              <p>
                Governance is a release gate, not a committee. Tier 1 work does not ship without golden-set evidence, a bias review, a named
                clinical reviewer, and an audit trail that would survive an appeal.
              </p>
            </Callout>
            <p className="text-sm text-muted-foreground">
              Deeper treatment of data classes, identity, prompt injection and NIST AI RMF and ISO/IEC 42001 is on the{" "}
              <Link href={TECH_ROUTES.security} className={linkCls}>
                Security and Identity page
              </Link>
              .
            </p>
          </section>

          {/* ============ 5 Architecture ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="architecture"
              icon={Layers}
              title="5. Reference architecture for payer AI"
              description="Seven layers, the same on any major cloud. Service names as of December 2026."
              core="Queue-driven intake, cited extraction, versioned policy retrieval, agents with read-only tools and rules enforced outside the model, a human queue for every adverse call, and evaluation on every change."
            />
            <RefTable title="Layers and managed services" headers={["Layer", "What it does", "Typical services"]} rows={ARCH_ROWS} />
            <Callout kind="fails">
              <p>
                Policy RAG without effective dates. A prior authorization recommendation cites last year's criteria, and the denial does not
                hold on appeal. Index every policy with its version and effective date and filter on the date of service.
              </p>
            </Callout>
            <p className="text-sm text-muted-foreground">
              The full 13-step design method is on the{" "}
              <Link href={TECH_ROUTES.architecture} className={linkCls}>
                Solution Architecture page
              </Link>
              ; service choices and BAA scope by provider are on the{" "}
              <Link href={TECH_ROUTES.cloud} className={linkCls}>
                AWS, Azure, GCP and Databricks page
              </Link>
              .
            </p>
          </section>

          {/* ============ 6 First 90 days ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="first-90"
              icon={CalendarClock}
              title="6. First 90 days"
              description="Listen and inventory, set the rails, prove value."
            />
            <RefTable headers={["Phase", "Actions", "Output"]} rows={NINETY} />
          </section>

          {/* ============ 7 Metrics ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="metrics"
              icon={Gauge}
              title="7. Metrics an AI leader reports"
              description="One monthly scorecard, by use case, with the baseline shown."
            />
            <RefTable headers={["Metric", "How it is measured", "Why it matters"]} rows={METRICS} />
          </section>

          {/* ============ 8 Questions ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="questions"
              icon={HelpCircle}
              title="8. Questions to ask any vendor or client team"
              description="Each has a strong answer. A vague answer to any of them is a finding."
            />
            <QAList items={QUESTIONS} title="Questions and the answer to expect" fresh="new" />
          </section>

          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <NewBadge className="text-[10px] px-1.5 py-0" />
            Facts checked as of 2026-12-06.
          </div>

          <TechSectionNav current={ROUTE} />
        </div>
      </ContentPage>
    </PageLayout>
  );
}
