import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Scale, Shield, FileText, Globe, CheckCircle2, Lightbulb, AlertTriangle, Zap, Gavel, Lock, BookOpen } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "License Check First", desc: "Always verify model license before commercial use. Llama has 700M MAU restrictions.", color: "text-amber-400" },
  { icon: AlertTriangle, title: "GDPR Right to Delete", desc: "Agent memory and logs must be deletable upon user request. Build this from day one.", color: "text-red-400" },
  { icon: Scale, title: "Company is Liable", desc: "The deploying company is typically liable for AI errors, not the model provider.", color: "text-blue-400" },
  { icon: Shield, title: "AI-Generated Content", desc: "In the US, pure AI output cannot be copyrighted. Human authorship required.", color: "text-green-400" },
];

const privacyRegulations = [
  { regulation: "GDPR", jurisdiction: "EU", scope: "Personal data processing", keyRights: "Right to erasure, data portability, consent", penalty: "Up to 4% global revenue" },
  { regulation: "CCPA", jurisdiction: "California, US", scope: "CA resident personal info", keyRights: "Right to know, delete, opt-out of sale", penalty: "Up to $7,500 per violation" },
  { regulation: "HIPAA", jurisdiction: "US", scope: "Protected health information", keyRights: "Privacy, security, breach notification", penalty: "Up to $1.5M per category/year" },
  { regulation: "PIPEDA", jurisdiction: "Canada", scope: "Commercial activity data", keyRights: "Consent, access, accuracy", penalty: "Up to $100K CAD" },
  { regulation: "LGPD", jurisdiction: "Brazil", scope: "Personal data processing", keyRights: "Similar to GDPR", penalty: "Up to 2% revenue (50M BRL cap)" },
];

const modelLicenses = [
  { license: "Apache 2.0", type: "Permissive", commercial: "Yes", restrictions: "Minimal - attribution required", examples: "Mistral, Falcon, StableLM" },
  { license: "MIT", type: "Permissive", commercial: "Yes", restrictions: "Minimal - include license", examples: "Many HuggingFace models" },
  { license: "Llama 3 Community", type: "Restrictive", commercial: "Yes*", restrictions: "No use if >700M MAU", examples: "Llama 3, Llama 3.1" },
  { license: "OpenRAIL", type: "Responsible AI", commercial: "Yes*", restrictions: "Use restrictions (no harm)", examples: "Stable Diffusion" },
  { license: "CC BY-NC", type: "Non-Commercial", commercial: "No", restrictions: "Non-commercial only", examples: "Some research models" },
];

const euAiActRiskLevels = [
  { risk: "Unacceptable", status: "Banned", examples: "Social scoring, real-time biometric ID in public", requirements: "Prohibited", timeline: "2024" },
  { risk: "High", status: "Regulated", examples: "Medical devices, critical infrastructure, employment AI", requirements: "Conformity assessment, logging, human oversight", timeline: "2025-2026" },
  { risk: "Limited", status: "Transparency", examples: "Chatbots, emotion recognition, deepfakes", requirements: "Must disclose AI nature to users", timeline: "2025" },
  { risk: "Minimal", status: "No restrictions", examples: "AI video games, spam filters, inventory management", requirements: "None (voluntary codes)", timeline: "N/A" },
];

const sections = [
  {
    title: "Intellectual Property (IP) Considerations",
    icon: FileText,
    items: [
      { title: "Training Data Legal Risks", desc: "Training on copyrighted material creates significant legal exposure. The New York Times v. OpenAI (2023) lawsuit alleges copyright infringement from training on news articles. Getty Images v. Stability AI challenges image training. Fair use doctrine is highly ambiguous for AI—courts haven't established clear precedent. Best practice: Use licensed datasets (Common Crawl with permission, licensed image libraries) or data you own." },
      { title: "The Fair Use Question", desc: "Fair use considers: purpose (commercial vs. educational), nature of work, amount used, market impact. AI training is transformative (new use case) but consumes entire works and may impact markets. No definitive legal ruling yet. Courts are split on whether training constitutes fair use. Conservative approach: Assume training requires licensing unless clearly public domain." },
      { title: "Output Ownership", desc: "US Copyright Office: AI-generated content without significant human authorship cannot be copyrighted. Thaler v. Perlmutter (2023): Confirmed AI cannot be an 'author' under US law. Implications: Competitors can freely copy purely AI-generated content. Mitigation: Ensure substantial human creative input, editing, selection. Document human contribution to establish authorship." },
      { title: "Code Generation IP", desc: "GitHub Copilot trained on public repositories—some open-source licensed. Copilot lawsuit (ongoing): Claims GPL code appears in outputs without attribution. Enterprise risk: AI-generated code may inadvertently include copyrighted snippets. Best practices: Use tools with indemnification (Copilot Enterprise), review AI code for license compliance, maintain code provenance tracking." },
      { title: "IP Policies for Employees", desc: "Update employment contracts to address AI-generated work. Key clauses: Company owns AI-assisted work product. Employees must disclose AI tool usage. Prohibition on inputting confidential data into external AI. Requirements for human review of AI outputs. Consult legal counsel to draft AI-specific IP policies." }
    ]
  },
  {
    title: "Data Privacy & Compliance",
    icon: Lock,
    items: [
      { title: "GDPR Requirements", desc: "General Data Protection Regulation (EU). Core principles: Lawfulness, purpose limitation, data minimization, accuracy, storage limitation. Key rights: Right to erasure ('right to be forgotten')—users can request deletion. Right to data portability—export in machine-readable format. Right to explanation—explain automated decisions. AI implications: Agent memory must be deletable. Training data may require consent. Penalties: Up to 4% of global annual revenue or €20M, whichever is higher." },
      { title: "CCPA/CPRA Compliance", desc: "California Consumer Privacy Act (CCPA) + California Privacy Rights Act (CPRA). Applies to: Businesses serving CA residents with $25M+ revenue OR 100K+ consumers' data. Requirements: Disclose data collection practices. Provide opt-out of data 'sale' or 'sharing'. Honor deletion requests within 45 days. AI relevance: User interactions may constitute personal information. Must delete user-specific agent memory on request. Penalties: $2,500 per unintentional, $7,500 per intentional violation." },
      { title: "HIPAA for Healthcare AI", desc: "Health Insurance Portability and Accountability Act. Applies to: Covered entities (healthcare providers, insurers) and their business associates. PHI (Protected Health Information) requirements: Encryption at rest and in transit. Access controls and audit logs. Breach notification within 60 days. Business Associate Agreements (BAAs) with all vendors. AI implications: Use HIPAA-eligible cloud services (AWS, Azure, GCP all offer). No PHI in prompts to general LLM APIs. On-premise or private deployment for sensitive use cases." },
      { title: "Data Residency Requirements", desc: "Many countries require data to stay within borders. China: Cybersecurity Law requires local storage and security review for cross-border transfers. Russia: Data localization law requires citizen data stored domestically. EU: GDPR restricts transfers to countries without 'adequate' protection. Implementation: Configure cloud regions appropriately. AWS: Use specific regions (eu-west-1, eu-central-1 for EU). Use data residency controls in major clouds. Consider local inference for sensitive workloads." },
      { title: "Consent Management", desc: "AI systems often require explicit consent. Types: Opt-in (explicit consent required before processing). Opt-out (default processing, user can withdraw). Implied (inferred from actions—risky for sensitive data). Best practices: Clear privacy policy explaining AI data use. Granular consent (separate for training vs. inference). Easy withdrawal mechanism. Record consent with timestamp and version. Consent for AI training is increasingly scrutinized—LinkedIn, Meta faced backlash." }
    ]
  },
  {
    title: "The Regulatory Landscape",
    icon: Globe,
    items: [
      { title: "EU AI Act Overview", desc: "World's first comprehensive AI regulation. Risk-based approach: Unacceptable (banned), High (regulated), Limited (transparency), Minimal (no restrictions). Applies to: AI systems placed on EU market, regardless of provider location. Key obligations for high-risk AI: Risk management system. Data governance requirements. Technical documentation. Human oversight capabilities. Accuracy, robustness, cybersecurity. Timeline: Entered force August 2024. Prohibitions effective February 2025. High-risk rules fully enforceable by August 2026." },
      { title: "US Executive Order on AI (Oct 2023)", desc: "Biden administration's AI safety framework. Key provisions: Dual-use foundation models must share safety test results with government. Standards for AI red-teaming and safety evaluation. Guidelines for AI in federal government. Focus on AI workforce development. Not legislation—can be modified by future administrations. Sets direction for potential federal AI law. NIST tasked with developing AI standards and guidelines." },
      { title: "Sector-Specific US Regulations", desc: "FDA: AI/ML in medical devices requires 510(k) or PMA approval. SEC: AI trading systems subject to existing market regulations. FTC: AI making deceptive claims violates FTC Act. State laws: Colorado AI Act (employment decisions). NYC Local Law 144 (automated employment decision tools). Several states considering comprehensive AI bills. Patchwork approach—no unified federal AI law yet." },
      { title: "China AI Regulations", desc: "Algorithmic Recommendation Regulations (2022): Users can opt-out of personalization. Generative AI Measures (2023): Registration required for public-facing generative AI. Content must align with 'socialist core values'. Deep synthesis (deepfake) labeling requirements. Data localization and security review. Practical impact: Western AI services largely blocked. Chinese companies must comply with extensive content controls." },
      { title: "Preparing for Compliance", desc: "Build compliance from the start—retrofitting is expensive. Key actions: Conduct AI system inventory. Classify by risk level (EU AI Act categories). Implement logging and audit trails. Document training data provenance. Establish human oversight mechanisms. Create incident response procedures. Regular compliance audits. Budget: Compliance costs 10-20% of AI project budget for high-risk applications. Partner with legal counsel specializing in AI/tech law." }
    ]
  },
  {
    title: "Model Licensing",
    icon: BookOpen,
    items: [
      { title: "Permissive Licenses (Apache 2.0, MIT)", desc: "Most flexible for commercial use. Apache 2.0: Requires attribution, patent grant included. MIT: Minimal requirements, just include license text. Examples: Mistral models (Apache 2.0), Falcon (Apache 2.0). Safe for enterprise use—no usage restrictions. Still check for dataset licensing issues (training data may have different terms). Recommended: Default choice for commercial applications." },
      { title: "Llama Community License", desc: "Meta's custom license for Llama 2/3 models. Key terms: Free for research and commercial use. Restriction: Cannot use if you have >700M monthly active users. Must include 'Built with Llama' attribution. Cannot use to train other LLMs (without permission). Implications: Fine for most companies. Major platforms (Google, Microsoft scale) would need separate license. Check current version—terms evolve with each release." },
      { title: "OpenRAIL Licenses", desc: "Responsible AI License used by Stability AI and others. Permissive for commercial use but with behavioral restrictions. Prohibited uses: Generating illegal content. Exploiting minors. Generating false information presented as fact. Discrimination or harassment. Enforcement: License violation, potential legal action. Read the specific use restrictions carefully—they vary by model." },
      { title: "License Compliance Best Practices", desc: "Maintain a model license registry: Model name, version, license type. Permitted uses and restrictions. Expiration or review dates. Download date and source. Approval status for your use case. Process: Legal review before using new models. Regular audits of production models. Alert system for license changes. Plan for model replacement if license changes. Some vendors offer commercial licenses for otherwise restricted models—evaluate ROI." },
      { title: "Indemnification", desc: "Some AI providers offer IP indemnification. Microsoft Copilot: Indemnifies customers against IP claims for outputs. Google Cloud: Similar indemnification for Vertex AI. OpenAI: Enterprise tier includes IP indemnification. Amazon: Bedrock includes Titan model indemnification. Value: Shifts legal risk from your company to provider. Cost: Usually requires enterprise/premium tier. Recommendation: Strongly consider indemnified options for customer-facing production use." }
    ]
  },
  {
    title: "Liability & Accountability",
    icon: Gavel,
    items: [
      { title: "Who is Liable for AI Errors?", desc: "Current legal framework: The company deploying the AI is typically liable, not the model provider. Model providers disclaim liability in terms of service. Deployers have duty of care to end users. Product liability: AI as a 'product' vs. 'service' distinction matters. Negligence: Did deployer take reasonable care? Vicarious liability: Employer liable for employee actions—does this extend to AI 'actions'? Evolving area—case law is still developing." },
      { title: "Terms of Service & Disclaimers", desc: "Essential legal protections. Key elements: AI limitations disclosure ('AI may make errors'). No guarantee of accuracy or completeness. User responsibility to verify critical information. Limitation of liability clauses. Indemnification for user misuse. Important: Disclaimers don't eliminate all liability, especially for gross negligence or intentional harm. Work with legal counsel to draft AI-specific terms. Update terms as capabilities and risks change." },
      { title: "Insurance Considerations", desc: "Traditional policies may not cover AI-specific risks. Evaluate: Professional liability (E&O)—covers AI service errors? Cyber liability—covers AI-related breaches? Product liability—covers AI as a 'product'? D&O insurance—covers executive decisions on AI deployment? Emerging: AI-specific insurance products from AIG, Munich Re, others. Actions: Review existing policies with broker. Document AI risk management practices. Consider supplemental AI-specific coverage." },
      { title: "Documentation & Audit Trails", desc: "Critical for legal defense and compliance. Document: Model selection rationale. Testing and validation results. Human oversight procedures. Incident response protocols. User complaints and resolutions. Retention: Keep logs for regulatory retention periods (varies by industry). Immutable logging—append-only or blockchain-backed. Regular audits of AI system behavior. Documentation demonstrates 'reasonable care'—key to negligence defense." },
      { title: "Working with Legal Counsel", desc: "AI requires specialized legal expertise. Find counsel with: Technology/IP law background. AI-specific experience. Industry knowledge (healthcare, finance, etc.). Key engagements: Initial AI strategy review. Policy and contract drafting. Regulatory compliance assessment. Incident response planning. Ongoing advisory as regulations evolve. Budget: Legal costs 5-10% of major AI initiatives. Investment pays off in avoided liability and regulatory penalties." }
    ]
  }
];

export default function LegalCompliance() {
  return (
    <PageLayout>
      <ContentPage
        badge="Production & Ops"
        title="Legal, Compliance & IP"
        description="Navigate the complex legal landscape of AI: intellectual property, data privacy regulations (GDPR, CCPA, HIPAA), the EU AI Act, model licensing, and liability frameworks."
        gradientColors="from-indigo-500 to-purple-500"
      >
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-indigo-500/20 bg-indigo-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="pt-4">
                    <div className="flex flex-row items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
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

          <Card className="border-indigo-500/20" data-testid="table-privacy">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Lock className="w-5 h-5 text-indigo-400" />
                Data Privacy Regulations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Regulation</TableHead>
                    <TableHead>Jurisdiction</TableHead>
                    <TableHead>Scope</TableHead>
                    <TableHead>Key Rights</TableHead>
                    <TableHead>Penalty</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {privacyRegulations.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-privacy-${idx}`}>
                      <TableCell className="font-medium">{row.regulation}</TableCell>
                      <TableCell>{row.jurisdiction}</TableCell>
                      <TableCell>{row.scope}</TableCell>
                      <TableCell className="text-muted-foreground">{row.keyRights}</TableCell>
                      <TableCell><Badge className="bg-red-500/20 text-red-300">{row.penalty}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20" data-testid="table-eu-ai-act">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Globe className="w-5 h-5 text-indigo-400" />
                EU AI Act Risk Classification
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Examples</TableHead>
                    <TableHead>Requirements</TableHead>
                    <TableHead>Timeline</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {euAiActRiskLevels.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-euai-${idx}`}>
                      <TableCell className="font-medium">{row.risk}</TableCell>
                      <TableCell>
                        <Badge className={
                          row.risk === "Unacceptable" ? "bg-red-500/20 text-red-300" :
                          row.risk === "High" ? "bg-orange-500/20 text-orange-300" :
                          row.risk === "Limited" ? "bg-yellow-500/20 text-yellow-300" :
                          "bg-green-500/20 text-green-300"
                        }>{row.status}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{row.examples}</TableCell>
                      <TableCell>{row.requirements}</TableCell>
                      <TableCell>{row.timeline}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20" data-testid="table-licenses">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                Model License Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>License</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Commercial Use</TableHead>
                    <TableHead>Restrictions</TableHead>
                    <TableHead>Examples</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {modelLicenses.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-license-${idx}`}>
                      <TableCell className="font-medium">{row.license}</TableCell>
                      <TableCell><Badge variant="outline">{row.type}</Badge></TableCell>
                      <TableCell>
                        <Badge className={row.commercial === "Yes" ? "bg-green-500/20 text-green-300" : row.commercial === "No" ? "bg-red-500/20 text-red-300" : "bg-yellow-500/20 text-yellow-300"}>
                          {row.commercial}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{row.restrictions}</TableCell>
                      <TableCell>{row.examples}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {sections.map((section, sectionIdx) => {
            const Icon = section.icon;
            return (
              <Card key={sectionIdx} className="border-indigo-500/20 bg-indigo-500/5" data-testid={`card-section-${sectionIdx}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-xl leading-tight">{section.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {section.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-lg bg-background/50">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-1 shrink-0" />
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
