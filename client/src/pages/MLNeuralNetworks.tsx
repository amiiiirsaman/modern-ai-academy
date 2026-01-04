import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, CheckCircle, Target, TrendingUp, Settings, Layers, Zap, BarChart3, RefreshCw, Shield } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLNeuralNetworks() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 18: Neural Networks Fundamentals"
        subtitle="Learn complex mappings by stacking neurons into layers with non-linear activations."
        badge="Part IV: Deep Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Neural Networks", href: "/ml/neural-networks" },
        ]}
      >
        <TLDRBox points={[
          "Neurons compute weighted sum + bias, then apply activation function",
          "MLP: input → hidden layers → output; depth and width control capacity",
          "Forward pass: z = Wx + b, then a = activation(z) per layer",
          "Backpropagation: chain rule to compute gradients, then update weights"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">18.1 From Perceptron to Deep Networks</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  Perceptron
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Computes a <span className="font-medium text-foreground">weighted sum of inputs plus a bias</span>, then applies an activation (originally a step function) to produce a binary output.
                </p>
                <p className="text-xs text-muted-foreground">
                  Single-layer perceptrons can only represent <span className="text-orange-400">linearly separable</span> problems.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-emerald-400" />
                  Multi-Layer Perceptron (MLP)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Structure: <span className="font-medium text-foreground">input → hidden layers → output</span>, with each neuron connected to all neurons in the next layer (fully connected).
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="text-emerald-400">Depth</span> (layers) and <span className="text-emerald-400">width</span> (neurons) control model capacity and bias-variance tradeoff.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">18.2 Architecture and Forward Propagation</h2>
          
          <div className="grid gap-3 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Weights</p>
                <p className="text-xs text-muted-foreground">Parameters on connections between neurons, learned from data</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Biases</p>
                <p className="text-xs text-muted-foreground">Per-neuron offsets added to weighted sums</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Activation Functions</p>
                <p className="text-xs text-muted-foreground">Introduce non-linearity for complex relationships</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Forward Pass
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                For each layer: compute <span className="font-mono text-foreground">z = Wx + b</span>, then apply activation <span className="font-mono text-foreground">a = φ(z)</span>; output of one layer is input to the next.
              </p>
              <div className="grid gap-2 md:grid-cols-3 text-xs">
                <div className="p-2 rounded bg-background/50">
                  <span className="text-blue-400">Regression:</span> linear output
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="text-purple-400">Binary classification:</span> sigmoid output
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="text-cyan-400">Multi-class:</span> softmax output
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">18.3 Activation Functions</h2>
          
          <div className="grid gap-4 md:grid-cols-3 mb-4">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">ReLU</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-mono text-foreground mb-2">max(0, z)</p>
                <p className="text-xs text-muted-foreground">Simple, mitigates vanishing gradients, widely used in hidden layers</p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Sigmoid</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-mono text-foreground mb-2">1 / (1 + e^-z)</p>
                <p className="text-xs text-muted-foreground">Squashes to (0,1), common in output layers for binary classification</p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Tanh</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-mono text-foreground mb-2">(e^z - e^-z) / (e^z + e^-z)</p>
                <p className="text-xs text-muted-foreground">Outputs in (-1,1), zero-centered but can suffer from saturation</p>
              </CardContent>
            </Card>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Activation</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Range</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Typical Use</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">ReLU</td>
                  <td className="py-3 px-4 text-muted-foreground">[0, infinity)</td>
                  <td className="py-3 px-4 text-muted-foreground">Hidden layers in many architectures</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Sigmoid</td>
                  <td className="py-3 px-4 text-muted-foreground">(0, 1)</td>
                  <td className="py-3 px-4 text-muted-foreground">Binary classification outputs</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Tanh</td>
                  <td className="py-3 px-4 text-muted-foreground">(-1, 1)</td>
                  <td className="py-3 px-4 text-muted-foreground">Hidden layers where zero-centering helps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">18.4 Loss Functions and Optimization</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Loss Functions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Regression:</span> Mean Squared Error (MSE) or Mean Absolute Error (MAE)</li>
                  <li><span className="font-medium text-foreground">Binary classification:</span> Binary cross-entropy / log-loss</li>
                  <li><span className="font-medium text-foreground">Multi-class:</span> Categorical cross-entropy with softmax</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  Gradient Descent Variants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">SGD:</span> Update using subsets of data for scalability</li>
                  <li><span className="font-medium text-foreground">Momentum:</span> Incorporate past gradients to speed convergence</li>
                  <li><span className="font-medium text-foreground">Adam:</span> Adaptive learning rates + momentum for stability</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">18.5 Backpropagation and Training Workflow</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-emerald-400" />
                Backpropagation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Uses the <span className="font-medium text-foreground">chain rule</span> to efficiently compute gradients of the loss with respect to all network parameters by propagating error signals backward through the layers.
              </p>
              <p className="text-xs text-muted-foreground">
                Enables training deep networks by reusing intermediate computations from the forward pass.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                Training Workflow
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                <li><span className="font-medium text-foreground">Initialize weights</span> (randomly with suitable schemes to keep activations stable)</li>
                <li>For each mini-batch: <span className="font-medium text-foreground">forward pass → compute loss → backpropagate gradients → update parameters</span></li>
                <li><span className="font-medium text-foreground">Monitor</span> training and validation metrics over epochs to detect underfitting or overfitting</li>
              </ol>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">18.6 Regularization and Generalization</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="w-5 h-5 text-orange-400" />
                  Regularization Techniques
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Weight decay (L2):</span> Discourages large weights, controls model complexity</li>
                  <li><span className="font-medium text-foreground">Dropout:</span> Randomly drops activations during training, reduces overfitting</li>
                  <li><span className="font-medium text-foreground">Early stopping:</span> Stop when validation loss stops improving</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  Batch Normalization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Normalizes activations within a mini-batch to <span className="font-medium text-foreground">stabilize and accelerate training</span>; often combined with ReLU in hidden layers.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">18.7 Practical Design Patterns</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-400" />
                  Pattern 1: Baseline Feedforward Network
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  For tabular tasks with non-linear relationships: <span className="font-medium text-foreground">normalize features → 1-2 hidden layers with ReLU → moderate width → suitable regularization</span>.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Pattern 2: Monitoring Training
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Track training and validation losses; <span className="font-medium text-foreground">divergence indicates overfitting</span>, while both staying high may suggest underfitting or optimization issues.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-emerald-400" />
                  Pattern 3: Choosing Architecture
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Start small and increase capacity gradually</span>; use cross-validation and learning curves to see if additional layers/neurons improve performance or just increase variance.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Neurons: weighted sum + bias + activation function → output",
              "MLP: input → hidden layers → output; depth and width control capacity",
              "Forward pass: z = Wx + b, then a = activation(z) for each layer",
              "ReLU: widely used in hidden layers; Sigmoid: binary outputs; Softmax: multi-class",
              "Backpropagation: chain rule to compute gradients backward through layers",
              "Regularization: weight decay, dropout, early stopping prevent overfitting",
              "Start small, monitor train/val loss, increase capacity gradually"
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
