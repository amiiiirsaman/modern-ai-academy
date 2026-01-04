import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Target, Layers, TrendingUp, Shield, Zap, Settings, Scale } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLPolicyBased() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 24: Policy-Based Methods"
        subtitle="Learn a policy directly and optimize it to maximize expected return."
        badge="Part V: Reinforcement Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Policy-Based Methods", href: "/ml/policy-based" },
        ]}
      >
        <TLDRBox points={[
          "Policy π_θ(a|s): parameterized mapping from states to action probabilities",
          "REINFORCE: gradient ascent using ∇log π_θ(a|s) × return",
          "Actor-Critic: actor (policy) + critic (value function) for lower variance",
          "PPO: clipped surrogate objective for stable, practical policy updates"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">24.1 Direct Policy Optimization</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Key Ideas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                The policy <span className="font-mono text-foreground">π_θ(a|s)</span> is parameterized (often by a neural network) and outputs a probability distribution over actions for each state.
              </p>
              <p className="text-sm text-muted-foreground">
                The objective is to adjust θ to maximize the expected return <span className="font-mono text-foreground">J(θ)</span>, often via gradient-based optimization.
              </p>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Why Optimize Policy Directly?</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Handles <span className="font-medium text-foreground">continuous or large action spaces</span> naturally by outputting continuous actions or distribution parameters</li>
                <li>Can learn <span className="font-medium text-foreground">stochastic policies</span> important in partially observable or multi-agent settings</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">24.2 REINFORCE and the Policy Gradient Theorem</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                Policy Gradient Idea
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                The <span className="font-medium text-foreground">policy gradient theorem</span> provides an expression for ∇_θ J(θ) in terms of expectations of the log-probability of actions times returns or advantages, enabling gradient ascent on policy parameters.
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">REINFORCE Algorithm</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                <li>Sample trajectories by following the current policy</li>
                <li>For each action, compute update proportional to <span className="font-mono text-foreground">∇_θ log π_θ(a_t|s_t)</span> times the return</li>
                <li>Perform gradient ascent on θ to increase likelihood of high-return actions</li>
              </ol>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Properties</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">+</span> Model-free and conceptually simple</li>
                  <li><span className="text-orange-400">-</span> High variance in gradient estimates</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Challenge</p>
                <p className="text-xs text-muted-foreground">High variance motivates variance-reduction techniques like baselines and critics</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">24.3 Baselines, Advantages, and Variance Reduction</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-5 h-5 text-blue-400" />
                  Baselines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Subtracting a baseline <span className="font-mono text-foreground">b(s_t)</span> from the return doesn't change expected gradient but <span className="font-medium text-foreground">reduces variance significantly</span>.
                </p>
                <p className="text-xs text-muted-foreground">
                  Common choice: estimate of state value V^π(s_t), often learned with a separate network.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-400" />
                  Advantage Functions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-mono text-foreground mb-2">
                  A^π(s,a) = Q^π(s,a) - V^π(s)
                </p>
                <p className="text-xs text-muted-foreground">
                  Measures how much <span className="font-medium text-foreground">better an action is than average</span>. Focuses updates on outperforming actions.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">24.4 Actor-Critic Methods</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                Structure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="p-3 rounded bg-background/50">
                  <p className="text-sm font-medium text-foreground mb-1">Actor</p>
                  <p className="text-xs text-muted-foreground">Parameterized policy π_θ(a|s) that selects actions</p>
                </div>
                <div className="p-3 rounded bg-background/50">
                  <p className="text-sm font-medium text-foreground mb-1">Critic</p>
                  <p className="text-xs text-muted-foreground">Parameterized value function V_w(s) that evaluates states</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Update Pattern</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Critic:</span> learns value/advantage via TD-style updates</li>
                  <li><span className="font-medium text-foreground">Actor:</span> updates policy using advantage-weighted gradients</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Combines strengths of both: <span className="font-medium text-foreground">lower-variance gradients</span> than pure REINFORCE and <span className="font-medium text-foreground">direct handling of continuous/stochastic policies</span>.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">24.5 Trust Regions and Proximal Policy Optimization</h2>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-400" />
                Stability Concern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Large updates to policy parameters can <span className="font-medium text-foreground">drastically change behavior</span>, destabilizing learning and hurting performance.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">TRPO</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Trust Region Policy Optimization</span> constrains each update so the new policy doesn't diverge too far (e.g., in KL divergence) from the old policy.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">PPO</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Proximal Policy Optimization</span> uses a clipped surrogate objective to limit policy ratio changes, providing a more practical, stable implementation.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Practical Outcome</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                These methods provide <span className="font-medium text-foreground">more stable learning</span> in complex environments, especially when combined with actor-critic structures and mini-batch updates.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">24.6 When to Use Policy-Based Methods</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Strengths</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">Limitations</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-muted-foreground">Natural for continuous action spaces (torques, steering)</td>
                  <td className="py-3 px-4 text-muted-foreground">Gradient estimates are noisy</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-muted-foreground">High-dimensional control</td>
                  <td className="py-3 px-4 text-muted-foreground">Careful tuning of learning rates, baselines needed</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-muted-foreground">Stochastic strategies for partial observability</td>
                  <td className="py-3 px-4 text-muted-foreground">Often more sample-hungry than value-based in simple discrete envs</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-cyan-400" />
                Design Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Use <span className="font-medium text-foreground">actor-critic with PPO-style objectives</span> as default for modern continuous-control tasks</li>
                <li>Employ baselines/critics, advantage estimation, and <span className="font-medium text-foreground">entropy regularization</span> to stabilize training and encourage exploration</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Policy-based: learn π_θ(a|s) directly, optimize to maximize expected return J(θ)",
              "REINFORCE: gradient ascent using ∇log π_θ(a|s) × return (high variance)",
              "Baselines: subtract b(s) from return to reduce variance without changing expected gradient",
              "Advantage A(s,a) = Q(s,a) - V(s): focuses on actions better than average",
              "Actor-Critic: actor (policy) + critic (value) for lower-variance gradients",
              "TRPO/PPO: constrain policy updates for stability (KL divergence or clipping)",
              "Use PPO + actor-critic as default for modern continuous-control tasks"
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
