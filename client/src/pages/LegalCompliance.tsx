import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { NewBadge } from "@/components/NewBadge";
import { Scale, Shield, FileText, Globe, CheckCircle2, Lightbulb, AlertTriangle, Zap, Gavel, Lock, BookOpen, HeartPulse } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "License Check First", desc: "Verify the license before commercial use. Current open-weight models ship under Apache 2.0, MIT and custom vendor licenses (Muse, Ergo, Kimi), each with its own terms.", color: "text-amber-400", updated: true },
  { icon: AlertTriangle, title: "GDPR Right to Delete", desc: "Agent memory and logs must be deletable upon user request. Build this from day one.", color: "text-red-400" },
  { icon: Scale, title: "Company is Liable", desc: "The deploying company is typically liable for AI errors, not the model provider.", color: "text-blue-400" },
  { icon: Shield, title: "AI-Generated Content", desc: "In the US, pure AI output cannot be copyrighted. Human authorship required.", color: "text-green-400" },
];

const privacyRegulations = [
  { regulation: "GDPR", jurisdiction: "EU", scope: "Personal data processing", keyRights: "Right to erasure, data portability, consent", penalty: "Up to 4% global revenue" },
  { regulation: "CCPA", jurisdiction: "California, US", scope: "CA resident personal info", keyRights: "Right to know, delete, opt-out of sale", penalty: "Up to $7,500 per intentional violation (CPI-adjusted; confirm current CPPA amounts)" },
  { regulation: "HIPAA", jurisdiction: "US", scope: "Protected health information", keyRights: "Privacy, security, breach notification", penalty: "Annual cap per violation category, inflation-adjusted under 45 CFR 102.3; confirm current cap" },
];

const modelLicenses = [
  { license: "Apache 2.0", type: "Permissive", commercial: "Yes", restrictions: "Minimal: attribution, patent grant included", examples: "Gemma 4, gpt-oss, Muse Glimmer, Mistral Small 4 (single source)" },
  { license: "MIT", type: "Permissive", commercial: "Yes", restrictions: "Minimal: include license text", examples: "DeepSeek V4" },
  { license: "Kimi K3.1 Pro license", type: "Custom (MIT-style)", commercial: "Yes*", restrictions: "Conditions for large operators; read the terms", examples: "Kimi K3.1 Pro (Moonshot)" },
  { license: "Muse Model License", type: "Custom (Meta)", commercial: "Yes*", restrictions: "Custom use terms; legal review before commercial use", examples: "Muse Spark Open" },
  { license: "Amazon Ergo Open-Weights License", type: "Custom (Amazon)", commercial: "Yes*", restrictions: "Custom use terms; legal review before self-hosting", examples: "Amazon Ergo (also served on Bedrock)" },
  { license: "Llama Community (legacy)", type: "Restrictive", commercial: "Yes*", restrictions: "No use if >700M MAU", examples: "Llama 3 / Llama 4 (last Llama generation)" },
  { license: "OpenRAIL", type: "Responsible AI", commercial: "Yes*", restrictions: "Use restrictions (no harm)", examples: "Stable Diffusion" },
  { license: "CC BY-NC", type: "Non-Commercial", commercial: "No", restrictions: "Non-commercial only", examples: "Some research models" },
];

const euAiActRiskLevels = [
  { risk: "Unacceptable", status: "Banned", examples: "Social scoring, real-time biometric ID in public", requirements: "Prohibited", timeline: "Since 2025-02-02; nudifier and CSAM apps added 2026-12-02" },
  { risk: "High", status: "Regulated", examples: "Life and health insurance risk assessment and pricing for natural persons (Annex III 5(c)), medical devices, critical infrastructure, employment AI", requirements: "Conformity assessment, logging, human oversight", timeline: "Annex III 2027-12-02; Annex I 2028-08-02" },
  { risk: "Limited", status: "Transparency", examples: "Chatbots, emotion recognition, deepfakes", requirements: "Chatbot disclosure, machine-readable marking, deepfake labels (Article 50)", timeline: "2026-08-02" },
  { risk: "Minimal", status: "No restrictions", examples: "AI video games, spam filters, inventory management", requirements: "None (voluntary codes)", timeline: "N/A" },
];

const healthPlanRules = [
  { rule: "CMS Medicare Advantage coverage rule (CMS-4201-F, 42 CFR 422.101(b)(6) and (c)) and CMS FAQ of 2024-02-06", status: "In force (contract year 2024 onward)", what: "MA plans may use algorithms or AI to assist coverage decisions, but medical-necessity determinations must be based on the individual patient's medical history, physician recommendations and clinical notes, not a larger data set. An algorithm alone cannot terminate post-acute services or deny an inpatient admission, and it may not apply criteria beyond publicly posted coverage criteria.", source: "AAMC (aamc.org/advocacy-policy/washington-highlights/cms-addresses-use-ai-medicare-advantage-plans); McDermott Will & Emery (mwe.com/?p=268109); Norton Rose Fulbright FAQ summary", isNew: true },
  { rule: "California SB 1120 (Physicians Make Decisions Act)", status: "Effective 2025-01-01", what: "Medical-necessity denials, delays or modifications must be made by a licensed physician or qualified clinician; AI may not supplant that judgment. Binds health plans, disability insurers and the UM vendors they contract with.", source: "sd13.senate.ca.gov" },
  { rule: "NAIC Model Bulletin on Use of AI Systems by Insurers", status: "Adopted by NAIC Dec 2023; 24 states plus D.C. as of spring 2026", what: "Insurers need a written AI Systems (AIS) Program covering governance, risk management, third-party vendors and testing for unfair discrimination. Confirm the current state list on the NAIC tracker.", source: "content.naic.org; Mayer Brown, April 2026" },
  { rule: "CMS-0057-F (Interoperability and Prior Authorization)", status: "APIs due 2027-01-01", what: "MA, Medicaid, CHIP and QHP payers must run FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs.", source: "CMS fact sheet, 2024-01-17; Federal Register, 2024-02-08" },
  { rule: "CMS WISeR model", status: "2026-01-01 to 2031-12-31", what: "Voluntary CMMI model testing technology-assisted (including AI) prior authorization in Original Medicare in six states.", source: "DLA Piper, 2026-01" },
  { rule: "ACA Section 1557 final rule (2024)", status: "In force", what: "Covered entities must identify and mitigate discrimination risk in patient care decision support tools, including AI (45 CFR 92.210).", source: "industry-update 5.3 (single source); confirm in 45 CFR 92" },
  { rule: "HIPAA Security Rule NPRM (Jan 2025)", status: "Still proposed; final action targeted July 2027", what: "Would bring AI tools into the required risk analysis. Not final; plan for it, do not cite it as law.", source: "Secondary sources; confirm in the Federal Register" },
  { rule: "Colorado SB 26-189", status: "Signed 2026-05-14; effective 2027-01-01", what: "Replaces the Colorado AI Act and gives the insurance commissioner AI rulemaking authority.", source: "Finnegan, 2026" },
];

const sections = [
  {
    title: "Intellectual Property (IP) Considerations",
    icon: FileText,
    items: [
      { title: "Training data: the 2025 rulings", updated: true, desc: "Bartz v. Anthropic (N.D. Cal., June 2025): training on lawfully acquired books was fair use, but keeping pirated copies was not; the case settled for $1.5B in September 2025. Kadrey v. Meta (N.D. Cal., June 2025): judgment for Meta on that record, with the court stressing market harm could change the result in other cases. Thomson Reuters v. Ross (D. Del., February 2025): fair use rejected for a competing, non-generative legal research tool. New York Times v. OpenAI continues. Confirm 2026 appellate status before citing." },
      { title: "What the rulings mean for a buyer", updated: true, desc: "Fair use for training now turns on how data was acquired and on market harm, not a blanket yes or no. Ask vendors how training data was sourced, and prefer providers that offer IP indemnification for outputs." },
      { title: "Output Ownership", updated: true, desc: "US Copyright Office: AI-generated content without significant human authorship cannot be copyrighted. Thaler v. Perlmutter: the D.C. Circuit affirmed in March 2025 that a work must have a human author. Implication: competitors can copy purely AI-generated content. Mitigation: substantial human creative input, editing and selection, documented." },
      { title: "Code Generation IP", updated: true, desc: "Doe v. GitHub (Copilot): most claims were dismissed in 2024; confirm the current appeal status. Enterprise risk remains that generated code reproduces licensed snippets. Best practices: tools with IP indemnification, license scanning on AI-written code, provenance tracking." },
      { title: "IP Policies for Employees", desc: "Update employment contracts to address AI-generated work. Key clauses: Company owns AI-assisted work product. Employees must disclose AI tool usage. Prohibition on inputting confidential data into external AI. Requirements for human review of AI outputs. Consult legal counsel to draft AI-specific IP policies." }
    ]
  },
  {
    title: "Data Privacy & Compliance",
    icon: Lock,
    items: [
      { title: "GDPR Requirements", updated: true, desc: "General Data Protection Regulation (EU). Core principles: Lawfulness, purpose limitation, data minimization, accuracy, storage limitation. Key rights: Right to erasure ('right to be forgotten'): users can request deletion. Right to data portability: export in machine-readable format. Automated decisions: meaningful information about the logic involved (Arts. 13-15) and the Article 22 right to human intervention. AI implications: Agent memory must be deletable. Training data may require consent. Penalties: Up to 4% of global annual revenue or €20M, whichever is higher." },
      { title: "CCPA/CPRA Compliance", desc: "California Consumer Privacy Act (CCPA) + California Privacy Rights Act (CPRA). Applies to: Businesses serving CA residents above a revenue threshold (originally $25M, CPI-adjusted; confirm current figure) OR handling 100K+ consumers' data. Requirements: Disclose data collection practices. Provide opt-out of data 'sale' or 'sharing'. Honor deletion requests within 45 days. AI relevance: User interactions may constitute personal information. Must delete user-specific agent memory on request. Penalties: per-violation fines (originally $2,500 / $7,500, CPI-adjusted; confirm current CPPA amounts)." },
      { title: "HIPAA for Healthcare AI", updated: true, desc: "Applies to covered entities (health plans, providers, clearinghouses) and their business associates. Baseline: encryption at rest and in transit, access controls and audit logs, breach notification within 60 days, and a BAA with every vendor that touches PHI. AI architecture rule: send PHI only to services named in your BAA scope (for example Amazon Bedrock and AgentCore on the AWS HIPAA eligible list updated 2026-11-16; Gemini Enterprise Agent Platform GA features on the Google Cloud BAA list updated 2026-11-11; Microsoft Foundry services as confirmed in the Service Trust Portal). Never send PHI to consumer AI tools or preview features. Self-host open-weight models only when BAA-covered managed services cannot meet the requirement. The BAA does not cover your configuration: logging, retention and access to prompts and agent memory remain your responsibility." },
      { title: "Data Residency Requirements", updated: true, desc: "For US payer work, keep PHI in US cloud regions and confirm that cross-region inference (for example Bedrock cross-region inference profiles) stays within US regions. EU personal data falls under GDPR transfer rules (adequacy decisions, the EU-US Data Privacy Framework, or standard contractual clauses). Pin regions in infrastructure code and audit them." },
      { title: "Consent Management", desc: "Separate consent for training from consent for inference, record each consent with timestamp and version, and make withdrawal easy. Using customer data to train models draws the most scrutiny." }
    ]
  },
  {
    title: "The Regulatory Landscape",
    icon: Globe,
    items: [
      { title: "EU AI Act Overview", desc: "World's first comprehensive AI regulation. Risk-based approach: Unacceptable (banned), High (regulated), Limited (transparency), Minimal (no restrictions). Applies to: AI systems placed on EU market, regardless of provider location. Key obligations for high-risk AI: Risk management system. Data governance requirements. Technical documentation. Human oversight capabilities. Accuracy, robustness, cybersecurity. Timeline (as amended by the Digital Omnibus, in force 2026-07-27): prohibitions Feb 2025; GPAI obligations Aug 2025; AI Office enforcement and Article 50 transparency Aug 2, 2026 (GPAI fines up to 3% of global turnover); nudifier/CSAM ban Dec 2, 2026; high-risk Annex III Dec 2, 2027; Annex I Aug 2, 2028.", updated: true },
      { title: "US federal posture (Dec 2026)", desc: "No federal preemption statute. EO 14365 created a DOJ AI Litigation Task Force that challenges state laws, but an executive order cannot itself override them; a preemption bill has stalled since June 2026. NIST AI RMF 1.0 (Jan 2023) is still current, with the GenAI Profile (NIST AI 600-1, July 2024); a revision is announced but no draft was out as of 2026-10-30. The October 2023 executive order is superseded (legacy).", updated: true },
      { title: "Sector-Specific US Regulations", desc: "FDA: AI that meets the device definition needs 510(k), De Novo or PMA clearance. FTC: AI making deceptive claims violates FTC Act. State laws: Colorado SB 26-189 (replaces the 2024 AI Act; effective Jan 1, 2027; drops mandatory risk-management programs and annual impact assessments for employers). California SB 53 in force since Jan 1, 2026. Texas TRAIGA in effect 2026. NYC Local Law 144 (automated employment decision tools). Patchwork approach: no unified federal AI law yet.", updated: true },
      { title: "Preparing for Compliance", desc: "Build compliance from the start: retrofitting is expensive. Key actions: Conduct AI system inventory. Classify by risk level (EU AI Act categories). Implement logging and audit trails. Document training data provenance. Establish human oversight mechanisms. Create incident response procedures. Regular compliance audits. Budget compliance work explicitly for high-risk applications. Partner with legal counsel specializing in AI/tech law." }
    ]
  },
  {
    title: "Model Licensing",
    icon: BookOpen,
    items: [
      { title: "Permissive Licenses (Apache 2.0, MIT)", desc: "Most flexible for commercial use. Apache 2.0: Requires attribution, patent grant included. MIT: Minimal requirements, just include license text. Examples: Gemma 4, gpt-oss, Muse Glimmer (Apache 2.0); DeepSeek V4 (MIT). Safe for enterprise use: no usage restrictions. Still check for dataset licensing issues (training data may have different terms). Recommended: Default choice for commercial applications." },
      { title: "Custom vendor licenses", updated: true, desc: "The leading 2026 open-weight models use vendor licenses: Muse Model License (Muse Spark Open), Amazon Ergo Open-Weights License, and Kimi K3.1 Pro's MIT-style license with conditions for large operators. Each has its own use and attribution terms; route every one through legal review. The Llama Community License (700M MAU limit) applies only to legacy Llama models; Llama 4 was the last generation." },
      { title: "OpenRAIL Licenses", desc: "Responsible AI License used by Stability AI and others. Permissive for commercial use but with behavioral restrictions. Prohibited uses: Generating illegal content. Exploiting minors. Generating false information presented as fact. Discrimination or harassment. Enforcement: License violation, potential legal action. Read the specific use restrictions carefully: they vary by model." },
      { title: "License Compliance Best Practices", desc: "Maintain a model license registry: Model name, version, license type. Permitted uses and restrictions. Expiration or review dates. Download date and source. Approval status for your use case. Process: Legal review before using new models. Regular audits of production models. Alert system for license changes. Plan for model replacement if license changes. Some vendors offer commercial licenses for otherwise restricted models: evaluate ROI." },
      { title: "Indemnification", updated: true, desc: "Some AI providers offer IP indemnification. Microsoft Copilot: Indemnifies customers against IP claims for outputs. Google Cloud: generative AI indemnification on Gemini Enterprise Agent Platform. OpenAI: Enterprise tier includes IP indemnification. Amazon: indemnification for Amazon first-party models on Bedrock (check the current service terms per model). Value: Shifts legal risk from your company to provider. Cost: Usually requires enterprise/premium tier. Recommendation: Strongly consider indemnified options for customer-facing production use." }
    ]
  },
  {
    title: "Liability & Accountability",
    icon: Gavel,
    items: [
      { title: "Who is Liable for AI Errors?", desc: "The company deploying the AI is typically liable, not the model provider; providers disclaim liability in their terms. Deployers owe a duty of care to end users, and negligence turns on whether they took reasonable care. Case law is still developing." },
      { title: "EU Product Liability Directive (EU) 2024/2853", updated: true, desc: "Treats software and AI systems as products, so strict (no-fault) liability applies to defective AI. It covers products placed on the market after the 9 December 2026 transposition deadline. Courts can presume defect or causation where technical complexity makes proof excessively difficult, and damages include data loss. Member-state transposition is uneven (Jones Day, June 2026; Inside Privacy, August 2026)." },
      { title: "Terms of Service & Disclaimers", desc: "Essential legal protections. Key elements: AI limitations disclosure ('AI may make errors'). No guarantee of accuracy or completeness. User responsibility to verify critical information. Limitation of liability clauses. Indemnification for user misuse. Important: Disclaimers don't eliminate all liability, especially for gross negligence or intentional harm. Work with legal counsel to draft AI-specific terms. Update terms as capabilities and risks change." },
      { title: "Insurance Considerations", desc: "Traditional policies may not cover AI-specific risks. Evaluate: Professional liability (E&O): covers AI service errors? Cyber liability: covers AI-related breaches? Product liability: covers AI as a 'product'? D&O insurance: covers executive decisions on AI deployment? Emerging: AI-specific insurance products from AIG, Munich Re, others. Actions: Review existing policies with broker. Document AI risk management practices. Consider supplemental AI-specific coverage." },
      { title: "Documentation & Audit Trails", desc: "Critical for legal defense and compliance. Document: Model selection rationale. Testing and validation results. Human oversight procedures. Incident response protocols. User complaints and resolutions. Retention: Keep logs for regulatory retention periods (varies by industry). Immutable logging: write-once (WORM) storage such as S3 Object Lock. Regular audits of AI system behavior. Documentation demonstrates 'reasonable care': key to negligence defense." },
      { title: "Working with Legal Counsel", desc: "Use counsel with technology, IP and health insurance regulatory experience for AI policy, vendor contracts (BAAs, indemnities), compliance assessments and incident response planning." }
    ]
  }
];

export default function LegalCompliance() {
  return (
    <PageLayout>
      <ContentPage
        badge="Production & Ops"
        title="Legal, Compliance & IP"
        description="The legal constraints on AI for a US health plan practice: CMS and state rules on AI in coverage decisions, HIPAA and privacy law, the EU AI Act, intellectual property, model licensing and liability."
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
                        {"updated" in tip && tip.updated ? <NewBadge kind="updated" className="mt-1" /> : null}
                        <p className="text-xs text-muted-foreground mt-1">{tip.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-indigo-500/20" data-testid="table-health-plan-rules">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <HeartPulse className="w-5 h-5 text-indigo-400" />
                Health plan AI rules <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                The rules that decide whether a payer AI use case can ship. Check each against the client's states and lines of business.
              </p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>What it requires</TableHead>
                    <TableHead>Source</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {healthPlanRules.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-health-plan-rule-${idx}`}>
                      <TableCell className="font-medium">{row.rule}{"isNew" in row && row.isNew ? <> <NewBadge /></> : null}</TableCell>
                      <TableCell className="text-sm">{row.status}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.what}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{row.source}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20" data-testid="table-privacy">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Lock className="w-5 h-5 text-indigo-400" />
                Data Privacy Regulations <NewBadge kind="updated" />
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
                EU AI Act Risk Classification <NewBadge kind="updated" />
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
                Model License Comparison <NewBadge kind="updated" />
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
                          <span className="font-medium text-foreground">{item.title}{"updated" in item && item.updated && <> <NewBadge kind="updated" /></>}:</span>{" "}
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
