import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Layers, Grid3X3, Image, Download, Settings, Zap, RefreshCw } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLConvNets() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 19: Convolutional Neural Networks (CNNs)"
        subtitle="Specialized networks for spatial data using convolutions and pooling to learn local patterns."
        badge="Part IV: Deep Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "CNNs", href: "/ml/conv-nets" },
        ]}
      >
        <TLDRBox points={[
          "Conv layers: learnable filters slide over input, producing feature maps",
          "Pooling: downsample to reduce resolution while retaining key information",
          "Architecture: [Conv → Activation → Pool] blocks → fully connected → output",
          "Transfer learning: pretrained CNN → fine-tune on task-specific data"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">19.1 CNN Building Blocks</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Grid3X3 className="w-5 h-5 text-blue-400" />
                  Convolutional Layers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Apply <span className="font-medium text-foreground">learnable filters (kernels)</span> that slide over the input and compute local dot products, producing feature maps that highlight patterns like edges, textures, or shapes.
                </p>
                <p className="text-xs text-muted-foreground">
                  Filters are <span className="text-blue-400">shared across spatial locations</span>, drastically reducing parameters and encoding translation invariance.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Download className="w-5 h-5 text-emerald-400" />
                  Pooling Layers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Downsample feature maps</span> (e.g., max or average pooling) by summarizing local neighborhoods, reducing spatial resolution while retaining salient information.
                </p>
                <p className="text-xs text-muted-foreground">
                  Helps with <span className="text-emerald-400">translation invariance</span> and reduces computation and overfitting.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">19.2 Typical CNN Architecture</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                Common Structure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-2 text-sm mb-3">
                <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300">Input (image)</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300">[Conv → Activation → Pool] blocks</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300">Fully Connected</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300">Output</span>
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Early layers:</span> low-level features (edges, color contrasts) | <span className="font-medium text-foreground">Deeper layers:</span> higher-level concepts (parts, objects)
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                Key Hyperparameters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-3 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Filter size:</span>
                  <span className="text-muted-foreground"> 3x3, 5x5</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Stride:</span>
                  <span className="text-muted-foreground"> step size of filter</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Pooling:</span>
                  <span className="text-muted-foreground"> 2x2 max/avg</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">19.3 Popular CNN Architectures and Patterns</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">VGG-style Networks</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Deep stacks of small <span className="font-medium text-foreground">(3x3) convolutions</span> with occasional pooling; simple but parameter-heavy.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">ResNet</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Introduces <span className="font-medium text-foreground">residual connections (skip connections)</span> that add input to output, enabling very deep networks by improving gradient flow.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                Design Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>Use <span className="font-medium text-foreground">smaller filters (3x3)</span> with deeper stacks rather than large filters - more expressive with fewer parameters</li>
                <li>Combine convolutional blocks with <span className="font-medium text-foreground">batch normalization and ReLU</span> to stabilize and accelerate training</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">19.4 Applications of CNNs</h2>
          
          <div className="space-y-4">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Image className="w-5 h-5 text-blue-400" />
                  Image Classification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Map an input image to one of many categories (e.g., object recognition, medical image diagnosis) using stacked conv and pooling layers followed by fully connected classification heads.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Grid3X3 className="w-5 h-5 text-purple-400" />
                  Object Detection and Localization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Extend base CNNs to predict <span className="font-medium text-foreground">bounding boxes and class labels</span> for multiple objects in an image (e.g., anchor-based methods, region proposals); typically build on backbone CNN feature extractors.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-cyan-400" />
                  Other Domains
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Use <span className="font-medium text-foreground">1D convolutions</span> for sequence data (audio, some time-series)</li>
                  <li>Apply CNN blocks to text embeddings or feature maps where local neighborhoods are meaningful</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">19.5 Training, Regularization, and Transfer Learning</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-400" />
                  Training and Regularization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Trained with SGD/Adam</li>
                  <li><span className="font-medium text-foreground">Weight decay, dropout</span> (in FC layers)</li>
                  <li><span className="font-medium text-foreground">Data augmentation:</span> random crops, flips, rotations</li>
                  <li>Batch normalization after conv layers</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-emerald-400" />
                  Transfer Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Start from a <span className="font-medium text-foreground">pretrained CNN</span> on a large dataset and fine-tune on task-specific data.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li><span className="text-emerald-400">Option 1:</span> Fixed feature extractor + new output head</li>
                  <li><span className="text-emerald-400">Option 2:</span> Fine-tune some or all conv layers</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Convolutional layers: learnable filters slide over input, producing feature maps",
              "Weight sharing across spatial locations reduces parameters, encodes translation invariance",
              "Pooling: downsample feature maps to reduce resolution and computation",
              "Architecture: [Conv → Activation → Pool] blocks → fully connected → output",
              "VGG: deep 3x3 stacks; ResNet: skip connections for very deep networks",
              "Data augmentation (crops, flips, rotations) improves generalization",
              "Transfer learning: pretrained CNN → fine-tune on smaller task-specific dataset"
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
