import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, FileText, Layers, Target, Settings, Shuffle, BarChart3 } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLRecommenders() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 27: Recommendation Systems"
        subtitle="Suggest items to users by learning preferences from historical interactions and item information."
        badge="Specialized Topics"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Recommenders", href: "/ml/recommenders" },
        ]}
      >
        <TLDRBox points={[
          "Content-based: recommend items similar to what user liked (item features)",
          "Collaborative filtering: user-based or item-based similarity from interactions",
          "Matrix factorization: R ≈ UV^T, latent vectors for users and items",
          "Metrics: Precision@K, Recall@K, MAP, NDCG for ranking evaluation"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">27.1 Problem Setup and Types of Recommenders</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-400" />
                Core Setup
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Data is typically a <span className="font-medium text-foreground">user-item interaction matrix</span> (ratings, clicks, views, purchases), often very sparse, plus optional item and user metadata.
              </p>
              <div className="grid gap-2 md:grid-cols-2 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Rating prediction:</span>
                  <span className="text-muted-foreground"> estimate numeric preference (1-5 stars)</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Top-N recommendation:</span>
                  <span className="text-muted-foreground"> produce ranked list per user</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">High-Level Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4 text-sm">
                <div className="p-2 rounded bg-background/50 text-center">
                  <span className="font-medium text-foreground">Content-based</span>
                </div>
                <div className="p-2 rounded bg-background/50 text-center">
                  <span className="font-medium text-foreground">Collaborative filtering</span>
                </div>
                <div className="p-2 rounded bg-background/50 text-center">
                  <span className="font-medium text-foreground">Matrix factorization</span>
                </div>
                <div className="p-2 rounded bg-background/50 text-center">
                  <span className="font-medium text-foreground">Hybrid systems</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">27.2 Content-Based Recommendation</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                Key Idea
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Recommend items <span className="font-medium text-foreground">similar to those a user liked</span> in the past, based on item features (content), not on the behavior of other users.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Item Features</p>
                <p className="text-xs text-muted-foreground">TF-IDF, embeddings, categories, tags, structured attributes</p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">User Profile</p>
                <p className="text-xs text-muted-foreground">Aggregate of features from items user interacted with</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Scoring</p>
                <p className="text-xs text-muted-foreground">Similarity between profile and candidates (cosine, dot product)</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Strengths</p>
                <p className="text-xs text-muted-foreground">Works well for new items (cold-start) because it only needs item features</p>
              </CardContent>
            </Card>
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Limitations</p>
                <p className="text-xs text-muted-foreground">Limited ability to discover serendipitous items beyond user's explicit profile</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">27.3 Collaborative Filtering</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  User-Based CF
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Find users with <span className="font-medium text-foreground">similar interaction patterns</span> and recommend items that similar users liked but the target user has not seen.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-purple-400" />
                  Item-Based CF
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Compute <span className="font-medium text-foreground">item-item similarity</span> from co-occurrence or co-rating patterns; recommend items similar to those the user interacted with.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Strengths</p>
                <p className="text-xs text-muted-foreground">Captures collective wisdom and complex tastes not easily expressed in item metadata</p>
              </CardContent>
            </Card>
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Challenges</p>
                <p className="text-xs text-muted-foreground">Cold-start (new users/items) and sparsity issues when interactions are limited</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">27.4 Matrix Factorization and Latent Factors</h2>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                Core Idea
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Approximate the user-item interaction matrix R as a product of low-rank matrices:
              </p>
              <p className="text-lg font-mono text-center p-2 rounded bg-background/50 mb-2">
                R ≈ UV<sup>T</sup>
              </p>
              <p className="text-xs text-muted-foreground">
                U and V are low-dimensional latent vectors for users and items.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Latent Factors</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Each user: vector capturing hidden preferences</li>
                  <li>Each item: vector capturing hidden attributes</li>
                  <li>Predicted rating: <span className="font-mono text-foreground">r_ui = u_u^T v_i</span> (with biases)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Extensions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>User and item bias terms for global effects</li>
                  <li>Side information (features) in factorization</li>
                  <li>Neural/autoencoder variants for implicit feedback</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">27.5 Ranking Metrics and Evaluation</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Pointwise Error Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  For rating prediction: <span className="font-medium text-foreground">RMSE, MAE</span> measure how close predicted ratings are to true ratings.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Ranking-Oriented Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-1 text-sm">
                  <div><span className="font-medium text-foreground">Precision@K:</span> <span className="text-muted-foreground">fraction of top K that are relevant</span></div>
                  <div><span className="font-medium text-foreground">Recall@K:</span> <span className="text-muted-foreground">fraction of relevant in top K</span></div>
                  <div><span className="font-medium text-foreground">MAP:</span> <span className="text-muted-foreground">mean average precision</span></div>
                  <div><span className="font-medium text-foreground">NDCG:</span> <span className="text-muted-foreground">rewards higher placement</span></div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Offline vs Online Evaluation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-2 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Offline:</span>
                  <span className="text-muted-foreground"> train/validation splits, ranking metrics</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Online:</span>
                  <span className="text-muted-foreground"> A/B testing, business KPIs (CTR, conversion)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">27.6 Practical Patterns and Hybrid Systems</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-400" />
                  Cold-Start and Sparsity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">New users:</span> popularity priors, onboarding, content-based until enough interactions</li>
                  <li><span className="font-medium text-foreground">New items:</span> rely on item metadata and content similarity until collaborative signals emerge</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Hybrid Recommenders</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Content features as inputs to matrix factorization or deep models</li>
                  <li>Blend scores from multiple recommenders (weighted ensembles, stacking)</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                Production Architecture
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300">Candidate generation</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300">Ranking model</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Fast retrieval of dozens-hundreds of likely items, then complex model to score with rich features.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Content-based: recommend based on item features, good for new item cold-start",
              "Collaborative filtering: user-based or item-based similarity from interactions",
              "Matrix factorization: R ≈ UV^T, latent vectors capture hidden preferences",
              "Cold-start: use popularity priors, content-based until interactions accumulate",
              "Ranking metrics: Precision@K, Recall@K, MAP, NDCG for evaluation",
              "Hybrid systems: combine content and collaborative signals",
              "Production: candidate generation (fast) + ranking (complex) architecture"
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
