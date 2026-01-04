import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Target, Layers, RefreshCw, TrendingUp, Database, Zap, Settings } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLValueBased() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 23: Value-Based Methods"
        subtitle="Learn value functions and derive policies by acting greedily with respect to value estimates."
        badge="Part V: Reinforcement Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Value-Based Methods", href: "/ml/value-based" },
        ]}
      >
        <TLDRBox points={[
          "V(s): expected return from state s; Q(s,a): expected return from state s taking action a",
          "Bellman optimality: optimal values satisfy recursive max relationships",
          "Q-Learning: off-policy TD method, updates toward reward + γ·max Q(s',a')",
          "DQN: neural network Q-function + experience replay + target networks"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">23.1 State and Action Value Functions</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  State Value V^π(s)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The <span className="font-medium text-foreground">expected return</span> when starting in state s and following policy π.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Action Value Q^π(s,a)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The <span className="font-medium text-foreground">expected return</span> starting in state s, taking action a, then following π.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Control via Values</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                In value-based control, the policy is derived by choosing the action with the <span className="font-medium text-foreground">highest estimated Q(s,a)</span> in each state (greedy policy, possibly with exploration noise).
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">23.2 Bellman Optimality and Optimal Values</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Optimal Value Functions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><span className="font-mono text-foreground">V*(s)</span> - maximum achievable expected return from state s over all policies</p>
                  <p><span className="font-mono text-foreground">Q*(s,a)</span> - maximum expected return from s, taking a, behaving optimally thereafter</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Bellman Optimality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Optimal values satisfy <span className="font-medium text-foreground">recursive relationships</span>: each value equals the best immediate reward plus discounted expected value under optimal behavior.
                </p>
                <p className="text-xs text-muted-foreground">
                  Once Q*(s,a) is known, optimal policy = argmax_a Q*(s,a)
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">23.3 Dynamic Programming Methods</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-blue-400" />
                  Policy Evaluation and Improvement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Given a <span className="font-medium text-foreground">known model</span> (transitions, rewards), DP iteratively evaluates a policy then improves it by greedily updating actions w.r.t. current values.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  Value Iteration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Repeatedly apply Bellman optimality update to approximate V* or Q* until convergence, then derive greedy policy from resulting values.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Limitations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Requires <span className="font-medium text-foreground">full model of environment dynamics</span> and is computationally expensive for large state spaces, motivating model-free and sampled updates.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">23.4 Temporal-Difference Learning and Q-Learning</h2>
          
          <div className="space-y-4">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-400" />
                  Temporal-Difference (TD) Idea
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  TD methods update value estimates from experience by <span className="font-medium text-foreground">bootstrapping</span>: use current value estimates to update themselves based on single-step transitions, without needing complete episodes or a known model.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">TD Prediction</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  For state values, <span className="font-medium text-foreground">TD(0)</span> updates V(s) using observed reward plus discounted value of the next state, blending Monte Carlo and DP ideas.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Q-Learning (Off-Policy Control)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Estimates <span className="font-mono text-foreground">Q*(s,a)</span> directly by updating action values toward:
                </p>
                <p className="text-sm font-mono text-center p-2 rounded bg-background/50 mb-2">
                  reward + γ · max_a' Q(s', a')
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="text-purple-400">Off-policy:</span> learning rule assumes greedy behavior (via max), even if agent explores with ε-greedy during learning.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">23.5 Deep Q-Networks (DQN) and Stability Techniques</h2>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                From Tables to Function Approximation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                In large or continuous state spaces, Q-values are approximated with <span className="font-medium text-foreground">neural networks</span>, giving rise to Deep Q-Networks (DQN).
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-400" />
                  Experience Replay
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Store transitions in a <span className="font-medium text-foreground">buffer</span> and sample mini-batches for updates to break correlations between consecutive samples and improve data efficiency.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-orange-400" />
                  Target Networks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Maintain a separate, <span className="font-medium text-foreground">slowly updated network</span> to compute target values, reducing oscillations and divergence.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">DQN Extensions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 text-sm">
                <span className="px-2 py-1 rounded bg-background/50 text-foreground">Double DQN</span>
                <span className="px-2 py-1 rounded bg-background/50 text-foreground">Dueling Networks</span>
                <span className="px-2 py-1 rounded bg-background/50 text-foreground">Prioritized Replay</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Refine value estimation and sampling to reduce overestimation and focus learning on informative transitions.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">23.6 Exploration, Evaluation, and Design Patterns</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Exploration Strategies</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-mono text-foreground">ε-greedy:</span> act greedily most of the time, occasionally random</li>
                  <li><span className="font-medium text-foreground">Exploration bonuses:</span> adjust incentives for less-known states</li>
                  <li><span className="font-medium text-foreground">Optimistic initialization:</span> set high initial Q-values</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-emerald-400" />
                  Evaluation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Monitor <span className="font-medium text-foreground">learning curves</span> of average return or episode length</li>
                  <li>Evaluate learned policies <span className="font-medium text-foreground">without exploration noise</span> (purely greedy) for true performance</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Practical Patterns</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Use <span className="font-medium text-foreground">tabular Q-Learning</span> in small, discrete environments as a starting point</li>
                <li>Transition to <span className="font-medium text-foreground">DQN-style methods</span> with replay and target networks in high-dimensional settings (visual inputs, complex state spaces)</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "V(s): expected return from state s; Q(s,a): expected return from s taking action a",
              "Bellman optimality: optimal values satisfy recursive max relationships",
              "Dynamic programming: policy evaluation + improvement with known model",
              "TD learning: bootstrap updates from single-step transitions, no model needed",
              "Q-Learning: off-policy TD, updates toward reward + γ·max Q(s',a')",
              "DQN: neural network Q-function for large/continuous state spaces",
              "Stability: experience replay breaks correlations, target networks reduce oscillations"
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
