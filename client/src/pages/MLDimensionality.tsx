import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, Target, TrendingUp, Settings, AlertTriangle, Layers, Minimize2, Eye, Workflow } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLDimensionality() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 15: Dimensionality Reduction"
        subtitle="Transform high-dimensional data into compact representations preserving useful structure."
        badge="Part III: Unsupervised Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Dimensionality Reduction", href: "/ml/dimensionality" },
        ]}
      >
        <TLDRBox points={[
          "Reduces features to combat curse of dimensionality, overfitting, and computation costs",
          "PCA: linear, captures max variance, orthogonal components - best for preprocessing",
          "t-SNE: non-linear, preserves local neighborhoods - best for 2D/3D visualization",
          "UMAP: non-linear, preserves manifold structure - visualization + sometimes feature transform"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">15.1 Why Reduce Dimensionality?</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Minimize2 className="w-5 h-5 text-emerald-400" />
                Key Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                High-dimensional data (many features) can cause <span className="font-medium text-foreground">overfitting</span>, increased computation, and counter-intuitive distance behavior (<span className="font-medium text-foreground">"curse of dimensionality"</span>).
              </p>
              <p className="text-sm text-muted-foreground">
                Dimensionality reduction creates <span className="font-medium text-foreground">compact representations</span> that retain most of the signal while discarding redundancy and noise.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Typical Use Cases
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Preprocessing step before clustering or classification to improve performance and robustness</li>
                <li>2D/3D visualization of complex datasets (e.g., embeddings, images, text features)</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">15.2 Linear Dimensionality Reduction - PCA and Friends</h2>
          
          <h3 className="text-lg font-semibold mb-3 text-foreground">15.2.1 Principal Component Analysis (PCA)</h3>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-400" />
                Core Idea
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                PCA finds <span className="font-medium text-foreground">orthogonal directions</span> (principal components) that capture the maximum variance in the data; the first few components often explain most of the variability.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-400" />
                  Key Properties
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Components are <span className="font-medium text-foreground">linear combinations</span> of original features and are uncorrelated</li>
                  <li><span className="font-medium text-foreground">Explained variance ratio</span> indicates how much total variance each component captures</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-cyan-400" />
                  Workflow Pattern
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Standardize features → compute PCA → choose number of components to reach desired variance (e.g., 90-95%) → use transformed features in downstream models
                </p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">15.2.2 Other Linear Methods</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Singular Value Decomposition (SVD)</p>
                <p className="text-xs text-muted-foreground">Matrix factorization closely related to PCA; often used on sparse matrices (e.g., text term-document matrices)</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Linear Discriminant Analysis (LDA)</p>
                <p className="text-xs text-muted-foreground">Supervised method that finds projections maximizing class separation</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">15.3 Non-Linear Dimensionality Reduction</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-400" />
                  15.3.1 t-SNE
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  t-SNE preserves <span className="font-medium text-foreground">local neighborhoods</span> by mapping high-dimensional distances into probabilities and minimizing divergence.
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Key characteristics:</span>
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>Excellent for 2D/3D visualization of embeddings, image features</li>
                  <li>Non-parametric; primarily for visualization</li>
                  <li>Not typically used in production pipelines</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  15.3.2 UMAP
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  UMAP assumes data lies on a <span className="font-medium text-foreground">manifold</span> and learns a low-dimensional representation preserving both local and some global structure.
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Properties:</span>
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>Often faster than t-SNE</li>
                  <li>Better at preserving global structure</li>
                  <li>Can be used for visualization and cautiously as feature transform</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">15.4 Choosing a Dimensionality Reduction Method</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Method</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Main Goal</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Typical Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">PCA</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear</td>
                  <td className="py-3 px-4 text-muted-foreground">Capture max variance, orthogonal components</td>
                  <td className="py-3 px-4 text-muted-foreground">Preprocessing, noise reduction, speed-up</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">SVD</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear</td>
                  <td className="py-3 px-4 text-muted-foreground">Factorize large/sparse matrices</td>
                  <td className="py-3 px-4 text-muted-foreground">Text/topic features, latent factors</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">LDA (linear)</td>
                  <td className="py-3 px-4 text-muted-foreground">Linear, supervised</td>
                  <td className="py-3 px-4 text-muted-foreground">Maximize class separation</td>
                  <td className="py-3 px-4 text-muted-foreground">Pre-projection for classification</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">t-SNE</td>
                  <td className="py-3 px-4 text-muted-foreground">Non-linear</td>
                  <td className="py-3 px-4 text-muted-foreground">Preserve local neighborhoods</td>
                  <td className="py-3 px-4 text-muted-foreground">2D/3D visualization of clusters</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">UMAP</td>
                  <td className="py-3 px-4 text-muted-foreground">Non-linear</td>
                  <td className="py-3 px-4 text-muted-foreground">Preserve manifold structure</td>
                  <td className="py-3 px-4 text-muted-foreground">Visualization; sometimes pre-step for clustering</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Selection Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Use <span className="font-medium text-foreground">PCA</span> when wanting a general-purpose linear compression prior to clustering, regression, or classification</li>
                <li>Use <span className="font-medium text-foreground">t-SNE or UMAP</span> when the primary goal is visual exploration of high-dimensional structure rather than model features</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">15.5 Practical Considerations and Pitfalls</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Scaling and Centering
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Standardize features</span> before PCA/SVD to prevent high-variance features from dominating components.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-400" />
                  Interpretability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  PCA components are linear combinations of many features and can be <span className="font-medium text-foreground">harder to interpret</span>; they trade simple meaning for mathematical convenience.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Model Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Dimensionality reduction can:</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">Improve</span> generalization by removing noise and redundancy</li>
                  <li><span className="text-orange-400">Hurt</span> performance if informative features are discarded</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-cyan-400" />
                  Pipeline Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Fit dimensionality reduction on <span className="font-medium text-foreground">training data only</span>, then apply the learned transformation to validation and test sets to avoid leakage.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Dimensionality reduction combats curse of dimensionality, overfitting, and computation costs",
              "PCA: linear, captures max variance, orthogonal components - best for preprocessing",
              "SVD: closely related to PCA, used for sparse matrices (text, recommender systems)",
              "LDA: supervised linear method that maximizes class separation",
              "t-SNE: non-linear, preserves local neighborhoods - excellent for visualization",
              "UMAP: non-linear, preserves manifold structure - faster than t-SNE, better global structure",
              "Always standardize features before PCA/SVD; fit only on training data"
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
