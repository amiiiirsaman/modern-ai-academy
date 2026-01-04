import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, Ruler, Database } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLInstanceBased() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 13: Instance-Based Learning"
        subtitle="K-Nearest Neighbors and lazy learning for local predictions."
        badge="Part II-B: Classification"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Instance-Based Learning", href: "/ml/instance-based" },
        ]}
      >
        <TLDRBox points={[
          "Instance-based learning stores training data; delays generalization until prediction time",
          "KNN: predict based on k closest neighbors using distance metrics (Euclidean, Manhattan)",
          "Small k = low bias, high variance (overfit); Large k = high bias, low variance (underfit)",
          "Critical: scale features before KNN; irrelevant features degrade distance-based methods"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">13.1 Core Idea of Instance-Based Learning</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Instance-based learning <span className="font-medium text-foreground">stores training examples</span> and delays generalization until prediction time (<span className="font-medium text-foreground">"lazy learning"</span>).
              </p>
              <p className="text-sm text-muted-foreground">
                The most common method is <span className="font-medium text-foreground">K-Nearest Neighbors (KNN)</span>: predictions are based on the labels of the k closest training instances in feature space.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                When It Fits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Problems where <span className="font-medium text-foreground">similarity in feature space corresponds well to similarity in label</span> (e.g., simple recommendation, local regression/classification, small tabular datasets).
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">13.2 KNN for Classification and Regression</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  KNN Classification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  For a new point x, KNN finds the <span className="font-medium text-foreground">k closest training points</span> according to a distance metric (commonly Euclidean), then predicts the <span className="font-medium text-foreground">majority class</span> among these neighbors.
                </p>
                <p className="text-sm text-muted-foreground">
                  Optionally uses <span className="font-medium text-foreground">distance-weighted voting</span>, where closer neighbors have more influence.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  KNN Regression
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  For regression tasks, the prediction is typically the <span className="font-medium text-foreground">mean (or weighted mean)</span> of the target values of the k nearest neighbors.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Key Hyperparameters</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">k (number of neighbors)</p>
                <p className="text-xs text-muted-foreground">Small k captures fine detail but can overfit; large k smooths predictions but may underfit</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Distance metric</p>
                <p className="text-xs text-muted-foreground">Euclidean, Manhattan, or others; affects neighborhood shape and sensitivity to scaling</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">13.3 Distance Metrics, Scaling, and Feature Design</h2>
          
          <div className="grid gap-4 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Ruler className="w-5 h-5 text-blue-400" />
                  Distance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">Euclidean:</span> Common for continuous features</li>
                  <li><span className="font-medium text-foreground">Manhattan:</span> More robust in some settings</li>
                  <li>Mixed/categorical features need custom similarity functions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Importance of Scaling
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Features must be on <span className="font-medium text-foreground">comparable scales</span>; otherwise, variables with larger numeric ranges dominate distance computation. Apply standardization or min-max scaling.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-400" />
                  Feature Relevance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Irrelevant or noisy features</span> degrade performance because they distort distances; use feature selection or dimensionality reduction.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">13.4 Bias-Variance Behavior and Choosing k</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Setting of k</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Bias</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Variance</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Very small (e.g., 1)</td>
                  <td className="py-3 px-4 text-muted-foreground">Low bias</td>
                  <td className="py-3 px-4 text-muted-foreground">High variance</td>
                  <td className="py-3 px-4 text-muted-foreground">Very sensitive to noise, can overfit</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Moderate</td>
                  <td className="py-3 px-4 text-muted-foreground">Balanced</td>
                  <td className="py-3 px-4 text-muted-foreground">Balanced</td>
                  <td className="py-3 px-4 text-muted-foreground">Often good trade-off</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Very large</td>
                  <td className="py-3 px-4 text-muted-foreground">High bias</td>
                  <td className="py-3 px-4 text-muted-foreground">Low variance</td>
                  <td className="py-3 px-4 text-muted-foreground">Over-smoothed, may ignore local patterns</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Diagnostic Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Plot validation accuracy (or error) vs k to find a region where performance is <span className="font-medium text-foreground">stable and robust</span></li>
                <li>If performance fluctuates strongly for nearby k values, the model is likely <span className="font-medium text-foreground">too sensitive to noise</span> and distance metric choices</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">13.5 Strengths, Weaknesses, and Use Cases</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Strengths</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Weaknesses</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Conceptual simplicity</td>
                  <td className="py-3 px-4 text-muted-foreground">Easy to understand and implement</td>
                  <td className="py-3 px-4 text-muted-foreground">Requires careful scaling and distance choice</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Training</td>
                  <td className="py-3 px-4 text-muted-foreground">No explicit training step; store data</td>
                  <td className="py-3 px-4 text-muted-foreground">Prediction is slow for large datasets</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Non-linearity</td>
                  <td className="py-3 px-4 text-muted-foreground">Captures local, non-linear decision boundaries</td>
                  <td className="py-3 px-4 text-muted-foreground">Performance degrades in high dimensions</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Robustness</td>
                  <td className="py-3 px-4 text-muted-foreground">Reasonably robust with good k</td>
                  <td className="py-3 px-4 text-muted-foreground">Sensitive to irrelevant features and noise</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Typical Applications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Small to medium-sized tabular datasets where interpretability of <span className="font-medium text-foreground">"similar examples"</span> is useful</li>
                <li>Educational and exploratory settings to illustrate local decision rules and the impact of distance metrics and feature scaling</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">13.6 Practical Design Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Pattern 1: Baseline Local Classifier
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  After basic preprocessing (imputation, scaling), apply KNN with a <span className="font-medium text-foreground">range of k values</span> and use cross-validation to assess classification/regression metrics.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Pattern 2: Feature Space Sanity Check
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Use KNN performance to assess whether <span className="font-medium text-foreground">feature space reflects meaningful similarity</span>: if even optimized KNN performs poorly, the feature representation may not align with the target.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Dimensionality and Feature Selection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Combine KNN with simple <span className="font-medium text-foreground">feature selection or dimensionality reduction</span> (e.g., PCA) to reduce noise and improve performance in moderately high-dimensional settings.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Instance-based learning stores data and delays generalization until prediction time (lazy learning)",
              "KNN predicts based on the k closest neighbors using distance metrics like Euclidean or Manhattan",
              "Small k = low bias, high variance (overfit); Large k = high bias, low variance (underfit)",
              "Feature scaling is critical - features with larger ranges dominate distance computation",
              "Irrelevant or noisy features degrade KNN performance; use feature selection or PCA",
              "No explicit training step, but prediction is slow for large datasets",
              "Curse of dimensionality: performance degrades in high-dimensional spaces"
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
