import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Grid3X3, Shuffle, Target, Timer, Settings, Zap } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLHyperparameter() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 29: Hyperparameter Optimization"
        subtitle="Systematically search for model settings that improve generalization performance."
        badge="Deployment and Practices"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Hyperparameter Optimization", href: "/ml/hyperparameter" },
        ]}
      >
        <TLDRBox points={[
          "Hyperparameters: control model capacity (depth, learning rate, regularization)",
          "Grid search: exhaustive but expensive; Random search: often more efficient",
          "Bayesian optimization: surrogate model + acquisition function for smart sampling",
          "Early stopping: halt when validation loss stops improving, saves compute"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">29.1 Hyperparameters and the Tuning Problem</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                Key Ideas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Hyperparameters control model capacity and behavior (e.g., tree depth, learning rate, regularization strength, number of layers), and are <span className="font-medium text-foreground">not learned directly from the training loss</span>.
              </p>
              <p className="text-sm text-muted-foreground">
                Poor hyperparameters can cause underfitting, overfitting, or unstable training; systematic search paired with robust validation is essential.
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Tuning Workflow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300">Define search space</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300">Choose strategy</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300">Evaluate with CV</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300">Select best</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-orange-500/20 text-orange-300">Retrain on full data</span>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">29.2 Grid Search and Random Search</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Grid3X3 className="w-5 h-5 text-blue-400" />
                  Grid Search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Enumerates <span className="font-medium text-foreground">all combinations</span> of hyperparameters over predefined discrete grids.
                </p>
                <p className="text-xs text-muted-foreground">
                  Example: depth ∈ {"{3, 5, 7}"}, learning rate ∈ {"{0.01, 0.1}"}
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-purple-400" />
                  Random Search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Samples hyperparameter combinations <span className="font-medium text-foreground">at random</span> from specified distributions or ranges.
                </p>
                <p className="text-xs text-muted-foreground">
                  Often finds good configs more efficiently in high-dimensional spaces.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Grid Search</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Random Search</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Coverage</td>
                  <td className="py-3 px-4 text-muted-foreground">Exhaustive on defined grid</td>
                  <td className="py-3 px-4 text-muted-foreground">Stochastic sampling of space</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Efficiency</td>
                  <td className="py-3 px-4 text-muted-foreground">Poor in high dimensions</td>
                  <td className="py-3 px-4 text-muted-foreground">Better for many hyperparameters</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Implementation</td>
                  <td className="py-3 px-4 text-muted-foreground">Very simple</td>
                  <td className="py-3 px-4 text-muted-foreground">Also simple, more flexible ranges</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">29.3 Bayesian and Adaptive Search</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Motivation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Grid and random search treat evaluations independently; <span className="font-medium text-foreground">Bayesian methods use past evaluations</span> to propose promising new configurations, reducing expensive model trainings.
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                Bayesian Optimization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Surrogate model:</span> maps hyperparameters to validation performance with uncertainty (e.g., Gaussian process)</li>
                <li><span className="font-medium text-foreground">Acquisition function:</span> balances exploration (uncertain regions) and exploitation (refine good regions)</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Variants and Frameworks</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">TPE:</span> Tree-structured Parzen Estimators scale to high dimensions and mixed spaces</li>
                <li><span className="font-medium text-foreground">Hyperband:</span> successive halving allocates more resources only to promising configurations</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">29.4 Early Stopping and CV-Based Tuning</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Timer className="w-5 h-5 text-orange-400" />
                  Early Stopping
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Stop training when validation loss stops improving for a configured <span className="font-medium text-foreground">patience window</span>.
                </p>
                <p className="text-xs text-muted-foreground">
                  Acts as both a regularizer and resource saver, preventing overfitting and reducing compute cost.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Cross-Validation for Tuning</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">K-Fold CV:</span> evaluate on multiple splits, reduce variance</li>
                  <li><span className="font-medium text-foreground">Time-series CV:</span> rolling/expanding windows for ordered data</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Best-Practice Pattern</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Nested process:</span> inner CV loop for hyperparameter selection, outer CV or held-out test set for unbiased performance estimation, avoiding leakage from repeated tuning on test data.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">29.5 AutoML Concepts and Practical Patterns</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-400" />
                AutoML Concepts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                AutoML systems automate parts of the ML pipeline:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Model and hyperparameter search (random/Bayesian/bandits)</li>
                <li>Feature preprocessing choices (scaling, encoding)</li>
                <li>Ensembling of top models for robustness</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-cyan-400" />
                Tuning Design Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Start with <span className="font-medium text-foreground">coarse random/Bayesian search</span> over wide ranges, then narrow around promising regions</li>
                <li>Combine early stopping and resource-allocation schemes to cheaply discard poor configurations</li>
                <li>Always keep a <span className="font-medium text-foreground">strictly untouched test set</span> for final model assessment after tuning</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Hyperparameters control model capacity; not learned from training loss",
              "Grid search: exhaustive but expensive in high dimensions",
              "Random search: often more efficient, especially for many hyperparameters",
              "Bayesian optimization: surrogate model + acquisition function for smart sampling",
              "Hyperband/successive halving: allocate resources only to promising configs",
              "Early stopping: halt when validation stops improving, saves compute and regularizes",
              "Nested CV: inner loop for tuning, outer for unbiased performance estimation"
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
