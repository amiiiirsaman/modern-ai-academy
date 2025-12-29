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
  Building2, Target, Globe, Handshake, MessageSquare, Layers, Code, Shield, FileText
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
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
        <div className="mb-10">
          <Link href="/executive/book3/cases">
            <Button 
              size="lg" 
              className="w-full py-6 text-lg bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white gap-3" 
              data-testid="link-case-studies"
            >
              <Target className="w-6 h-6" />
              Start with Practical Application: Case Studies & Exercises
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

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
                      <h4 className="font-semibold text-violet-400 mb-3">Modularity & Composability</h4>
                      <div className="space-y-2">
                        <div className="text-sm">
                          <span className="font-medium">Microservices architecture:</span>
                          <span className="text-muted-foreground ml-1">Break monoliths into independent services—each team owns 1-3 services with clear API contracts.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Independent deployment:</span>
                          <span className="text-muted-foreground ml-1">Deploy services without coordinating with other teams—reduces release cycles from months to hours.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Reusable ML components:</span>
                          <span className="text-muted-foreground ml-1">Feature stores, model serving endpoints, and data pipelines shared across teams—reduces duplication by 40-60%.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Isolated testing:</span>
                          <span className="text-muted-foreground ml-1">Test each component independently with contract tests—catch integration issues before production.</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-violet-400 mb-3">Scalability & Performance</h4>
                      <div className="space-y-2">
                        <div className="text-sm">
                          <span className="font-medium">Horizontal scaling (scale-out):</span>
                          <span className="text-muted-foreground ml-1">Add more instances to handle load—preferred for stateless ML inference services.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Vertical scaling (scale-up):</span>
                          <span className="text-muted-foreground ml-1">Add more CPU/GPU/RAM to existing instances—use for training jobs requiring large memory.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Auto-scaling policies:</span>
                          <span className="text-muted-foreground ml-1">K8s HPA scales on CPU/memory; custom metrics (queue depth, latency) for ML workloads.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Global edge deployment:</span>
                          <span className="text-muted-foreground ml-1">CDN for static assets, edge inference for latency-sensitive models (sub-50ms response times).</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-violet-400 mb-3">Reliability & Resilience</h4>
                      <div className="space-y-2">
                        <div className="text-sm">
                          <span className="font-medium">Eliminate single points of failure:</span>
                          <span className="text-muted-foreground ml-1">Multi-AZ deployments, replicated databases, load balancers in front of every service.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Graceful degradation:</span>
                          <span className="text-muted-foreground ml-1">When ML models fail, fall back to rule-based systems or cached predictions—never show blank screens.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Circuit breakers:</span>
                          <span className="text-muted-foreground ml-1">Stop calling failing services after 5 failures in 30 seconds—prevents cascade failures across systems.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Health checks & auto-healing:</span>
                          <span className="text-muted-foreground ml-1">Liveness/readiness probes restart unhealthy pods automatically—target 99.9% uptime (8.7 hrs/year downtime).</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-violet-400 mb-3">Security & Privacy</h4>
                      <div className="space-y-2">
                        <div className="text-sm">
                          <span className="font-medium">Defense in depth:</span>
                          <span className="text-muted-foreground ml-1">Multiple security layers—network firewalls, WAF, API gateway auth, service mesh mTLS, app-level encryption.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Least privilege access:</span>
                          <span className="text-muted-foreground ml-1">IAM roles with minimal permissions, short-lived tokens (1hr), just-in-time access for production.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Encryption everywhere:</span>
                          <span className="text-muted-foreground ml-1">TLS 1.3 in transit, AES-256 at rest, model weights encrypted, secrets in Vault/KMS.</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Adversarial ML protection:</span>
                          <span className="text-muted-foreground ml-1">Input validation, model watermarking, anomaly detection for prompt injection/data poisoning attacks.</span>
                        </div>
                      </div>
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
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Data ingestion:</span><span className="text-muted-foreground ml-1">Apache Airflow/Dagster orchestrates ETL from databases, APIs, files, streaming sources—schedule hourly/daily/weekly jobs.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Data lake + warehouse:</span><span className="text-muted-foreground ml-1">Store raw data in S3/GCS (Parquet/Delta Lake), transform into Snowflake/BigQuery/Redshift for analytics—lakehouse pattern combines both.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Feature engineering:</span><span className="text-muted-foreground ml-1">Feast/Tecton feature stores compute and serve features consistently between training (batch) and inference (real-time).</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Training infrastructure:</span><span className="text-muted-foreground ml-1">Distributed training on GPU clusters (Ray, Horovod)—scale from single GPU to 1000s for large models.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Model registry:</span><span className="text-muted-foreground ml-1">MLflow/Weights & Biases tracks model versions, metrics, artifacts—enables reproducibility and rollback.</span></div>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="realtime" className="mt-4">
                      <div className="grid gap-2">
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Event streaming:</span><span className="text-muted-foreground ml-1">Kafka/Kinesis/Pulsar handles millions of events/sec—decouple producers from consumers, enable real-time pipelines.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Real-time features:</span><span className="text-muted-foreground ml-1">Compute features on the fly (Flink, Spark Streaming)—e.g., "purchases in last 30 minutes" for fraud detection.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Model serving:</span><span className="text-muted-foreground ml-1">TensorFlow Serving, Triton, Seldon Core, or BentoML—target p99 latency under 100ms for production inference.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">API gateway:</span><span className="text-muted-foreground ml-1">Kong/AWS API Gateway handles auth, rate limiting, request routing—load balancer distributes traffic across inference pods.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Caching layer:</span><span className="text-muted-foreground ml-1">Redis/Memcached caches frequent predictions (80%+ hit rate possible)—reduces inference costs by 5-10x.</span></div>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="mlops" className="mt-4">
                      <div className="grid gap-2">
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Code + data versioning:</span><span className="text-muted-foreground ml-1">Git for code, DVC/LakeFS for data—reproduce any experiment from any point in time.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">ML CI/CD pipelines:</span><span className="text-muted-foreground ml-1">GitHub Actions/GitLab CI triggers training on data changes, runs validation tests, auto-deploys if metrics pass.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Experiment tracking:</span><span className="text-muted-foreground ml-1">MLflow/W&B logs hyperparameters, metrics, artifacts—compare 100s of runs to find best configuration.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Model deployment:</span><span className="text-muted-foreground ml-1">Blue-green or canary deployments—route 5% traffic to new model, monitor metrics, gradually increase or rollback.</span></div>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded bg-card/30 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <div><span className="font-medium">Drift detection:</span><span className="text-muted-foreground ml-1">Monitor data drift (Evidently, Whylogs) and model drift—trigger automated retraining when accuracy drops below threshold.</span></div>
                        </div>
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
                  <h4 className="font-semibold text-green-400 mb-3">Multi-Cloud Benefits</h4>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="font-medium">Best-of-breed services:</span>
                      <span className="text-muted-foreground ml-1">AWS SageMaker for training, Azure OpenAI for GPT-4, GCP Vertex for AutoML—use each cloud's strengths.</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Reduced vendor lock-in:</span>
                      <span className="text-muted-foreground ml-1">No single cloud controls your roadmap—negotiate better pricing with credible alternatives (20-40% savings typical).</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Geographic compliance:</span>
                      <span className="text-muted-foreground ml-1">EU data in Azure Germany, APAC in AWS Singapore—meet GDPR, data sovereignty, and local regulations.</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Cost optimization:</span>
                      <span className="text-muted-foreground ml-1">Spot/preemptible instances across clouds, reserved capacity where stable—FinOps practices reduce spend 25-35%.</span>
                    </div>
                  </div>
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

            {/* Expanded Key Patterns Section */}
            <div className="mt-6 space-y-4">
              <h4 className="font-semibold text-lg flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-400" />
                Key Patterns Deep Dive
              </h4>
              
              <div className="grid gap-4 md:grid-cols-2">
                {/* Abstraction Layer */}
                <Card className="border-violet-500/20 bg-violet-500/5">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Code className="w-5 h-5 text-violet-400" />
                      <h5 className="font-semibold text-violet-400">Abstraction Layer</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Infrastructure-as-Code (IaC) tools provide cloud-agnostic deployment, reducing vendor lock-in and enabling consistent environments.
                    </p>
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Terraform:</span>
                        <span className="text-sm text-muted-foreground ml-2">Declarative IaC for 3,000+ providers (AWS, Azure, GCP). State management, drift detection, modular configs.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Kubernetes (K8s):</span>
                        <span className="text-sm text-muted-foreground ml-2">Container orchestration across clouds. Auto-scaling, self-healing, rolling updates for ML workloads.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Pulumi/Crossplane:</span>
                        <span className="text-sm text-muted-foreground ml-2">Alternative IaC using general-purpose languages (Python, TypeScript) for complex logic.</span>
                      </div>
                    </div>
                    <div className="p-2 rounded bg-violet-500/10 border border-violet-500/20">
                      <p className="text-xs text-muted-foreground"><strong>ROI:</strong> Teams using IaC deploy 200x more frequently with 3x fewer failures (DORA metrics).</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Fabric */}
                <Card className="border-cyan-500/20 bg-cyan-500/5">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Database className="w-5 h-5 text-cyan-400" />
                      <h5 className="font-semibold text-cyan-400">Data Fabric Across Clouds</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Unified data layer that provides consistent access, governance, and lineage across hybrid/multi-cloud environments.
                    </p>
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Data Catalog:</span>
                        <span className="text-sm text-muted-foreground ml-2">Unified metadata management (DataHub, Collibra, Alation). Know where all data lives.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Query Federation:</span>
                        <span className="text-sm text-muted-foreground ml-2">Trino, Presto, Dremio—query across S3, BigQuery, Snowflake without data movement.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Data Mesh:</span>
                        <span className="text-sm text-muted-foreground ml-2">Domain-owned data products with federated governance. Scales with organizational complexity.</span>
                      </div>
                    </div>
                    <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20">
                      <p className="text-xs text-muted-foreground"><strong>Gartner:</strong> By 2025, 70% of organizations will shift from centralized data lakes to data fabric.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Service Mesh */}
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Network className="w-5 h-5 text-green-400" />
                      <h5 className="font-semibold text-green-400">Service Mesh</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Infrastructure layer handling service-to-service communication with observability, security, and traffic management.
                    </p>
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Istio:</span>
                        <span className="text-sm text-muted-foreground ml-2">Full-featured mesh with Envoy proxies. mTLS, traffic splitting, circuit breakers. Higher complexity, rich features.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Linkerd:</span>
                        <span className="text-sm text-muted-foreground ml-2">Lightweight, CNCF graduated. Lower resource overhead (~100MB RAM/proxy), simpler operations.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Key Capabilities:</span>
                        <span className="text-sm text-muted-foreground ml-2">Zero-trust security, canary deployments, latency tracking, retry/timeout policies.</span>
                      </div>
                    </div>
                    <div className="p-2 rounded bg-green-500/10 border border-green-500/20">
                      <p className="text-xs text-muted-foreground"><strong>Use case:</strong> A/B testing ML models—route 5% traffic to new model, measure latency and accuracy before full rollout.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Federated Learning */}
                <Card className="border-amber-500/20 bg-amber-500/5">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-amber-400" />
                      <h5 className="font-semibold text-amber-400">Federated Learning</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Train ML models across decentralized data without centralizing sensitive information—privacy-preserving AI at scale.
                    </p>
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">How it works:</span>
                        <span className="text-sm text-muted-foreground ml-2">Models train locally, only gradients/weights shared. Data never leaves source devices or data centers.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Frameworks:</span>
                        <span className="text-sm text-muted-foreground ml-2">TensorFlow Federated, PySyft, NVIDIA FLARE, Flower. Production-ready for healthcare, finance.</span>
                      </div>
                      <div className="p-2 rounded bg-card/50">
                        <span className="text-sm font-medium">Use cases:</span>
                        <span className="text-sm text-muted-foreground ml-2">Cross-hospital medical AI, on-device personalization (Apple/Google), multi-bank fraud detection.</span>
                      </div>
                    </div>
                    <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20">
                      <p className="text-xs text-muted-foreground"><strong>Privacy:</strong> Combine with differential privacy (add noise to gradients) for mathematical privacy guarantees (epsilon 1-10).</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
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
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Start service mesh small:</strong> Begin with observability (metrics, tracing), add mTLS next—don't enable all features at once.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Linkerd for simpler needs:</strong> If you don't need Istio's advanced traffic policies, Linkerd uses 50% fewer resources.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Federated learning ROI:</strong> Enables AI on data you couldn't otherwise access—often the only option for regulated industries.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Data fabric first:</strong> Before building multi-cloud AI, solve data discovery and governance—most projects fail here.</span>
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
              <div className="space-y-3">
                <h4 className="font-semibold text-green-400">Structured Problem-Solving</h4>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">MECE Principle:</span>
                    <span className="text-muted-foreground ml-1">Categories must be Mutually Exclusive (no overlaps) and Collectively Exhaustive (no gaps)—the foundation of clear thinking.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Issue trees:</span>
                    <span className="text-muted-foreground ml-1">Break complex problems into 3-5 sub-issues, then break those down recursively until each node is testable.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">80/20 analysis:</span>
                    <span className="text-muted-foreground ml-1">Focus on the 20% of factors driving 80% of impact—don't waste time on low-value analysis.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Synthesis:</span>
                    <span className="text-muted-foreground ml-1">Answer "So what?" (insight) and "Now what?" (action)—every analysis must lead to actionable recommendations.</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-green-400">Client Engagement</h4>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">Stakeholder mapping:</span>
                    <span className="text-muted-foreground ml-1">Identify decision-makers, influencers, blockers—tailor messaging to each audience's priorities and concerns.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Executive communication:</span>
                    <span className="text-muted-foreground ml-1">Pyramid principle—lead with the answer, support with evidence. Executives have 5-10 minutes, not 60.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Change management:</span>
                    <span className="text-muted-foreground ml-1">Use ADKAR (Awareness, Desire, Knowledge, Ability, Reinforcement)—70% of transformations fail without it.</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Value tracking:</span>
                    <span className="text-muted-foreground ml-1">Define leading indicators (adoption, NPS) and lagging indicators (revenue, cost savings)—review quarterly.</span>
                  </div>
                </div>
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
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Apply McKinsey's structured approach to break down complex AI challenges.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span><strong>MECE:</strong> Mutually Exclusive, Collectively Exhaustive—no gaps, no overlaps</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span><strong>Issue trees:</strong> Break problems into 3-5 sub-issues recursively</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span><strong>Hypothesis:</strong> "Day 1 answer"—start with a thesis, then validate</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span><strong>Synthesis:</strong> "So what?" → "Now what?" → actionable recommendations</span>
                </div>
              </div>
              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>McKinsey rule:</strong> If you can't explain it in 30 seconds, you don't understand it well enough.</p>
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
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Master the structured problem-solving frameworks used by top consulting firms.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span><strong>Market sizing:</strong> Top-down vs bottom-up estimation</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span><strong>Profitability:</strong> Revenue × Margin decomposition</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span><strong>M&A:</strong> Synergies, valuation, integration</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span><strong>Operations:</strong> Lean, Six Sigma, process mining</span>
                </div>
              </div>
              <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Pro tip:</strong> Practice 50+ cases before client-facing work. Use frameworks as guides, not scripts.</p>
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
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Develop AI strategies that align with business objectives and deliver measurable value.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span><strong>Opportunity scan:</strong> Identify 20-30 use cases, shortlist 5-7</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span><strong>Prioritization:</strong> Value × Feasibility × Strategic fit matrix</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span><strong>Roadmap:</strong> 90-day, 1-year, 3-year horizons</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span><strong>Value tracking:</strong> Leading & lagging KPIs per use case</span>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Pro tip:</strong> 70% of AI projects fail to reach production. Start with high-value, low-complexity wins first.</p>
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
                <p className="text-sm text-muted-foreground">Build a systematic approach to winning AI engagements and growing client relationships.</p>
                <div className="grid gap-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Pipeline:</span>
                    <span className="text-sm text-muted-foreground ml-2">Qualify with BANT (Budget, Authority, Need, Timeline)</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Proposals:</span>
                    <span className="text-sm text-muted-foreground ml-2">Executive summary + 3-5 win themes + pricing options</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Value Props:</span>
                    <span className="text-sm text-muted-foreground ml-2">Quantified ROI with case studies and references</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Pricing:</span>
                    <span className="text-sm text-muted-foreground ml-2">T&M vs fixed-price vs outcome-based models</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Key metric:</strong> Target 30-40% proposal win rate. Below 20% = qualify better. Above 50% = bid more aggressively.</p>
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
                <p className="text-sm text-muted-foreground">Lead enterprise-wide AI transformations with proven change management frameworks.</p>
                <div className="grid gap-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Vision:</span>
                    <span className="text-sm text-muted-foreground ml-2">Define 3-year north star with quarterly milestones</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Governance:</span>
                    <span className="text-sm text-muted-foreground ml-2">Steering committee, stage-gates, kill criteria</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Change Mgmt:</span>
                    <span className="text-sm text-muted-foreground ml-2">ADKAR model: Awareness, Desire, Knowledge, Ability, Reinforcement</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Enablement:</span>
                    <span className="text-sm text-muted-foreground ml-2">Champions network, training academy, self-service tools</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                  <p className="text-xs text-muted-foreground"><strong>McKinsey stat:</strong> 70% of transformations fail. Success requires visible leadership, quick wins, and relentless communication.</p>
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
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">Build the data foundation that enables AI success.</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <span><strong>Governance:</strong> Assign data stewards per domain, define quality metrics (accuracy 99%+, freshness under 24hrs), track lineage from source to model.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <span><strong>Architecture:</strong> Lakehouse combines data lake flexibility with warehouse performance—pair with data mesh for domain ownership and data catalog for discovery.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <span><strong>Data products:</strong> Self-service BI (Tableau, Looker), curated datasets with SLAs, feature stores for ML—treat data as a product with consumers and quality guarantees.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <span><strong>Quality dimensions:</strong> Accuracy (correct values), completeness (no missing fields), timeliness (fresh data), consistency (no conflicts across systems).</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-teal-500/10 border border-teal-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Gartner:</strong> Poor data quality costs organizations $12.9M annually on average. Data-driven companies are 23x more likely to acquire customers.</p>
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
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">Systematically identify, evaluate, and scale AI innovations.</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span><strong>Three horizons:</strong> H1 core business (70% of resources)—optimize existing. H2 adjacent (20%)—extend capabilities. H3 transformational (10%)—bet on future.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span><strong>Technology scouting:</strong> Track Gartner Hype Cycle, attend NeurIPS/ICML, partner with accelerators (Y Combinator, Techstars)—build startup deal flow pipeline.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span><strong>Rapid pilots:</strong> 4-8 week PoCs with defined success criteria (accuracy, latency, cost)—kill fast if metrics don't hit, scale if they do.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span><strong>Industrialization:</strong> Proven pilots get production hardening—security review, monitoring, documentation, training—takes 2-4x longer than PoC.</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-orange-500/10 border border-orange-500/20">
                  <p className="text-xs text-muted-foreground"><strong>BCG:</strong> Companies with balanced innovation portfolios outperform peers by 2.4x in TSR (Total Shareholder Return).</p>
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
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">Build lasting relationships that drive repeat business and referrals.</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                    <span><strong>Trusted advisor:</strong> Move beyond vendor transactions—proactively share industry insights, anticipate client needs, tell hard truths when necessary.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                    <span><strong>Account tiering:</strong> Strategic (top 10, 60% of revenue)—partner-level attention. Growth (next 30)—expansion focus. Maintenance—efficient service, upsell potential.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                    <span><strong>Executive sponsors:</strong> Cultivate 2-3 C-level champions per strategic account—they fight for budget, remove blockers, and provide references.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                    <span><strong>QBRs:</strong> Quarterly Business Reviews—show value delivered vs promised, review satisfaction, plan next quarter initiatives together.</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-pink-500/10 border border-pink-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Key metric:</strong> NPS above 50 = excellent. Track CSAT after each engagement. Renewal rate above 90% indicates healthy relationships.</p>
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
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Position yourself and your organization as AI experts clients seek out.</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span><strong>Speaking circuit:</strong> Target 4-6 conferences/year (NeurIPS, AI Summit, Gartner Data & Analytics). Keynotes build brand; panels build network. Abstract submissions 6 months ahead.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span><strong>Publishing strategy:</strong> 1 article/month on LinkedIn or HBR, MIT Sloan, Forbes Tech. Share original insights, not summaries—data and frameworks make content shareable.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span><strong>Social presence:</strong> 3-5 posts/week on LinkedIn. Comment on industry news, share takes on new research, amplify your network. Consistency matters more than virality.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span><strong>Original research:</strong> Annual industry reports with benchmarks (survey 200+ companies), whitepapers on emerging trends—creates citation backlinks and media coverage.</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20">
                  <p className="text-xs text-muted-foreground"><strong>ROI:</strong> Thought leaders generate 3x more inbound leads than cold outreach. LinkedIn's algorithm rewards consistency—post at same time daily.</p>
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
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Build strategic relationships that open doors and create opportunities.</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Executive networks:</strong> YPO (Young Presidents Organization), Vistage, Chief—peer CEO groups. Industry associations (TDWI, CDO Club). University alumni networks (Wharton, MIT Sloan).</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Advisory boards:</strong> Join 2-3 startup advisory boards (0.1-0.5% equity). Builds credibility, exposes you to innovation, creates investment opportunities and deal flow.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Give-first mindset:</strong> Make introductions without asking for anything. Share insights and opportunities freely. Build reputation as connector—reciprocity follows naturally.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span><strong>Relationship CRM:</strong> Track your top 50 relationships. Monthly touchpoints (coffee, article shares, intros). Use tools like Clay or Notion to remember context and preferences.</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Rule of 5:</strong> Spend 5 hours/week on relationship building. Relationships compound—the ROI shows up years later as introductions, opportunities, and insights.</p>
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
