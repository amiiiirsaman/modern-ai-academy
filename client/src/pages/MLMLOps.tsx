import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, GitBranch, Database, RefreshCw, AlertTriangle, Shield, Activity } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLMLOps() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 31: MLOps and Production"
        subtitle="Extend DevOps principles to ML systems with reliable pipelines, monitoring, and governance."
        badge="Deployment and Practices"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "MLOps", href: "/ml/mlops" },
        ]}
      >
        <TLDRBox points={[
          "ML pipelines: orchestrate data → features → training → deployment reproducibly",
          "Feature stores: centralized features for batch training and online serving",
          "CI/CD for ML: automated tests, performance gates, canary rollouts",
          "Training-serving skew: mismatch between training and inference data processing"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">31.1 End-to-End ML Pipelines</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-blue-400" />
                Key Ideas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                An ML pipeline orchestrates steps from data ingestion through feature engineering, training, evaluation, and deployment, so the <span className="font-medium text-foreground">same process can be rerun consistently</span>.
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs mt-3">
                <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300">Data extraction</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300">Quality checks</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300">Features</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300">Training</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-orange-500/20 text-orange-300">Deploy</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Benefits</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Reproducibility:</span> same code and configuration produce the same model artifacts</li>
                <li><span className="font-medium text-foreground">Automation:</span> reduces manual error, shortens iteration cycles, supports scheduled retraining</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">31.2 Feature Stores and Data Contracts</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Database className="w-5 h-5 text-purple-400" />
                Feature Stores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                A centralized system for defining, computing, and serving features <span className="font-medium text-foreground">consistently across training and inference</span>.
              </p>
              <div className="grid gap-2 md:grid-cols-2 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Batch:</span>
                  <span className="text-muted-foreground"> materialize for offline training/scoring</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Online:</span>
                  <span className="text-muted-foreground"> low-latency lookup for real-time inference</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Data Contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Define schemas, types, and quality expectations for data exchanged between teams/services, including allowed values, distributions, and SLAs.
              </p>
              <p className="text-xs text-muted-foreground">
                Reduces "silent breakage" when upstream services change behavior, enabling early detection via schema validation.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">31.3 CI/CD for Machine Learning</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-blue-400" />
                  Continuous Integration (CI)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Automates tests for ML code and configuration:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Unit tests</li>
                  <li>Data validation tests</li>
                  <li>Small-scale training/smoke tests</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Continuous Delivery (CD)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  ML-specific CD includes:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Performance checks on validation/test data</li>
                  <li>Bias/fairness checks where required</li>
                  <li>Canary or shadow rollout stages</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">31.4 Training-Serving Skew</h2>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Definition
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Training-serving skew is a <span className="font-medium text-foreground">mismatch between how data is processed during training and during inference</span>, leading to degraded performance in production even if offline metrics looked good.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Common Causes</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Different feature code paths for training vs serving</li>
                  <li>Data only available at training time (future leakage)</li>
                  <li>Differences in data freshness or missing-value handling</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Mitigation Strategies</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Share same feature definitions via feature store</li>
                  <li>Add CI/CD checks comparing distributions and schemas</li>
                  <li>Monitor input feature drift in production</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">31.5 Monitoring, Governance, and Operational Patterns</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-400" />
                Monitoring and Alerting
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-3 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">System:</span>
                  <span className="text-muted-foreground"> latency, error rates, throughput</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Data:</span>
                  <span className="text-muted-foreground"> feature distributions, missing rates</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Model:</span>
                  <span className="text-muted-foreground"> performance, business KPIs</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="w-5 h-5 text-cyan-400" />
                  Governance and Lineage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Maintain lineage from model to training data, code, config</li>
                  <li>Document intended use, limitations, risk controls</li>
                  <li>Critical for regulated domains</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Operational Patterns</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Scheduled/triggered retraining based on drift or degradation</li>
                  <li>Model registries for version management</li>
                  <li>Approval states (staging/production)</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "ML pipelines orchestrate data → features → training → deployment reproducibly",
              "Feature stores: centralized features for batch and online serving",
              "Data contracts define schemas and quality expectations between teams",
              "CI/CD for ML: automated tests, performance gates, canary rollouts",
              "Training-serving skew: mismatch causes production degradation",
              "Mitigate skew with shared feature code and distribution monitoring",
              "Model registries and lineage enable governance and rollback"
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
