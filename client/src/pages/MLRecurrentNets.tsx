import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Layers, RefreshCw, Settings, Zap, Clock, ArrowRight, Shield } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLRecurrentNets() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 20: Recurrent Neural Networks (RNNs)"
        subtitle="Process sequential data by maintaining hidden state that summarizes past information."
        badge="Part IV: Deep Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "RNNs", href: "/ml/recurrent-nets" },
        ]}
      >
        <TLDRBox points={[
          "RNNs: same cell applied repeatedly across time steps, carrying hidden state forward",
          "Vanilla RNNs suffer from vanishing/exploding gradients for long sequences",
          "LSTM: cell state + gates (input, forget, output) for long-range dependencies",
          "GRU: simplified LSTM with reset/update gates, fewer parameters"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">20.1 Why RNNs for Sequences?</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-400" />
                Key Concept
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Unlike feedforward networks, RNNs handle <span className="font-medium text-foreground">variable-length sequences</span> by applying the same cell repeatedly across time steps while carrying a hidden state forward.
              </p>
              <p className="text-sm text-muted-foreground">
                At each time step t, the network takes input x_t and previous hidden state h_(t-1), producing a new hidden state h_t, allowing <span className="font-medium text-foreground">dependencies across time</span>.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-lg font-semibold mb-3 text-foreground">Typical Applications</h3>
          <div className="grid gap-3 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Time-Series</p>
                <p className="text-xs text-muted-foreground">Forecasting and anomaly detection</p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Natural Language</p>
                <p className="text-xs text-muted-foreground">Next-word prediction, sentiment analysis, sequence labeling</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-foreground mb-1">Sequence-to-Sequence</p>
                <p className="text-xs text-muted-foreground">Classification and mapping with encoder/decoder</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">20.2 Basic RNN Cell and Limitations</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-blue-400" />
                  Standard RNN Cell
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-mono text-foreground mb-2">
                  h_t = φ(W_x · x_t + W_h · h_(t-1) + b)
                </p>
                <p className="text-xs text-muted-foreground">
                  Same weights W_x, W_h, b are reused at each time step, enabling <span className="text-blue-400">parameter sharing over time</span>.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-400" />
                  Limitations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Vanishing/exploding gradients:</span> hard to learn long-range dependencies</li>
                  <li>In practice, replaced by <span className="font-medium text-foreground">LSTM or GRU</span> for better stability</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">20.3 LSTM and GRU Units</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-emerald-400" />
                  20.3.1 LSTM (Long Short-Term Memory)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Introduces a <span className="font-medium text-foreground">cell state and gating mechanisms</span> that control how information is added, removed, or exposed over time.
                </p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p><span className="text-emerald-400">Forget gate:</span> decides what to discard from cell state</p>
                  <p><span className="text-blue-400">Input gate:</span> decides what new info to add</p>
                  <p><span className="text-purple-400">Output gate:</span> controls what part is exposed as output</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  20.3.2 GRU (Gated Recurrent Unit)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  <span className="font-medium text-foreground">Simplifies LSTM</span> by combining gates (reset and update) and merging cell/hidden state into a single state.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">+</span> Fewer parameters than LSTM</li>
                  <li><span className="text-emerald-400">+</span> Easier to train</li>
                  <li><span className="text-emerald-400">+</span> Often similar performance</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Unit</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Gates / State</th>
                  <th className="text-left py-3 px-4 font-semibold text-emerald-400">Strengths</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">RNN</td>
                  <td className="py-3 px-4 text-muted-foreground">Single state, no gates</td>
                  <td className="py-3 px-4 text-muted-foreground">Simple, light, but struggles with long context</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">LSTM</td>
                  <td className="py-3 px-4 text-muted-foreground">Cell state + input/forget/output gates</td>
                  <td className="py-3 px-4 text-muted-foreground">Good at long-range dependencies</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">GRU</td>
                  <td className="py-3 px-4 text-muted-foreground">Combined state with reset/update gates</td>
                  <td className="py-3 px-4 text-muted-foreground">Fewer parameters, often similar performance</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">20.4 RNN Architectures and Usage Patterns</h2>
          
          <div className="grid gap-4 md:grid-cols-3 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Many-to-One</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Sequence in, single prediction out (e.g., sentiment classification, sequence scoring)
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Many-to-Many</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Sequence in, sequence out (e.g., tagging, translation with encoder-decoder)
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Bidirectional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Process forward and backward, combine states (useful when full sequence available)
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-400" />
                Preprocessing and Batching
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Pad or truncate</span> sequences to compatible lengths; maintain masks to ignore padding</li>
                <li><span className="font-medium text-foreground">Embedding layers</span> map discrete tokens (words, characters) to dense vectors before feeding into RNN cells</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">20.5 Training, Regularization, and Practical Tips</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Training Considerations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Use appropriate sequence lengths; truncate or split very long sequences</li>
                  <li><span className="font-medium text-foreground">Gradient clipping</span> (by norm) to control exploding gradients during backprop through time</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="w-5 h-5 text-orange-400" />
                  Regularization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Dropout</span> on inputs and between recurrent layers (preserve temporal coherence)</li>
                  <li><span className="font-medium text-foreground">Early stopping</span> and validation monitoring for overfitting detection</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-purple-400" />
                Practical Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Start with <span className="font-medium text-foreground">GRU or LSTM</span> over plain RNN cells for most real-world sequence tasks</li>
                <li>For tasks where global context and long-range dependencies dominate, consider RNNs as a stepping stone toward <span className="font-medium text-foreground">attention-based and Transformer models</span></li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "RNNs: same cell applied at each time step, hidden state carries information forward",
              "Vanilla RNNs suffer from vanishing/exploding gradients for long sequences",
              "LSTM: cell state + 3 gates (input, forget, output) for long-range dependencies",
              "GRU: simplified with 2 gates (reset, update), fewer parameters, often similar performance",
              "Architectures: many-to-one, many-to-many, bidirectional for different tasks",
              "Gradient clipping controls exploding gradients during backprop through time",
              "Start with LSTM/GRU; consider Transformers for tasks needing global context"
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
