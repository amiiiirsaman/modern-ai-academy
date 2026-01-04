import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Lightbulb, CheckCircle, BarChart3, Target, Scale, Shuffle, TrendingUp, Settings } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLImbalanced() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 4: Handling Imbalanced Data"
        subtitle="Metrics, resampling techniques, and algorithm-level approaches for imbalanced classification problems."
        badge="Part I: Fundamentals"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Handling Imbalanced Data", href: "/ml/imbalanced" },
        ]}
      >
        <TLDRBox points={[
          "Accuracy is misleading for imbalanced data - use precision, recall, F1, PR-AUC, and balanced accuracy instead",
          "Resampling (SMOTE, undersampling) must be done inside CV folds to avoid leakage",
          "Class weights and cost-sensitive learning often work better than aggressive resampling",
          "For extreme imbalance (1:10,000+), consider anomaly detection framing instead of classification"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">4.1 What Is Class Imbalance and Why It Matters</h2>
          
          <div className="space-y-4 mb-6">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-5 h-5 text-emerald-400" />
                  Key Principle
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  A classification dataset is <span className="font-medium text-foreground">imbalanced</span> when one class is much rarer than the others (e.g., 0.1-5% minority rate), as in fraud, rare disease, outages, or severe churn.
                </p>
                <p className="text-sm text-muted-foreground">
                  In these settings, a naive majority classifier can achieve very high accuracy (e.g., 99% by always predicting "no fraud") while <span className="font-medium text-foreground">completely failing on the minority class</span>, so accuracy is no longer a meaningful primary metric.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Pattern: Always Check Class Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Always start by computing class counts and percentages as part of EDA (Chapter 2) and evaluation (Chapter 3); this drives metric choice, resampling strategies, and algorithm settings.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">4.2 Metrics for Imbalanced Classification</h2>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">4.2.1 Confusion-Matrix-Based Metrics</h3>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Metric</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Definition</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Usage</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Precision</td>
                  <td className="py-3 px-4 text-muted-foreground">Proportion of predicted positives that are truly positive</td>
                  <td className="py-3 px-4 text-muted-foreground">When false positives are costly</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Recall (TPR)</td>
                  <td className="py-3 px-4 text-muted-foreground">Proportion of actual positives correctly identified</td>
                  <td className="py-3 px-4 text-muted-foreground">When false negatives are costly</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">F1 Score</td>
                  <td className="py-3 px-4 text-muted-foreground">Harmonic mean of precision and recall</td>
                  <td className="py-3 px-4 text-muted-foreground">Balancing both precision and recall</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">4.2.2 Balanced Accuracy, PR-AUC, Cohen's Kappa</h3>
          <div className="grid gap-4 md:grid-cols-3 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-purple-400" />
                  Balanced Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Average of sensitivity and specificity, so each class contributes equally irrespective of prevalence.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  PR-AUC
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Area under precision-recall curve; focuses on positive class and ignores true negatives. Best for strong imbalance.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Target className="w-4 h-4 text-orange-400" />
                  Cohen's Kappa
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Compares observed accuracy with accuracy expected by chance; useful for annotator agreement concerns.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Metric Selection Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Preferred metrics under imbalance:</span> Precision, recall, F1, PR-AUC, balanced accuracy, and cost-sensitive metrics derived from business costs - <span className="font-medium text-red-400">not raw accuracy</span>.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">4.3 Resampling Techniques (Data-Level Strategies)</h2>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">4.3.1 Random Undersampling and Oversampling</h3>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Technique</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Description</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Pros</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Cons</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Random Undersampling</td>
                  <td className="py-3 px-4 text-muted-foreground">Randomly removes majority-class samples</td>
                  <td className="py-3 px-4 text-muted-foreground">Simple, fast, reduces training time</td>
                  <td className="py-3 px-4 text-muted-foreground">Discards useful data; may harm performance</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Random Oversampling</td>
                  <td className="py-3 px-4 text-muted-foreground">Randomly duplicates minority-class samples</td>
                  <td className="py-3 px-4 text-muted-foreground">Keeps all majority examples; easy to implement</td>
                  <td className="py-3 px-4 text-muted-foreground">Increases overfitting risk from repeated points</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">4.3.2 SMOTE, ADASYN, Tomek Links, ENN</h3>
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-blue-400" />
                  SMOTE
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Synthetic Minority Over-sampling Technique:</span> Creates synthetic minority samples by interpolating between existing minority instances and their nearest neighbors.
                </p>
                <p className="text-sm text-muted-foreground">
                  Reduces overfitting vs naive oversampling but can generate unrealistic samples in sparse regions or across class boundaries.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  ADASYN
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Adaptive SMOTE:</span> Focuses on more difficult minority samples (those near decision boundaries) and generates proportionally more synthetic points in those areas.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-cyan-400" />
                  Tomek Links
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Identify borderline pairs of nearest neighbors from different classes and remove one or both to clean overlapping regions, usually by removing majority samples.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-orange-400" />
                  Edited Nearest Neighbors (ENN)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Remove samples whose class differs from the majority of their nearest neighbors, effectively cleaning noisy or ambiguous points. Often used after oversampling/SMOTE.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">4.3.3 Resampling Workflow & Best Practices</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Critical: Integration with CV
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Perform any resampling <span className="font-medium text-foreground">inside cross-validation folds</span> (on the training portion only) to avoid training on synthetic examples derived from validation data and inflating metrics.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-emerald-400" />
                  Combined Strategies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Common patterns: slight majority undersampling + SMOTE on minority to balance signal and noise, or SMOTE followed by Tomek links/ENN to synthesize then clean the boundary.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">4.4 Algorithm-Level Approaches</h2>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">4.4.1 Class Weights and Cost-Sensitive Learning</h3>
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-5 h-5 text-blue-400" />
                  Class Weights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Many algorithms (logistic regression, SVM, trees, ensembles, NNs) allow specifying per-class weights so that misclassifying a minority example incurs higher loss.
                </p>
                <p className="text-sm text-muted-foreground">
                  This embeds the imbalance directly into the loss function and often works well as a <span className="font-medium text-foreground">first-line strategy</span>, especially with tree ensembles and linear models.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Cost-Sensitive Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Extends class weighting by explicitly modeling different costs for false positives and false negatives; the objective becomes minimizing expected cost rather than generic error.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">4.4.2 Threshold Moving and Calibration</h3>
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-cyan-400" />
                  Threshold Moving
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Instead of using the default probability threshold 0.5, choose a threshold that optimizes a target metric (F1, recall at a given precision, or expected profit) on validation data.
                </p>
                <p className="text-sm text-muted-foreground">
                  For rare positive classes, effective thresholds often lie <span className="font-medium text-foreground">well below 0.5</span> to capture enough positives.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                  Calibration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Properly calibrated probability outputs (via Platt scaling, isotonic regression, or calibrated ensembles) ensure that predicted probabilities reflect true event frequencies, which is crucial for threshold and cost-based decisions.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">4.4.3 Algorithms and Imbalance</h3>
          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Ensembles and Anomaly Methods
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Random Forests and GBMs:</span> Generally handle some imbalance reasonably well; can be improved via class weights and balanced subsampling (per-class sampling in each tree)</li>
                <li><span className="font-medium text-foreground">Extreme imbalance (1:10,000+):</span> Anomaly detection or one-class models (Isolation Forest, One-Class SVM) are sometimes more appropriate than standard supervised classification</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">4.5 Evaluation & Cross-Validation Under Imbalance</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-blue-400" />
                  Stratified Splits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Use Stratified train/test splits and Stratified K-Fold CV so that each fold has approximately the same class proportions as the full dataset, stabilizing metric estimates for the minority class.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Metrics Inside CV
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  During CV and hyperparameter tuning, focus on metrics robust to imbalance (F1, PR-AUC, balanced accuracy) rather than accuracy; this leads to model choices better aligned with minority-class performance.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  Learning Curves
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Learning curves that track recall or F1 for the minority class as a function of training data help decide whether collecting more labeled positives is more valuable than additional algorithmic complexity.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">4.6 Bias-Variance Trade-off with Imbalanced Data</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-orange-400" />
                  Trade-off Behavior
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Oversampling/SMOTE/ADASYN:</span> Reduces bias toward majority class but can increase variance (more sensitive to minority noise and synthetic points)</li>
                  <li><span className="font-medium text-foreground">Aggressive undersampling:</span> Reduces variance and training time but can increase bias by discarding informative majority examples</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-emerald-400" />
                  Regularization Interplay
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Combining cost-sensitive learning or class-weighted loss with appropriate regularization (e.g., tuned tree depth, L1/L2 penalties for linear models) usually yields a more stable balance than relying on resampling alone.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">4.7 Practical Design Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Pattern 1: First Pass on an Imbalanced Dataset
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                  <li>Use Stratified train/test split and Stratified K-Fold</li>
                  <li>Train a simple baseline (e.g., logistic regression or tree ensemble) with class weights</li>
                  <li>Evaluate with PR-AUC and F1</li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Pattern 2: Very Rare Positive Class with Limited Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Apply modest oversampling (or SMOTE) combined with regularization to avoid overfitting</li>
                  <li>Avoid extreme undersampling of the majority; consider anomaly detection framing if positive labels are extremely scarce</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Asymmetric Business Costs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Encode costs via class weights and threshold tuning: set higher weight for the more expensive error type and validate thresholds that satisfy business constraints (e.g., minimum recall or precision).
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">4.8 Imbalanced Data Lab Concepts</h2>
          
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
                  <p className="text-sm font-medium text-foreground mb-2">Allow switching between:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>No resampling, undersampling, oversampling, SMOTE, SMOTE+Tomek, ADASYN</li>
                    <li>Class-weighted vs unweighted models</li>
                    <li>Different thresholds on predicted probabilities</li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Display side-by-side:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Class distributions before/after resampling</li>
                    <li>Confusion matrices</li>
                    <li>Precision/recall/F1, PR-AUC, balanced accuracy for each configuration</li>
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
              "Accuracy is misleading for imbalanced data - use precision, recall, F1, PR-AUC, balanced accuracy instead",
              "Resampling must be done inside CV folds (on training data only) to avoid leakage",
              "SMOTE creates synthetic samples by interpolating; ADASYN focuses on difficult boundary cases",
              "Class weights and cost-sensitive learning often work better than aggressive resampling",
              "Threshold moving is crucial - effective thresholds for rare classes are often well below 0.5",
              "For extreme imbalance (1:10,000+), consider anomaly detection framing instead of classification",
              "Combine resampling with regularization to balance bias-variance trade-off"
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
