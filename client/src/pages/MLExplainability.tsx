import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Eye, BarChart3, TrendingUp, Layers, Lock, Settings } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLExplainability() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 33: Explainable and Interpretable ML"
        subtitle="Make model behavior understandable to humans at global and local levels."
        badge="Deployment and Practices"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Explainability", href: "/ml/explainability" },
        ]}
      >
        <TLDRBox points={[
          "Global explanations: overall feature importance and model behavior",
          "Local explanations: why this specific prediction for this instance",
          "SHAP: Shapley values for consistent attributions; LIME: local surrogate models",
          "Monotonic constraints: enforce domain-aligned prediction directions"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">33.0 Explain Like I'm 5 (ELI-5)</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-400" />
                The Mystery Box
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Imagine a model as a mystery box that decides things—like who gets a loan or which movie to show you.
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-medium text-foreground">Explainability</span> is about opening that box enough to say, in simple language, "These were the main reasons for this decision."
              </p>
              <p className="text-sm text-muted-foreground">
                Sometimes we want to know what it <span className="font-medium text-foreground">usually cares about</span> (global), and sometimes why it made <span className="font-medium text-foreground">this specific decision</span> (local).
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">33.1 Global vs Local Explanations</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Global Explanations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Describe how a model behaves <span className="font-medium text-foreground">on average</span>: which features matter most overall, how predictions change across feature ranges.
                </p>
                <p className="text-xs text-muted-foreground">
                  Examples: global feature importance rankings, global surrogate models.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Local Explanations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Explain a <span className="font-medium text-foreground">single prediction</span> by showing which features pushed the output up or down for that specific instance.
                </p>
                <p className="text-xs text-muted-foreground">
                  Examples: per-instance SHAP/LIME, local decision paths in trees.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">33.2 Feature Importance</h2>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                Model-Based Importance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Impurity/gain-based:</span> measures how much each feature reduces loss across splits (tree-based)</li>
                <li><span className="font-medium text-foreground">Permutation importance:</span> performance drop when feature values are randomly shuffled</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Caveats</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Importance scores can be biased toward high-cardinality or correlated features; use <span className="font-medium text-foreground">permutation-based methods</span> for a more faithful picture.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">33.3 Partial Dependence and ICE Plots</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Partial Dependence Plots (PDP)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Show the <span className="font-medium text-foreground">average effect</span> of one (or two) features on predictions, marginalizing over other features. "On average, how does predicted risk change as age increases?"
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">ICE Plots</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Show effect <span className="font-medium text-foreground">per instance</span>, plotting one curve per sample, revealing heterogeneity and interactions that PDPs may hide.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Usage Pattern</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Start with PDP to see global patterns, then add ICE curves to detect subgroups and non-uniform effects.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">33.4 SHAP and LIME</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">LIME</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Local Interpretable Model-agnostic Explanations</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Approximates the model locally with a simple interpretable model (e.g., linear) fitted on perturbed samples. Produces local feature weights.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  SHAP
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">SHapley Additive exPlanations</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Based on Shapley values from game theory. Provides both local attributions and global summaries from the same framework.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-cyan-400">LIME</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">SHAP</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Principle</td>
                  <td className="py-3 px-4 text-muted-foreground">Local surrogate model</td>
                  <td className="py-3 px-4 text-muted-foreground">Shapley value theory</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Output</td>
                  <td className="py-3 px-4 text-muted-foreground">Local feature weights</td>
                  <td className="py-3 px-4 text-muted-foreground">Consistent feature attributions</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Scope</td>
                  <td className="py-3 px-4 text-muted-foreground">Primarily local</td>
                  <td className="py-3 px-4 text-muted-foreground">Local and aggregated global</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">33.5 Monotonic and Constrained Models</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-400" />
                Monotonicity Constraints
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Enforce that predictions move only in a specified direction as certain features increase (e.g., <span className="font-medium text-foreground">predicted default risk should not decrease as prior defaults increase</span>).
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Interpretable Model Families</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">GAMs:</span> sum of smooth feature effects with clear "feature vs outcome" curves</li>
                  <li><span className="font-medium text-foreground">Rule-based/shallow trees:</span> explicit decision logic, transparent</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Design Pattern</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  In high-risk domains, start with inherently interpretable models, then augment with post-hoc explanations (PDP/ICE, SHAP/LIME) if more complex models are needed.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">33.6 Practical Patterns for Explainability</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Model Selection and Documentation</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Choose simplest model that meets performance requirements</li>
                  <li>Document intended use, limitations, key features, explanation methods</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Combining Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Global importance + PDP/ICE for overall behavior</li>
                  <li>SHAP/LIME for case-by-case explanations</li>
                  <li>Cross-check with domain experts</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-400" />
                Integration into Products
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Surface explanations in UI at right level of detail (top 3-5 contributing factors)</li>
                <li>Provide deeper drill-downs for expert users</li>
                <li>Log and monitor explanation outputs for audits</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Global explanations: overall feature importance and model behavior",
              "Local explanations: why this specific prediction for this instance",
              "Permutation importance: shuffle feature values, measure performance drop",
              "PDP: average effect; ICE: per-instance curves reveal heterogeneity",
              "LIME: local surrogate models; SHAP: Shapley values for consistent attributions",
              "Monotonic constraints enforce domain-aligned prediction directions",
              "Start with interpretable models in high-risk domains, augment with post-hoc explanations"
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
