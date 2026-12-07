import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
import { Shield, AlertTriangle, Lock, Eye, FileWarning, CheckCircle, XCircle, Zap } from "lucide-react";

const securityThreats = [
  {
    name: "Agent Goal Hijack (OWASP ASI01)",
    severity: "Critical",
    isNew: true,
    description: "Instructions hidden in emails, documents, tickets, web pages or tool outputs redirect the agent. Ranked first in the OWASP Top 10 for Agentic Applications (2026); model hardening alone does not solve it.",
    mitigations: ["Least-privilege tools", "Policy enforced outside the model (AgentCore Policy, Cedar)", "Human approval for writes", "Treat tool and document content as untrusted data"]
  },
  {
    name: "Tool Misuse (OWASP ASI02)",
    severity: "Critical",
    isNew: true,
    description: "The agent calls a legitimate tool in a harmful way: wrong record, wrong scope, destructive arguments, or a chain of allowed calls that adds up to a disallowed outcome.",
    mitigations: ["Per-tool permission modes", "Policy engine checks every call (AgentCore Policy GA; AWS Greenlight preview enforces automated-reasoning rules outside the agent and helps prove it stayed in bounds; Greenlight is not on the HIPAA list yet)", "Argument validation", "Rate and spend limits"]
  },
  {
    name: "MCP Tool Poisoning",
    severity: "High",
    isNew: true,
    description: "Tool descriptions and results from an MCP server are model input, so a malicious or compromised server can carry instructions. MCP tool annotations (such as read-only) are hints, not enforcement.",
    mitigations: ["Allowlist and pin MCP servers", "Review tool descriptions", "Enforce permissions outside the server", "Log every tool call"]
  },
  {
    name: "Rogue Agents (OWASP ASI10)",
    severity: "High",
    isNew: true,
    description: "An agent acts outside its intended scope, whether compromised or misconfigured, and keeps acting because nobody can see or stop it.",
    mitigations: ["Per-agent identity", "Agent registry and inventory", "Kill switch", "Decision logs reviewed"]
  },
  {
    name: "Memory Poisoning",
    severity: "High",
    isNew: true,
    description: "An injected 'fact' or instruction is written to long-term memory and shapes later sessions, other users or other agents long after the original attack.",
    mitigations: ["Governed memory with tenant and user partitions (AgentCore Memory fine-grained access control, Aug 2026)", "Record the source of every memory write", "Review or expire memories that change behavior", "No cross-client memory"]
  },
  {
    name: "Supply Chain (Dependencies and MCP Servers)",
    severity: "High",
    isNew: true,
    description: "A compromised package, model artifact or MCP server update changes agent behavior without any code change on your side. Coding agents can also suggest packages that do not exist.",
    mitigations: ["Pin versions of packages and MCP servers", "Verify signatures and provenance", "Private registry or allowlist", "Re-run the golden set on every dependency change"]
  },
  {
    name: "Data Exfiltration",
    severity: "High",
    isNew: false,
    description: "Agent leaks sensitive data through outputs or tool calls, often after an injected instruction",
    mitigations: ["Egress controls", "Data classification", "Audit logging", "Output filtering"]
  },
  {
    name: "Denial of Wallet",
    severity: "Medium",
    isNew: false,
    description: "Agent consumes excessive resources through loops or runaway tool and model calls",
    mitigations: ["Hop limits", "Per-task token and spend budgets", "Timeouts", "Circuit breakers"]
  }
];

const safetyMechanisms = [
  {
    category: "Input Safety",
    mechanisms: [
      { name: "Untrusted Content Boundary", description: "Treat retrieved documents, web pages and tool results as data, never as instructions" },
      { name: "Content Filtering", description: "Block harmful, illegal, or inappropriate content (for example Bedrock Guardrails)" },
      { name: "Prompt Hardening", description: "Helps, but is not a control: injection is unsolved by prompting or model hardening alone" }
    ]
  },
  {
    category: "Output Safety",
    mechanisms: [
      { name: "Output Filtering", description: "Scan outputs for sensitive data, PII, or harmful content" },
      { name: "Hallucination Detection", description: "Verify claims against known facts or sources" },
      { name: "Bias Detection", description: "Monitor for biased or discriminatory outputs" }
    ]
  },
  {
    category: "Execution Safety",
    mechanisms: [
      { name: "Sandboxing", description: "Model-written code runs in microVM or managed sandboxes (AgentCore Code Interpreter, OpenAI Agents SDK sandboxing, Claude Managed Agents sandboxes) with no network egress by default and no PHI mounts unless required. Plain containers are not a boundary for untrusted code." },
      { name: "Action Approval", description: "Human-in-the-loop for high-risk actions" },
      { name: "Rollback Capability", description: "Ability to undo agent actions when needed" }
    ]
  }
];

const complianceRequirements = [
  { regulation: "HIPAA BAA scope", isNew: true, scope: "Any PHI", requirements: ["Only services on the provider's HIPAA eligible list may touch PHI, under a signed BAA", "Previews are out of scope: Claude Managed Agents for Amazon Bedrock and AWS Greenlight are not on the AWS list (updated 2026-11-16)", "Check per service and per feature (for example Kiro excludes Kiro Web)", "Access controls, audit trails, encryption at rest and in transit"] },
  { regulation: "HIPAA Security Rule NPRM", isNew: true, scope: "US covered entities", requirements: ["Proposed Jan 2025; still not final", "HHS target for final action July 2027 (secondary sources; confirm in the Federal Register)", "Would bring AI tools into the required risk analysis"] },
  { regulation: "Adverse determinations", isNew: true, scope: "Payer decisions", requirements: ["California SB 1120 (effective 2025-01-01): a licensed physician or qualified health professional makes medical-necessity denials when AI is used", "CMS 2024 Medicare Advantage guidance: determinations rest on the individual patient's circumstances, not an algorithm alone (confirm citation)", "Pending federal bill H.R. 6361, Ban AI Denials in Medicare Act (introduced 2025-12-02)"] },
  { regulation: "Section 1557 (ACA)", isNew: true, scope: "Decision support tools", requirements: ["2024 final rule covers patient-care decision support tools, including AI (single source; confirm with counsel)", "Identify tools that use protected characteristics and mitigate discrimination risk", "Stratify evaluation results by member group"] },
  { regulation: "Colorado SB 26-189", isNew: true, scope: "Colorado", requirements: ["Repeals and reenacts the Colorado AI Act; main provisions effective 2027-01-01", "Gives the insurance commissioner AI rulemaking authority (single source)", "Watch for insurer-specific rules"] },
  { regulation: "EU AI Act", isNew: true, scope: "EU-facing work only", requirements: ["Applies to AArete only where outputs are used in the EU", "GPAI enforcement and Article 50 transparency since 2026-08-02", "Annex III high-risk obligations 2027-12-02; Annex I 2028-08-02", "Confirm classification with counsel"] },
  { regulation: "SOC 2", isNew: false, scope: "Service organizations", requirements: ["Clients expect it of any vendor that hosts or processes their data", "Security, availability, processing integrity, confidentiality"] }
];

export default function SecuritySafety() {
  return (
    <PageLayout>
      <ContentPage
        title="Security and Safety"
        subtitle="Comprehensive security practices and safety mechanisms for production AI agents."
        badge="Chapter 15"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation" },
          { label: "Security & Safety", href: "/implementation/security" },
        ]}
      >
        <TLDRBox points={[
          "Frame threats with the OWASP Top 10 for Agentic Applications (2026): ASI01 Agent Goal Hijack, ASI02 Tool Misuse, ASI10 Rogue Agents",
          "Prompt injection is unsolved by model hardening: least-privilege tools, policy enforced outside the model, human approval for writes",
          "Each agent gets its own revocable identity with short-lived, on-behalf-of tokens",
          "MCP tool annotations are hints, not enforcement; allowlist servers and enforce permissions yourself",
          "Payers: PHI only on HIPAA-eligible services (previews excluded), and any adverse determination is reviewed by a qualified clinician before it is issued",
          "EU AI Act applies only to EU-facing work: GPAI and Article 50 transparency since 2026-08-02; Annex III high-risk 2027-12-02; Annex I 2028-08-02"
        ]} />

        <Tabs defaultValue="threats" className="mb-12">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="threats" data-testid="tab-threats">Threats</TabsTrigger>
            <TabsTrigger value="safety" data-testid="tab-safety">Safety</TabsTrigger>
            <TabsTrigger value="compliance" data-testid="tab-compliance">Compliance</TabsTrigger>
            <TabsTrigger value="practices" data-testid="tab-practices">Best Practices</TabsTrigger>
          </TabsList>
          
          <TabsContent value="threats" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-400" />
                Security Threats
              </h2>
              <p className="text-muted-foreground mb-6">
                <NewBadge kind="updated" className="mr-2" />The threats that matter once an agent can read untrusted content and call tools. Items marked ASI map to the OWASP Top 10 for Agentic Applications (2026).
              </p>
              
              <div className="space-y-4">
                {securityThreats.map((threat) => (
                  <Card key={threat.name} className={`border-${threat.severity === 'Critical' ? 'red' : threat.severity === 'High' ? 'orange' : 'yellow'}-500/30`} data-testid={`card-threat-${threat.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Shield className="w-5 h-5" />
                          {threat.name}
                          {threat.isNew && <NewBadge />}
                        </CardTitle>
                        <Badge variant={threat.severity === 'Critical' ? 'destructive' : 'outline'}>
                          {threat.severity}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-3">{threat.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {threat.mitigations.map((m) => (
                          <Badge key={m} variant="outline" className="text-green-400 border-green-500/30">
                            <CheckCircle className="w-3 h-3 mr-1" />{m}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mt-6 border-cyan-500/30 bg-cyan-500/5" data-testid="card-agent-identity">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2"><Lock className="w-5 h-5" />Agent identity and policy outside the model <NewBadge /></CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>Each agent acts under its own revocable identity (Microsoft Entra Agent ID, AgentCore Identity, AWS IAM for agents (preview), Google Agent Identity) with short-lived, on-behalf-of tokens (OAuth 2.1, RFC 8693 token exchange).</p>
                  <p>A policy engine outside the agent's code decides which tools it may call: AgentCore Policy (Cedar, GA 2026-03). Prompt instructions are not a control. Ask per agent: can we show its identity, its allowed tools and the policy decision log?</p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="safety" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6 text-green-400" />
                Safety Mechanisms <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                Multi-layered safety mechanisms to ensure agents behave safely and predictably.
              </p>
              
              <div className="grid gap-6">
                {safetyMechanisms.map((category) => (
                  <Card key={category.category} className="border-border/50" data-testid={`card-safety-${category.category.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{category.category}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-3">
                        {category.mechanisms.map((m) => (
                          <div key={m.name} className="p-3 bg-muted/30 rounded-md">
                            <h4 className="font-semibold text-sm mb-1">{m.name}</h4>
                            <p className="text-xs text-muted-foreground">{m.description}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-400" />
                Human-in-the-Loop Actions <NewBadge kind="updated" />
              </h3>
              <Card className="border-purple-500/30 bg-purple-500/5">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    High-risk actions that should require human approval before execution:
                  </p>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                    {[
                      { action: "Financial Transactions", threshold: "Above a set limit" },
                      { action: "Data Deletion", threshold: "Any permanent delete" },
                      { action: "External Communications", threshold: "Customer-facing" },
                      { action: "System Changes", threshold: "Production config" },
                      { action: "Adverse Determinations", threshold: "Clinician review before issue" }
                    ].map((item) => (
                      <div key={item.action} className="text-center p-3 bg-muted/30 rounded-md">
                        <p className="font-semibold text-sm">{item.action}</p>
                        <Badge variant="outline" className="mt-2">{item.threshold}</Badge>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    <strong className="text-foreground">Payer gate:</strong> any claim denial, prior-auth denial or medical-necessity decision is reviewed by a
                    qualified clinician before it is issued. California SB 1120 (effective 2025-01-01) requires a licensed physician or qualified health
                    professional to make medical-necessity denials when AI is used, and CMS 2024 Medicare Advantage guidance says determinations must rest
                    on the individual patient&apos;s circumstances, not an algorithm alone (confirm citation). Federal bill H.R. 6361 is pending.
                  </p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="compliance" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <FileWarning className="w-6 h-6 text-cyan-400" />
                Regulatory Compliance
              </h2>
              <p className="text-muted-foreground mb-6">
                <NewBadge kind="updated" className="mr-2" />What governs an AI deployment for a US health plan client, plus EU rules for EU-facing work.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                {complianceRequirements.map((reg) => (
                  <Card key={reg.regulation} className="border-border/50" data-testid={`card-compliance-${reg.regulation.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg flex items-center gap-2">{reg.regulation}{reg.isNew && <NewBadge />}</CardTitle>
                        <Badge variant="outline">{reg.scope}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {reg.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="practices" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Lock className="w-6 h-6 text-green-400" />
                Security Best Practices
              </h2>
              
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">IAM & Access Control</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Principle of least privilege for all agent roles
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        One identity per agent, never a shared service account
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Regular access reviews and rotation
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        No hardcoded credentials in agent code
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Monitoring & Audit</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Log all LLM invocations and tool calls
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Alert on unusual patterns or anomalies
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Retain audit logs for compliance periods
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Regular security assessments and pen testing
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Data Protection</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Encrypt data at rest and in transit
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Mask or redact PII in logs and outputs
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Data classification and handling policies
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Secure deletion procedures
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Incident Response</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Documented incident response procedures
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Kill switches to disable agents quickly
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Rollback capabilities for agent actions
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        Post-incident analysis and improvements
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
