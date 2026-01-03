import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Lightbulb, GitBranch, CheckCircle } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLIntro() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 1: Introduction to Machine Learning"
        subtitle="What is ML for practitioners - understanding distributions, workflow, and problem framing."
        badge="Part I: Fundamentals"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Introduction to ML", href: "/ml/intro" },
        ]}
      >
        <TLDRBox points={[
          "ML estimates conditional distributions P(Y|X), not just a single best-fit line",
          "The ML workflow is an iterative loop, not a linear process",
          "Define prediction targets as contracts with clear horizons and labeling rules",
          "Start simple: baselines → linear models → trees → deep nets only if justified"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 1: What is ML (for practitioners)</h2>
          
          <div className="space-y-4 mb-6">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-emerald-400" />
                  Tip 1: Think in Distributions, Not Lines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Machine learning estimates <span className="font-mono text-emerald-400">P(Y|X)</span> or decision rules that approximate them, not just a single best-fit line.
                </p>
                <p className="text-sm text-muted-foreground">
                  Always ask: "What distributional assumptions is this model making?" Linear models assume additive, mostly linear effects; tree ensembles relax that but can still struggle with extreme extrapolation.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Tip 2: ML vs Statistics vs Heuristics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Traditional statistics focuses on <span className="font-medium text-foreground">inference and uncertainty quantification</span>; ML focuses on <span className="font-medium text-foreground">predictive performance and scalability</span>; heuristics focus on <span className="font-medium text-foreground">quick, domain-driven rules</span>. Use all three in combination.
                </p>
                <p className="text-sm text-muted-foreground">
                  For production systems, start with a heuristic baseline, then layer ML to learn residuals or hard-to-encode patterns instead of replacing everything with a black box.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 2: ML vs Traditional AI vs GenAI</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-amber-400">Traditional AI (Rules)</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Machine Learning</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Generative AI (LLMs)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Core idea</td>
                  <td className="py-3 px-4 text-muted-foreground">Hand-crafted rules and logic</td>
                  <td className="py-3 px-4 text-muted-foreground">Learn patterns from labeled/unlabeled data</td>
                  <td className="py-3 px-4 text-muted-foreground">Learn to generate data from learned distributions</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Input format</td>
                  <td className="py-3 px-4 text-muted-foreground">Symbolic facts, logic expressions</td>
                  <td className="py-3 px-4 text-muted-foreground">Structured tabular, time series, images, text</td>
                  <td className="py-3 px-4 text-muted-foreground">Mostly sequences of tokens (text, code, pixels)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Output focus</td>
                  <td className="py-3 px-4 text-muted-foreground">Deterministic decisions</td>
                  <td className="py-3 px-4 text-muted-foreground">Predictions, scores, rankings</td>
                  <td className="py-3 px-4 text-muted-foreground">New text, images, code, or embeddings</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Failure mode</td>
                  <td className="py-3 px-4 text-muted-foreground">Missing rules, brittle edge cases</td>
                  <td className="py-3 px-4 text-muted-foreground">Data shift, overfitting, bias</td>
                  <td className="py-3 px-4 text-muted-foreground">Hallucinations, misalignment, prompt sensitivity</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Tip 3: When NOT to Use GenAI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Use traditional ML when the signal is in structured features and you have clear labels and metrics (e.g., credit risk, churn, demand forecasting); use GenAI when the signal is in unstructured content (text, images, code) or workflows.
              </p>
              <p className="text-sm text-muted-foreground">
                If the task boils down to a <span className="font-medium text-foreground">numeric score or discrete class on tabular data</span>, an LLM is usually overkill, slower, more expensive, and harder to validate than gradient-boosted trees or calibrated linear models.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 3: Types of ML - Deeper View</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Supervised Learning</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Unsupervised Learning</th>
                  <th className="text-left py-3 px-4 font-semibold text-cyan-400">Reinforcement Learning</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Objective</td>
                  <td className="py-3 px-4 text-muted-foreground">Minimize loss between predictions and labels</td>
                  <td className="py-3 px-4 text-muted-foreground">Discover structure or density in data</td>
                  <td className="py-3 px-4 text-muted-foreground">Maximize expected cumulative reward</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Optimization</td>
                  <td className="py-3 px-4 text-muted-foreground">Empirical risk minimization</td>
                  <td className="py-3 px-4 text-muted-foreground">Reconstruction, clustering, density estimation</td>
                  <td className="py-3 px-4 text-muted-foreground">Policy/value optimization with bootstrapping</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Data pattern</td>
                  <td className="py-3 px-4 text-muted-foreground">IID labeled pairs (xᵢ, yᵢ)</td>
                  <td className="py-3 px-4 text-muted-foreground">IID unlabeled samples (xᵢ)</td>
                  <td className="py-3 px-4 text-muted-foreground">Non-IID trajectories (sₜ, aₜ, rₜ)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Feedback</td>
                  <td className="py-3 px-4 text-muted-foreground">Immediate and explicit</td>
                  <td className="py-3 px-4 text-muted-foreground">No labels; often proxy objectives</td>
                  <td className="py-3 px-4 text-muted-foreground">Delayed, sparse, noisy</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-400" />
                Tip 4: Hybrid Setups
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Many real systems are hybrid: supervised models on human-labeled data, plus unsupervised detectors for drift or anomalies, plus RL-style bandits for online experimentation. Design with this full stack in mind, not as mutually exclusive categories.
              </p>
              <p className="text-sm text-muted-foreground">
                In production, reinforcement learning often shows up first as <span className="font-medium text-foreground">contextual bandits</span> for recommendation or pricing, not full MDPs with long horizons.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 4: The ML Workflow - Advanced Framing</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-emerald-400" />
                The 9-Step ML Workflow Loop
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Problem Framing", "Data/Label Pipeline", "Feature Engineering", "Model Training", "Evaluation", "Deployment", "Monitoring", "Feedback", "Back to Framing"].map((step, i) => (
                  <Badge key={step} variant="outline" className="text-emerald-400 border-emerald-500/50">
                    {i + 1}. {step}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-cyan-400" />
                  Tip 5: Workflow as a Loop, Not a Line
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Treat the ML workflow as an iterative loop. Each loop should update both the model and the problem definition: as you learn more, you often realize the original question or target was wrong.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-orange-400" />
                  Tip 6: Production-First Thinking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Design the prediction API and online features at the same time as the offline training pipeline; if a feature cannot be computed online with acceptable latency, it does not belong in the model.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 5: Problem Framing & Targets</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-red-400">Bad Target Example</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Better Target Example</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Churn modeling</td>
                  <td className="py-3 px-4 text-muted-foreground">"Cancelled at any time in the future"</td>
                  <td className="py-3 px-4 text-muted-foreground">"Cancelled within 90 days of prediction timestamp"</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Fraud detection</td>
                  <td className="py-3 px-4 text-muted-foreground">"Flagged as fraud at some point"</td>
                  <td className="py-3 px-4 text-muted-foreground">"Chargeback confirmed within 30 days of transaction"</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Ops prediction</td>
                  <td className="py-3 px-4 text-muted-foreground">"Ever had an incident"</td>
                  <td className="py-3 px-4 text-muted-foreground">"Severe incident within next 7 days with downtime greater than X min"</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Tip 7: Targets as Contracts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Define the prediction horizon, observation window, and labeling rules explicitly and version them; this becomes a contract between data, modeling, and business teams.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-purple-400" />
                  Tip 8: Optimize for Decisions, Not Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The true objective is downstream decisions; sometimes a slightly less accurate but more stable target yields better business outcomes and easier model governance.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 6: Data, Leakage, and Temporal Consistency</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-cyan-400" />
                  Tip 9: Temporal Train/Test Logic
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Adopt time-based splits whenever there is a notion of time: train on older data, validate on newer data, and never shuffle across the time boundary for evaluation.
                </p>
                <p className="text-sm text-muted-foreground mt-2 italic">
                  "If your features or labels depend on time, your splits must too—random splits are lying to you."
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Tip 10: Common Leakage Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">1.</span>
                    Features computed after the prediction time (e.g., "number of support tickets in next 7 days")
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">2.</span>
                    Aggregates that accidentally peek into the future (e.g., global means over full dataset)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">3.</span>
                    Targets encoded as features (e.g., label encoded id fields with target leakage)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 7: Model Families - When to Use What</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Dimension</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Linear / GLM</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Tree Ensembles (RF/GBM)</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Deep Nets</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Data type</td>
                  <td className="py-3 px-4 text-muted-foreground">Tabular, dense, low/moderate dim</td>
                  <td className="py-3 px-4 text-muted-foreground">Tabular, heterogeneous, non-linear</td>
                  <td className="py-3 px-4 text-muted-foreground">Images, text, audio, very high-dim</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">High (coefficients, monotonicity)</td>
                  <td className="py-3 px-4 text-muted-foreground">Medium (feature importance, SHAP)</td>
                  <td className="py-3 px-4 text-muted-foreground">Low without heavy tooling</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Feature eng.</td>
                  <td className="py-3 px-4 text-muted-foreground">Needs strong feature engineering</td>
                  <td className="py-3 px-4 text-muted-foreground">Handles raw tabular reasonably well</td>
                  <td className="py-3 px-4 text-muted-foreground">Requires scale, architecture tuning</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Typical use</td>
                  <td className="py-3 px-4 text-muted-foreground">Risk scores, pricing, classic analytics</td>
                  <td className="py-3 px-4 text-muted-foreground">Credit risk, churn, tabular competitions</td>
                  <td className="py-3 px-4 text-muted-foreground">Vision, NLP, speech, high-scale signals</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Tip 11: Start Simple, Escalate Deliberately
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Encourage a progression: <span className="font-medium text-foreground">baselines → regularized linear models → tree ensembles → deep nets only if justified</span> by modality or scale.
              </p>
              <p className="text-sm text-muted-foreground">
                "Model complexity should be proportional to data complexity and business tolerance for risk."
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 8: Metrics & Calibration (Preview)</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Tip 12: Point Estimates vs Probabilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Distinguish between predicting a class and predicting a probability; many downstream systems (pricing, triage, risk) require calibrated probabilities, not just argmax predictions. "0.9" should mean "9 out of 10 will actually happen."
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-orange-400" />
                  Tip 13: Offline vs Online Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Offline metrics (AUC, logloss, RMSE) are proxies; the real scorecard is online impact: experiment metrics, user satisfaction, revenue, and risk events.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Section 9: Real-World Applications - Design Patterns</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-400" />
                Tip 14: Map Problems to Canonical Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Map projects to canonical ML patterns:
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-purple-400 border-purple-500/50">Ranking (search, recommendations)</Badge>
                <Badge variant="outline" className="text-purple-400 border-purple-500/50">Risk Scoring</Badge>
                <Badge variant="outline" className="text-purple-400 border-purple-500/50">Forecasting</Badge>
                <Badge variant="outline" className="text-purple-400 border-purple-500/50">Anomaly Detection</Badge>
                <Badge variant="outline" className="text-purple-400 border-purple-500/50">Assignment (matching, routing)</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-cyan-400" />
                Tip 15: Multiple Models per System
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Real systems often use many models: e.g., a recommendation stack with candidate generation, scoring, re-ranking, fairness constraints, and abuse/fraud filters. Normalize this multi-model reality early, so learners do not expect a single "magic model" to solve everything.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Think in distributions P(Y|X), not just best-fit lines",
              "The ML workflow is an iterative loop that updates both model and problem definition",
              "Define targets with explicit horizons, windows, and labeling rules as contracts",
              "Watch for leakage: temporal splits, future features, target-encoded IDs",
              "Start simple and escalate model complexity deliberately",
              "Real systems use multiple models; don't expect one magic solution"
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
