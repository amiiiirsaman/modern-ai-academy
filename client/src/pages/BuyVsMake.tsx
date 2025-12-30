import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import TLDRBox from "@/components/TLDRBox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Scale, BarChart3, Settings, Layers, Puzzle, 
  AlertCircle, CheckCircle
} from "lucide-react";

interface FeatureListProps {
  items: string[];
  icon?: typeof CheckCircle;
  color?: string;
}

function FeatureList({ items, icon: Icon = CheckCircle, color = "green" }: FeatureListProps) {
  const colorClasses: Record<string, string> = {
    green: "text-green-400",
    blue: "text-blue-400",
    purple: "text-purple-400",
    cyan: "text-cyan-400",
    orange: "text-orange-400",
    yellow: "text-yellow-400",
    indigo: "text-indigo-400"
  };
  return (
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${colorClasses[color]}`} />
          <span className="text-sm text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function BuyVsMake() {
  return (
    <PageLayout>
      <ContentPage
        title="Buy vs Make Decision Framework"
        subtitle="Strategic framework for evaluating pre-built agent platforms versus custom development, including metrics, configurability, and integration considerations."
        badge="Decision Framework"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Agent Frameworks", href: "/services/strands" },
          { label: "Buy vs Make", href: "/services/buy-vs-make" },
        ]}
      >
        <TLDRBox points={[
          "Pre-built agents offer 2-4 week deployment vs 3-6 months for custom development",
          "Year 1 costs: $50K-200K (buy) vs $300K-1M+ (make) - factor in maintenance FTEs",
          "Key metrics to evaluate: 85-95% task completion, 90-98% response accuracy, p95 latency under 3s",
          "LLM changes have highest impact on orchestration and RAG layers - verify vendor handles regression testing",
          "BYOC (Bring Your Own Components) support varies - vector DBs and tools are common, custom UI is limited"
        ]} />

        <section className="mb-8" data-testid="section-buy-vs-make">
          <Card className="border-purple-500/30 bg-purple-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Scale className="w-5 h-5 text-purple-400" />
                Pre-Built Agents Decision Framework
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                When evaluating pre-built agent platforms versus custom development, consider these key factors 
                and how LLM changes impact your organization.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-buy-vs-make">
                  <thead className="bg-purple-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Factor</th>
                      <th className="text-center py-2 px-3 font-medium">Buy (Pre-Built)</th>
                      <th className="text-center py-2 px-3 font-medium">Make (Custom)</th>
                      <th className="text-left py-2 px-3 font-medium">Decision Tip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 text-muted-foreground">Time to Value</td>
                      <td className="text-center py-2 px-3 text-green-400">2-4 weeks</td>
                      <td className="text-center py-2 px-3 text-yellow-400">3-6 months</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Buy if POC needed in under 30 days</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-muted-foreground">LLM Swap Complexity</td>
                      <td className="text-center py-2 px-3 text-green-400">Vendor handles</td>
                      <td className="text-center py-2 px-3 text-red-400">Full regression testing</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Buy if you expect model upgrades quarterly</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-muted-foreground">Total Cost (Year 1)</td>
                      <td className="text-center py-2 px-3 text-yellow-400">$50K-200K</td>
                      <td className="text-center py-2 px-3 text-red-400">$300K-1M+</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Make only if unique IP is strategic</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-muted-foreground">Customization Depth</td>
                      <td className="text-center py-2 px-3 text-yellow-400">70-85%</td>
                      <td className="text-center py-2 px-3 text-green-400">100%</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Make if core workflow is truly unique</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-muted-foreground">Maintenance Burden</td>
                      <td className="text-center py-2 px-3 text-green-400">0.5 FTE</td>
                      <td className="text-center py-2 px-3 text-red-400">2-4 FTEs</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Buy if AI/ML team is under 5 people</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-muted-foreground">Prompt Engineering</td>
                      <td className="text-center py-2 px-3 text-green-400">Pre-optimized</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Requires expertise</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Buy if no dedicated prompt engineers</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Agent Maturity & Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Key metrics to evaluate when assessing pre-built agent reliability and accuracy in production deployments.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-metrics">
                  <thead className="bg-blue-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Metric Category</th>
                      <th className="text-left py-2 px-3 font-medium">Key Metrics</th>
                      <th className="text-center py-2 px-3 font-medium">Target Range</th>
                      <th className="text-left py-2 px-3 font-medium">Evaluation Tip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Task Completion</td>
                      <td className="py-2 px-3 text-muted-foreground">Success rate, partial completion, failure rate</td>
                      <td className="text-center py-2 px-3 text-green-400">85-95%</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ask for live deployment stats, not just benchmarks</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Response Accuracy</td>
                      <td className="py-2 px-3 text-muted-foreground">Factual correctness, hallucination rate, citation accuracy</td>
                      <td className="text-center py-2 px-3 text-green-400">90-98%</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Request customer case studies with verified metrics</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Latency</td>
                      <td className="py-2 px-3 text-muted-foreground">p50, p95, p99 response times</td>
                      <td className="text-center py-2 px-3 text-yellow-400">p95 under 3s</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Test with your data volume during evaluation</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Tool Execution</td>
                      <td className="py-2 px-3 text-muted-foreground">Correct tool selection, parameter accuracy</td>
                      <td className="text-center py-2 px-3 text-green-400">92-99%</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify with your specific API integrations</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">User Satisfaction</td>
                      <td className="py-2 px-3 text-muted-foreground">CSAT, NPS, thumbs up/down ratio</td>
                      <td className="text-center py-2 px-3 text-green-400">4.2+ / 5.0</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ask for aggregated feedback from similar industries</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Error Recovery</td>
                      <td className="py-2 px-3 text-muted-foreground">Self-correction rate, graceful degradation</td>
                      <td className="text-center py-2 px-3 text-yellow-400">70-85%</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Test edge cases and malformed inputs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-orange-500/30 bg-orange-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="w-5 h-5 text-orange-400" />
                Agent Configurability: Out-of-the-Box vs Customization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Understanding the real effort required to deploy and maintain agents. Know where no-code ends and custom development begins.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-configurability">
                  <thead className="bg-orange-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Configuration Type</th>
                      <th className="text-left py-2 px-3 font-medium">Typical Capabilities</th>
                      <th className="text-center py-2 px-3 font-medium">Effort Level</th>
                      <th className="text-left py-2 px-3 font-medium">When You Hit the Limit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 font-medium text-green-400">No-Code Config</td>
                      <td className="py-2 px-3 text-muted-foreground">Prompt templates, persona settings, knowledge base upload, pre-built connectors</td>
                      <td className="text-center py-2 px-3">
                        <Badge variant="secondary" className="bg-green-500/20 text-green-300">Hours</Badge>
                      </td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Need custom data transformations or complex logic</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-yellow-400">Low-Code Config</td>
                      <td className="py-2 px-3 text-muted-foreground">Visual workflow builder, conditional logic, API mapping, custom fields</td>
                      <td className="text-center py-2 px-3">
                        <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300">Days</Badge>
                      </td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Need custom UI, complex orchestration, or new models</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-orange-400">Pro Services</td>
                      <td className="py-2 px-3 text-muted-foreground">Custom agents, bespoke integrations, model fine-tuning, UI customization</td>
                      <td className="text-center py-2 px-3">
                        <Badge variant="secondary" className="bg-orange-500/20 text-orange-300">Weeks</Badge>
                      </td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Need on-premise deployment or regulatory compliance</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-red-400">Custom Dev</td>
                      <td className="py-2 px-3 text-muted-foreground">Full source access, custom models, unique architectures, white-label</td>
                      <td className="text-center py-2 px-3">
                        <Badge variant="secondary" className="bg-red-500/20 text-red-300">Months</Badge>
                      </td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Platform fundamentally cannot support your use case</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <Card className="border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-medium text-yellow-300 text-sm mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Questions to Ask Vendors
                  </h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>What percentage of customers require professional services engagement?</li>
                    <li>What is the average time from contract to first production agent?</li>
                    <li>Can you provide examples of requests that exceeded platform capabilities?</li>
                    <li>What is the typical ratio of no-code vs pro-services implementations?</li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                System Architecture & LLM Change Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Understanding how platform layers interact and the downstream impact when LLMs are updated or swapped.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-architecture">
                  <thead className="bg-cyan-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Layer</th>
                      <th className="text-left py-2 px-3 font-medium">Communication Method</th>
                      <th className="text-center py-2 px-3 font-medium">LLM Change Impact</th>
                      <th className="text-left py-2 px-3 font-medium">Integration Tip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">UI Agent Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">REST API, WebSocket for streaming</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Medium</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify API versioning and backward compatibility guarantees</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Orchestration Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">Internal event bus, async queues</td>
                      <td className="text-center py-2 px-3 text-red-400">High</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ask about prompt regression testing when models change</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Tool Execution Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">Function calling API, JSON schemas</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Medium</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Confirm tool schemas are model-agnostic</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Knowledge/RAG Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">Vector DB queries, embedding APIs</td>
                      <td className="text-center py-2 px-3 text-red-400">High</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Embedding model changes require full re-indexing</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Workflow Engine</td>
                      <td className="py-2 px-3 text-muted-foreground">Webhook triggers, state machines</td>
                      <td className="text-center py-2 px-3 text-green-400">Low</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ensure workflows are LLM-independent</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Data/Database Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">SQL/NoSQL queries, data pipelines</td>
                      <td className="text-center py-2 px-3 text-green-400">Low</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify schema stability across model versions</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/30 bg-indigo-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Puzzle className="w-5 h-5 text-indigo-400" />
                Custom Component Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Understand what components customers can bring and integrate with pre-built agent platforms.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-integration">
                  <thead className="bg-indigo-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Component Type</th>
                      <th className="text-center py-2 px-3 font-medium">BYOC Support</th>
                      <th className="text-left py-2 px-3 font-medium">Integration Method</th>
                      <th className="text-left py-2 px-3 font-medium">Consideration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Custom LLMs</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Varies</td>
                      <td className="py-2 px-3 text-muted-foreground">OpenAI-compatible API, custom endpoints</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Check if fine-tuned models are supported</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Vector Databases</td>
                      <td className="text-center py-2 px-3 text-green-400">Common</td>
                      <td className="py-2 px-3 text-muted-foreground">Pinecone, Weaviate, Qdrant, pgvector</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify embedding dimension compatibility</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Custom Tools/APIs</td>
                      <td className="text-center py-2 px-3 text-green-400">Standard</td>
                      <td className="py-2 px-3 text-muted-foreground">OpenAPI spec, custom function definitions</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Check authentication method support (OAuth, API keys)</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Identity Providers</td>
                      <td className="text-center py-2 px-3 text-green-400">Common</td>
                      <td className="py-2 px-3 text-muted-foreground">SAML, OIDC, SCIM</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify attribute mapping for RBAC</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Observability Stack</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Varies</td>
                      <td className="py-2 px-3 text-muted-foreground">OpenTelemetry, Datadog, Splunk</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Check trace context propagation support</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Custom UI Components</td>
                      <td className="text-center py-2 px-3 text-red-400">Limited</td>
                      <td className="py-2 px-3 text-muted-foreground">Embed SDK, iFrame, white-label</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ask about CSS customization depth</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Card className="border-indigo-500/20 bg-indigo-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-medium text-indigo-300 text-sm mb-2">API Documentation Access</h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    Critical questions about inter-layer APIs:
                  </p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>Are internal APIs documented and accessible for custom integrations?</li>
                    <li>What is the API versioning strategy and deprecation policy?</li>
                    <li>Can customers subscribe to webhooks for real-time event streaming?</li>
                    <li>Is there a sandbox environment for integration testing?</li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Scale className="w-5 h-5 text-purple-400" />
                Decision Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-300 mb-3">Choose Buy (Pre-Built) When:</h4>
                  <FeatureList 
                    items={[
                      "Need POC in under 30 days",
                      "AI/ML team is under 5 people",
                      "Expect quarterly model upgrades",
                      "No dedicated prompt engineers",
                      "Standard enterprise use cases"
                    ]}
                    color="green"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-orange-300 mb-3">Choose Make (Custom) When:</h4>
                  <FeatureList 
                    items={[
                      "Core workflow is truly unique",
                      "Building strategic IP/competitive advantage",
                      "Have 2-4 FTEs for ongoing maintenance",
                      "Need 100% customization depth",
                      "Regulatory requirements mandate full control"
                    ]}
                    color="orange"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
