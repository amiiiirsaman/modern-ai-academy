import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, LineChart } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLLinearRegression() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 5: Linear Regression"
        subtitle="Foundation regression technique: OLS fitting, assumptions, diagnostics, and practical patterns."
        badge="Part II-A: Regression"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Linear Regression", href: "/ml/linear-regression" },
        ]}
      >
        <TLDRBox points={[
          "Linear regression models Y as a linear combination of features: Y = β₀ + β₁X₁ + ... + βₚXₚ + ε",
          "OLS gives exact closed-form solution; gradient descent scales to large datasets",
          "Check assumptions via residual plots: linearity, homoscedasticity, independence, normality",
          "When coefficients are unstable or overfitting occurs, move to regularized regression (Chapter 6)"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">5.1 Problem Framing & Variants</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <LineChart className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Linear regression models a numeric target <span className="font-mono text-foreground">Y</span> as a linear combination of features <span className="font-mono text-foreground">X</span> plus noise:
              </p>
              <p className="text-center font-mono text-foreground mb-3">
                Y = β₀ + β₁X₁ + ... + βₚXₚ + ε
              </p>
              <p className="text-sm text-muted-foreground">
                Focus on when linear regression is appropriate: roughly linear relationships, numeric targets, moderate feature counts, and how to diagnose its limitations.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Common Linear Regression Use Cases</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Domain</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Example Target</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Real Estate</td>
                  <td className="py-3 px-4 text-muted-foreground">House sale price</td>
                  <td className="py-3 px-4 text-muted-foreground">Classic tabular, strong baseline</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Finance</td>
                  <td className="py-3 px-4 text-muted-foreground">Expected loss, credit limit, CLV</td>
                  <td className="py-3 px-4 text-muted-foreground">Requires careful treatment of outliers</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Operations</td>
                  <td className="py-3 px-4 text-muted-foreground">Demand, throughput, lead time</td>
                  <td className="py-3 px-4 text-muted-foreground">Seasonality/holidays may need extra features</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">5.2 Model Fitting: OLS vs Gradient Descent</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Ordinary Least Squares (OLS)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Minimizes mean squared error with a <span className="font-medium text-foreground">closed-form solution</span> for β when features are well-behaved</li>
                  <li>Computes parameters directly via matrix operations</li>
                  <li>Provides exact solution (up to numerical stability) but can be expensive or unstable with many or highly collinear features</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Gradient Descent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Iteratively updates parameters in the direction that reduces loss (e.g., MSE)</li>
                  <li>Used when feature/sample count makes closed-form solutions inefficient</li>
                  <li>Requires tuning learning rate and iterations but generalizes to many other models</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Comparison: OLS vs Gradient Descent</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">OLS Closed-Form</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Gradient Descent</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Solution</td>
                  <td className="py-3 px-4 text-muted-foreground">Direct, analytic</td>
                  <td className="py-3 px-4 text-muted-foreground">Iterative, approximate</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Computation</td>
                  <td className="py-3 px-4 text-muted-foreground">Expensive for many features</td>
                  <td className="py-3 px-4 text-muted-foreground">Scales to large p and n</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Flexibility</td>
                  <td className="py-3 px-4 text-muted-foreground">Fixed to convex quadratic losses</td>
                  <td className="py-3 px-4 text-muted-foreground">Works for many differentiable models</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">5.3 Assumptions and Diagnostics</h2>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">Core Assumptions</h3>
          <div className="grid gap-3 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Linearity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Relationship between features and target is approximately linear
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Homoscedasticity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Residuals have constant variance across the range of predictions
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Independence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Residuals are independent (especially important in time series)
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Normality (for inference)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Residuals are roughly normally distributed for valid confidence intervals and hypothesis tests
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
                Diagnostic Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Residuals vs Predicted:</span> Plot to check for non-linearity and heteroscedasticity</li>
                <li><span className="font-medium text-foreground">Q-Q Plots:</span> Inspect residual distributions to gauge normality</li>
                <li><span className="font-medium text-foreground">Autocorrelation:</span> For time-ordered data, check residual autocorrelation to detect dependence violations</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">5.4 Feature Engineering for Linear Models</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Transformations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Apply <span className="font-mono text-foreground">log</span> or <span className="font-mono text-foreground">sqrt</span> transforms to skewed positive variables (e.g., income, price) to stabilize variance</li>
                  <li>Create interaction terms and polynomial features (e.g., x², x₁x₂) when theory or EDA suggests non-linear effects</li>
                  <li>Control complexity with regularization (Chapter 6)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Multicollinearity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Highly correlated features can make coefficient estimates unstable and inflate variance</li>
                  <li><span className="font-medium text-foreground">Detection:</span> Correlation matrices and variance inflation factors (VIFs)</li>
                  <li><span className="font-medium text-foreground">Mitigation:</span> Drop redundant features, combine them, or move to regularized regression (Ridge/Lasso)</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">When Linear Regression Is a Good Choice</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Condition</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Suitability</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Tabular numeric target</td>
                  <td className="py-3 px-4 text-muted-foreground">Very suitable baseline</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Approx. linear relationships</td>
                  <td className="py-3 px-4 text-muted-foreground">Strong candidate</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">High interpretability required</td>
                  <td className="py-3 px-4 text-muted-foreground">Coefficients are directly interpretable</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">Many correlated features</td>
                  <td className="py-3 px-4 text-muted-foreground">Use with caution; consider Ridge/Lasso (Chapter 6)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">5.5 Evaluation & Error Analysis</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Metrics Recap
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">MSE, RMSE, MAE, R²</span> are primary metrics (Chapter 3)</li>
                  <li><span className="font-medium text-foreground">RMSE:</span> Penalizes large errors</li>
                  <li><span className="font-medium text-foreground">MAE:</span> Robust to outliers</li>
                  <li><span className="font-medium text-foreground">R²:</span> Explained variance</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Error Analysis Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Segment residuals:</span> By product type, customer segment, time period to identify systematic bias</li>
                  <li><span className="font-medium text-foreground">Learning curves:</span> Determine if more data or richer features would help</li>
                  <li>High, parallel train/val errors suggest model undercapacity</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">5.6 Regularization Preview (Bridge to Chapter 6)</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                High-Level Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                When feature count grows and multicollinearity increases, plain OLS can overfit or become unstable; regularization adds penalties to control complexity.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li><span className="font-medium text-foreground">Ridge (L2):</span> Shrinks coefficients toward zero, stabilizing estimates</li>
                <li><span className="font-medium text-foreground">Lasso (L1):</span> Can push some coefficients exactly to zero, acting as feature selection</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Pattern: When to Switch to Regularization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Start with unregularized linear regression as a baseline; if cross-validated error is unstable across folds, or coefficients are very sensitive to small changes, switch to regularized models.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">5.7 Practical Design Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Pattern 1: Tabular Baseline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">For a new regression problem, build a baseline with:</p>
                <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                  <li>Train/validation split or K-Fold CV (Chapter 3)</li>
                  <li>Basic feature scaling and necessary transforms (Chapter 2)</li>
                  <li>OLS or equivalent linear regression and evaluate with RMSE/MAE and R²</li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Pattern 2: Dealing with Outliers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  When strong outliers dominate error, combine robust feature transforms (e.g., log, winsorization) with MAE or robust regression variants rather than relying solely on MSE.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Data-Limited Scenarios
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  With relatively small datasets, linear regression remains attractive due to low variance and interpretability, as long as assumptions are reasonable and cross-validation is used for evaluation.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">5.8 Linear Regression Playground Concepts</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-400" />
                Interactive Playground Ideas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Features:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Upload sample or custom CSV, choose target and feature set</li>
                    <li>Toggle feature transforms (log, polynomial degree)</li>
                    <li>Compare regularization options (bridge to Chapter 6)</li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Visualizations:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Scatter + regression line for single-feature cases</li>
                    <li>Residual plots and error distributions</li>
                    <li>Show metrics (RMSE, MAE, R²) for train and validation</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Linear regression models Y = β₀ + β₁X₁ + ... + βₚXₚ + ε; suitable for numeric targets with roughly linear relationships",
              "OLS gives exact closed-form solution; gradient descent scales to large datasets",
              "Core assumptions: linearity, homoscedasticity, independence, normality (for inference)",
              "Use residual plots and Q-Q plots to diagnose assumption violations",
              "Apply log/sqrt transforms and polynomial features to capture non-linear effects",
              "Multicollinearity inflates variance; use VIFs to detect and Ridge/Lasso to mitigate",
              "Start with unregularized linear regression as baseline; switch to regularization if CV error is unstable"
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
