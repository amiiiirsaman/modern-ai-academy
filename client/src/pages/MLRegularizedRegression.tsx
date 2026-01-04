import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, Scale } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLRegularizedRegression() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 6: Regularized Regression"
        subtitle="Ridge, Lasso, and Elastic Net: control overfitting and handle high-dimensional or correlated features."
        badge="Part II-A: Regression"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Regularized Regression", href: "/ml/regularized-regression" },
        ]}
      >
        <TLDRBox points={[
          "Regularization adds a penalty on coefficient size to prevent overfitting: Loss = MSE + penalty(β)",
          "Ridge (L2) shrinks all coefficients; Lasso (L1) pushes some to zero for feature selection",
          "Elastic Net combines L1 + L2 for stability with correlated features and sparsity",
          "Always tune λ via cross-validation, never on test data; scale features before regularization"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">6.1 Why Regularization?</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Regularization modifies the loss function by adding a <span className="font-medium text-foreground">penalty on coefficient size</span>, discouraging overly complex models that overfit training data.
              </p>
              <p className="text-sm text-muted-foreground mb-3">
                This directly connects to the bias-variance trade-off: regularization typically <span className="font-medium text-foreground">increases bias slightly but reduces variance</span>, often decreasing overall generalization error.
              </p>
              <div className="bg-background/50 rounded-md p-3 mt-3">
                <p className="text-sm text-foreground font-mono text-center">
                  Loss = MSE + penalty(β)
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">6.2 Ridge, Lasso, Elastic Net - Side-by-Side</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Method</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Penalty Term</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Effect on Coefficients</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Typical Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Ridge (L2)</td>
                  <td className="py-3 px-4 text-muted-foreground font-mono">λ Σ βⱼ²</td>
                  <td className="py-3 px-4 text-muted-foreground">Shrinks all coefficients toward zero</td>
                  <td className="py-3 px-4 text-muted-foreground">Many correlated features; want stability, not sparsity</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Lasso (L1)</td>
                  <td className="py-3 px-4 text-muted-foreground font-mono">λ Σ |βⱼ|</td>
                  <td className="py-3 px-4 text-muted-foreground">Pushes some coefficients to exactly zero</td>
                  <td className="py-3 px-4 text-muted-foreground">Feature selection; simpler, interpretable models</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Elastic Net</td>
                  <td className="py-3 px-4 text-muted-foreground font-mono">L1 + L2 mix</td>
                  <td className="py-3 px-4 text-muted-foreground">Shrinkage plus sparsity</td>
                  <td className="py-3 px-4 text-muted-foreground">High-dimensional, correlated features; balanced behavior</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                Hyperparameter λ (often called α)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Controls strength of regularization: higher λ increases penalty, shrinking coefficients more aggressively</li>
                <li><span className="font-medium text-foreground">λ is chosen via cross-validation</span> (Chapter 3, Chapter 29), not set arbitrarily</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">6.3 Intuition & Geometry</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Ridge (L2)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Penalizes large coefficients smoothly; prefers solutions where many features have small, non-zero effects</li>
                  <li>Especially helpful when features are correlated: <span className="font-medium text-foreground">spreads weight across correlated predictors</span> instead of choosing one arbitrarily</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Lasso (L1)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Penalty geometry (diamond-shaped constraint) encourages some coefficients to hit <span className="font-medium text-foreground">exactly zero</span>, creating sparse models</li>
                  <li>Acts as a <span className="font-medium text-foreground">feature selector</span>: non-zero coefficients indicate selected features</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Elastic Net
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Combines L1 and L2 benefits: <span className="font-medium text-foreground">group sparsity and stability</span> in correlated groups of features. Best of both worlds.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">6.4 Choosing Between Ridge, Lasso, and Elastic Net</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Scenario / Constraint</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Recommended Method</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Many features, many moderately useful, strong collinearity</td>
                  <td className="py-3 px-4 text-muted-foreground">Ridge or Elastic Net</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Want automatic feature selection and simpler models</td>
                  <td className="py-3 px-4 text-muted-foreground">Lasso (or Elastic Net with strong L1)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">p {">"}{">"}  n (more features than samples)</td>
                  <td className="py-3 px-4 text-muted-foreground">Elastic Net to avoid Lasso instability</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">Primary goal is prediction stability, not sparsity</td>
                  <td className="py-3 px-4 text-muted-foreground">Ridge</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Exam-Style Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">"Correlated variables, need to reduce overfitting but keep them all"</span> → Ridge</li>
                <li><span className="font-medium text-foreground">"High-dimensional features, want to drop unimportant ones"</span> → Lasso or Elastic Net</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">6.5 Regularization and Bias-Variance Trade-off</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Behavior as λ Changes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-mono text-foreground">λ = 0</span>: Plain OLS; low bias, high variance</li>
                  <li><span className="font-medium text-foreground">Small λ</span>: Slight shrinkage; often improves generalization</li>
                  <li><span className="font-medium text-foreground">Very large λ</span>: Coefficients pushed toward 0; high bias, low variance, underfitting</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Validation Curve Pattern
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Plot validation error vs λ; ideal region lies around the minimum, not at extremes</li>
                  <li><span className="font-medium text-foreground">Over-regularized:</span> Both train and validation errors high</li>
                  <li><span className="font-medium text-foreground">Under-regularized:</span> Train error low, validation error high</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">6.6 Cross-Validation & Hyperparameter Tuning</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-400" />
                Tuning Workflow
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                <li>Use K-Fold CV (Chapter 3) to tune λ (and the L1/L2 mixing parameter for Elastic Net)</li>
                <li>For each candidate λ: fit model on training folds, compute MSE/RMSE on validation fold(s)</li>
                <li>Select λ that minimizes average validation error or uses a <span className="font-medium text-foreground">"1-SE rule"</span> for a slightly simpler model</li>
              </ol>
            </CardContent>
          </Card>

          <Card className="border-red-500/30 bg-red-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                Critical Rule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Regularization strength is <span className="font-medium text-foreground">never chosen by looking at test performance</span>; it must be tuned on validation/CV only, with final test used once.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">6.7 Practical Considerations & Pitfalls</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Scaling
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Features should be on <span className="font-medium text-foreground">comparable scales</span> before applying regularization, especially for Lasso and Elastic Net; otherwise, penalties unfairly shrink features with larger numeric ranges.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Interpretability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Ridge:</span> Preserves all variables, stabilizes coefficients, but can complicate interpretation</li>
                  <li><span className="font-medium text-foreground">Lasso:</span> Sparsity yields more interpretable models but can be unstable with correlated predictors</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-purple-400" />
                  Collinearity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Lasso:</span> May pick one correlated predictor and drop others</li>
                  <li><span className="font-medium text-foreground">Ridge:</span> Shrinks correlated predictors collectively</li>
                  <li><span className="font-medium text-foreground">Elastic Net:</span> Keeps correlated groups together with shared shrinkage</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">6.8 Summary Tables & Patterns</h2>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">Effect of Regularization Method</h3>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">No Regularization</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Ridge</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Lasso</th>
                  <th className="text-left py-3 px-4 font-semibold text-cyan-400">Elastic Net</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Overfitting control</td>
                  <td className="py-3 px-4 text-muted-foreground">Weak</td>
                  <td className="py-3 px-4 text-muted-foreground">Good</td>
                  <td className="py-3 px-4 text-muted-foreground">Good</td>
                  <td className="py-3 px-4 text-muted-foreground">Very good</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Feature selection</td>
                  <td className="py-3 px-4 text-muted-foreground">None</td>
                  <td className="py-3 px-4 text-muted-foreground">No (keeps all)</td>
                  <td className="py-3 px-4 text-muted-foreground">Yes (sparse)</td>
                  <td className="py-3 px-4 text-muted-foreground">Yes (controlled)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Collinearity handling</td>
                  <td className="py-3 px-4 text-muted-foreground">Poor</td>
                  <td className="py-3 px-4 text-muted-foreground">Strong</td>
                  <td className="py-3 px-4 text-muted-foreground">Can be unstable</td>
                  <td className="py-3 px-4 text-muted-foreground">Better than Lasso</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate</td>
                  <td className="py-3 px-4 text-muted-foreground">Lower with many feats</td>
                  <td className="py-3 px-4 text-muted-foreground">Higher via sparsity</td>
                  <td className="py-3 px-4 text-muted-foreground">Balanced</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Design Patterns</h3>
          <div className="grid gap-3">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardContent className="pt-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Tabular regression with many features:</span> Start with Ridge; if interpretability/feature selection needed, test Lasso/Elastic Net.
                </p>
              </CardContent>
            </Card>
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardContent className="pt-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Sparse high-dimensional text/one-hot data:</span> Lasso/Elastic Net are natural due to many irrelevant features.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Regularization adds a penalty on coefficient size: Loss = MSE + penalty(β)",
              "Ridge (L2) shrinks all coefficients toward zero; stabilizes estimates with correlated features",
              "Lasso (L1) pushes some coefficients to exactly zero, enabling automatic feature selection",
              "Elastic Net combines L1 + L2 for stability with correlated features plus sparsity",
              "Higher λ = more regularization = more bias, less variance; tune via cross-validation",
              "Always scale features before regularization to ensure fair penalty across all features",
              "Never tune λ on test data; use validation/CV only"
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
