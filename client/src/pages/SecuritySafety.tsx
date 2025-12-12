import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Shield, AlertTriangle, Lock, Eye, FileWarning, CheckCircle, XCircle, Zap } from "lucide-react";

const securityThreats = [
  {
    name: "Prompt Injection",
    severity: "Critical",
    description: "Malicious inputs that manipulate agent behavior or extract sensitive information",
    mitigations: ["Input validation", "Instruction hierarchy", "Output filtering", "Sandboxed execution"]
  },
  {
    name: "Data Exfiltration",
    severity: "High",
    description: "Agent inadvertently leaks sensitive data through outputs or tool calls",
    mitigations: ["Output filtering", "Data classification", "Audit logging", "Access controls"]
  },
  {
    name: "Tool Abuse",
    severity: "High",
    description: "Agent misuses tools to perform unintended or harmful actions",
    mitigations: ["Least privilege", "Action approval workflows", "Rate limiting", "Tool whitelisting"]
  },
  {
    name: "Privilege Escalation",
    severity: "Critical",
    description: "Agent gains access to resources beyond its intended scope",
    mitigations: ["IAM least privilege", "Role-based access", "Scope boundaries", "Audit trails"]
  },
  {
    name: "Denial of Service",
    severity: "Medium",
    description: "Agent consumes excessive resources through infinite loops or excessive API calls",
    mitigations: ["Iteration limits", "Token budgets", "Timeout controls", "Circuit breakers"]
  }
];

const safetyMechanisms = [
  {
    category: "Input Safety",
    mechanisms: [
      { name: "Input Validation", description: "Validate and sanitize all user inputs before processing" },
      { name: "Content Filtering", description: "Block harmful, illegal, or inappropriate content" },
      { name: "Prompt Hardening", description: "Structure prompts to resist injection attacks" }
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
      { name: "Sandboxing", description: "Execute code and tools in isolated environments" },
      { name: "Action Approval", description: "Human-in-the-loop for high-risk actions" },
      { name: "Rollback Capability", description: "Ability to undo agent actions when needed" }
    ]
  }
];

const complianceRequirements = [
  { regulation: "GDPR", scope: "EU data protection", requirements: ["Data minimization", "Right to erasure", "Consent management", "Data processing records"] },
  { regulation: "HIPAA", scope: "US healthcare", requirements: ["PHI protection", "Access controls", "Audit trails", "Encryption at rest/transit"] },
  { regulation: "SOC 2", scope: "Service organizations", requirements: ["Security controls", "Availability", "Processing integrity", "Confidentiality"] },
  { regulation: "PCI DSS", scope: "Payment data", requirements: ["Cardholder data protection", "Access control", "Network security", "Vulnerability management"] }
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
          "Critical threats: Prompt injection, data exfiltration, tool abuse, privilege escalation",
          "Defense in depth: Input validation + output filtering + sandboxing + audit logging",
          "Human-in-the-loop for high-risk actions: financial transactions, data deletion, external comms",
          "IAM least privilege: agents should have minimum permissions required for their tasks",
          "Compliance: GDPR (EU), HIPAA (healthcare), SOC 2 (services), PCI DSS (payments)"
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
                Key security threats to consider when deploying AI agents in production environments.
              </p>
              
              <div className="space-y-4">
                {securityThreats.map((threat) => (
                  <Card key={threat.name} className={`border-${threat.severity === 'Critical' ? 'red' : threat.severity === 'High' ? 'orange' : 'yellow'}-500/30`} data-testid={`card-threat-${threat.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Shield className="w-5 h-5" />
                          {threat.name}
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
            </section>
          </TabsContent>
          
          <TabsContent value="safety" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6 text-green-400" />
                Safety Mechanisms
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
                Human-in-the-Loop Actions
              </h3>
              <Card className="border-purple-500/30 bg-purple-500/5">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    High-risk actions that should require human approval before execution:
                  </p>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {[
                      { action: "Financial Transactions", threshold: ">$1,000" },
                      { action: "Data Deletion", threshold: "Any permanent delete" },
                      { action: "External Communications", threshold: "Customer-facing" },
                      { action: "System Changes", threshold: "Production config" }
                    ].map((item) => (
                      <div key={item.action} className="text-center p-3 bg-muted/30 rounded-md">
                        <p className="font-semibold text-sm">{item.action}</p>
                        <Badge variant="outline" className="mt-2">{item.threshold}</Badge>
                      </div>
                    ))}
                  </div>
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
                Key regulations that may apply to AI agent deployments in different industries.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                {complianceRequirements.map((reg) => (
                  <Card key={reg.regulation} className="border-border/50" data-testid={`card-compliance-${reg.regulation.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{reg.regulation}</CardTitle>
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
                        Separate IAM roles for different agent capabilities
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
