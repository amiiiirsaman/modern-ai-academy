import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Building2, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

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
          <Card className="border-slate-500/20 bg-slate-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-slate-400" />
                Explore Enterprise AI Topics
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-28"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem 
                      key={chapter.num} 
                      value={`chapter-${chapter.num}`}
                      className="border border-slate-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-slate-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-500 to-zinc-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-slate-500/10">Chapter {chapter.num}</Badge>
                          </div>
                          <span className="text-lg font-semibold text-left">{chapter.title}</span>
                          <Badge variant="secondary" className="ml-auto mr-2 shrink-0">
                            {chapter.topics.length} topics
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <Accordion type="multiple" className="space-y-2 mt-2">
                          {chapter.topics.map((topic, topicIdx) => (
                            <AccordionItem 
                              key={topicIdx} 
                              value={`topic-${chapter.num}-${topicIdx}`}
                              className="border border-border/50 rounded-md px-3 bg-muted/30"
                              data-testid={`accordion-topic-${chapter.num}-${topicIdx}`}
                            >
                              <AccordionTrigger className="hover:no-underline py-3 text-sm" data-testid={`trigger-topic-${chapter.num}-${topicIdx}`}>
                                <div className="flex items-center gap-2">
                                  <ChevronRight className="w-4 h-4 text-slate-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-slate-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                                      <div>
                                        <span className="font-medium text-foreground text-sm">{item.title}</span>
                                        <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
