import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Server, Layers, Shield, Activity, Zap } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLDeployment() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 30: Model Deployment"
        subtitle="Make trained models available in production with appropriate latency, scalability, and monitoring."
        badge="Deployment and Practices"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Model Deployment", href: "/ml/deployment" },
        ]}
      >
        <TLDRBox points={[
          "Batch inference: scheduled jobs, store predictions for later lookup",
          "Real-time inference: on-demand API with strict latency budgets",
          "Horizontal scaling: multiple instances behind load balancer",
          "Monitor operational metrics + ML-specific drift and performance"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">30.1 Batch vs Real-Time Inference</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  Batch Inference
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Predictions computed for <span className="font-medium text-foreground">many records at once</span> on a schedule (e.g., nightly jobs), then stored for later use.
                </p>
                <p className="text-xs text-muted-foreground">
                  Best when latency is not critical and inputs change relatively slowly.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-400" />
                  Real-Time / Online Inference
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Predictions computed <span className="font-medium text-foreground">on demand per request</span> with strict latency budgets (ms to low seconds).
                </p>
                <p className="text-xs text-muted-foreground">
                  Needed when decisions depend on fresh context and must respond interactively.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">30.2 Online vs Offline Inference Patterns</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Offline (Precomputed)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Models run in background pipelines; outputs stored in database/cache, then <span className="font-medium text-foreground">looked up at request time</span>.
                </p>
                <p className="text-xs text-muted-foreground">
                  Common: precompute user scores, risk flags, or recommendations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Online (On-the-Fly)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Live service receives inputs, performs feature transformation, calls model, returns predictions <span className="font-medium text-foreground">immediately</span>.
                </p>
                <p className="text-xs text-muted-foreground">
                  Stateless service with HTTP/gRPC API, load balancers, logging.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Hybrid Approaches</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Use offline predictions for "base" scores and combine with lightweight real-time features via a smaller online model, balancing <span className="font-medium text-foreground">freshness and cost</span>.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">30.3 Latency, Throughput, and Scaling</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Latency and Throughput</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-2 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Latency:</span>
                  <span className="text-muted-foreground"> per-request response time (p95/p99 SLOs)</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Throughput:</span>
                  <span className="text-muted-foreground"> predictions per unit time</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Server className="w-5 h-5 text-purple-400" />
                Scaling Strategies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Horizontal scaling:</span> multiple instances behind load balancer; add/remove based on traffic</li>
                <li><span className="font-medium text-foreground">Efficient runtimes:</span> optimized libraries, quantized models, hardware acceleration</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">30.4 Deployment Architectures and Environments</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                Common Architectures
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Embedded models:</span> logic bundled into application binaries (simple models, strict latency)</li>
                <li><span className="font-medium text-foreground">Microservice pattern:</span> separate service with independent scaling and rolling updates</li>
                <li><span className="font-medium text-foreground">Serverless:</span> functions that auto-scale, suitable for spiky or low-average traffic</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Environment Considerations</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Containerization:</span> standardizes dependencies, simplifies deployment across dev/staging/prod</li>
                <li><span className="font-medium text-foreground">Staging environments:</span> safe validation and load testing before production promotion</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">30.5 Production Concerns: Versioning, Monitoring, and Safety</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Model and Schema Versioning</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Assign explicit versions to models, schemas, and pipelines</li>
                  <li>Store metadata for reproducibility and rollback</li>
                  <li>Support side-by-side deployment for A/B testing</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-400" />
                  Monitoring and Observability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Operational:</span> latency, error rates, throughput</li>
                  <li><span className="font-medium text-foreground">ML-specific:</span> prediction distributions, feature drift</li>
                  <li>Detect data/concept drift to trigger retraining</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-400" />
                Safety and Rollout Strategies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Canary/shadow:</span> send fraction of traffic to new model while keeping old as primary</li>
                <li><span className="font-medium text-foreground">Graceful degradation:</span> fallback rules/baselines, timeouts, resource limits</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">30.6 Deployment Patterns by Use Case</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Low-Latency Personalization</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Real-time API with caching + offline precomputation of heavy components (e.g., candidate generation).
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Risk Scoring / Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Batch or micro-batch pipelines scoring large populations on schedules, feeding dashboards and reports.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">High-Criticality Domains</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Auditability, explainability, human-in-the-loop review, tightly controlled deployment workflows.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Batch inference: scheduled jobs, store predictions for later lookup",
              "Real-time inference: on-demand API with strict latency budgets",
              "Offline vs online: precomputed lookups vs on-the-fly computation",
              "Horizontal scaling: multiple instances behind load balancer",
              "Microservice pattern enables independent scaling and rolling updates",
              "Monitor operational metrics (latency, errors) AND ML-specific drift",
              "Canary/shadow deployments: validate new models before full rollout"
            ].map((takeaway, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-md bg-emerald-500/5 border border-emerald-500/20">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{takeaway}</p>
              </div>
            ))}
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
