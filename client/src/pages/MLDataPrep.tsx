import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Lightbulb, CheckCircle, Database, Filter, Layers, BarChart3, Settings, Zap } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLDataPrep() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 2: Data Preparation & Feature Engineering"
        subtitle="Building robust data pipelines, handling missing data, encoding, scaling, and engineering predictive features."
        badge="Part I: Fundamentals"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Data Prep & Feature Engineering", href: "/ml/data-prep" },
        ]}
      >
        <TLDRBox points={[
          "Treat training data as a rebuildable pipeline, not a one-off CSV - log sources, joins, filters, and label logic",
          "Exploratory analysis should always be target-aware: inspect distributions conditioned on the label",
          "Different algorithms need different preprocessing: trees tolerate raw data, linear models need scaling",
          "Feature engineering often matters more than switching model architectures"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.1 Data Collection & Quality</h2>
          
          <div className="space-y-4 mb-6">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-400" />
                  Key Principle: Data as a Pipeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Treat training data as a <span className="font-medium text-foreground">rebuildable pipeline</span>, not a one-off CSV. Log sources, joins, filters, label logic, and extraction time so the same dataset can be regenerated for audits and debugging.
                </p>
                <p className="text-sm text-muted-foreground">
                  Capture schema (types, units, valid ranges) and time semantics (snapshot date, event time, prediction time) as part of the dataset documentation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Pattern: Reproducible Dataset Spec
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 font-medium">Data sources:</span>
                    Transactional tables, CRM exports, logs
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 font-medium">Transformations:</span>
                    Filtering conditions, aggregations, window definitions
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 font-medium">Label construction:</span>
                    Exact rules for defining target and prediction horizon
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.2 Target-Aware EDA</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Exploratory analysis should always be <span className="font-medium text-foreground">target-aware</span>: inspect distributions overall and conditioned on the label (e.g., SalePrice by feature, churn by tenure buckets).
              </p>
              <p className="text-sm text-muted-foreground">
                Correlation analysis on numeric features (with absolute correlation ranking to the target) quickly surfaces strong signals and multicollinearity clusters.
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-cyan-400" />
                EDA Workflow
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                <li>Select only numeric features</li>
                <li>Drop ID and obvious leakage fields</li>
                <li>Compute correlation matrix and sort correlations with target by absolute value</li>
                <li>Visualize a heatmap for features exceeding a correlation threshold (e.g., |r| greater than 0.3)</li>
              </ol>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.3 Handling Missing Data</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Strategy</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">When to Use</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Trade-offs</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Drop rows</td>
                  <td className="py-3 px-4 text-muted-foreground">Low missing rate; no major bias risk</td>
                  <td className="py-3 px-4 text-muted-foreground">Reduces sample size; can bias to cleaner subset</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Mean/median imputation</td>
                  <td className="py-3 px-4 text-muted-foreground">Numeric, roughly symmetric features</td>
                  <td className="py-3 px-4 text-muted-foreground">Shrinks variance; ignores feature relationships</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Mode / "Unknown" category</td>
                  <td className="py-3 px-4 text-muted-foreground">Categorical with few levels</td>
                  <td className="py-3 px-4 text-muted-foreground">May hide informative missingness</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Model-based imputation</td>
                  <td className="py-3 px-4 text-muted-foreground">Important features with structured patterns</td>
                  <td className="py-3 px-4 text-muted-foreground">More complex; leakage risk if not time/fold-aware</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Explicit "missing" flags</td>
                  <td className="py-3 px-4 text-muted-foreground">Domains where missingness is behavioral</td>
                  <td className="py-3 px-4 text-muted-foreground">Increases feature count; use selectively</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-blue-400" />
                Implementation Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Numeric:</span> Impute median (fit on train only) + add is_missing flag</li>
                <li><span className="font-medium text-foreground">Categorical:</span> Impute "Unknown" + optional is_missing flag when meaningful (e.g., missing employer name)</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.4 Scaling & Normalization</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Method</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Definition</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Best Suited For</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Standardization</td>
                  <td className="py-3 px-4 text-muted-foreground font-mono">(x - mean) / std</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear/logistic models, SVMs, neural nets, PCA</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Min-max scaling</td>
                  <td className="py-3 px-4 text-muted-foreground">Map to [0,1] via min/max</td>
                  <td className="py-3 px-4 text-muted-foreground">Gradient-based methods with bounded inputs</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Robust scaling</td>
                  <td className="py-3 px-4 text-muted-foreground">Use median and IQR</td>
                  <td className="py-3 px-4 text-muted-foreground">Heavy-tailed features with outliers</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">No scaling</td>
                  <td className="py-3 px-4 text-muted-foreground">Leave as is</td>
                  <td className="py-3 px-4 text-muted-foreground">Tree-based models (RF, GBM, decision trees)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-400" />
                  Model-Specific Guidance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Requires scaling:</span> KNN, K-Means, SVM, linear/logistic regression, neural networks
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">No scaling needed:</span> Tree-based models split on order, not magnitude
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-orange-400" />
                  Robustness Pattern
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Combine robust scaling with outlier-tolerant models when distributions are heavy-tailed and true outliers must be retained.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.5 Encoding Categorical Variables</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Technique</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Advantages</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Cautions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">One-hot</td>
                  <td className="py-3 px-4 text-muted-foreground">Simple; interpretable; works for low cardinality</td>
                  <td className="py-3 px-4 text-muted-foreground">High-dimensional sparse matrices for many levels</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Target encoding</td>
                  <td className="py-3 px-4 text-muted-foreground">Powerful for high cardinality; uses label signal</td>
                  <td className="py-3 px-4 text-muted-foreground">High leakage risk; must be out-of-fold + smoothed</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Hashing</td>
                  <td className="py-3 px-4 text-muted-foreground">Fixed dimensionality; streaming-friendly</td>
                  <td className="py-3 px-4 text-muted-foreground">Collisions; poor interpretability</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Safe Target-Encoding Template
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Compute encodings using <span className="font-medium text-foreground">out-of-fold averages</span>: each fold's categories use statistics from other folds only</li>
                  <li>Blend category mean with global mean using a smoothing factor that depends on category frequency</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-cyan-400" />
                  Cardinality Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Low cardinality (10-20 levels):</span> One-hot is usually fine</li>
                  <li><span className="font-medium text-foreground">High cardinality:</span> Target encoding or hashing + regularization preferred</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.6 Feature Engineering</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                Core Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Feature engineering transforms raw fields into better representations of the underlying signal, <span className="font-medium text-foreground">often more impactful than switching model architectures</span>.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-400" />
                  Common Transformations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Scale adjustment:</span> log or sqrt for skewed positive values (income, price, counts)</li>
                  <li><span className="font-medium text-foreground">Ratios:</span> debt-to-income, claims per exposure, revenue per user</li>
                  <li><span className="font-medium text-foreground">Rates over time:</span> events per day/week, growth rates</li>
                  <li><span className="font-medium text-foreground">Aggregations:</span> sum/mean/min/max over rolling windows or groups</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-purple-400" />
                  Interaction Pattern
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Start from domain hypotheses (e.g., "discount depth interacts with seasonality") and create limited, meaningful interactions rather than all pairwise terms.
                </p>
                <p className="text-sm text-muted-foreground">
                  Use an initial tree/GBM to reveal useful thresholds and interactions, then codify them as explicit features (e.g., "large_area_low_quality").
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.7 Feature Selection & Dimensionality Reduction</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Examples</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Strengths</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Weaknesses</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Filter</td>
                  <td className="py-3 px-4 text-muted-foreground">Correlation, mutual information, variance</td>
                  <td className="py-3 px-4 text-muted-foreground">Fast, model-agnostic</td>
                  <td className="py-3 px-4 text-muted-foreground">Ignores interactions and non-linear effects</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Wrapper</td>
                  <td className="py-3 px-4 text-muted-foreground">RFE, stepwise selection with CV</td>
                  <td className="py-3 px-4 text-muted-foreground">Uses model performance directly</td>
                  <td className="py-3 px-4 text-muted-foreground">Computationally expensive; risk of overfitting</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Embedded</td>
                  <td className="py-3 px-4 text-muted-foreground">L1/L2 penalties, tree importances</td>
                  <td className="py-3 px-4 text-muted-foreground">Jointly learns model and feature weights</td>
                  <td className="py-3 px-4 text-muted-foreground">Dependent on chosen model/hyperparameters</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-purple-400" />
                  Regularization View
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">L1 (Lasso):</span> Pushes coefficients exactly to zero, acting as built-in feature selector for linear models</li>
                  <li><span className="font-medium text-foreground">L2 (Ridge):</span> Shrinks coefficients but rarely zeros them; addresses multicollinearity and stabilizes estimates</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-cyan-400" />
                  Dimensionality Reduction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  PCA and related techniques reduce high-dimensional spaces to a smaller set of orthogonal components. Components are less interpretable, so best where geometry and variance preservation matter more than direct feature explanation.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.8 Algorithm-Specific Data Prep Patterns</h2>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Algorithm Family</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Recommended Preprocessing</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Linear / Logistic</td>
                  <td className="py-3 px-4 text-muted-foreground">Scaling, handle outliers, address multicollinearity</td>
                  <td className="py-3 px-4 text-muted-foreground">Use L1/L2 to control complexity; inspect residuals</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Distance-based (KNN, K-Means)</td>
                  <td className="py-3 px-4 text-muted-foreground">Strong scaling, handle outliers, remove uninformative dims</td>
                  <td className="py-3 px-4 text-muted-foreground">Distance dominated by large-scale or noisy features</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Trees / RF / GBM</td>
                  <td className="py-3 px-4 text-muted-foreground">Basic imputation, sensible encoding; scaling optional</td>
                  <td className="py-3 px-4 text-muted-foreground">Overfitting controlled via depth, sample, and feature subsampling</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Neural networks</td>
                  <td className="py-3 px-4 text-muted-foreground">Scaling, robust encodings, careful initialization</td>
                  <td className="py-3 px-4 text-muted-foreground">Sensitive to input scale and noise; regularization essential</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Pipeline Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Maintain <span className="font-medium text-foreground">separate preprocessing pipelines per model family</span> (e.g., "tree pipeline" vs "linear/NN pipeline") built on the same raw data but with different transformations.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.9 Data Prep and Bias-Variance</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                Core Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Feature engineering and selection act as knobs on the <span className="font-medium text-foreground">bias-variance trade-off</span>: too simple leads to underfitting (high bias), too complex and noisy leads to overfitting (high variance).
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  Diagnostic Pattern
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Monitor both training error and cross-validated error as the feature set grows:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">Training error down, CV error down:</span> Useful features being added</li>
                  <li><span className="text-red-400">Training error down, CV error up:</span> High variance, too many noisy or redundant features</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-400" />
                  Practical Adjustment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">To reduce variance:</span> Remove weak features, use stronger regularization, or apply dimensionality reduction</li>
                  <li><span className="font-medium text-foreground">To reduce bias:</span> Add informative domain features, remove overly restrictive regularization, or allow more interactions</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.10 Leakage & Temporal Consistency</h2>
          
          <Card className="border-red-500/30 bg-red-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                Key Leakage Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-medium">1.</span>
                  Using features computed with information from the future relative to prediction time (e.g., "next 90 days revenue")
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-medium">2.</span>
                  Fitting imputers, scalers, or target encoders on the full dataset and then splitting, which lets validation/test rows influence feature statistics
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Time-Aware Pipeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>For time-based problems, split by time (train on older data, validate on newer) and fit all preprocessing components only on training windows</li>
                <li>For target encoding and other label-aware transforms, compute statistics in a fold- or time-aware way so no sample sees its own label in its features</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">2.11 Robustness to Outliers & Noise</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Filter className="w-5 h-5 text-blue-400" />
                  Transform Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Use log or capped (winsorized) values for monetary and count features with extreme outliers to stabilize variance for linear models and distance-based methods</li>
                  <li>Prefer robust scalers (median/IQR) when outliers are genuine but rare, rather than removing them indiscriminately</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-purple-400" />
                  Model Interaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Tree-based models can tolerate raw outliers better than linear models because splits focus on order, but extreme values can still distort some splitting criteria</li>
                  <li>For neural networks, unhandled outliers can destabilize training and gradients; combining robust scaling with clipping or transformations is common</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Treat training data as a rebuildable pipeline with documented sources, transforms, and label logic",
              "Exploratory analysis should always be target-aware - condition distributions on the label",
              "Choose imputation strategies based on data type and whether missingness is informative",
              "Different algorithms need different preprocessing: trees tolerate raw data, linear models need scaling",
              "Feature engineering often matters more than model architecture - start with domain hypotheses",
              "Watch for leakage: fit preprocessors on training data only, use time-aware splits",
              "Monitor bias-variance trade-off as you add features using train vs CV error"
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
