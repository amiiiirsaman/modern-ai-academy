import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Gamepad2, Bot, TrendingUp, Building2, Heart, Factory, Shield, Settings } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLRLApplications() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 25: RL Applications"
        subtitle="Where agents sequentially decide actions to maximize long-term reward under uncertainty."
        badge="Part V: Reinforcement Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "RL Applications", href: "/ml/rl-applications" },
        ]}
      >
        <TLDRBox points={[
          "Games: ideal testbeds with clear rewards, simulated episodes, discrete/continuous actions",
          "Robotics: sim-to-real transfer, PPO for continuous control (locomotion, manipulation)",
          "Operations: inventory, traffic, ads, recommendations for long-term engagement",
          "Finance/Healthcare/Industry: portfolio optimization, treatment policies, process control"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">25.1 Games and Simulation Environments</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-purple-400" />
                Key Ideas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Games provide <span className="font-medium text-foreground">well-defined environments</span> with clear rules, reward signals (win/lose/score), and the ability to simulate many episodes, making them ideal RL testbeds.
              </p>
              <p className="text-sm text-muted-foreground">
                RL agents have been used in board games, arcade games, and 3D simulators to learn strategies that can <span className="font-medium text-foreground">exceed human performance</span> by optimizing long-horizon return from raw state inputs.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Patterns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-2 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Discrete actions:</span>
                  <span className="text-muted-foreground"> Value-based (Deep Q-style)</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Complex/continuous:</span>
                  <span className="text-muted-foreground"> Policy-gradient, actor-critic</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">25.2 Robotics and Control</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Bot className="w-5 h-5 text-emerald-400" />
                Use Cases
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Locomotion:</span> walking, running, balancing</li>
                <li><span className="font-medium text-foreground">Manipulation:</span> grasping, stacking</li>
                <li><span className="font-medium text-foreground">Navigation:</span> path planning, obstacle avoidance</li>
              </ul>
              <p className="text-xs text-muted-foreground mt-2">
                RL optimizes control policies that map sensory inputs to continuous actions (torques, velocities, joint commands).
              </p>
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
                <li><span className="font-medium text-foreground">Sim-to-real:</span> Train in simulation first, then transfer with domain randomization</li>
                <li><span className="font-medium text-foreground">PPO-style methods:</span> For high-dimensional, continuous action spaces</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">25.3 Operations, Resource Management, and Recommendation</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-400" />
                  Operations and Resource Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Inventory control</li>
                  <li>Traffic signal timing</li>
                  <li>Ad bidding</li>
                  <li>Data-center scheduling</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Reward captures efficiency, cost, or service-level metrics.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Recommendation and Personalization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  In interactive systems (content feeds, recommendations), RL treats each interaction as a step in a <span className="font-medium text-foreground">long-term engagement process</span>, optimizing for retention or satisfaction rather than single-step clicks.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">25.4 RL in Finance, Healthcare, and Industry</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  Finance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Portfolio rebalancing</li>
                  <li>Order execution</li>
                  <li>Trading strategies</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Optimize long-term risk-return profiles
                </p>
              </CardContent>
            </Card>

            <Card className="border-pink-500/30 bg-pink-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-400" />
                  Healthcare
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Sequential treatment policies</li>
                  <li>Adaptive dosing</li>
                  <li>Personalized care paths</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Rewards reflect clinical outcomes and trade-offs
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Factory className="w-5 h-5 text-orange-400" />
                  Industrial Control
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Process control</li>
                  <li>Energy management</li>
                  <li>Manufacturing optimization</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Maintain quality and efficiency under varying conditions
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">25.5 Practical Considerations and Design Patterns</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="w-5 h-5 text-orange-400" />
                  Reward Design and Constraints
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Success depends on <span className="font-medium text-foreground">carefully designed reward signals</span> and safety constraints to avoid unintended behaviors.
                </p>
                <p className="text-xs text-muted-foreground">
                  In safety-critical domains, combine RL with rule-based guards, human oversight, or offline evaluation before deployment.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Offline and Batch RL</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  When online exploration is risky or expensive, RL can be trained from <span className="font-medium text-foreground">logged interaction data</span> (offline RL), emphasizing conservative policies that respect uncertainty in unexplored regions.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-400" />
                Integration Pattern
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300">Simulators / Offline data</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300">Robust evaluation / A/B testing</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300">Conservative deployment + monitoring</span>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Games: ideal testbeds with clear rules, rewards, and unlimited simulation",
              "Robotics: sim-to-real transfer, PPO-style methods for continuous control",
              "Operations: inventory, traffic, ads, scheduling - reward = efficiency/cost metrics",
              "Recommendations: long-term engagement optimization, not just single-click rewards",
              "Finance: portfolio rebalancing, trading strategies optimizing risk-return",
              "Healthcare: sequential treatment, adaptive dosing with clinical outcome rewards",
              "Safety: careful reward design, rule-based guards, offline RL for risky domains"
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
