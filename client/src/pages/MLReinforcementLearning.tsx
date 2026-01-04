import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Target, Layers, Shuffle, TrendingUp, Gamepad2, Settings, Zap } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLReinforcementLearning() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 22: Introduction to Reinforcement Learning"
        subtitle="How an agent learns to act in an environment to maximize cumulative reward over time."
        badge="Part V: Reinforcement Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Intro to RL", href: "/ml/reinforcement-learning" },
        ]}
      >
        <TLDRBox points={[
          "Agent interacts with environment, receives rewards, learns optimal policy",
          "MDP: (S, A, P, R, γ) - states, actions, transitions, rewards, discount",
          "Value functions: V(s) for states, Q(s,a) for state-action pairs",
          "Methods: value-based (Q-learning), policy-based (REINFORCE), actor-critic"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">22.1 Core RL Concepts</h2>
          
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Agent</p>
                <p className="text-xs text-muted-foreground">The decision-maker that learns a policy for choosing actions</p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Environment</p>
                <p className="text-xs text-muted-foreground">Everything the agent interacts with, providing observations and rewards</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">State</p>
                <p className="text-xs text-muted-foreground">Representation of the environment's situation at a given time</p>
              </CardContent>
            </Card>
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Action</p>
                <p className="text-xs text-muted-foreground">Choice made by the agent in each state</p>
              </CardContent>
            </Card>
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Reward</p>
                <p className="text-xs text-muted-foreground">Scalar feedback signal indicating immediate desirability of action/state</p>
              </CardContent>
            </Card>
            <Card className="border-pink-500/30 bg-pink-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Goal</p>
                <p className="text-xs text-muted-foreground">Learn a policy that maximizes expected return (discounted sum of future rewards)</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">22.2 Markov Decision Processes (MDPs)</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-400" />
                MDP Formulation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                An MDP is defined by <span className="font-mono text-foreground">(S, A, P, R, γ)</span>:
              </p>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-mono text-blue-400">S</span>
                  <span className="text-muted-foreground"> - state space</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-mono text-purple-400">A</span>
                  <span className="text-muted-foreground"> - action space</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-mono text-cyan-400">P(s'|s,a)</span>
                  <span className="text-muted-foreground"> - transition dynamics</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-mono text-emerald-400">R(s,a,s')</span>
                  <span className="text-muted-foreground"> - reward function</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-mono text-orange-400">γ ∈ [0,1)</span>
                  <span className="text-muted-foreground"> - discount factor</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Markov Property</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                The next state and reward depend <span className="font-medium text-foreground">only on the current state and action</span>, not the full history, when the state is fully observable.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">22.3 Value Functions and Policies</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" />
                  Policy π(a|s)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Specifies how the agent behaves:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">Deterministic:</span> single action per state</li>
                  <li><span className="text-blue-400">Stochastic:</span> distribution over actions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  Value Functions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-mono text-foreground">V^π(s)</span>
                    <span className="text-muted-foreground"> - expected return from state s following π</span>
                  </div>
                  <div>
                    <span className="font-mono text-foreground">Q^π(s,a)</span>
                    <span className="text-muted-foreground"> - expected return from s, taking a, then following π</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Bellman Equations (Conceptual)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Value functions satisfy <span className="font-medium text-foreground">recursive relationships</span>: current value equals immediate reward plus discounted expected value of the next state, under the policy and environment dynamics.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">22.4 Exploration vs Exploitation</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">The Trade-off</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><span className="font-medium text-foreground">Exploitation:</span> choose actions believed to give highest reward based on current knowledge</p>
                  <p><span className="font-medium text-foreground">Exploration:</span> try actions that might yield better long-term rewards but are less certain</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-emerald-400" />
                  Common Strategies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><span className="font-mono text-foreground">ε-greedy:</span> with prob 1-ε choose best, with prob ε pick random</p>
                  <p><span className="font-mono text-foreground">Decaying ε:</span> start high exploration, gradually reduce as learning progresses</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">22.5 Taxonomy of RL Methods</h2>
          
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Method</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Approach</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Value-based</td>
                  <td className="py-3 px-4 text-muted-foreground">Learn value functions, act greedily w.r.t. them</td>
                  <td className="py-3 px-4 text-muted-foreground">Q-learning, DQN</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Policy-based</td>
                  <td className="py-3 px-4 text-muted-foreground">Parameterize policy directly, optimize via gradients</td>
                  <td className="py-3 px-4 text-muted-foreground">REINFORCE, Policy Gradient</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Actor-Critic</td>
                  <td className="py-3 px-4 text-muted-foreground">Actor (policy) + Critic (value) to guide updates</td>
                  <td className="py-3 px-4 text-muted-foreground">A2C, A3C, PPO</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">22.6 Typical RL Applications and Patterns</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Gamepad2 className="w-5 h-5 text-purple-400" />
                  Applications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Game playing:</span> board games, video games</li>
                  <li><span className="font-medium text-foreground">Robotics:</span> navigation, manipulation, control</li>
                  <li><span className="font-medium text-foreground">Operations:</span> dynamic pricing, inventory, traffic control</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-cyan-400" />
                  Design Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Start in simulation</span> when possible - real-world exploration can be unsafe/expensive</li>
                  <li><span className="font-medium text-foreground">Carefully design rewards</span> to reflect desired long-term behavior, avoid unintended incentives</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "RL: agent learns policy to maximize cumulative reward through interaction",
              "MDP: (S, A, P, R, γ) - states, actions, transitions, rewards, discount factor",
              "Policy π(a|s): deterministic or stochastic mapping from states to actions",
              "Value functions: V(s) for state values, Q(s,a) for state-action values",
              "Bellman equations: recursive relationship for computing value functions",
              "Exploration vs exploitation: balance trying new actions vs using known good ones",
              "Methods: value-based (Q-learning), policy-based (REINFORCE), actor-critic"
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
