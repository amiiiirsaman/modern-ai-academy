import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Building2, CheckCircle2 } from "lucide-react";

const chapters = [
  {
    num: 28,
    title: "Enterprise AI Platforms",
    icon: Building2,
    topics: [
      {
        name: "Enterprise Requirements",
        items: [
          { title: "Security and Compliance", desc: "SOC 2, HIPAA, GDPR, FedRAMP. Data residency requirements. Audit logging. Encryption at rest and in transit." },
          { title: "Governance", desc: "Centralized policy management. Model approval workflows. Usage tracking and quotas. Cost allocation." },
          { title: "Integration", desc: "Connect with existing enterprise systems: SSO, LDAP, ServiceNow, Salesforce, SAP. API gateway integration." },
          { title: "Support and SLAs", desc: "Enterprise support agreements. Guaranteed uptime. Dedicated account teams. Priority issue resolution." }
        ]
      },
      {
        name: "Platform Options",
        items: [
          { title: "AWS Bedrock", desc: "Access multiple models through unified API. Enterprise security built-in. Integrates with AWS ecosystem. Guardrails and agents." },
          { title: "Azure OpenAI", desc: "GPT-4 and GPT-4o with Azure security. Private endpoints. Regional deployment. Microsoft support." },
          { title: "Google Vertex AI", desc: "Gemini models plus Model Garden. AutoML and custom training. Google Cloud integration." },
          { title: "Databricks", desc: "MLflow for experiment tracking. Model serving. Data lakehouse integration. Good for existing Databricks users." }
        ]
      },
      {
        name: "Build vs Buy",
        items: [
          { title: "Managed Services Benefits", desc: "Faster time to value. Reduced operational burden. Automatic updates. Provider expertise." },
          { title: "Self-Hosting Benefits", desc: "Full control. No per-token costs at scale. Data privacy. Customization flexibility." },
          { title: "Hybrid Approach", desc: "Use managed services for most needs. Self-host for sensitive workloads or cost optimization." },
          { title: "Decision Factors", desc: "Volume, latency requirements, data sensitivity, team expertise, compliance needs. No one-size-fits-all." }
        ]
      },
      {
        name: "Change Management",
        items: [
          { title: "Stakeholder Buy-In", desc: "Executive sponsorship essential. Demonstrate value early. Address concerns proactively." },
          { title: "Training and Enablement", desc: "Train employees on AI tools. Prompt engineering basics. Use case identification." },
          { title: "Center of Excellence", desc: "Dedicated AI team. Best practices, reusable components, governance. Scale expertise across organization." },
          { title: "Measuring Success", desc: "Define KPIs: productivity gains, cost reduction, quality improvement. Track and communicate wins." }
        ]
      },
      {
        name: "Risk Management",
        items: [
          { title: "AI Risk Framework", desc: "Adopt NIST AI RMF or similar. Identify, assess, mitigate risks. Ongoing monitoring." },
          { title: "Model Risk", desc: "Model failures, biases, hallucinations. Testing, monitoring, human oversight. Incident response planning." },
          { title: "Vendor Risk", desc: "Provider dependency. Pricing changes. Service disruptions. Multi-provider strategy." },
          { title: "Regulatory Risk", desc: "EU AI Act, state laws, industry regulations. Stay current. Plan for compliance requirements." }
        ]
      }
    ]
  }
];

export default function GenAIEnterprise() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XII"
        title="Enterprise AI Platforms"
        description="Navigate enterprise AI adoption with guidance on security, governance, platform selection, change management, and risk mitigation for large-scale deployments."
        gradientColors="from-slate-500 to-zinc-500"
      >
        <div className="space-y-8">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-slate-500/20 bg-slate-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-500 to-zinc-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-1">Chapter {chapter.num}</Badge>
                      <CardTitle className="text-xl">{chapter.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" className="space-y-2">
                    {chapter.topics.map((topic, topicIdx) => (
                      <AccordionItem key={topicIdx} value={`${chapter.num}-${topicIdx}`} className="border border-border/50 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline" data-testid={`accordion-${chapter.num}-${topicIdx}`}>
                          <span className="text-left font-medium">{topic.name}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3 pt-2">
                            {topic.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex gap-3">
                                <CheckCircle2 className="w-4 h-4 text-slate-400 mt-1 shrink-0" />
                                <div>
                                  <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                  <span className="text-muted-foreground">{item.desc}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
