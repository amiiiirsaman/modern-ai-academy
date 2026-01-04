import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, TrendingDown, Activity, FlaskConical, Shuffle, Settings } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLMonitoring() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 34: Monitoring, Drift, and Experimentation"
        subtitle="Keep ML systems reliable by tracking data, detecting drift, and safely testing changes with controlled experiments."
        badge="Deployment and Practices"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Monitoring", href: "/ml/monitoring" },
        ]}
      >
        <TLDRBox points={[
          "Data drift: input distribution changes; Concept drift: input-output relationship changes",
          "Retraining triggers: time-based schedules or event-based thresholds",
          "A/B testing: random assignment to control/treatment, measure KPI differences",
          "Bandits: dynamically allocate traffic to better-performing variants"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">34.1 Data and Concept Drift</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-orange-400" />
                  Data (Covariate) Drift
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The distribution of <span className="font-medium text-foreground">input features changes</span> over time (e.g., new user behaviors, market shifts), even if the input-output relationship stays similar.
                </p>
              </CardContent>
            </Card>

            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Concept Drift</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The underlying <span className="font-medium text-foreground">relationship between inputs and target changes</span> (e.g., what "high risk" looks like evolves), so same inputs should map to different outputs.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Detection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Compare recent feature distributions to training baselines using <span className="font-medium text-foreground">statistical tests or distance measures</span>; monitor target distributions and error patterns when labels are available.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">34.2 Performance Monitoring and Retraining Triggers</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-400" />
                Performance Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Track predictive metrics (accuracy, AUC, F1, RMSE) on:
              </p>
              <div className="grid gap-2 md:grid-cols-2 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Delayed labels:</span>
                  <span className="text-muted-foreground"> ground truth from production</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Business metrics:</span>
                  <span className="text-muted-foreground"> conversion, revenue, risk losses</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Retraining Triggers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-2 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Time-based:</span>
                  <span className="text-muted-foreground"> retrain on schedule (weekly, monthly)</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Event-based:</span>
                  <span className="text-muted-foreground"> retrain when metrics cross thresholds</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">34.3 A/B Testing and Online vs Offline Evaluation</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Offline Evaluation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Use held-out test sets or backtests to compare candidate models <span className="font-medium text-foreground">before deployment</span>.
                </p>
                <p className="text-xs text-muted-foreground">
                  Fast and safe but may not capture all real-world effects (feedback loops, user adaptation).
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-cyan-400" />
                  A/B Testing (Online)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Randomly assign users/traffic to <span className="font-medium text-foreground">control and treatment</span>, measure KPI differences.
                </p>
                <p className="text-xs text-muted-foreground">
                  Requires sufficient sample size and duration for statistical confidence.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Experimentation Patterns</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Start with <span className="font-medium text-foreground">small traffic share</span> for new models (e.g., 5-10%), then ramp up gradually as evidence accumulates.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">34.4 Bandit-Style and Adaptive Experimentation</h2>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Limitations of Fixed A/B Tests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Standard A/B tests keep allocation <span className="font-medium text-foreground">fixed during the experiment</span>, which can be inefficient if one variant is clearly better or worse.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-emerald-400" />
                  Bandit Approaches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Multi-armed bandits:</span> dynamically adjust traffic to better-performing variants</li>
                  <li><span className="font-medium text-foreground">Contextual bandits:</span> condition decisions on user/context features</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Use Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Continuous optimization of ranking, pricing, or content selection where <span className="font-medium text-foreground">exploration and exploitation</span> need to be balanced online.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">34.5 Practical Monitoring and Operations Patterns</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Dashboards and Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Input feature and prediction distributions over time</li>
                  <li>Performance metrics by segment (geography, device, demographics)</li>
                  <li>Experiment results with confidence intervals</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-cyan-400" />
                  Runbooks and Processes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Define clear runbooks for:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Drift indicators exceeding limits</li>
                  <li>Performance degrading beyond thresholds</li>
                  <li>Experiments showing regressions</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Lifecycle Integration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Combine monitoring, drift detection, retraining, and experimentation into the broader <span className="font-medium text-foreground">MLOps pipeline</span> so models evolve safely and systematically.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Data drift: input distribution changes; Concept drift: input-output relationship changes",
              "Detect drift by comparing feature distributions to training baselines",
              "Retraining triggers: time-based schedules or event-based thresholds",
              "Offline evaluation: fast but may miss real-world effects",
              "A/B testing: random assignment, measure KPI differences with statistical confidence",
              "Bandits: dynamically allocate traffic, balance exploration and exploitation",
              "Integrate monitoring into MLOps for systematic model evolution"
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
