import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Server, Cloud, Briefcase, GitBranch, FileSearch, Users,
  Presentation, Rocket, RefreshCw, Database, Lightbulb, Network,
  CheckCircle2, Sparkles, ArrowRight, Quote, ListOrdered,
  Building2, Target, Globe, Handshake, MessageSquare
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

export default function ExecutiveBook3() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 3 of 5"
        title="Consulting & Architecture Excellence"
        description="Chapters 31-45: Master enterprise AI architecture, consulting methodologies from top firms, business development, and thought leadership."
        gradientColors="from-violet-500 to-purple-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Architecture & Consulting Mastery"
            events={[
              { year: "Phase 1", title: "Architecture (Ch 31-32)", description: "Enterprise AI systems, multi-cloud, hybrid" },
              { year: "Phase 2", title: "Consulting (Ch 33-36)", description: "Methodologies, problem-solving, strategy" },
              { year: "Phase 3", title: "Development (Ch 37-40)", description: "Business development, transformation" },
              { year: "Phase 4", title: "Analytics (Ch 41-42)", description: "Data strategy, innovation management" },
              { year: "Phase 5", title: "Leadership (Ch 43-45)", description: "Client excellence, thought leadership" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 3"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-violet-400", "text-purple-400"]}
            items={[
              { label: "McKinsey 7S", values: ["Strategy, Structure, Systems", "Ch 33, 40"] },
              { label: "BCG Consulting", values: ["Problem-Solving, Cases", "Ch 34, 35"] },
              { label: "AWS/Azure/GCP", values: ["Multi-Cloud Architecture", "Ch 31, 32"] },
              { label: "TOGAF", values: ["Enterprise Architecture", "Ch 31"] },
              { label: "Thought Leadership", values: ["Positioning & Influence", "Ch 44, 45"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 3 Excellence Stack"
          layers={[
            { title: "Executive Influence", subtitle: "Chapters 43-45", color: "from-amber-500/20 to-amber-600/20", items: ["Client Excellence", "Thought Leadership", "Networking"] },
            { title: "Analytics & Innovation", subtitle: "Chapters 41-42", color: "from-purple-500/20 to-purple-600/20", items: ["Data Strategy", "Innovation Mgmt", "Tech Leadership"] },
            { title: "Business Development", subtitle: "Chapters 37-40", color: "from-blue-500/20 to-blue-600/20", items: ["Sales Excellence", "Proposals", "Transformation"] },
            { title: "Consulting Excellence", subtitle: "Chapters 33-36", color: "from-green-500/20 to-green-600/20", items: ["Methodology", "Problem-Solving", "Client Engagement"] },
            { title: "Enterprise Architecture", subtitle: "Chapters 31-32", color: "from-violet-500/20 to-violet-600/20", items: ["AI Architecture", "Multi-Cloud", "Hybrid Systems"] },
          ]}
        />

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-violet-500/50 text-violet-400">
            Part IV: Chapters 31-45
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Enterprise Architecture & Consulting Excellence</h2>
          <p className="text-muted-foreground">
            Design scalable AI systems and master consulting methodologies from McKinsey, BCG, and top firms.
          </p>
        </div>

        <Card className="mb-8 border-violet-500/20" id="chapter-31" data-testid="chapter-31">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-violet-500/20 to-purple-500/20">
                <Server className="w-5 h-5 text-violet-400" />
              </div>
              <Badge variant="outline" className="border-violet-500/30">Chapter 31</Badge>
            </div>
            <CardTitle className="text-xl">Advanced Enterprise AI Architecture & Global Systems</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Enterprise AI architecture provides the foundation for scalable, reliable, and secure AI systems 
              across global operations. Executives must understand architectural principles and reference patterns.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-31-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-31-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30">31.1</Badge>
                    <span>Enterprise AI Architecture Principles</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-violet-400 mb-2">Modularity & Composability</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground">
                        <li>Teams work independently</li>
                        <li>Facilitates testing and debugging</li>
                        <li>Enables component reuse</li>
                        <li>Simplifies maintenance</li>
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-violet-400 mb-2">Scalability & Performance</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground">
                        <li>Horizontal and vertical scaling</li>
                        <li>Elastic compute resources</li>
                        <li>Distributed processing</li>
                        <li>Global distribution</li>
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-violet-400 mb-2">Reliability & Resilience</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground">
                        <li>No single point of failure</li>
                        <li>Graceful degradation</li>
                        <li>Automatic failover</li>
                        <li>Circuit breakers</li>
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-violet-400 mb-2">Security & Privacy</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground">
                        <li>Defense in depth</li>
                        <li>Least privilege access</li>
                        <li>Encryption everywhere</li>
                        <li>Adversarial protection</li>
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-31-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-31-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30">31.2</Badge>
                    <span>Reference Architectures for Enterprise AI</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <Tabs defaultValue="batch" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-background/50">
                      <TabsTrigger value="batch" data-testid="tab-batch">Batch</TabsTrigger>
                      <TabsTrigger value="realtime" data-testid="tab-realtime">Real-Time</TabsTrigger>
                      <TabsTrigger value="mlops" data-testid="tab-mlops">MLOps</TabsTrigger>
                    </TabsList>
                    <TabsContent value="batch" className="mt-4">
                      <div className="grid gap-2">
                        {["Data ingestion from various sources", "Data lake and warehouse storage", 
                          "Feature engineering pipelines", "Model training infrastructure",
                          "Model registry and versioning"].map((item, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 rounded bg-card/30 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                            <span className="text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="realtime" className="mt-4">
                      <div className="grid gap-2">
                        {["Event streaming (Kafka, Kinesis)", "Real-time feature computation",
                          "Model serving infrastructure", "API gateway and load balancing",
                          "Caching and monitoring"].map((item, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 rounded bg-card/30 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-blue-400" />
                            <span className="text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="mlops" className="mt-4">
                      <div className="grid gap-2">
                        {["Version control for code and data", "CI/CD pipelines for ML",
                          "Experiment tracking", "Model registry and deployment",
                          "Drift detection and retraining"].map((item, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 rounded bg-card/30 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-purple-400" />
                            <span className="text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card className="mb-8 border-blue-500/20" id="chapter-32" data-testid="chapter-32">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                <Cloud className="w-5 h-5 text-blue-400" />
              </div>
              <Badge variant="outline" className="border-blue-500/30">Chapter 32</Badge>
            </div>
            <CardTitle className="text-xl">Multi-Cloud and Hybrid AI Architecture</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Multi-cloud and hybrid architectures provide flexibility, resilience, and best-of-breed capabilities.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-green-500/20 bg-green-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-green-400 mb-2">Multi-Cloud Benefits</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Best-of-breed AI services</li>
                    <li>Reduced vendor lock-in</li>
                    <li>Geographic compliance</li>
                    <li>Cost optimization</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-blue-500/20 bg-blue-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-blue-400 mb-2">Key Patterns</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Abstraction layer (Terraform, K8s)</li>
                    <li>Data fabric across clouds</li>
                    <li>Service mesh (Istio, Linkerd)</li>
                    <li>Federated learning</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        <div className="mb-8 p-4 rounded-lg bg-gradient-to-r from-violet-500/10 to-blue-500/10 border border-violet-500/20">
          <h4 className="font-semibold text-violet-400 mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Executive Tips: Architecture Excellence (Ch 31-32)
          </h4>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Design for failure:</strong> Assume every component will fail—build redundancy and graceful degradation from day one.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Multi-cloud ≠ complexity:</strong> Use abstraction layers (Terraform, K8s) to manage complexity—don't manually configure each cloud.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Feature stores are essential:</strong> Centralize feature engineering—reuse across models reduces time-to-production by 40-60%.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Keep sensitive data on-prem:</strong> Hybrid architecture lets you use cloud AI services while keeping PII/PHI in your data center.</span>
            </div>
          </div>
        </div>

        <Card className="mb-8 border-green-500/20" id="chapter-33" data-testid="chapter-33">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                <Briefcase className="w-5 h-5 text-green-400" />
              </div>
              <Badge variant="outline" className="border-green-500/30">Chapter 33</Badge>
            </div>
            <CardTitle className="text-xl">Consulting Excellence & Methodology Mastery</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Consulting excellence draws from methodologies developed by McKinsey, BCG, Bain, and top firms.
            </p>

            <div className="p-4 rounded-lg border border-green-500/20 bg-gradient-to-r from-green-500/5 to-emerald-500/5">
              <div className="flex items-start gap-3">
                <Quote className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                <blockquote className="text-muted-foreground italic">
                  "The consulting approach emphasizes hypothesis-driven analysis, structured communication, 
                  and client-centric value creation—principles that apply to any executive role."
                </blockquote>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-semibold text-green-400">Structured Problem-Solving</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>MECE Principle (Mutually Exclusive, Collectively Exhaustive)</li>
                  <li>Issue trees and hypothesis trees</li>
                  <li>80/20 analysis and prioritization</li>
                  <li>Synthesis and recommendations</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-green-400">Client Engagement</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Stakeholder management</li>
                  <li>Executive communication</li>
                  <li>Change management</li>
                  <li>Value realization tracking</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-amber-500/20" id="chapter-34" data-testid="chapter-34">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <GitBranch className="w-5 h-5 text-amber-400" />
                <Badge variant="outline" className="border-amber-500/30">Ch 34</Badge>
              </div>
              <CardTitle className="text-lg">MECE & Problem Solving</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Problem definition</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Hypothesis generation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Analysis design</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Synthesis</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/20" id="chapter-35" data-testid="chapter-35">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <FileSearch className="w-5 h-5 text-cyan-400" />
                <Badge variant="outline" className="border-cyan-500/30">Ch 35</Badge>
              </div>
              <CardTitle className="text-lg">Case Interview Mastery</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Market sizing</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Profitability analysis</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>M&A evaluation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Operations improvement</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" id="chapter-36" data-testid="chapter-36">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 36</Badge>
              </div>
              <CardTitle className="text-lg">AI Strategy Consulting</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>AI opportunity assessment</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Use case prioritization</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Roadmap development</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Value capture planning</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/20">
          <h4 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Executive Tips: Consulting Excellence (Ch 33-36)
          </h4>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Hypothesis-first:</strong> Start with an answer, then validate—don't boil the ocean with open-ended analysis.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>MECE everything:</strong> Ensure your categories are mutually exclusive and collectively exhaustive—no gaps, no overlaps.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>80/20 rule:</strong> 80% of value comes from 20% of analysis—focus on highest-impact questions first.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Pyramid principle:</strong> Lead with the answer, then support with evidence—executives don't have time for mystery novels.</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <Badge variant="outline" className="mb-4 border-blue-500/50 text-blue-400">
            Chapters 37-40: Business Development & Transformation
          </Badge>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/20" id="chapter-37" data-testid="chapter-37">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Rocket className="w-5 h-5 text-blue-400" />
                  <Badge variant="outline" className="border-blue-500/30">Ch 37-38</Badge>
                </div>
                <CardTitle className="text-lg">Business Development & Proposals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Pipeline:</span>
                    <span className="text-sm text-muted-foreground ml-2">Lead generation, qualification</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Proposals:</span>
                    <span className="text-sm text-muted-foreground ml-2">Win themes, pricing strategy</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Value Props:</span>
                    <span className="text-sm text-muted-foreground ml-2">Differentiation, proof points</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-500/20" id="chapter-39" data-testid="chapter-39">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <RefreshCw className="w-5 h-5 text-purple-400" />
                  <Badge variant="outline" className="border-purple-500/30">Ch 39-40</Badge>
                </div>
                <CardTitle className="text-lg">Digital Transformation Leadership</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Vision:</span>
                    <span className="text-sm text-muted-foreground ml-2">North star, roadmap</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Governance:</span>
                    <span className="text-sm text-muted-foreground ml-2">PMO, stage gates</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Enablement:</span>
                    <span className="text-sm text-muted-foreground ml-2">Communication, training</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
            <h4 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Executive Tips: Business Development (Ch 37-40)
            </h4>
            <div className="grid gap-2 md:grid-cols-2">
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Sell the problem, not the solution:</strong> Clients buy when they feel the pain—quantify the cost of inaction.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>3-5 win themes per proposal:</strong> More than 5 themes dilutes your message—fewer feels incomplete.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Quick wins in first 90 days:</strong> Transformation success depends on early visible victories—build momentum.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Stage-gate governance:</strong> Don't commit resources until each phase proves value—kill early, kill often.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <Badge variant="outline" className="mb-4 border-amber-500/50 text-amber-400">
            Chapters 41-45: Analytics & Executive Leadership
          </Badge>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-teal-500/20" id="chapter-41" data-testid="chapter-41">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Database className="w-5 h-5 text-teal-400" />
                  <Badge variant="outline" className="border-teal-500/30">Ch 41</Badge>
                </div>
                <CardTitle className="text-lg">Data Strategy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <span>Data governance</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <span>Analytics architecture</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <span>Data products</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-500/20" id="chapter-42" data-testid="chapter-42">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Lightbulb className="w-5 h-5 text-orange-400" />
                  <Badge variant="outline" className="border-orange-500/30">Ch 42</Badge>
                </div>
                <CardTitle className="text-lg">Innovation Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400" />
                  <span>Innovation process</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400" />
                  <span>Technology scouting</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400" />
                  <span>Startup partnerships</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-pink-500/20" id="chapter-43" data-testid="chapter-43">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Handshake className="w-5 h-5 text-pink-400" />
                  <Badge variant="outline" className="border-pink-500/30">Ch 43</Badge>
                </div>
                <CardTitle className="text-lg">Client Excellence</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  <span>Relationship building</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  <span>Account management</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  <span>Executive sponsorship</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 mt-4">
            <Card className="border-amber-500/20" id="chapter-44" data-testid="chapter-44">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <MessageSquare className="w-5 h-5 text-amber-400" />
                  <Badge variant="outline" className="border-amber-500/30">Ch 44</Badge>
                </div>
                <CardTitle className="text-lg">Thought Leadership</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Conference speaking</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Published articles</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Social media presence</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-indigo-500/20" id="chapter-45" data-testid="chapter-45">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Network className="w-5 h-5 text-indigo-400" />
                  <Badge variant="outline" className="border-indigo-500/30">Ch 45</Badge>
                </div>
                <CardTitle className="text-lg">Executive Networking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Strategic networks</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Board participation</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Industry influence</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-amber-500/10 to-indigo-500/10 border border-amber-500/20">
            <h4 className="font-semibold text-amber-400 mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Executive Tips: Analytics & Leadership (Ch 41-45)
            </h4>
            <div className="grid gap-2 md:grid-cols-2">
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Data governance first:</strong> Without clean, governed data, AI projects fail 80%+ of the time—invest early.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Innovation portfolio:</strong> Balance horizon 1 (core), horizon 2 (adjacent), horizon 3 (transformational) at 70-20-10 ratio.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Executive sponsors matter:</strong> Every major initiative needs a C-level champion who will fight for resources and remove blockers.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Thought leadership builds pipeline:</strong> 1 article/talk per quarter positions you as the expert clients seek out.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 rounded-lg border border-violet-500/20 bg-gradient-to-r from-violet-500/5 to-purple-500/5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-semibold text-lg">Continue Your Journey</h3>
              <p className="text-muted-foreground">
                Next: Book 4 - Financial & Organizational Leadership (Chapters 46-60)
              </p>
            </div>
            <a href="/executive/book4" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-500/20 text-violet-400 hover:bg-violet-500/30 transition-colors" data-testid="link-book-4">
              Continue to Book 4
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
