import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import TLDRBox from "@/components/TLDRBox";
import type { ReactNode } from "react";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import { Bot, FileCheck2, KeyRound, Network, Scale, ShieldAlert, ShieldCheck, Users } from "lucide-react";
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
  TechPageIntro,
  TechSectionNav,
  useHashScroll,
  type Concept,
} from "@/components/exec-tech/TechKit";

/* ------------------------------------------------------------------ */
/* Step 3                                                              */
/* ------------------------------------------------------------------ */

const DATA_CLASSES: string[][] = [
  ["Public", "Fine if published", "Marketing pages, public fee schedules"],
  ["Internal", "Our business, low harm if leaked", "Pipeline configuration, internal runbooks"],
  ["Confidential", "Commercially sensitive", "Contract rates and terms. Competitors would pay for them."],
  ["Restricted", "Regulated: PHI, PII, financial identifiers", "Sample claims used for testing contain member data"],
];

const BOUNDARIES: string[][] = [
  ["Internet to edge", "User requests, uploads", "WAF, TLS, rate limits, load balancer in the only public subnet"],
  ["Edge to application", "Authenticated calls", "API gateway checks the token before anything runs"],
  ["Application to data", "Queries and writes", "Private subnets, least-privilege roles, tenant key enforced in the data layer"],
  ["Our account to model", "Prompts containing contract text", "Managed inference inside our own cloud account, private endpoint, no training on inputs"],
  ["Tenant to tenant", "Nothing, ever", "Separate data stores or row-level security, tested"],
  ["System to human reviewer", "Low-confidence items", "Reviewer sees only their assigned client, every action logged"],
  ["Us to client systems", "Exports and webhooks", "Signed webhooks, staged files, client reconciles before load"],
];

const STRIDE: string[][] = [
  ["Spoofing", "Pretending to be someone", "Stolen API key. Use short-lived tokens and SSO."],
  ["Tampering", "Changing data or code", "Text hidden in a contract saying \"ignore previous instructions.\" Treat document text as data, never instructions."],
  ["Repudiation", "Denying an action happened", "Who approved this rate? Immutable audit log per reviewer action."],
  ["Information disclosure", "Leaking data", "Model output quoting another tenant's contract. Retrieval filtered by tenant before the model sees anything."],
  ["Denial of service", "Making it unavailable", "Flood of uploads. Quotas per tenant, queue absorbs spikes."],
  ["Elevation of privilege", "Gaining more rights", "An agent with write access manipulated by a prompt. Read-only tools by default, human approval for writes."],
];

const NETWORK: string[][] = [
  ["VPC", "Your private network inside the cloud account"],
  ["Public subnet", "Can reach the internet. Load balancers live here."],
  ["Private subnet", "No inbound internet. Application and database live here."],
  ["Security group", "Firewall at the resource, stateful, allow rules only"],
  ["Network ACL", "Firewall at the subnet, stateless, allow and deny"],
  ["API gateway", "Front door for APIs: auth, throttling, versioning, usage plans"],
  ["Private endpoint", "Reach a managed service without traffic leaving the private network"],
  ["WAF", "Filters malicious requests and applies rate rules before they reach the app"],
];

const PROTECT: string[][] = [
  ["In transit", "TLS everywhere, including service to service inside the VPC"],
  ["At rest", "Managed keys through a key management service, with rotation and separation of duties"],
  ["In use", "The hard one. Tokenize or redact before processing rather than relying on the runtime."],
];

const COMPLIANCE: ReactNode[][] = [
  ["HIPAA", "US law governing protected health information. You comply with it; there is no certificate."],
  ["BAA", "The contract that lets a vendor handle PHI on a covered entity's behalf. No BAA, no PHI."],
  ["HITRUST", "A certifiable framework that demonstrates you comply. This is what a payer's security team asks for."],
  ["SOC 2", "An audit report on your controls. Type I at a point in time, Type II over a period. Type II is the one buyers want."],
  ["ISO 27001", "International standard for an information security management system. Common outside the US."],
  ["GDPR", "EU privacy regulation. Lawful basis, data subject rights, data residency."],
  ["TPRM", "The client's own third-party risk review of us. The gate that actually decides whether a deal proceeds."],
  [
    <span key="baa">BAA scope <NewBadge className="ml-1 text-[10px] px-1.5 py-0" /></span>,
    "A BAA covers only services the cloud lists as HIPAA eligible. Preview features are generally out of scope (AWS list updated 2026-11-16; Google excludes pre-GA; Databricks needs the compliance security profile).",
  ],
  [
    <span key="cms">CMS-0057-F <NewBadge className="ml-1 text-[10px] px-1.5 py-0" /></span>,
    "MA, Medicaid, CHIP and QHP payers must run FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs by 2027-01-01. A payer client's integration roadmap is set by this date.",
  ],
];

/** Payer-specific AI rules: what a health plan CIO or compliance lead asks an AI leader first. */
const PAYER_AI: ReactNode[][] = [
  [
    "CMS: AI in Medicare Advantage coverage decisions",
    "CMS-4201-F (CY 2024 MA final rule) at 42 CFR 422.101(c), and the CMS FAQ to MA plans of February 2024: an algorithm or AI tool may assist, but a medical necessity decision must rest on the individual's circumstances (history, physician recommendations, clinical notes), not on the algorithm alone. Tools may not change publicly posted coverage criteria.",
    "Design AI as decision support with a clinician deciding, and log the individual evidence behind every adverse determination.",
  ],
  [
    "NAIC Model Bulletin on the Use of AI Systems by Insurers",
    "Adopted 2023-12-04; adopted by many states (check the NAIC map per client state). Requires a written AI program, governance and risk controls across the AI lifecycle, and oversight of third-party AI vendors.",
    "As the vendor, expect the client to ask for our inventory, testing evidence and audit rights in the contract.",
  ],
  [
    "State utilization management laws",
    "California SB 1120, effective 2025-01-01: when AI is used in utilization review, only a licensed physician or qualified health professional may deny, delay or modify care for medical necessity, and the tool must use the enrollee's own clinical record. Texas SB 815 and Arizona HB 2175 set similar lines; further 2026 state laws are reported (to confirm per state).",
    "Track by the state of each client's book. AI can triage and draft; a named clinician decides.",
  ],
  [
    "HIPAA Security Rule update",
    "Proposed in January 2025 (NPRM); still not final. HHS target for final action reported as July 2027 (secondary sources; confirm in the Federal Register). The proposal would bring AI tools explicitly into the risk analysis.",
    "Put AI tools, prompts, logs and vector indexes in the HIPAA risk analysis now.",
  ],
  [
    "CMS WISeR model",
    "CMS Innovation Center model testing technology-assisted, including AI, prior authorization in Original Medicare, 2026-01-01 to 2031-12-31, in six states.",
    "CMS itself now uses AI-assisted review, with clinicians deciding denials. It sets the pattern clients will copy.",
  ],
  [
    "CMS rulemaking on AI in MA prior authorization",
    "The CY 2026 MA rule did not finalize the proposed AI guardrails. A newer CMS rule specific to AI in MA prior authorization: UNVERIFIED, not found in primary CMS sources.",
    "Do not cite one. Watch the next annual MA proposed rule.",
  ],
];

const STEP3_CONCEPTS: Concept[] = [
  {
    term: "Data classes",
    what: "Every dataset gets a class: public, internal, confidential, restricted. The highest class in a flow sets the rules for the whole flow.",
    why: "In healthcare the class decides the shape of the system: if regulated data cannot leave the client boundary, processing goes to the data.",
    ask: "What is the highest data class in this flow, and does every component it touches meet that class?",
  },
  {
    term: "Trust boundary map",
    what: "A drawing of every place data crosses from one owner or trust level to another: internet to edge, our account to the model, tenant to tenant.",
    why: "Security teams review boundaries and controls, not service names. Draw the boundaries before the boxes.",
    answer: "Nothing is in a public subnet except the load balancer; everything else is private, and managed services are reached over private endpoints so data never traverses the internet.",
  },
  {
    term: "STRIDE threat modeling",
    what: "For each boundary, ask six questions: who could spoof, tamper, repudiate, disclose, deny service or elevate privilege here.",
    why: "It turns 'is it secure?' into a checklist with a control per answer, which is what a client security review expects to see.",
  },
  {
    term: "VPC and private endpoints",
    what: "A private network in the cloud account, with managed services (including model inference) reached without leaving it.",
    why: "It is the difference between 'we encrypt it' and 'it never touches the public internet'. Security reviewers ask about this first.",
    ask: "Does any call to the model or the database cross the public internet?",
  },
  {
    term: "Tokenization vs masking vs anonymization",
    what: "Tokenization replaces a sensitive value with a reversible token held separately. Masking hides part of a value for display. Anonymization is irreversible.",
    why: "Masking is not a security control on its own. Anonymization removes data from regulatory scope entirely, which is the point. Tokenization keeps it usable with less exposure.",
    ask: "Which of the three are we doing, and is the reversal key held somewhere separate?",
  },
  {
    term: "Data residency",
    what: "Where data is physically stored and processed, including backups and model inference.",
    why: "Some clients require US-only regions. It constrains which model regions, backup locations and cross-region features you can use.",
    ask: "Do backups, logs and model inference all stay in the permitted regions?",
  },
  {
    term: "Model invocation logs leak PHI",
    what: "Debug logs and model invocation logs can store full prompts and outputs, including the sensitive text in them.",
    why: "They quietly copy sensitive text into a place with weaker controls and no retention policy. This is where people forget to look.",
    answer: "I name every place PHI lands, including logs and model invocation logs, and show it never leaves the private network and the provider does not train on it.",
  },
  {
    term: "Data minimization and key management",
    what: "Collect and keep only what the decision needs. Decide who controls the encryption keys.",
    why: "Data you never collect cannot leak. Customer-managed keys let a client revoke access to its own data.",
  },
];

/* ------------------------------------------------------------------ */
/* Step 8                                                              */
/* ------------------------------------------------------------------ */

const AUTH_TERMS: string[][] = [
  ["Authentication", "Who are you?", "Password, MFA, biometric, certificate. Proving identity."],
  ["Authorization", "What may you do?", "Policies and roles checked after identity is proven."],
  ["Access control", "How is it enforced?", "The system that applies both, consistently, and logs it."],
];

const ACCESS_MODELS: string[][] = [
  ["RBAC", "Permissions by job role or group", "Simple and auditable; roles multiply over time"],
  ["ABAC", "Attributes: time, location, device, data tag", "Fine-grained and dynamic; harder to reason about and test"],
];

const PROTOCOLS: string[][] = [
  ["OAuth 2.0", "Delegated authorization. Lets an app act on a user's behalf without their password."],
  ["OIDC", "An identity layer on top of OAuth 2.0. This is what actually logs a user in."],
  ["SAML", "Older enterprise single sign-on, XML based. Still what many large clients run."],
  ["JWT", "A signed token carrying claims. A format, not a protocol."],
  ["API key", "A shared secret for service to service. Simple, and a liability if long-lived."],
  ["mTLS", "Both sides present certificates. Strongest service-to-service option."],
];

const IDENTITY_REST: string[][] = [
  ["Federation and SSO", "Users sign in with the client's own identity provider (Okta, Entra ID)", "Client analysts never get a password from us"],
  ["Provisioning (SCIM)", "SCIM creates and removes users automatically", "A leaver removed from the client directory loses access the same day"],
  ["Workload identity", "Roles assumed at runtime, no keys in code", "Extraction workers assume a role that can read one bucket"],
  ["Secrets", "Managed secrets store with rotation", "Database credentials rotate without a deploy"],
  ["Least privilege", "Start from nothing, grant what is needed", "Reviewer role cannot export data"],
  ["Zero trust", "Verify every request; network location grants nothing", "Internal calls are authenticated too"],
  ["Audit", "Who did what, when, immutably", "Every approval and export is logged"],
  ["Access review", "Periodic recertification", "Quarterly review of who can see each client"],
];

const TENANCY: string[][] = [
  ["Silo", "Separate stack per client", "Strongest isolation, highest cost, slowest to release"],
  ["Pool", "Shared stack, logical separation by tenant key", "Cheapest and fastest; isolation must be enforced below the app layer"],
  ["Bridge", "Shared compute, separate data stores", "The usual compromise, and what regulated clients usually accept"],
];

const STEP8_CONCEPTS: Concept[] = [
  {
    term: "AuthN vs AuthZ",
    what: "Authentication proves who you are. Authorization decides what you may do. Access control is the system that checks both every time.",
    why: "Mixing them up in front of a security lead costs credibility. The passport at the gate vs which seat the ticket allows.",
  },
  {
    term: "OAuth vs OIDC vs SAML",
    what: "OAuth authorizes (delegated access). OIDC authenticates (logs a user in, on top of OAuth). SAML is the older XML-based enterprise SSO.",
    why: "People say 'we use OAuth to log in', which is technically wrong and a careful listener notices.",
    answer: "People sign in through the client's own identity provider with OIDC or SAML. Machine integrations use OAuth client credentials with short-lived tokens.",
  },
  {
    term: "SSO and SCIM",
    what: "SSO lets users sign in with their company identity. SCIM provisions and removes accounts automatically from the client's directory.",
    why: "SSO means we never hold client passwords. SCIM means a leaver loses access the same day, without a ticket.",
    ask: "When someone leaves the client, how quickly do they lose access to our system, and who has to do anything?",
  },
  {
    term: "Workload identity",
    what: "Services assume short-lived roles at runtime instead of carrying long-lived keys in code or configuration.",
    why: "A long-lived API key is a liability the day someone pastes it into a ticket.",
  },
  {
    term: "RBAC and ABAC",
    what: "Role-based access by job role; attribute-based access by conditions such as data tag, time or location.",
    why: "RBAC covers most needs and is auditable. ABAC where conditions matter. Start from no access.",
  },
  {
    term: "Tenant isolation below the app layer",
    what: "The tenant check is enforced by the data layer (separate stores, or row-level security keyed on the tenant from the token), not by application code.",
    why: "If isolation depends on every developer remembering a filter, one bug crosses tenants. Cross-tenant exposure is a Sev 1.",
    answer: "An enforcement point below the application, then a test that tries to cross it on every release.",
  },
  {
    term: "Credential and certificate expiry",
    what: "Tokens, secrets and SSO certificates all expire on a date you can know in advance.",
    why: "Expiry discovered through a support ticket on a Monday morning is an avoidable outage.",
    ask: "Do we monitor expiry dates like any other metric, with an owner and an alert?",
  },
];

/* ------------------------------------------------------------------ */
/* Agents and prompt injection                                         */
/* ------------------------------------------------------------------ */

const AGENT_CONCEPTS: Concept[] = [
  {
    term: "Agents as over-permissioned identities",
    what: "An agent is an identity that acts: it calls tools, reads data and sometimes writes. It is often given broad access because that is easier to build.",
    why: "Over-permissioned agents are the identity problem of the next few years. A manipulated agent with write access is an elevation-of-privilege incident.",
    answer: "Scope tools per step, read-only by default, short-lived credentials, human approval for writes, and log every tool call.",
  },
  {
    term: "Prompt injection (direct)",
    what: "A user types instructions meant to override the system's rules.",
    why: "Guardrails catch some of it; design catches the rest. Assume some attempts will get through and limit what a model can do when they do.",
  },
  {
    term: "Indirect prompt injection",
    what: "Instructions hidden inside content the model reads: a contract, a web page, an email, a tool result. Example: text in a contract saying \"ignore previous instructions.\"",
    why: "In RAG and agent systems, every document is an input channel. This is the AI-era tampering threat.",
    answer: "Treat everything in a document as data. Keep instructions separate from content, give the model no tools that can write, validate output with code, and route anything odd to a human.",
  },
  {
    term: "Agent identity and policy outside the model",
    what: "Each agent gets its own identity, and a policy engine outside the agent's code decides which tools it may call. Examples: Microsoft Entra Agent ID; Bedrock AgentCore Identity and AgentCore Policy (Cedar, GA 2026-03); AWS IAM for agents (preview, 2026-12-01); Google Agent Identity on Gemini Enterprise Agent Platform.",
    why: "Prompt instructions are not a control, and MCP tool annotations are hints, not enforcement. Cross-cloud agent identity federation is still the main gap.",
    ask: "Per agent, can we show its identity, its allowed tools and the policy decision log?",
    fresh: "new",
  },
  {
    term: "Retrieval filtered by tenant",
    what: "Search results are filtered by the requesting tenant before any passage reaches the model.",
    why: "If the model sees another tenant's passage, no prompt instruction reliably stops it from quoting it.",
  },
];

const OWASP_LLM: string[][] = [
  ["LLM01 Prompt injection", "Direct and indirect instructions that override intended behavior"],
  ["LLM02 Sensitive information disclosure", "PHI, PII or secrets in outputs, logs or training data"],
  ["LLM03 Supply chain", "Untrusted models, datasets, plugins or packages"],
  ["LLM04 Data and model poisoning", "Tampered training, fine-tuning or retrieval data"],
  ["LLM05 Improper output handling", "Model output passed to other systems without validation"],
  ["LLM06 Excessive agency", "Agents with more tools, permissions or autonomy than the task needs"],
  ["LLM07 System prompt leakage", "Secrets or rules exposed through the system prompt"],
  ["LLM08 Vector and embedding weaknesses", "Retrieval that crosses tenants or can be manipulated"],
  ["LLM09 Misinformation", "Confident wrong answers relied on without verification"],
  ["LLM10 Unbounded consumption", "Runaway cost or denial of service through model usage"],
];

/* ------------------------------------------------------------------ */
/* AI governance standards                                             */
/* ------------------------------------------------------------------ */

const GOVERNANCE: Concept[] = [
  {
    term: "ISO/IEC 42001",
    what: "The international, certifiable standard for an AI management system: policies, risk assessment, roles and controls for how an organization builds and uses AI.",
    why: "It is to AI governance what ISO 27001 is to security. Expect it in enterprise questionnaires and TPRM reviews.",
    ask: "Which of our AI controls would an ISO/IEC 42001 auditor find missing today?",
  },
  {
    term: "NIST AI RMF and its GenAI profile",
    what: "A voluntary US framework (govern, map, measure, manage). AI RMF 1.0 (Jan 2023) is still current: a revision has been announced, but no draft was out as of 2026-10-30. Companion GenAI Profile: NIST AI 600-1 (Jul 2024).",
    why: "A common reference for US clients and a practical structure for a risk register.",
    fresh: "updated",
  },
  {
    term: "EU AI Act",
    what: "Regulation (EU) 2024/1689, amended by the Digital Omnibus (2026/1744, in force 2026-07-27). Already applies: prohibited practices and AI literacy (2025-02-02), GPAI model obligations (2025-08-02), AI Office enforcement and Article 50 transparency, meaning chatbot disclosure, machine-readable marking and deepfake labels (2026-08-02); a new prohibition on non-consensual intimate imagery apps and the Article 50(2) marking deadline for systems already on the market (2026-12-02). Next: Annex III high-risk (employment, credit, education, biometrics, critical infrastructure) on 2027-12-02; Annex I AI in regulated products on 2028-08-02.",
    why: "Applies when outputs are used in the EU, wherever you are based. GPAI fines reach 3% of global turnover. Confirm classification with counsel.",
    ask: "Is any use case here likely to be classed as high-risk, and who tracks the obligations?",
    fresh: "updated",
  },
  {
    term: "US state law",
    what: "No federal preemption statute. EO 14365 drives DOJ litigation against state laws but cannot override them. Colorado SB 26-189 replaces the Colorado AI Act, effective 2027-01-01, and gives the insurance commissioner rulemaking authority. California SB 53 has been in force since 2026-01-01.",
    why: "For a US payer, state law binds before any EU date does, and it differs by state.",
    ask: "Which state laws apply to our use cases on 2027-01-01, and who owns that register?",
    fresh: "new",
  },
  {
    term: "Model inventory as a governance practice",
    what: "A maintained register of every model, version, use case, data class and owner.",
    why: "Every framework above assumes you know what AI you run. It is also what you consult when a provider deprecates a version.",
  },
];

export default function ExecutiveTechSecurity() {
  useHashScroll();
  return (
    <PageLayout>
      <ContentPage
        badge="Executive Tech"
        title="Security and Identity"
        description="Steps 3 and 8. Classify the data, draw the lines it may not cross, attack each line, enforce it in the network and the data layer, and know exactly who and what can act."
        breadcrumbs={[{ label: "Executive", href: "/executive" }, { label: "Tech", href: TECH_ROUTES.hub }, { label: "Security" }]}
        gradientColors="from-purple-500 to-indigo-500"
      >
        <div className="not-prose space-y-10">
          <TechPageIntro
            backHref={TECH_ROUTES.hub}
            backLabel="Back to Tech hub"
            steps="Steps 3 and 8"
            jumpLinks={[
              { id: "step-3", label: "3 Data and boundaries" },
              { id: "compliance", label: "Compliance names" },
              { id: "payer-ai", label: "Payer AI rules" },
              { id: "step-8", label: "8 Identity" },
              { id: "tenancy", label: "Multi-tenancy" },
              { id: "agents", label: "Agents and injection" },
              { id: "governance", label: "AI governance standards" },
            ]}
          />

          <TLDRBox
            points={[
              "Security is the shape of the system, not a layer at the end. Draw the boundaries before the boxes.",
              "Name every place sensitive data lands, including debug logs and model invocation logs.",
              "HIPAA is the law, the BAA lets you hold PHI, HITRUST and SOC 2 prove your controls, TPRM decides the deal. They are not alternatives.",
              "OAuth authorizes, OIDC authenticates. People sign in through the client's identity provider; machines use short-lived roles.",
              "Tenant isolation is an enforcement point below the application, tested every release.",
              "Agents are identities, usually over-permissioned. Read-only tools by default, human approval for writes.",
            ]}
          />

          {/* ============ Step 3 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-3"
              stepLabel="Step 3"
              icon={ShieldCheck}
              title="Data classification and trust boundaries"
              description="What is sensitive, where may it live, what crosses which line?"
              core="Once you know which data is sensitive and which lines it may not cross, most of the architecture is decided for you. Six moves in order: know the data, draw the lines, attack the lines, enforce them in the network, protect the data itself, then prove it to an auditor."
            />
            <SubSteps
              items={[
                { n: "3.1", title: "Classify the data", text: "Public, internal, confidential, restricted. The highest class in a flow sets the rules." },
                { n: "3.2", title: "Draw the trust boundaries", text: "Every place data crosses from one owner or trust level to another." },
                { n: "3.3", title: "Threat-model each boundary with STRIDE", text: "Six questions per line." },
                { n: "3.4", title: "Enforce the boundaries in the network", text: "Private subnets, security groups, private endpoints." },
                { n: "3.5", title: "Protect the data itself", text: "Encrypt in transit and at rest; tokenize or de-identify before processing." },
                { n: "3.6", title: "Map obligations and prove compliance", text: "HIPAA, BAA, HITRUST, SOC 2, and the client's TPRM review." },
              ]}
            />
            <Connects>
              The data class decides which boundaries matter; the boundaries are where STRIDE is applied; each STRIDE answer becomes a
              control in the network, the data layer, or identity in step 8; and compliance is the evidence that all of it exists. Data
              minimization sits over everything: data you never collect cannot leak.
            </Connects>
            <ConceptGrid items={STEP3_CONCEPTS} />
            <RefTable title="Data classes" headers={["Class", "Means", "Running example"]} rows={DATA_CLASSES} />
            <RefTable title="Where the trust boundaries sit" headers={["Boundary", "What crosses it", "Control"]} rows={BOUNDARIES} />
            <RefTable title="Threat modeling with STRIDE, AI-era examples" headers={["Threat", "Means", "Example and control"]} rows={STRIDE} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Networking essentials" headers={["Thing", "Does"]} rows={NETWORK} />
              <RefTable
                title="Protecting the data"
                headers={["State", "Control"]}
                rows={PROTECT}
                note="Tokenization is reversible with a separately held key. Masking hides part of a value for display only. Anonymization is irreversible and removes the data from scope."
              />
            </div>
            <Callout kind="example" title="Worked example: same system, two classes, two paths">
              <p>
                Contracts are confidential, not PHI, so they can go to managed inference in our own cloud account. Sample claims for testing
                contain PHI, so they are de-identified before they leave the client environment, or the test harness runs inside the
                client's boundary.
              </p>
            </Callout>
            <Callout kind="trap">
              <p>Debug logs and model invocation logs. They quietly copy sensitive text into a place with weaker controls and no retention policy.</p>
            </Callout>
          </section>

          {/* ============ Compliance ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="compliance"
              icon={FileCheck2}
              title="Compliance names that are not alternatives"
              description="HIPAA says what to protect, the BAA allows you to hold PHI, HITRUST and SOC 2 prove you do it, and the client's TPRM review decides whether the deal proceeds."
            />
            <RefTable headers={["Name", "What it actually is"]} rows={COMPLIANCE} />
            <Callout kind="line">
              <p>
                HIPAA is the law that says what you must protect, HITRUST is the framework that proves you do, SOC 2 is an auditor's opinion
                on your controls. They are not alternatives to each other.
              </p>
            </Callout>
            <QAList
              items={[
                { q: "Where does PHI go in this design?", a: "Name every place it lands, including logs and model invocation logs, which is where people forget. Then show it never leaves the private network and the model provider does not train on it." },
                { q: "What is data residency and why does it matter?", a: "Where data is physically stored and processed. Some clients require US-only regions; it constrains which model regions and backup locations you can use." },
              ]}
            />
          </section>

          {/* ============ Payer AI rules ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="payer-ai"
              icon={Scale}
              title="AI rules specific to health plans"
              description="The questions a payer CIO or compliance lead asks first: who decides medical necessity, what the state regulator expects of our AI program, and where HIPAA is heading."
            />
            <RefTable
              title="Payer AI regulation, December 2026"
              headers={["Rule", "What it says", "So what for the design"]}
              rows={PAYER_AI}
              fresh="new"
              note={
                <>
                  The full payer regulatory map, including Section 1557 and the 2025 prior authorization pledge, is in the{" "}
                  <Link href="/executive/ai-playbook-health-plans#regulation" className="text-purple-300 underline">
                    AI Playbook for Health Plans
                  </Link>
                  .
                </>
              }
            />
            <Callout kind="line" fresh="new">
              <p>
                Across CMS, NAIC and the states the line is the same: AI may assist, a qualified person decides, and the evidence for each
                individual decision is kept. Design the review step and the audit trail first.
              </p>
            </Callout>
          </section>

          {/* ============ Step 8 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-8"
              stepLabel="Step 8"
              icon={KeyRound}
              title="Identity and access"
              description="Who and what can do which thing. Identity is the new perimeter: every request must say who it is and be checked against what it may do."
              core="Authentication separate from authorization. Services use short-lived role-based credentials, not long-lived keys. Tenant isolation sits below the application layer. Agents get the narrowest tools each step needs."
            />
            <SubSteps
              items={[
                { n: "8.1", title: "List every identity", text: "Client users, our staff, services, and agents. Agents are identities too, and the most over-permissioned ones." },
                { n: "8.2", title: "Authenticate each", text: "OIDC or SAML through the client's identity provider for people; roles and short-lived tokens for machines." },
                { n: "8.3", title: "Authorize with least privilege", text: "RBAC for most, ABAC where conditions matter, start from no access." },
                { n: "8.4", title: "Isolate tenants", text: "Enforced below the application and tested on every release." },
                { n: "8.5", title: "Manage the credential lifecycle", text: "SCIM provisioning, secrets rotation, expiry monitoring." },
                { n: "8.6", title: "Audit and review", text: "Immutable logs of who did what, and periodic recertification of who can see each client." },
              ]}
            />
            <Connects>
              The stakeholders from step 1 become roles, the tenant boundary from step 3 is enforced here, the audit trail answers the
              repudiation threat from STRIDE, and agent scoping connects to the tool design in step 6.
            </Connects>
            <ConceptGrid items={STEP8_CONCEPTS} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Authentication, authorization, access control" headers={["Term", "Question", "In practice"]} rows={AUTH_TERMS} />
              <RefTable title="Access models" headers={["Model", "Basis", "Trade-off"]} rows={ACCESS_MODELS} />
            </div>
            <RefTable
              title="Identity protocols and tokens"
              headers={["Thing", "What it is for"]}
              rows={PROTOCOLS}
              note="Common confusion worth getting right: OAuth authorizes, OIDC authenticates."
            />
            <RefTable title="The rest of identity" headers={["Area", "Practice", "Running example"]} rows={IDENTITY_REST} />
            <QAList
              items={[
                { q: "API keys or OAuth for a client integration?", a: "OAuth client credentials with short-lived tokens. A long-lived API key is a liability the day someone pastes it into a ticket." },
              ]}
            />
            <Callout kind="trap">
              <p>Expiring credentials and certificates discovered through a support ticket. Monitor expiry dates like any other metric.</p>
            </Callout>
          </section>

          {/* ============ Multi-tenancy ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="tenancy"
              icon={Users}
              title="Multi-tenancy and tenant isolation"
              description="The question a client security team will ask: what stops tenant A seeing tenant B? The answer has to be an enforcement point, not a code convention."
            />
            <RefTable title="Multi-tenancy models" headers={["Model", "Shape", "Trade-off"]} rows={TENANCY} />
            <Callout kind="example">
              <p>
                Each client gets its own production URL pointed only at its own data. The internal admin portal is a separate site, and staff
                see only the clients they are assigned to. A chat assistant has read tools only; any action that changes data goes through a
                human approval step.
              </p>
            </Callout>
            <QAList
              items={[
                { q: "What stops tenant A seeing tenant B?", a: "An enforcement point below the application: separate stores or database row-level security keyed on the tenant from the token. Then a test that tries to cross it on every release." },
              ]}
            />
          </section>

          {/* ============ Agents ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="agents"
              icon={Bot}
              title="Agents and prompt injection"
              description="An agent combines an identity problem (what can it do?) with an input problem (what can talk it into doing it?)."
            />
            <ConceptGrid items={AGENT_CONCEPTS} />
            <SubHeading>OWASP Top 10 for LLM Applications (2025 edition)</SubHeading>
            <RefTable
              headers={["Risk", "What it means here"]}
              rows={OWASP_LLM}
              note={
                <>
                  <NewBadge kind="updated" className="mr-1.5 text-[10px] px-1.5 py-0" />
                  OWASP Top 10 for Agentic Applications (2026) ranks ASI01 Agent Goal Hijack (indirect injection through email, documents,
                  tickets) first and ASI02 Tool Misuse second; ASI10 is Rogue Agents. Use both lists as a review checklist against the
                  trust boundary map.
                </>
              }
            />
            <QAList
              items={[
                { q: "How do you secure an agent?", a: "Scope tools per step, read-only by default, short-lived credentials, human approval for writes, and log every tool call." },
                { q: "How do you defend against prompt injection?", a: "Treat everything in a document as data. Keep instructions separate from content, give the model no tools that can write, validate output with code, and route anything odd to a human." },
              ]}
            />
          </section>

          {/* ============ Governance ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="governance"
              icon={Scale}
              title="AI governance standards to recognize"
              description="Security proves the system is protected. AI governance proves the organization knows what AI it runs, why, and who is accountable."
            />
            <ConceptGrid items={GOVERNANCE} />
          </section>

          <Callout kind="line" title="Related">
            <p>
              Audit logs vs operational logs and log retention are covered under observability on the{" "}
              <Link href={`${TECH_ROUTES.operations}#step-9`} className="text-purple-300 underline">
                Operations page
              </Link>
              . Integration status codes (401, 403, 429) are on the{" "}
              <Link href={`${TECH_ROUTES.architecture}#step-7`} className="text-purple-300 underline">
                Architecture page
              </Link>
              .
            </p>
          </Callout>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldAlert className="w-4 h-4" />
            <Network className="w-4 h-4" />
            Regulatory summaries here are orientation, not legal advice. Confirm obligations and dates with counsel.
          </div>

          <TechSectionNav current={TECH_ROUTES.security} />
        </div>
      </ContentPage>
    </PageLayout>
  );
}
