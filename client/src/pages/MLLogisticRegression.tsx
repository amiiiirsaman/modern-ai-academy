import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, Scale } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLLogisticRegression() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 8: Logistic Regression"
        subtitle="The baseline classifier for binary and multi-class problems: sigmoid function, odds interpretation, and regularization."
        badge="Part II-B: Classification"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Logistic Regression", href: "/ml/logistic-regression" },
        ]}
      >
        <TLDRBox points={[
          "Logistic regression models P(Y=1|X) using sigmoid transformation of a linear combination of features",
          "Coefficients represent change in log-odds; exp(βⱼ) gives the odds ratio per unit change",
          "Use L2 regularization for stability, L1 for feature selection; tune via cross-validation",
          "First classifier to try for tabular binary problems; interpretable and efficient"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.1 Problem Framing & Intuition</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Logistic regression models the <span className="font-medium text-foreground">probability of a class</span> (usually "positive") as a logistic (sigmoid) transformation of a linear combination of features.
              </p>
              <p className="text-sm text-muted-foreground">
                Instead of predicting a numeric value directly, it predicts <span className="font-mono text-foreground">P(Y=1|X)</span> and then applies a threshold (often 0.5) to produce a class label.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-blue-400" />
                Common Use Cases
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Credit approval, churn prediction, click-through prediction, simple medical diagnoses, and any application where <span className="font-medium text-foreground">calibrated probabilities and feature interpretability</span> matter.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.2 The Logistic Function and Odds</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  Formulation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Linear score:</span> <span className="font-mono">z = β₀ + β₁x₁ + ... + βₚxₚ</span></li>
                  <li><span className="font-medium text-foreground">Logistic link:</span> <span className="font-mono">p = σ(z) = 1/(1 + e⁻ᶻ)</span>, mapping any real value to (0,1)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-5 h-5 text-purple-400" />
                  Odds and Log-Odds
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Odds:</span> <span className="font-mono">odds = p / (1-p)</span></li>
                  <li><span className="font-medium text-foreground">Log-odds:</span> <span className="font-mono">log(p/(1-p)) = β₀ + Σβⱼxⱼ</span></li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Interpretation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>A coefficient <span className="font-mono text-foreground">βⱼ</span> represents the <span className="font-medium text-foreground">change in log-odds</span> per unit increase in feature xⱼ, holding others constant</li>
                <li>Exponentiating gives an <span className="font-medium text-foreground">odds ratio</span>: <span className="font-mono text-foreground">exp(βⱼ)</span> is the multiplicative factor by which odds change for a one-unit increase in xⱼ</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.3 Assumptions and Suitability</h2>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">Core Assumptions</h3>
          <div className="grid gap-3 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Linearity in Log-Odds</p>
                <p className="text-xs text-muted-foreground">Predictors combine linearly to affect log-odds, even if probability itself is non-linear</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Independence</p>
                <p className="text-xs text-muted-foreground">Errors across rows are independent (important for time-series / panel data)</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Limited Multicollinearity</p>
                <p className="text-xs text-muted-foreground">Strong collinearity inflates variance of coefficients; regularization mitigates this</p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">When Logistic Regression Is a Good Choice</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Situation</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Suitability</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Binary outcome (0/1) with tabular data</td>
                  <td className="py-3 px-4 text-muted-foreground">Very strong baseline</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Need interpretable coefficients/odds</td>
                  <td className="py-3 px-4 text-muted-foreground">Logistic is preferred over black-box models</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Small-medium dataset, many features</td>
                  <td className="py-3 px-4 text-muted-foreground">Use logistic + regularization</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">Non-linear, complex boundary</td>
                  <td className="py-3 px-4 text-muted-foreground">May underfit; consider SVM/trees/ensembles</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.4 Training, Regularization, and Multiclass</h2>
          
          <div className="grid gap-4 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Training
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Parameters are estimated by <span className="font-medium text-foreground">maximizing likelihood</span> (or equivalently minimizing log-loss) using gradient-based optimization; no closed-form like OLS.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-5 h-5 text-purple-400" />
                  Regularization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">L2 (Ridge):</span> Stabilizes coefficients, helps with multicollinearity</li>
                  <li><span className="font-medium text-foreground">L1 (Lasso):</span> Drives some coefficients to zero, enabling feature selection</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Multiclass Extensions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">One-vs-Rest (OvR):</span> One classifier per class vs all others</li>
                  <li><span className="font-medium text-foreground">Multinomial (softmax):</span> Directly models probabilities over all classes</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.5 Features, Scaling, and Interactions</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Feature Preparation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Numeric features:</span> Often benefit from scaling (standardization) to aid optimization and make regularization penalties comparable</li>
                  <li><span className="font-medium text-foreground">Categorical features:</span> Should be encoded (e.g., one-hot) to allow separate coefficients per category; high-cardinality may need target/hashing encodings</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Interactions and Non-linearity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Include polynomial or interaction terms (e.g., x₁x₂, x²) to capture simple non-linear relationships while staying within the logistic framework</li>
                  <li>Use cross-validation to check whether such features genuinely improve metrics without overfitting</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.6 Evaluation Metrics for Logistic Regression</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Metric</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Role for Logistic Regression</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Accuracy</td>
                  <td className="py-3 px-4 text-muted-foreground">Simple, but misleading under imbalance</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Precision</td>
                  <td className="py-3 px-4 text-muted-foreground">Quality of positive predictions</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Recall</td>
                  <td className="py-3 px-4 text-muted-foreground">Coverage of positive class</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">F1 Score</td>
                  <td className="py-3 px-4 text-muted-foreground">Balance of precision and recall</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">ROC-AUC</td>
                  <td className="py-3 px-4 text-muted-foreground">Ranking quality of predicted probabilities</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">PR-AUC</td>
                  <td className="py-3 px-4 text-muted-foreground">Better for rare positives</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Log-loss</td>
                  <td className="py-3 px-4 text-muted-foreground">Optimized by training; sensitive to probability calibration</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Thresholding
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Default 0.5 threshold is arbitrary; choose thresholds based on <span className="font-medium text-foreground">validation curves</span> that optimize F1, cost, recall or precision depending on business needs.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.7 Class Imbalance, Regularization, and Penalties</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Class Imbalance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Under imbalance (Chapter 4), pair logistic regression with:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">Class weights:</span> Penalize errors on minority class more heavily</li>
                  <li><span className="font-medium text-foreground">Threshold tuning:</span> Adjust on predicted probabilities for desired precision/recall trade-offs</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-5 h-5 text-blue-400" />
                  Regularization Interplay
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Higher regularization strength simplifies the model (fewer large coefficients), reducing variance but increasing bias</li>
                  <li>Use K-Fold cross-validation to tune regularization (e.g., C parameter) and class weight settings</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.8 Comparison with Other Classifiers</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Logistic Regression</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Tree / RF / GBM</th>
                  <th className="text-left py-3 px-4 font-semibold text-cyan-400">SVM (linear/RBF)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Boundary</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear in feature space</td>
                  <td className="py-3 px-4 text-muted-foreground">Highly non-linear</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear or kernel-based non-linear</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">High (coefficients & odds)</td>
                  <td className="py-3 px-4 text-muted-foreground">Lower for ensembles</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate; support vectors key</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Scaling needed</td>
                  <td className="py-3 px-4 text-muted-foreground">Yes helps optimization</td>
                  <td className="py-3 px-4 text-muted-foreground">Usually no</td>
                  <td className="py-3 px-4 text-muted-foreground">Yes important</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Typical baseline</td>
                  <td className="py-3 px-4 text-muted-foreground">Yes, first classifier to try</td>
                  <td className="py-3 px-4 text-muted-foreground">Often next step for performance</td>
                  <td className="py-3 px-4 text-muted-foreground">Used when margins/robustness needed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">8.9 Exam-Oriented Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Pattern 1: Baseline Classifier for Tabular Binary Problem
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                  <li>Data prep (Chapter 2), Train/stratified split (Chapter 3), logistic regression with L2 regularization</li>
                  <li>Evaluate using accuracy + ROC-AUC and F1 / PR-AUC when imbalance is present</li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Pattern 2: Feature Importance and Explainability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Use coefficient magnitudes (after scaling) to interpret which features increase or decrease log-odds of the positive class</li>
                  <li>Combine with more advanced XAI methods (Chapter 33) for non-linear models</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Imbalanced but Linearly Separable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Logistic regression with class weights and regularization, tuned via CV, can provide robust performance while remaining interpretable and efficient.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Logistic regression models P(Y=1|X) using sigmoid: p = 1/(1 + e⁻ᶻ)",
              "Coefficients represent change in log-odds; exp(βⱼ) gives the odds ratio",
              "Assumes linearity in log-odds, independence of observations, limited multicollinearity",
              "Use L2 regularization for stability, L1 for feature selection; tune C via cross-validation",
              "Scale numeric features for optimization; one-hot encode categorical features",
              "Threshold 0.5 is arbitrary; tune based on business objectives (F1, recall, precision)",
              "First classifier to try for tabular binary problems; interpretable and efficient"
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
