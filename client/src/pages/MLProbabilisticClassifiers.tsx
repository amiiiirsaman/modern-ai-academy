import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, BarChart3, Target, TrendingUp, Settings, AlertTriangle, Percent, FileText } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLProbabilisticClassifiers() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 12: Probabilistic Classifiers"
        subtitle="Naive Bayes and Bayesian methods for text classification and baseline modeling."
        badge="Part II-B: Classification"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Probabilistic Classifiers", href: "/ml/probabilistic-classifiers" },
        ]}
      >
        <TLDRBox points={[
          "Naive Bayes uses Bayes' rule: P(Y|X) proportional to P(X|Y) * P(Y)",
          "Assumes conditional independence of features given class - often unrealistic but works well",
          "Variants: Gaussian (continuous), Multinomial (counts), Bernoulli (binary)",
          "Fast baseline for text classification; use Laplace smoothing to handle zero frequencies"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">12.1 Bayesian View of Classification</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Percent className="w-5 h-5 text-emerald-400" />
                Key Principle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Probabilistic classifiers model <span className="font-mono text-foreground">P(Y|X)</span> explicitly, often via Bayes' rule:
              </p>
              <p className="text-sm font-mono text-foreground bg-muted/50 p-2 rounded mb-3">
                P(Y|X) ∝ P(X|Y) × P(Y)
              </p>
              <p className="text-sm text-muted-foreground">
                Where <span className="font-medium text-foreground">P(Y)</span> is the prior and <span className="font-medium text-foreground">P(X|Y)</span> is the likelihood.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                Use Cases
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Text classification (spam, sentiment), simple document/topic labeling, and problems where <span className="font-medium text-foreground">feature independence</span> is a reasonable approximation.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">12.2 Naive Bayes Classifiers</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-400" />
                Naive Independence Assumption
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Naive Bayes assumes features are <span className="font-medium text-foreground">conditionally independent</span> given the class:
              </p>
              <p className="text-sm font-mono text-foreground bg-muted/50 p-2 rounded mb-3">
                P(X₁, ..., Xₙ | Y) = ∏ᵢ P(Xᵢ | Y)
              </p>
              <p className="text-sm text-muted-foreground">
                Despite being unrealistic in many settings, this assumption simplifies computation and often works <span className="font-medium text-foreground">surprisingly well</span>, especially for text.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Common Naive Bayes Variants</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Variant</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Feature Type / Setting</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Gaussian NB</td>
                  <td className="py-3 px-4 text-muted-foreground">Continuous features modeled with Gaussian likelihoods</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Multinomial NB</td>
                  <td className="py-3 px-4 text-muted-foreground">Count or frequency features (e.g., word counts)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Bernoulli NB</td>
                  <td className="py-3 px-4 text-muted-foreground">Binary features (e.g., word present/absent)</td>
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
                <span className="font-medium text-foreground">"High-dimensional text features, need a very fast baseline classifier"</span> → Multinomial or Bernoulli Naive Bayes is often highlighted.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">12.3 Strengths and Weaknesses of Naive Bayes</h2>
          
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
                  <td className="py-3 px-4 text-foreground font-medium">Speed</td>
                  <td className="py-3 px-4 text-muted-foreground">Extremely fast to train and predict</td>
                  <td className="py-3 px-4 text-muted-foreground">Less flexible than discriminative models</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Data hunger</td>
                  <td className="py-3 px-4 text-muted-foreground">Works well with limited data</td>
                  <td className="py-3 px-4 text-muted-foreground">Strong independence assumption can misfit structure</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">High dimensions</td>
                  <td className="py-3 px-4 text-muted-foreground">Handles many features (e.g., vocab) efficiently</td>
                  <td className="py-3 px-4 text-muted-foreground">Correlated features can hurt performance</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Interpretability</td>
                  <td className="py-3 px-4 text-muted-foreground">Likelihoods and priors directly understandable</td>
                  <td className="py-3 px-4 text-muted-foreground">Harder to reason about combined feature effects</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                When to Use
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Baseline for text and simple categorical problems</li>
                <li>Flagged in exam questions where <span className="font-medium text-foreground">simplicity, speed, and high-dimensional sparse features</span> are emphasized more than maximal accuracy</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">12.4 Laplace Smoothing and Handling Zeros</h2>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Zero-Frequency Problem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                If a feature value never appears with a given class in training data, the corresponding likelihood <span className="font-mono text-foreground">P(Xᵢ|Y)</span> becomes <span className="font-medium text-foreground">zero</span>, collapsing the entire product for that class.
              </p>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-400" />
                Laplace (Add-One) Smoothing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Adding a small constant (often 1) to counts ensures <span className="font-medium text-foreground">no probability is exactly zero</span>; helps especially in text classification where unseen words appear frequently.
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
                <span className="font-medium text-foreground">"Naive Bayes predicts zero probability for documents containing unseen term"</span> → answer points toward smoothing (e.g., Laplace/add-one).
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">12.5 Probabilistic vs Discriminative Models</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Naive / Bayesian Classifiers</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Logistic Regression / SVM</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Modeling approach</td>
                  <td className="py-3 px-4 text-muted-foreground">Generative (model P(X|Y) × P(Y))</td>
                  <td className="py-3 px-4 text-muted-foreground">Discriminative (model P(Y|X) or boundary)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Assumptions</td>
                  <td className="py-3 px-4 text-muted-foreground">Independence & parametric likelihoods</td>
                  <td className="py-3 px-4 text-muted-foreground">Fewer distributional assumptions</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Data efficiency</td>
                  <td className="py-3 px-4 text-muted-foreground">Often good with small data</td>
                  <td className="py-3 px-4 text-muted-foreground">May need more data</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Flexibility</td>
                  <td className="py-3 px-4 text-muted-foreground">Limited by likelihood form; independence</td>
                  <td className="py-3 px-4 text-muted-foreground">More flexible decision boundaries</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Exam-Oriented Takeaway
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Naive Bayes is often framed as a <span className="font-medium text-foreground">fast, simple baseline</span> for classification, particularly for NLP and some categorical data, while logistic regression/SVM/trees/ensembles are go-to for higher accuracy when resources allow.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">12.6 Evaluation, Imbalance, and Calibration</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Evaluation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Same metrics as other classifiers (accuracy, precision, recall, F1, ROC-AUC, PR-AUC), with careful treatment for imbalanced data.
                </p>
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
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Adjust <span className="font-medium text-foreground">class priors</span> reflecting true population or costs</li>
                  <li><span className="font-medium text-foreground">Threshold tuning</span> on posterior probabilities</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Calibration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Naive Bayes probabilities can be <span className="font-medium text-foreground">poorly calibrated</span>; use Platt scaling or isotonic regression if needed.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">12.7 Exam-Oriented Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Pattern 1: Text Classification Baseline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Use Multinomial Naive Bayes with:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Bag-of-words / TF-IDF features</li>
                  <li>Laplace smoothing</li>
                  <li>Evaluation via accuracy, F1, and ROC-AUC as appropriate</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Pattern 2: Small Dataset, Many Categorical Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Naive Bayes can offer <span className="font-medium text-foreground">robust performance</span> when data are limited and feature correlations are not extreme.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Fast Model Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  In AutoML or rapid prototyping flows, Naive Bayes serves as a <span className="font-medium text-foreground">quick baseline</span> against which more complex models (logistic regression, SVMs, tree ensembles) are compared.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Naive Bayes uses Bayes' rule: P(Y|X) ∝ P(X|Y) × P(Y)",
              "Assumes conditional independence of features given class - simplifies computation",
              "Variants: Gaussian (continuous), Multinomial (counts), Bernoulli (binary features)",
              "Use Laplace smoothing to handle zero-frequency problem (unseen feature values)",
              "Fast baseline for text classification; works well with high-dimensional sparse features",
              "Generative model vs discriminative (Logistic, SVM); good with small data",
              "Probabilities may be poorly calibrated; use Platt scaling if calibration needed"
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
