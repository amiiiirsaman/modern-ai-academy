import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, Scale, Maximize } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLSVM() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 9: Support Vector Machines"
        subtitle="Margin-based classifiers for linear and non-linear decision boundaries with kernel methods."
        badge="Part II-B: Classification"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Support Vector Machines", href: "/ml/svm" },
        ]}
      >
        <TLDRBox points={[
          "SVM finds the hyperplane that maximizes the margin between classes via support vectors",
          "C controls margin width vs misclassification trade-off; γ (RBF) controls boundary smoothness",
          "Linear SVM for high-dimensional sparse data; RBF kernel for non-linear boundaries",
          "Always scale features; tune C and γ via cross-validation"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">9.1 Core Idea: Maximum-Margin Classifier</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Maximize className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                An SVM finds the hyperplane that <span className="font-medium text-foreground">maximizes the margin</span>—the distance between the decision boundary and the closest training points (support vectors).
              </p>
              <p className="text-sm text-muted-foreground">
                Maximizing margin improves generalization: wider margins typically mean lower variance models less sensitive to small perturbations in the data.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Hard-Margin SVM
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Assumes <span className="font-medium text-foreground">perfectly separable data</span> and enforces zero training error; in practice rarely used due to noise.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-5 h-5 text-purple-400" />
                  Soft-Margin SVM
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Introduces penalty parameter <span className="font-mono text-foreground">C</span> to balance margin width and misclassification: <span className="font-medium text-foreground">small C</span> allows more violations (higher bias), <span className="font-medium text-foreground">large C</span> fits training data more tightly (higher variance).
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">9.2 Linear vs Kernel SVMs</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  Linear SVM
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Uses a linear decision function, suitable when classes are <span className="font-medium text-foreground">roughly linearly separable</span> in original feature space</li>
                  <li>Works well for high-dimensional sparse spaces (e.g., bag-of-words text)</li>
                  <li>Often competitive with logistic regression on large, sparse, linearly separable problems</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Kernel SVM
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Uses a kernel function <span className="font-mono text-foreground">K(xᵢ, xⱼ)</span> to implicitly project data into a <span className="font-medium text-foreground">higher-dimensional feature space</span> where a linear separator may exist.
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Common Kernels</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Kernel</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Form / Intuition</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Typical Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Linear</td>
                  <td className="py-3 px-4 text-muted-foreground">Dot product in original space</td>
                  <td className="py-3 px-4 text-muted-foreground">High-dimensional sparse data (text, some tabular)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">RBF (Gaussian)</td>
                  <td className="py-3 px-4 text-muted-foreground">Similarity via distance; local, smooth boundaries</td>
                  <td className="py-3 px-4 text-muted-foreground">Non-linear boundaries in low-medium dims</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Polynomial</td>
                  <td className="py-3 px-4 text-muted-foreground">Captures interactions up to chosen degree</td>
                  <td className="py-3 px-4 text-muted-foreground">Problems with known polynomial structure</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">9.3 Key Hyperparameters and Their Effects</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  C (Regularization / Penalty)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Controls trade-off between maximizing margin and minimizing training error:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">Small C:</span> Wider margin, more misclassifications → higher bias, lower variance</li>
                  <li><span className="font-medium text-foreground">Large C:</span> Narrower margin, fewer misclassifications → lower bias, higher variance, risk of overfitting</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-400" />
                  γ (Gamma) for RBF Kernel
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Controls how far a single training example's influence reaches:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">Small γ:</span> Smoother decision boundary (more global influence)</li>
                  <li><span className="font-medium text-foreground">Large γ:</span> Very tight, wiggly boundary (high variance)</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Exam Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">"Model is overfitting"</span> → Decrease C or γ for RBF SVM</li>
                <li><span className="font-medium text-foreground">"Model underfits and misses complex structure"</span> → Increase C and/or γ cautiously</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">9.4 SVMs vs Other Classifiers</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">SVM (linear/RBF)</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Logistic Regression</th>
                  <th className="text-left py-3 px-4 font-semibold text-cyan-400">Tree / Ensemble</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Decision boundary</td>
                  <td className="py-3 px-4 text-muted-foreground">Margin-based; linear or kernel non-linear</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear in feature space</td>
                  <td className="py-3 px-4 text-muted-foreground">Highly non-linear, piecewise</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Output</td>
                  <td className="py-3 px-4 text-muted-foreground">Scores; probabilities need calibration</td>
                  <td className="py-3 px-4 text-muted-foreground">Direct probabilities via logistic function</td>
                  <td className="py-3 px-4 text-muted-foreground">Probabilities via averaging/voting</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Scaling sensitivity</td>
                  <td className="py-3 px-4 text-muted-foreground">Requires feature scaling</td>
                  <td className="py-3 px-4 text-muted-foreground">Benefits from scaling</td>
                  <td className="py-3 px-4 text-muted-foreground">Largely insensitive</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate (support vectors, weights)</td>
                  <td className="py-3 px-4 text-muted-foreground">High (coefficients, odds)</td>
                  <td className="py-3 px-4 text-muted-foreground">Lower, especially for ensembles</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Best use cases</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate-sized, clean feature spaces, complex margins</td>
                  <td className="py-3 px-4 text-muted-foreground">Simple baselines, interpretable models</td>
                  <td className="py-3 px-4 text-muted-foreground">Strong tabular baselines, complex patterns</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Key Exam Cue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                SVMs are often chosen in exam questions where <span className="font-medium text-foreground">margin, kernel non-linearity, and moderate data size</span> are highlighted, without strong emphasis on probability calibration or interpretability.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">9.5 Practical Considerations</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Scaling & Preprocessing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Features should be <span className="font-medium text-foreground">scaled</span> (e.g., standardization) so no single feature dominates distance computations</li>
                  <li>Categorical features must be encoded (one-hot or similar) before using SVMs</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Imbalanced Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Use <span className="font-medium text-foreground">class weights</span> to penalize misclassification of minority class more heavily</li>
                  <li>Adjust decision thresholds; use F1, ROC-AUC, PR-AUC metrics</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Scalability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Kernel SVMs <span className="font-medium text-foreground">do not scale well</span> to very large datasets (training cost grows super-linearly); linear SVM variants and tree ensembles are preferred at scale.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">9.6 Cross-Validation and Model Selection</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Hyperparameter Tuning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Use K-Fold cross-validation to search over:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><span className="font-medium text-foreground">Linear SVM:</span> C</li>
                  <li><span className="font-medium text-foreground">RBF SVM:</span> Pairs of C and γ</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Workflow Pattern
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                  <li>Start with linear SVM as baseline if features are high-dimensional or approximately linearly separable</li>
                  <li>If performance is insufficient and dataset size allows, move to RBF kernel and tune C, γ</li>
                </ol>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
                Bias-Variance Behavior
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">High C and high γ:</span> Low bias, high variance (overfitting)</li>
                <li><span className="font-medium text-foreground">Low C and low γ:</span> High bias, low variance (underfitting)</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">9.7 Exam-Oriented Design Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Pattern 1: Non-linear Decision Boundary, Moderate Dataset
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Data is not linearly separable; moderate size; interpretability is not top priority:</p>
                <p className="text-sm text-muted-foreground">
                  Use RBF SVM with scaled features, tune C, γ via CV, evaluate with ROC-AUC and F1.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Pattern 2: High-Dimensional Sparse Text Classification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Many features from term vectors; linearly separable or near-separable:</p>
                <p className="text-sm text-muted-foreground">
                  Consider linear SVM (hinge loss) vs logistic regression; SVM often offers strong performance with proper regularization.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Imbalanced Margin-Sensitive Classification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Rare positives but clear boundary structure:</p>
                <p className="text-sm text-muted-foreground">
                  Use SVM with class weights and tuned threshold; monitor precision/recall and PR-AUC.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "SVM maximizes the margin between classes using support vectors as anchor points",
              "C controls margin width vs misclassification trade-off (larger C = tighter fit, risk of overfitting)",
              "γ (RBF kernel) controls boundary smoothness (larger γ = more complex, wiggly boundary)",
              "Linear SVM for high-dimensional sparse data; RBF kernel for non-linear boundaries",
              "Always scale features before training SVMs; encode categorical variables",
              "Kernel SVMs don't scale to very large datasets; use linear SVM or tree ensembles instead",
              "Tune C (and γ for RBF) via cross-validation; start linear, move to RBF if needed"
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
