import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, GitBranch, Layers } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLTreeClassifiers() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 10: Tree-Based Classifiers"
        subtitle="Decision trees for classification: recursive splitting, impurity measures, and the foundation for ensemble methods."
        badge="Part II-B: Classification"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Tree-Based Classifiers", href: "/ml/tree-classifiers" },
        ]}
      >
        <TLDRBox points={[
          "Decision trees split feature space into regions where samples share the same label",
          "Gini impurity and entropy measure label mix; splits maximize impurity reduction",
          "Control overfitting with max_depth, min_samples_split, min_samples_leaf",
          "High variance makes single trees prone to overfitting; ensembles address this"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">10.1 Decision Tree Classifiers - Core Idea</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                A decision tree <span className="font-medium text-foreground">recursively splits the feature space</span> into regions where most samples share the same label; internal nodes test feature conditions, leaves output class predictions.
              </p>
              <p className="text-sm text-muted-foreground">
                Trees naturally capture <span className="font-medium text-foreground">non-linear relationships and feature interactions</span> without explicit feature engineering.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Splits and Impurity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Common impurity measures: <span className="font-medium text-foreground">Gini impurity</span> and <span className="font-medium text-foreground">entropy</span>, both quantify label mix within a node; the algorithm chooses splits that maximize impurity reduction (information gain).
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">10.2 Tree Construction and Hyperparameters</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                Growth Process
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                At each node, the algorithm evaluates candidate splits over features (using thresholds on numeric features or category partitions) and selects the best according to <span className="font-medium text-foreground">impurity reduction</span>.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Key Hyperparameters</h3>
          <div className="grid gap-3 md:grid-cols-3 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">max_depth</p>
                <p className="text-xs text-muted-foreground">Maximum depth of tree; deeper trees capture more complexity but risk overfitting</p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">min_samples_split / min_samples_leaf</p>
                <p className="text-xs text-muted-foreground">Minimum samples to split or be in a leaf; higher values regularize the tree</p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">max_leaf_nodes</p>
                <p className="text-xs text-muted-foreground">Cap on total leaves, controlling complexity and inference time</p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Pros and Cons</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Advantages</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Disadvantages</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">Tree paths are intuitive decision rules</td>
                  <td className="py-3 px-4 text-muted-foreground">Large trees become hard to interpret</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Data requirements</td>
                  <td className="py-3 px-4 text-muted-foreground">Handle numeric & categorical features</td>
                  <td className="py-3 px-4 text-muted-foreground">Require regularization to avoid overfitting</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Preprocessing</td>
                  <td className="py-3 px-4 text-muted-foreground">No scaling needed; robust to monotonic transforms</td>
                  <td className="py-3 px-4 text-muted-foreground">Sensitive to small data changes (high variance)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">10.3 Overfitting, Pruning, and Bias-Variance</h2>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Overfitting Behavior
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Deep trees with few constraints can <span className="font-medium text-foreground">memorize training data</span>, resulting in low training error and high test/CV error.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Pre-Pruning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Set depth, min samples per split/leaf, or max leaf nodes <span className="font-medium text-foreground">during training</span> to prevent overgrowth.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-400" />
                  Post-Pruning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Grow a large tree then <span className="font-medium text-foreground">prune branches</span> that do not improve validation performance.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
                Bias-Variance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Shallow trees:</span> Higher bias, lower variance</li>
                <li><span className="font-medium text-foreground">Deep trees:</span> Lower bias, higher variance</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">10.4 Splitting Criteria and Handling Different Targets</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Gini Impurity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Favors pure splits and is <span className="font-medium text-foreground">efficient to compute</span>. Measures probability of incorrect classification if randomly labeled.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Entropy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Rooted in <span className="font-medium text-foreground">information theory</span>, similar behavior to Gini; the split chosen often coincides.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                Class Probabilities & Multi-class
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Leaves typically store <span className="font-medium text-foreground">class proportions</span> among training samples; predictions can be majority class or probabilities</li>
                <li>Tree algorithms naturally extend to <span className="font-medium text-foreground">multi-class classification</span> by computing impurity over all classes</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">10.5 Trees vs Other Classifiers</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Decision Tree</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Logistic Regression</th>
                  <th className="text-left py-3 px-4 font-semibold text-cyan-400">SVM / Linear Models</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Boundary shape</td>
                  <td className="py-3 px-4 text-muted-foreground">Non-linear, axis-aligned splits</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear (in feature space)</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear or kernel-based non-linear</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Feature scaling</td>
                  <td className="py-3 px-4 text-muted-foreground">Not required</td>
                  <td className="py-3 px-4 text-muted-foreground">Recommended</td>
                  <td className="py-3 px-4 text-muted-foreground">Required</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">High (for small/medium trees)</td>
                  <td className="py-3 px-4 text-muted-foreground">High (coefficients, odds)</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate to low (especially with kernels)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Overfitting risk</td>
                  <td className="py-3 px-4 text-muted-foreground">High without constraints</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate; regularization helps</td>
                  <td className="py-3 px-4 text-muted-foreground">Depends on C, kernel, and data</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Exam Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">"Need interpretable, rule-based model that captures non-linear interactions"</span> → single decision tree is often appropriate.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">10.6 Handling Imbalanced Data and Missing Values</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Imbalanced Classes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Trees can bias toward majority class; mitigate by:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Using <span className="font-medium text-foreground">class weights</span> or sample weights to penalize minority misclassification</li>
                  <li>Adjusting decision threshold using leaf probabilities; evaluate with F1/PR-AUC</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Missing Values
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Common implementations require <span className="font-medium text-foreground">explicit handling (imputation)</span> before training</li>
                  <li>Some tree variants support surrogate splits, but imputers in the preprocessing pipeline are standard</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">10.7 From Single Trees to Ensembles (Preview)</h2>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Limitations of Single Trees
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">High variance</span>, sensitive to data resampling</li>
                <li>Often outperformed by ensembles that aggregate many trees</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                Bridge to Chapter 11
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Random Forests:</span> Reduce variance via bagging and random feature subsets</li>
                <li><span className="font-medium text-foreground">Gradient Boosted Trees:</span> Sequentially correct residuals to achieve high accuracy</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-3">
                This chapter sets up why ensembles of trees are default choices for many tabular classification problems in both industry and exams.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">10.8 Exam-Oriented Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Pattern 1: Interpretable Non-linear Classifier
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Use a decision tree with:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Sensible max_depth, min_samples_leaf, and min_samples_split</li>
                  <li>Evaluation via cross-validation (Chapter 3) and metrics appropriate to class balance (Chapter 4)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Pattern 2: Rapid Prototype Before Ensembles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Build a single tree to:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Understand important splits and thresholds</li>
                  <li>Generate insight for feature engineering and domain discussion, then move to ensembles (Chapter 11) for performance</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Decision trees recursively split feature space into regions with homogeneous labels",
              "Gini impurity and entropy measure label mix; splits maximize impurity reduction",
              "Key hyperparameters: max_depth, min_samples_split, min_samples_leaf, max_leaf_nodes",
              "No feature scaling required; handles both numeric and categorical features",
              "Deep trees risk overfitting (low bias, high variance); use pruning or constraints",
              "Single trees have high variance; ensembles (RF, GBM) address this limitation",
              "Use for interpretable, rule-based models; prototype before moving to ensembles"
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
