import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, Target, TrendingUp, Settings, AlertTriangle, Layers, Circle, GitBranch, Puzzle } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLClustering() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 14: Clustering Algorithms"
        subtitle="Group similar data points without labels to reveal hidden structure."
        badge="Part III: Unsupervised Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Clustering Algorithms", href: "/ml/clustering" },
        ]}
      >
        <TLDRBox points={[
          "Clustering is unsupervised: groups points by similarity without predefined labels",
          "K-Means: spherical clusters, needs K, sensitive to scaling and outliers",
          "DBSCAN: arbitrary shapes, finds outliers, no need to specify K",
          "GMM: soft probabilistic assignments, elliptical clusters with different shapes"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">14.1 Clustering Basics</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                Key Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Clustering is an <span className="font-medium text-foreground">unsupervised task</span>: the algorithm assigns points to groups based on similarity, not predefined targets.
              </p>
              <p className="text-sm text-muted-foreground">
                Different algorithms impose different notions of "cluster" (spherical blobs, density regions, chains, probabilistic components), so <span className="font-medium text-foreground">algorithm choice must match data geometry and scale</span>.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Common Use Cases
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Customer segmentation from behavior or demographics</li>
                <li>Document grouping and topic exploration</li>
                <li>Image feature clustering, anomaly pre-screening</li>
                <li>Pattern discovery in logs or sensor data</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">14.2 K-Means Clustering</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Circle className="w-5 h-5 text-blue-400" />
                Core Idea
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                K-Means partitions data into <span className="font-medium text-foreground">K clusters</span> by minimizing the sum of squared distances between points and their assigned centroids.
              </p>
              <p className="text-sm text-muted-foreground">
                The algorithm alternates between <span className="font-medium text-foreground">assigning points to nearest centroid</span> and <span className="font-medium text-foreground">recomputing centroids</span> as means of assigned points.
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
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Clusters are roughly <span className="font-medium text-foreground">spherical</span> and similar in size</li>
                  <li>Sensitive to initialization, feature scaling, and outliers</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Limitations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Must specify K in advance</li>
                  <li>Poor with outliers</li>
                  <li>Struggles with non-spherical clusters</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold mb-3 text-foreground">14.2.1 Choosing K and Evaluating K-Means</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-2">Elbow Method</p>
                <p className="text-xs text-muted-foreground">Plot within-cluster sum of squares vs K; look for a point where marginal improvement flattens</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-2">Silhouette Score</p>
                <p className="text-xs text-muted-foreground">Measures cohesion vs separation; higher average silhouette indicates better cluster structure</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">14.3 Hierarchical Clustering</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-emerald-400" />
                Core Idea
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Hierarchical clustering builds a <span className="font-medium text-foreground">hierarchy of clusters</span>, often visualized via a dendrogram:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li><span className="font-medium text-foreground">Agglomerative:</span> Start with each point as its own cluster and merge</li>
                <li><span className="font-medium text-foreground">Divisive:</span> Start with one cluster and recursively split (less common)</li>
              </ul>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Linkage Criteria</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Single Linkage</p>
                <p className="text-xs text-muted-foreground">Distance between closest points; can form "chain" shapes</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Complete Linkage</p>
                <p className="text-xs text-muted-foreground">Distance between farthest points; forms compact clusters</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Average Linkage</p>
                <p className="text-xs text-muted-foreground">Average pairwise distance; compromise between single and complete</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Ward's Method</p>
                <p className="text-xs text-muted-foreground">Merges clusters causing smallest increase in within-cluster variance</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">14.4 Density-Based and Model-Based Clustering</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Puzzle className="w-5 h-5 text-purple-400" />
                  14.4.1 DBSCAN
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Groups points that are <span className="font-medium text-foreground">densely packed</span> together; marks low-density regions as noise.
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Parameters:</span>
                </p>
                <ul className="text-xs text-muted-foreground space-y-1 mb-2">
                  <li><span className="font-medium">eps:</span> neighborhood radius</li>
                  <li><span className="font-medium">min_samples:</span> minimum points for dense region</li>
                </ul>
                <p className="text-xs text-emerald-400">Finds arbitrary shapes, identifies outliers, no need for K</p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  14.4.2 Gaussian Mixture Models
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Assumes data are generated from a <span className="font-medium text-foreground">mixture of Gaussian components</span>; each with its own mean and covariance.
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  Uses <span className="font-medium text-foreground">soft assignments</span>: each point has probabilities for belonging to each cluster.
                </p>
                <p className="text-xs text-cyan-400">Clusters can have different shapes and orientations</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">14.5 Comparing Clustering Algorithms</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Algorithm</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Cluster Shape</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Needs K?</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Handles Noise</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Best For</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">K-Means</td>
                  <td className="py-3 px-4 text-muted-foreground">Spherical, similar size</td>
                  <td className="py-3 px-4 text-muted-foreground">Yes</td>
                  <td className="py-3 px-4 text-muted-foreground">Poor-moderate</td>
                  <td className="py-3 px-4 text-muted-foreground">Large tabular data, quick segments</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Hierarchical</td>
                  <td className="py-3 px-4 text-muted-foreground">Varies with linkage</td>
                  <td className="py-3 px-4 text-muted-foreground">Optional</td>
                  <td className="py-3 px-4 text-muted-foreground">Poor</td>
                  <td className="py-3 px-4 text-muted-foreground">Small data, hierarchical structure</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">DBSCAN</td>
                  <td className="py-3 px-4 text-muted-foreground">Arbitrary density-based</td>
                  <td className="py-3 px-4 text-muted-foreground">No</td>
                  <td className="py-3 px-4 text-muted-foreground">Good (marks noise)</td>
                  <td className="py-3 px-4 text-muted-foreground">Irregular shapes, outlier detection</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">GMM</td>
                  <td className="py-3 px-4 text-muted-foreground">Elliptical (Gaussian)</td>
                  <td className="py-3 px-4 text-muted-foreground">Yes</td>
                  <td className="py-3 px-4 text-muted-foreground">Moderate</td>
                  <td className="py-3 px-4 text-muted-foreground">Soft assignments, overlapping groups</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Practical Selection Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Start with <span className="font-medium text-foreground">K-Means for quick baselines</span> on scaled numeric features</li>
                <li>Use <span className="font-medium text-foreground">hierarchical clustering</span> when hierarchy and interpretability matter more than scale</li>
                <li>Use <span className="font-medium text-foreground">DBSCAN</span> when clusters are irregular and outliers are important</li>
                <li>Use <span className="font-medium text-foreground">GMM</span> when soft assignments and different cluster covariances are needed</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">14.6 Preprocessing and Evaluation for Clustering</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Preprocessing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Scale features</span> (e.g., standardization) before distance-based clustering</li>
                  <li>Consider <span className="font-medium text-foreground">dimensionality reduction</span> (e.g., PCA) for high-dimensional data</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Evaluation Strategies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Internal metrics:</span> silhouette, within-cluster variance</li>
                  <li><span className="font-medium text-foreground">Stability checks:</span> run with different seeds/subsamples</li>
                  <li><span className="font-medium text-foreground">External sense-making:</span> profile clusters, downstream task performance</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Clustering is unsupervised: groups points by similarity without labels",
              "K-Means: fast, spherical clusters, but needs K and sensitive to outliers",
              "Hierarchical: builds nested cluster hierarchy with dendrogram visualization",
              "DBSCAN: finds arbitrary shapes, identifies outliers, no need to specify K",
              "GMM: soft probabilistic assignments, elliptical clusters with different shapes",
              "Always scale features before distance-based clustering",
              "Use elbow method or silhouette score to evaluate cluster quality"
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
