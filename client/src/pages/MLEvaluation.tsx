import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Lightbulb, CheckCircle, BarChart3, Target, Layers, TrendingUp, Clock, Shuffle } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLEvaluation() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 3: Cross-Validation & Evaluation"
        subtitle="Estimating generalization, train-test strategies, CV methods, and performance metrics for regression and classification."
        badge="Part I: Fundamentals"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Cross-Validation & Evaluation", href: "/ml/evaluation" },
        ]}
      >
        <TLDRBox points={[
          "Cross-validation estimates generalization by repeatedly training and testing on different splits",
          "Always split before any preprocessing to avoid leakage - fit transforms inside training portion only",
          "Use nested CV when tuning hyperparameters to get unbiased performance estimates",
          "Match metrics to your problem: RMSE for regression with costly large errors, PR-AUC for imbalanced classification"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.1 Why Cross-Validation Exists</h2>
          
          <div className="space-y-4 mb-6">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-emerald-400" />
                  Key Principle
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Cross-validation (CV) estimates how well a model will generalize to unseen data by <span className="font-medium text-foreground">repeatedly training and testing on different splits</span>, instead of trusting a single random train-test split.
                </p>
                <p className="text-sm text-muted-foreground">
                  CV tightly connects to the bias-variance trade-off and model selection: stable, low validation error across folds indicates a robust configuration.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Pattern: Evaluation Hierarchy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                  <li><span className="font-medium text-foreground">Start simple:</span> Hold-out train-test split</li>
                  <li><span className="font-medium text-foreground">Move to:</span> K-Fold or Stratified K-Fold for more reliable estimates</li>
                  <li><span className="font-medium text-foreground">Use nested CV:</span> When tuning hyperparameters and comparing models</li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.2 Train-Test Strategies</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Strategy</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Description</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">When to Use</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Simple train-test</td>
                  <td className="py-3 px-4 text-muted-foreground">One split, e.g., 75/25 or 80/20</td>
                  <td className="py-3 px-4 text-muted-foreground">Fast baseline, prototyping, large datasets</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Holdout validation</td>
                  <td className="py-3 px-4 text-muted-foreground">Train/validation/test or 50/50 for quick checks</td>
                  <td className="py-3 px-4 text-muted-foreground">Model debugging and quick iteration</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">K-Fold CV</td>
                  <td className="py-3 px-4 text-muted-foreground">K repeats with different train/validation folds</td>
                  <td className="py-3 px-4 text-muted-foreground">Final model selection and performance estimates</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-red-500/30 bg-red-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                Critical Implementation Note
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Always split <span className="font-medium text-foreground">before any preprocessing and feature selection</span> to avoid leakage; all transforms are fit inside the training portion only.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.3 K-Fold, Stratified, LOOCV, Time-Series CV</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Method</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Key Idea</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Pros</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Cons / Cautions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">K-Fold</td>
                  <td className="py-3 px-4 text-muted-foreground">Split into K equal folds; rotate validation fold</td>
                  <td className="py-3 px-4 text-muted-foreground">Good bias-variance balance; widely used</td>
                  <td className="py-3 px-4 text-muted-foreground">Assumes IID; may break for time series</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Stratified K-Fold</td>
                  <td className="py-3 px-4 text-muted-foreground">K-Fold preserving class proportions</td>
                  <td className="py-3 px-4 text-muted-foreground">Better for imbalanced classification</td>
                  <td className="py-3 px-4 text-muted-foreground">Not for regression/time series</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">LOOCV</td>
                  <td className="py-3 px-4 text-muted-foreground">Leave-one-out: each sample is its own fold</td>
                  <td className="py-3 px-4 text-muted-foreground">Nearly unbiased estimate for small datasets</td>
                  <td className="py-3 px-4 text-muted-foreground">Very high variance, computationally heavy</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Time-Series CV</td>
                  <td className="py-3 px-4 text-muted-foreground">Respect temporal order; forward chaining / windows</td>
                  <td className="py-3 px-4 text-muted-foreground">Correct for temporal data; avoids training on future</td>
                  <td className="py-3 px-4 text-muted-foreground">More complex; fewer folds for long horizons</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="w-5 h-5 text-cyan-400" />
                Time-Series CV Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Sliding window:</span> Fixed-length training window that moves forward in time</li>
                <li><span className="font-medium text-foreground">Forward chaining:</span> Cumulative training window (train on folds 1, then 1-2, then 1-3, etc., always testing on the next fold)</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.4 Nested Cross-Validation for Model Selection</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Nested CV separates <span className="font-medium text-foreground">model/parameter search (inner loop)</span> from <span className="font-medium text-foreground">performance estimation (outer loop)</span>, reducing optimistic bias when tuning hyperparameters.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Structure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Outer loop:</span> Splits data into K outer folds; each outer fold acts as "test"</li>
                  <li><span className="font-medium text-foreground">Inner loop:</span> Performs K'-Fold CV over candidate algorithms/hyperparameters, selects the best, then evaluates it on the outer fold</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" />
                  Use Cases
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Comparing multiple model families (e.g., RF vs GBM vs regularized logistic)</li>
                  <li>Situations requiring "unbiased performance estimate after hyperparameter tuning"</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.5 Performance Metrics - Regression</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Metric</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Definition / Intuition</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">MSE</td>
                  <td className="py-3 px-4 text-muted-foreground">Mean squared error</td>
                  <td className="py-3 px-4 text-muted-foreground">Penalizes large errors more</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">RMSE</td>
                  <td className="py-3 px-4 text-muted-foreground">Square root of MSE</td>
                  <td className="py-3 px-4 text-muted-foreground">Same units as target; sensitive to outliers</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">MAE</td>
                  <td className="py-3 px-4 text-muted-foreground">Mean absolute error</td>
                  <td className="py-3 px-4 text-muted-foreground">More robust to outliers than MSE</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">R²</td>
                  <td className="py-3 px-4 text-muted-foreground">Fraction of variance explained vs baseline mean</td>
                  <td className="py-3 px-4 text-muted-foreground">Can be negative if worse than baseline</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Metric Selection Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Use <span className="font-medium text-foreground">RMSE or MSE</span> when large errors are particularly costly</li>
                <li>Use <span className="font-medium text-foreground">MAE</span> when wanting robustness to outliers</li>
                <li>Use <span className="font-medium text-foreground">R² or adjusted R²</span> to compare linear models on the same dataset and feature set</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.6 Performance Metrics - Classification</h2>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">Confusion-Matrix-Based Metrics</h3>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Metric</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Intuition</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Best For</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Accuracy</td>
                  <td className="py-3 px-4 text-muted-foreground">Proportion of correct predictions</td>
                  <td className="py-3 px-4 text-muted-foreground">Balanced classes; simple baselines</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Precision</td>
                  <td className="py-3 px-4 text-muted-foreground">Of predicted positives, how many are truly positive</td>
                  <td className="py-3 px-4 text-muted-foreground">When false positives are costly</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Recall (TPR)</td>
                  <td className="py-3 px-4 text-muted-foreground">Of actual positives, how many are detected</td>
                  <td className="py-3 px-4 text-muted-foreground">When false negatives are costly</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">F1 Score</td>
                  <td className="py-3 px-4 text-muted-foreground">Harmonic mean of precision and recall</td>
                  <td className="py-3 px-4 text-muted-foreground">Imbalanced classes; balancing P/R</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Ranking & Probability Metrics</h3>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Metric</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Intuition</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">ROC-AUC</td>
                  <td className="py-3 px-4 text-muted-foreground">Probability a random positive ranks above a negative</td>
                  <td className="py-3 px-4 text-muted-foreground">Insensitive to threshold, but less helpful for heavy imbalance</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">PR-AUC</td>
                  <td className="py-3 px-4 text-muted-foreground">Precision-recall area under curve</td>
                  <td className="py-3 px-4 text-muted-foreground">Better reflects performance on rare positives</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Log-loss</td>
                  <td className="py-3 px-4 text-muted-foreground">Penalizes wrong, overconfident probabilities</td>
                  <td className="py-3 px-4 text-muted-foreground">Proper scoring rule; good for calibration</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-400" />
                Metric Selection Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Balanced classification:</span> Accuracy, ROC-AUC, F1 as needed</li>
                <li><span className="font-medium text-foreground">Imbalanced classification:</span> Precision-recall curves, PR-AUC, and threshold-specific metrics</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.7 Bias-Variance Trade-off & Learning Curves</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Bias-Variance View
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Bias:</span> Error from overly simplistic assumptions; models with high bias perform poorly on both training and validation sets</li>
                  <li><span className="font-medium text-foreground">Variance:</span> Error from excessive sensitivity to training data; models with high variance perform very well on training but poorly on validation</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  Learning Curves
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Plot training and validation error as a function of training-set size to diagnose if more data, more capacity, or more regularization is needed.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-orange-400" />
                Typical Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="text-red-400 font-medium">Both errors high and close:</span> High bias; more data alone won't help; need richer model or features</li>
                <li><span className="text-orange-400 font-medium">Large gap (low train, high val error):</span> High variance; regularization, simpler model, or more data needed</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.8 Cross-Validation in Practice (Patterns & Traps)</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  Good Practices
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Wrap preprocessing and modeling in a single pipeline so each CV split performs fitting only on its training fold</li>
                  <li>Use Stratified K-Fold as default for classification to preserve class proportions, especially with imbalance</li>
                  <li>When data are time-dependent, prefer time-series CV over random folds to avoid training on the future</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Common Pitfalls
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Fitting scalers, imputers, feature selectors, or target encoders on the full dataset before CV, leading to information leakage</li>
                  <li>Using CV results directly for deployment without considering distribution shift or domain changes over time</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">3.9 Cross-Validation & Hyperparameter Tuning</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-400" />
                Interaction with Tuning
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Hyperparameter optimization (grid search, random search, Bayesian search) relies on CV to fairly compare configurations under the same data splits.
              </p>
              <p className="text-sm text-muted-foreground">
                For small or high-variance datasets, prefer <span className="font-medium text-foreground">repeated K-Fold</span> (e.g., 5x2-Fold) or <span className="font-medium text-foreground">nested CV</span> to stabilize estimates.
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                Correct Tuning Workflow
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                <li>Choose CV strategy suitable for data (IID vs time series vs imbalance)</li>
                <li>Run hyperparameter search within that CV scheme</li>
                <li>Use held-out test set or outer CV loop only once for final unbiased performance estimate</li>
              </ol>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Cross-validation estimates generalization by repeatedly training/testing on different splits",
              "Always split before preprocessing - fit all transforms inside training portion only",
              "Use Stratified K-Fold for imbalanced classification, Time-Series CV for temporal data",
              "Nested CV separates hyperparameter search (inner) from performance estimation (outer)",
              "Match regression metrics to your problem: RMSE for costly large errors, MAE for outlier robustness",
              "For imbalanced classification, prefer PR-AUC over ROC-AUC",
              "Learning curves diagnose bias vs variance: both errors high = high bias, large gap = high variance"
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
