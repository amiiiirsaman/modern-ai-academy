import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, Target, TrendingUp, Settings, ShoppingCart, GitBranch, Layers, BarChart3 } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLAssociation() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 17: Association Rule Learning"
        subtitle="Discover if-then relationships between items in transactional data."
        badge="Part III: Unsupervised Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Association Rules", href: "/ml/association" },
        ]}
      >
        <TLDRBox points={[
          "Finds patterns like 'customers who bought A and B also tend to buy C'",
          "Support: frequency of pattern; Confidence: reliability of rule; Lift: strength beyond chance",
          "Apriori: generates candidate itemsets iteratively using downward closure property",
          "FP-Growth: more efficient, uses compressed tree representation"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">17.1 Problem Framing and Key Concepts</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-400" />
                Key Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Typical setting: large collections of <span className="font-medium text-foreground">"baskets"</span> (transactions, sessions, visits), each containing a set of items or events.
              </p>
              <p className="text-sm text-muted-foreground">
                Goal is to find patterns like <span className="font-medium text-foreground">"customers who bought A and B also tend to buy C"</span> with measures that quantify how strong and reliable these patterns are.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Core Terminology</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Item</p>
                <p className="text-xs text-muted-foreground">Basic element (e.g., product, page, feature)</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Transaction</p>
                <p className="text-xs text-muted-foreground">Set of items observed together (e.g., order, session)</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Itemset</p>
                <p className="text-xs text-muted-foreground">Any subset of items (e.g., Bread, Milk)</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Association Rule</p>
                <p className="text-xs text-muted-foreground">An implication of the form X → Y, where X and Y are disjoint itemsets</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">17.2 Support, Confidence, and Lift</h2>
          
          <div className="grid gap-4 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Fraction (or count) of transactions that contain itemset X.
                </p>
                <p className="text-xs text-emerald-400">Intuition: how frequent the itemset or rule is</p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Confidence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  conf(X→Y) = support(X∪Y) / support(X)
                </p>
                <p className="text-xs text-purple-400">Intuition: among transactions containing X, how often they also contain Y</p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  Lift
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  lift(X→Y) = conf(X→Y) / support(Y)
                </p>
                <p className="text-xs text-cyan-400">Lift &gt; 1 suggests positive association beyond chance</p>
              </CardContent>
            </Card>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Measure</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">What It Captures</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Typical Use</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Support</td>
                  <td className="py-3 px-4 text-muted-foreground">Frequency of pattern</td>
                  <td className="py-3 px-4 text-muted-foreground">Filter rare, noisy rules</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Confidence</td>
                  <td className="py-3 px-4 text-muted-foreground">Reliability of rule</td>
                  <td className="py-3 px-4 text-muted-foreground">Rank rules for given antecedent</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Lift</td>
                  <td className="py-3 px-4 text-muted-foreground">Strength beyond chance</td>
                  <td className="py-3 px-4 text-muted-foreground">Identify truly informative associations</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">17.3 Frequent Itemset Mining: Apriori and FP-Growth</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-400" />
                  17.3.1 Apriori Algorithm
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Leverages the <span className="font-medium text-foreground">downward closure property</span>: if an itemset is frequent, all its subsets must also be frequent.
                </p>
                <p className="text-sm text-muted-foreground mb-2"><span className="font-medium text-foreground">Algorithm flow:</span></p>
                <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                  <li>Start with frequent 1-itemsets above minimum support</li>
                  <li>Generate candidate k-itemsets from frequent (k-1)-itemsets</li>
                  <li>Prune candidates whose subsets are not frequent</li>
                  <li>Repeat until no more frequent itemsets</li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <GitBranch className="w-5 h-5 text-emerald-400" />
                  17.3.2 FP-Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Builds a <span className="font-medium text-foreground">compressed representation (FP-tree)</span> of the dataset to mine frequent itemsets without generating huge numbers of candidates.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">+</span> More efficient than Apriori on many real-world datasets</li>
                  <li><span className="text-emerald-400">+</span> Works well when transactions share common prefixes</li>
                  <li>Still respects minimum support thresholds</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">17.4 Generating and Filtering Association Rules</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                From Frequent Itemsets to Rules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                For each frequent itemset Z, generate rules by splitting Z into antecedent X and consequent Y = Z \ X.
              </p>
              <p className="text-sm text-muted-foreground">
                Compute <span className="font-medium text-foreground">confidence and lift</span> for each candidate rule and keep those above user-defined thresholds.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Filtering Patterns</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Minimum support:</span> filters out very rare rules</li>
                  <li><span className="font-medium text-foreground">Minimum confidence:</span> ensures rules are reliable</li>
                  <li><span className="font-medium text-foreground">Minimum lift:</span> filters rules not much better than chance</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Practical Considerations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>High support and confidence do not guarantee causal or useful rules</li>
                  <li>Domain knowledge needed to judge actionability</li>
                  <li>Use closed/maximal itemsets to reduce redundancy</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">17.5 Use Cases and Design Patterns</h2>
          
          <div className="space-y-4 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-400" />
                  Market Basket Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Discover product combinations frequently bought together:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>Design promotions and cross-selling strategies</li>
                  <li>Optimize store layout or recommendation candidates</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Web and App Usage Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Analyze sequences or sets of pages, features, or actions that co-occur in sessions to improve UX, upsell flows, or detect unusual behaviors.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Risk and Operations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Identify combinations of events or configurations associated with failures, incidents, or compliance violations.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Situation</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Approach</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-muted-foreground">Classic transactions, moderate item count</td>
                  <td className="py-3 px-4 text-muted-foreground">Apriori or FP-Growth with support/conf thresholds</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-muted-foreground">Very large sparse data</td>
                  <td className="py-3 px-4 text-muted-foreground">FP-Growth or scalable implementations</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-muted-foreground">Need compact summary of patterns</td>
                  <td className="py-3 px-4 text-muted-foreground">Closed/maximal itemsets, lift-based filtering</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Association rules discover if-then relationships in transactional data (X → Y)",
              "Support: frequency of pattern; Confidence: reliability; Lift: strength beyond chance",
              "Lift > 1 suggests positive association; lift = 1 means independent",
              "Apriori: iterative candidate generation using downward closure property",
              "FP-Growth: more efficient, uses compressed FP-tree representation",
              "Filter rules by minimum support, confidence, and lift thresholds",
              "High support/confidence doesn't guarantee useful rules - domain knowledge required"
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
