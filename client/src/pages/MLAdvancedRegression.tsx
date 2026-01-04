import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, GitBranch, Layers } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLAdvancedRegression() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 7: Advanced Regression"
        subtitle="Beyond linear models: SVR, decision trees, Random Forests, Gradient Boosting, and KNN for non-linear regression."
        badge="Part II-A: Regression"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Advanced Regression", href: "/ml/advanced-regression" },
        ]}
      >
        <TLDRBox points={[
          "When residual plots show curved patterns, move from linear models to non-linear methods",
          "Random Forest: strong default for tabular data, reduces variance via bagging",
          "Gradient Boosting: highest accuracy when tuned, fits residuals sequentially",
          "SVR: margin-based, robust to outliers, good for medium datasets with kernel flexibility"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">7.1 When "Linear + Regularization" Is Not Enough</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Many real-world targets show <span className="font-medium text-foreground">strong non-linear relationships and interactions</span> that linear/regularized models cannot capture even with basic feature engineering.
              </p>
              <p className="text-sm text-muted-foreground">
                Advanced regression methods (SVR, trees, ensembles, KNN) expand hypothesis space and often deliver better performance at the cost of interpretability and tuning complexity.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-blue-400" />
                Exam Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                If residual plots from linear/regularized models show <span className="font-medium text-foreground">curved patterns</span> or strong segment-specific errors, advanced non-linear regression models are candidates.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">7.2 Support Vector Regression (SVR)</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-400" />
                Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                SVR fits a function that deviates from targets by at most <span className="font-mono text-foreground">ε</span> while maximizing the margin; errors outside the ε-tube are penalized via a cost parameter <span className="font-mono text-foreground">C</span>.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Key Hyperparameters</h3>
          <div className="grid gap-3 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">C (Cost)</p>
                <p className="text-xs text-muted-foreground">Penalty for points outside ε margin. Higher C → lower bias, higher variance</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">ε (Epsilon)</p>
                <p className="text-xs text-muted-foreground">Width of insensitive zone. Larger ε ignores small errors</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Kernel & γ</p>
                <p className="text-xs text-muted-foreground">Kernel (linear, RBF, polynomial) and γ for RBF control non-linearity</p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">SVR Strengths and Weaknesses</h3>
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
                  <td className="py-3 px-4 text-foreground font-medium">Non-linearity</td>
                  <td className="py-3 px-4 text-muted-foreground">Captures complex relationships via kernels</td>
                  <td className="py-3 px-4 text-muted-foreground">Kernel choice/tuning is non-trivial</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Robustness</td>
                  <td className="py-3 px-4 text-muted-foreground">Uses margin; can be robust to some outliers</td>
                  <td className="py-3 px-4 text-muted-foreground">Sensitive to hyperparameters C, γ, ε</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Scalability</td>
                  <td className="py-3 px-4 text-muted-foreground">Good for medium-sized datasets</td>
                  <td className="py-3 px-4 text-muted-foreground">Costly for very large n</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Exam-Style Cues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">"Moderate-sized dataset, non-linear boundary, robust regression desired"</span> → SVR is a common answer.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">7.3 Decision Trees for Regression</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-blue-400" />
                Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Regression trees split the feature space into regions and predict the <span className="font-medium text-foreground">mean target value within each leaf</span>, naturally modeling non-linear, interaction-heavy patterns.
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Key hyperparameters:</span> max_depth, min_samples_split, min_samples_leaf, max_leaf_nodes control complexity and overfitting.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Regression Trees - Pros and Cons</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Pros</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Cons</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">Tree structure is visually interpretable</td>
                  <td className="py-3 px-4 text-muted-foreground">Deep trees become hard to interpret</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Non-linearity</td>
                  <td className="py-3 px-4 text-muted-foreground">Captures interactions automatically</td>
                  <td className="py-3 px-4 text-muted-foreground">Can overfit without pruning/limits</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Feature scaling</td>
                  <td className="py-3 px-4 text-muted-foreground">No need for scaling</td>
                  <td className="py-3 px-4 text-muted-foreground">High variance for small data</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                Bias-Variance Behavior
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Very deep trees:</span> Low bias, high variance, prone to overfitting</li>
                <li><span className="font-medium text-foreground">Shallow / constrained trees:</span> Higher bias, lower variance, more robust but may underfit</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">7.4 Ensemble Regression: Random Forests & Gradient Boosting</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-400" />
                  7.4.1 Random Forest Regression
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  An ensemble of decision trees trained on <span className="font-medium text-foreground">bootstrap samples (bagging)</span> with random feature subsets at each split; final prediction is the average of individual tree outputs.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">Bagging:</span> Reduces variance by averaging multiple diverse trees</li>
                  <li><span className="font-medium text-foreground">Random features:</span> Decorrelate trees, improving ensemble effectiveness</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  7.4.2 Gradient Boosting Regression
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Sequentially builds trees where each new tree <span className="font-medium text-foreground">fits the residuals (errors)</span> of the previous ensemble, effectively performing gradient descent in function space.
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Key hyperparameters:</span> Number of trees, learning rate (shrinkage), tree depth, subsampling rates.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Random Forest vs Gradient Boosting (Regression)</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Random Forest</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Gradient Boosting</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Training style</td>
                  <td className="py-3 px-4 text-muted-foreground">Trees in parallel (bagging)</td>
                  <td className="py-3 px-4 text-muted-foreground">Trees sequential (boosting)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Main strength</td>
                  <td className="py-3 px-4 text-muted-foreground">Reduces variance; robust default</td>
                  <td className="py-3 px-4 text-muted-foreground">High accuracy when tuned; handles complex patterns</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Overfitting</td>
                  <td className="py-3 px-4 text-muted-foreground">Relatively resistant</td>
                  <td className="py-3 px-4 text-muted-foreground">Can overfit if too many trees or high learning rate</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Tuning effort</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate</td>
                  <td className="py-3 px-4 text-muted-foreground">Higher: more hyperparameters</td>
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
                <li><span className="font-medium text-foreground">"Need strong baseline, tabular data, non-linear patterns, moderate tuning effort"</span> → Random Forest</li>
                <li><span className="font-medium text-foreground">"Maximize accuracy on tabular data and willing to tune carefully"</span> → Gradient Boosting</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">7.5 K-Nearest Neighbors Regression</h2>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Predict target for a new point as the <span className="font-medium text-foreground">average (or weighted average)</span> of the k nearest training samples in feature space.
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Key hyperparameters:</span> Number of neighbors k, distance metric (e.g., Euclidean), weighting scheme (uniform vs distance-weighted).
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">KNN Regression - Pros and Cons</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Pros</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Cons</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Assumptions</td>
                  <td className="py-3 px-4 text-muted-foreground">Few parametric assumptions</td>
                  <td className="py-3 px-4 text-muted-foreground">Sensitive to feature scaling</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Non-linearity</td>
                  <td className="py-3 px-4 text-muted-foreground">Captures local structure</td>
                  <td className="py-3 px-4 text-muted-foreground">Performance degrades in high dimensions</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Scalability</td>
                  <td className="py-3 px-4 text-muted-foreground">Simple to implement</td>
                  <td className="py-3 px-4 text-muted-foreground">Prediction cost grows with dataset size</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-blue-400" />
                Exam Cues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                KNN regression appears as a <span className="font-medium text-foreground">non-parametric baseline</span> and is used more in conceptual questions than as a recommended production solution for large-scale problems.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">7.6 Choosing an Advanced Regression Algorithm</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Scenario / Requirement</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Recommended Algorithms</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Strong non-linearities, tabular data, good default choice</td>
                  <td className="py-3 px-4 text-muted-foreground">Random Forest, Gradient Boosting</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Medium data, non-linear, margin-based model desired</td>
                  <td className="py-3 px-4 text-muted-foreground">SVR (with tuned kernel)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Local smoothness, low-dimensional features</td>
                  <td className="py-3 px-4 text-muted-foreground">KNN Regression</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">High-dim sparse features (text, wide one-hot)</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear / regularized methods still competitive; ensembles with care</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Integration with Previous Chapters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Start with linear / regularized regression (Ch. 5-6); if performance plateau persists and diagnostics show non-linearity, move to trees/ensembles or SVR.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">7.7 Evaluation, Tuning, and Overfitting</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Cross-Validation Tuning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Use K-Fold CV (Chapter 3) to tune key hyperparameters:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">SVR:</span> C, ε, kernel, γ</li>
                  <li><span className="font-medium text-foreground">Trees/ensembles:</span> depth, number of trees, learning rate, sampling rates</li>
                  <li><span className="font-medium text-foreground">KNN:</span> k, distance metric</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Overfitting Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Trees/ensembles:</span> Very deep trees, no regularization → low train error, high validation error</li>
                  <li><span className="font-medium text-foreground">SVR:</span> Too large C or too low ε → fits noise</li>
                  <li><span className="font-medium text-foreground">KNN:</span> Very small k → high variance; very large k → high bias</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">7.8 Practical Design Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Pattern 1: Strong Baseline for Tabular Regression
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Pipeline:</p>
                <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                  <li>Data prep (Chapter 2), stratified CV if relevant (Chapter 3)</li>
                  <li>Gradient Boosting or Random Forest with modest tuning (depth, number of trees)</li>
                  <li>Evaluate with RMSE/MAE and learning curves</li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Pattern 2: Small/Medium Dataset, Non-linear but Smooth Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Try SVR with RBF kernel; use CV grid search over C, γ, and ε.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Local Behavior and Interpretability of Neighborhoods
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Use KNN Regression for exploratory analysis; inspect how predictions change as k varies, then replace with more scalable models for production.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "When residual plots show curved patterns, move from linear models to non-linear methods",
              "SVR: margin-based regression with ε-insensitive tube; good for medium datasets with kernel flexibility",
              "Decision trees capture non-linearity and interactions but can overfit without constraints",
              "Random Forest: bagging reduces variance; strong robust default for tabular regression",
              "Gradient Boosting: fits residuals sequentially; highest accuracy when tuned carefully",
              "KNN: non-parametric baseline; sensitive to scaling and curse of dimensionality",
              "Start with linear/regularized models, then move to ensembles if non-linearity persists"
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
