import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, Layers, Shuffle } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLEnsembleMethods() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 11: Ensemble Methods"
        subtitle="Bagging, Random Forests, Boosting, and Stacking for high-performing ML systems."
        badge="Part II-B: Classification"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Ensemble Methods", href: "/ml/ensemble-methods" },
        ]}
      >
        <TLDRBox points={[
          "Ensembles combine multiple base learners to reduce variance, bias, or both",
          "Random Forest: bagging + random features; strong default, low tuning needed",
          "Gradient Boosting: sequential trees correct residuals; highest accuracy when tuned",
          "Stacking: meta-model on base model outputs; powerful but requires careful CV"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">11.1 Why Ensembles?</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Ensembles combine multiple base learners to produce a <span className="font-medium text-foreground">stronger model</span>, often reducing variance, bias, or both compared with a single model.
              </p>
              <p className="text-sm text-muted-foreground">
                For tree-based ensembles, performance on tabular data is frequently <span className="font-medium text-foreground">state-of-the-art</span> and widely used in production.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">High-Level Ensemble Types</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Core Idea</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Typical Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Bagging</td>
                  <td className="py-3 px-4 text-muted-foreground">Train models on different bootstrap samples</td>
                  <td className="py-3 px-4 text-muted-foreground">Random Forest</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Boosting</td>
                  <td className="py-3 px-4 text-muted-foreground">Train models sequentially to fix predecessors</td>
                  <td className="py-3 px-4 text-muted-foreground">Gradient Boosting, XGBoost</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Stacking</td>
                  <td className="py-3 px-4 text-muted-foreground">Train a meta-model on base model outputs</td>
                  <td className="py-3 px-4 text-muted-foreground">Stacked generalization</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">11.2 Bagging and Random Forests</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-blue-400" />
                  11.2.1 Bagging (Bootstrap Aggregating)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Train multiple models on different <span className="font-medium text-foreground">bootstrap samples</span> (sampling with replacement); aggregate predictions via majority vote or average.
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Reduces variance</span> by averaging diverse estimators; especially effective with high-variance base learners like decision trees.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  11.2.2 Random Forest Classifier
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Bagging over decision trees plus <span className="font-medium text-foreground">random feature subsets</span> at each split to decorrelate trees.
                </p>
                <p className="text-sm text-muted-foreground">
                  Final prediction is majority vote (classification) or average (regression).
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Key Hyperparameters</h3>
          <div className="grid gap-3 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">n_estimators</p>
                <p className="text-xs text-muted-foreground">Number of trees in the forest</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">max_depth, min_samples_*</p>
                <p className="text-xs text-muted-foreground">Tree regularization parameters</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">max_features</p>
                <p className="text-xs text-muted-foreground">Features per split; controls tree diversity</p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Random Forest - Pros and Cons</h3>
          <div className="overflow-x-auto mb-4">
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
                  <td className="py-3 px-4 text-foreground font-medium">Performance</td>
                  <td className="py-3 px-4 text-muted-foreground">Strong default on tabular data</td>
                  <td className="py-3 px-4 text-muted-foreground">May be outperformed by tuned boosting</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Overfitting</td>
                  <td className="py-3 px-4 text-muted-foreground">Less prone than single trees</td>
                  <td className="py-3 px-4 text-muted-foreground">Still needs depth/leaf tuning</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">Has feature importances</td>
                  <td className="py-3 px-4 text-muted-foreground">Hard to explain individual predictions</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Scalability</td>
                  <td className="py-3 px-4 text-muted-foreground">Parallelizable across trees</td>
                  <td className="py-3 px-4 text-muted-foreground">Large forests cost more memory/latency</td>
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
                <span className="font-medium text-foreground">"Strong baseline for classification on tabular data; robust, low tuning required"</span> → Random Forest is usually a correct choice.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">11.3 Boosting and Gradient Boosted Trees</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                11.3.1 Gradient Boosting - Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Build trees <span className="font-medium text-foreground">sequentially</span>, each new tree trained to predict <span className="font-medium text-foreground">residuals (errors)</span> of the current ensemble, effectively performing gradient descent on the loss function.
              </p>
              <div>
                <p className="text-sm text-muted-foreground mb-2"><span className="font-medium text-foreground">Key hyperparameters:</span></p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">n_estimators:</span> Number of trees (more trees → more capacity)</li>
                  <li><span className="font-medium text-foreground">learning_rate:</span> Shrinks each tree's contribution; small values need more trees but improve generalization</li>
                  <li><span className="font-medium text-foreground">Tree parameters:</span> max_depth, min_samples_leaf, etc.</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">11.3.2 Boosting vs Bagging</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Bagging / Random Forest</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Boosting / Gradient Boosting</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Training style</td>
                  <td className="py-3 px-4 text-muted-foreground">Parallel, independent trees</td>
                  <td className="py-3 px-4 text-muted-foreground">Sequential, each tree corrects previous</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Aim</td>
                  <td className="py-3 px-4 text-muted-foreground">Reduce variance</td>
                  <td className="py-3 px-4 text-muted-foreground">Reduce bias and variance</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Overfitting risk</td>
                  <td className="py-3 px-4 text-muted-foreground">Lower, fairly robust</td>
                  <td className="py-3 px-4 text-muted-foreground">Higher; must tune learning rate/trees</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Tuning effort</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate</td>
                  <td className="py-3 px-4 text-muted-foreground">Higher; more knobs</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Exam Cues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">"Best performance on structured/tabular data; willing to tune hyperparameters carefully"</span> → Gradient Boosting (or related boosted trees) is favored.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">11.4 Other Ensemble Techniques: AdaBoost and Stacking</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  11.4.1 AdaBoost (Adaptive Boosting)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Sequentially trains weak learners (often shallow trees), <span className="font-medium text-foreground">re-weighting examples</span> so that later learners focus on previously misclassified samples.
                </p>
                <p className="text-sm text-muted-foreground">
                  Combines learners with weights based on individual performance; common for simpler exam questions about boosting intuition.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  11.4.2 Stacking (Stacked Generalization)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Train diverse base models (e.g., logistic regression, random forest, SVM), then train a <span className="font-medium text-foreground">meta-model</span> on their predictions.
                </p>
                <p className="text-sm text-muted-foreground">
                  Requires careful CV to prevent leakage (meta-model should only see out-of-fold predictions).
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">11.5 Bias-Variance and Overfitting in Ensembles</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Random Forest
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Reduces variance</span> by averaging many high-variance trees; bias similar to individual trees with same depth</li>
                  <li>Increasing n_estimators usually improves performance up to a point, then plateaus with little overfitting risk</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Gradient Boosting
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Can drive training error very low; <span className="font-medium text-foreground">strong learner</span> if not constrained</li>
                  <li>Overfitting controlled via: smaller learning_rate, shallow trees (depth 3-5), early stopping</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Exam Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">"Boosting overfits"</span> → Decrease tree depth and learning rate, increase regularization, or use early stopping (monitor validation loss).
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">11.6 Handling Imbalanced Data with Ensembles</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Class Weights & Sampling
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Most tree ensembles support <span className="font-medium text-foreground">class weights</span> or balanced subsampling</li>
                  <li>Random Forest can use balanced bootstrap: sample equally from each class</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-purple-400" />
                  Integration with Resampling
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Combine with Chapter 4 techniques: apply SMOTE/undersampling <span className="font-medium text-foreground">inside CV folds</span>, then train ensembles as classifiers.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Evaluate using precision, recall, F1, ROC-AUC, PR-AUC, and balanced accuracy to capture minority performance.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">11.7 Ensembles vs Single Models - When to Use What</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Scenario / Requirement</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Recommended Approach</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Need interpretability and simple deployment</td>
                  <td className="py-3 px-4 text-muted-foreground">Single tree or logistic regression</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">High accuracy on tabular data, low tuning budget</td>
                  <td className="py-3 px-4 text-muted-foreground">Random Forest</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Maximum accuracy, willing to tune</td>
                  <td className="py-3 px-4 text-muted-foreground">Gradient Boosted Trees</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Very small dataset</td>
                  <td className="py-3 px-4 text-muted-foreground">Regularized simple models; ensembles with care</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">High-dimensional sparse data (e.g., text)</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear models or linear SVM; ensembles secondary</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Exam-Oriented View
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Many scenario questions implicitly point to <span className="font-medium text-foreground">Random Forest or Gradient Boosting</span> when the task is tabular classification with non-linear interactions and performance is prioritized over interpretability.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">11.8 Practical Design Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Pattern 1: Strong Tabular Baseline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Preprocessing (Chapter 2) → Random Forest with:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Reasonable max_depth, min_samples_leaf</li>
                  <li>n_estimators large enough for stability</li>
                  <li>Cross-validated tuning of key parameters</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Pattern 2: Competition / Production-Grade Classifier
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Use Gradient Boosting / boosted trees with:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Shallow trees (depth 3-5), small learning rate, many estimators</li>
                  <li>Early stopping based on validation set</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Heterogeneous Stacking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Combine different model families (logistic, tree ensemble, SVM) as base learners; train a simple meta-model (often logistic regression) on out-of-fold predictions.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Ensembles combine multiple base learners to reduce variance, bias, or both",
              "Bagging trains models on bootstrap samples; Random Forest adds random feature subsets",
              "Boosting trains models sequentially; each new tree corrects previous errors",
              "Random Forest: strong default, low tuning, reduces variance via averaging",
              "Gradient Boosting: highest accuracy when tuned; requires learning_rate and depth control",
              "Stacking: meta-model on base model outputs; requires careful CV to prevent leakage",
              "For tabular classification: RF for robust baseline, GBM for maximum accuracy"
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
