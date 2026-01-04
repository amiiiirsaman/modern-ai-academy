import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, Target, TrendingUp, Settings, AlertTriangle, Search, Shield, BarChart3, Layers } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLAnomaly() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 16: Anomaly Detection"
        subtitle="Identify unusual data points that deviate significantly from normal behavior."
        badge="Part III: Unsupervised Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Anomaly Detection", href: "/ml/anomaly" },
        ]}
      >
        <TLDRBox points={[
          "Anomalies are rare, unexpected observations that don't conform to normal data",
          "Statistical methods: flag points in low-probability regions (e.g., beyond 3 std devs)",
          "Isolation Forest: tree-based, anomalies have shorter path lengths - scales well",
          "One-Class SVM: learns boundary around normal class, flags points outside"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">16.1 Problem Framing and Types of Anomalies</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Search className="w-5 h-5 text-emerald-400" />
                Key Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                <span className="font-medium text-foreground">Anomalies (outliers)</span> are rare, unexpected observations that do not conform to the bulk of the data.
              </p>
              <p className="text-sm text-muted-foreground">
                Anomaly detection is often used when labels are scarce or unavailable, making it a primarily <span className="font-medium text-foreground">unsupervised or semi-supervised</span> task.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Types of Anomalies</h3>
          <div className="grid gap-3 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Point Anomalies</p>
                <p className="text-xs text-muted-foreground">Individual observations that are unusual given the overall distribution (e.g., extremely high transaction amount)</p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Contextual Anomalies</p>
                <p className="text-xs text-muted-foreground">Observations anomalous in a specific context (e.g., high temperature normal midday but anomalous at night)</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Collective Anomalies</p>
                <p className="text-xs text-muted-foreground">Groups of observations that together are anomalous (e.g., series of small but unusual API calls)</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">16.2 Statistical and Distance-Based Methods</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  16.2.1 Statistical Approaches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Assume data follow some distribution (e.g., Gaussian); points in <span className="font-medium text-foreground">low-probability regions</span> are flagged as anomalies.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">+</span> Simple to interpret and implement</li>
                  <li><span className="text-orange-400">-</span> Less effective with multimodal or non-Gaussian data</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  16.2.2 Distance and Density Methods
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">KNN anomaly scores:</span> Use average distance to k nearest neighbors
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Local Outlier Factor (LOF):</span> Compares local density to neighbors' density
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">+</span> Capture local structure</li>
                  <li><span className="text-orange-400">-</span> Sensitive to scaling and high dimensionality</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">16.3 Isolation Forest and One-Class SVM</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  16.3.1 Isolation Forest
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Builds an ensemble of random trees that randomly split features; <span className="font-medium text-foreground">anomalies have shorter average path lengths</span> (easier to isolate).
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">+</span> Works well on high-dimensional tabular data</li>
                  <li><span className="text-emerald-400">+</span> Scales to large datasets</li>
                  <li><span className="text-emerald-400">+</span> Does not require feature scaling</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="w-5 h-5 text-cyan-400" />
                  16.3.2 One-Class SVM
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Learns a <span className="font-medium text-foreground">boundary around the normal class</span>; points outside are treated as anomalies.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">+</span> Suitable when training data is mostly normal</li>
                  <li><span className="text-orange-400">-</span> Sensitive to kernel choice and feature scaling</li>
                  <li>Parameters: nu (expected fraction), gamma (RBF kernel)</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">16.4 Anomaly Detection vs Supervised Classification</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Anomaly Detection</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Supervised Classification</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Labels</td>
                  <td className="py-3 px-4 text-muted-foreground">Few or none for anomalies</td>
                  <td className="py-3 px-4 text-muted-foreground">Labeled examples for each class</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Goal</td>
                  <td className="py-3 px-4 text-muted-foreground">Model "normal" behavior, flag deviations</td>
                  <td className="py-3 px-4 text-muted-foreground">Learn boundaries between labeled classes</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Class Balance</td>
                  <td className="py-3 px-4 text-muted-foreground">Extremely skewed, anomalies rare</td>
                  <td className="py-3 px-4 text-muted-foreground">Variable; imbalance handled via Ch 4</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">When to Choose</td>
                  <td className="py-3 px-4 text-muted-foreground">Scarce labels, evolving anomalies</td>
                  <td className="py-3 px-4 text-muted-foreground">Sufficient labeled anomalies and normals</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
                Design Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                When reliable anomaly labels become available at scale, it can be beneficial to <span className="font-medium text-foreground">reframe as supervised classification</span> and apply imbalance techniques from Chapter 4.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">16.5 Preprocessing, Evaluation, and Thresholding</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-400" />
                  Preprocessing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Handle missing values carefully; extreme values might be genuine anomalies</li>
                  <li><span className="font-medium text-foreground">Scale features</span> for distance/kernel methods (KNN, LOF, One-Class SVM)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Evaluation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">With labels:</span> precision, recall, F1, ROC-AUC, PR-AUC</li>
                  <li><span className="font-medium text-foreground">Without labels:</span> manual inspection, domain expert review, stability checks</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-purple-400" />
                  Threshold Selection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Methods produce <span className="font-medium text-foreground">anomaly scores</span>; threshold converts to binary</li>
                  <li>Target a fraction (e.g., top 1% most anomalous) or validate against labeled sample</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">16.6 Practical Patterns and Use Cases</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Pattern 1: Tabular Anomaly Detection with Limited Labels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Apply <span className="font-medium text-foreground">Isolation Forest or One-Class SVM</span> after basic preprocessing. Use anomaly scores to rank instances for investigation; refine model using feedback from analysts.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Pattern 2: Local Density Anomalies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Use <span className="font-medium text-foreground">LOF or KNN-based methods</span> where local density structure is important (e.g., spatial data, local behavior clusters).
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  Pattern 3: Hybrid Supervised/Unsupervised
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Use an unsupervised anomaly detector to generate <span className="font-medium text-foreground">candidate anomalies</span>; once some are labeled, train a supervised classifier with imbalance handling.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Anomalies are rare observations that don't conform to normal data - point, contextual, or collective",
              "Statistical methods: flag points beyond threshold standard deviations (simple but assumes distribution)",
              "KNN/LOF: distance and density-based methods that capture local structure",
              "Isolation Forest: tree-based, anomalies have shorter paths - scales well, no scaling required",
              "One-Class SVM: learns boundary around normal class - needs scaling and careful parameter tuning",
              "When labels become available, consider reframing as supervised classification with imbalance handling",
              "Threshold selection: target a fraction (top 1%) or validate against labeled sample"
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
