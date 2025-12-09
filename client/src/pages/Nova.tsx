import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Sparkles, Zap, Mic, Eye, Brain, TrendingUp } from "lucide-react";

export default function Nova() {
  const invokeCode = `import boto3

bedrock = boto3.client(service_name='bedrock-runtime')

response = bedrock.invoke_model(
    modelId='amazon.nova-2-pro-v1',
    body='{"prompt": "Analyze this quarterly report...", "max_tokens_to_sample": 500}'
)

print(response['body'].read().decode('utf-8'))`;

  return (
    <PageLayout>
      <ContentPage
        title="Amazon Nova 2 Models"
        subtitle="AWS's family of next-generation, proprietary foundation models designed for state-of-the-art performance with high cost-efficiency."
        badge="re:Invent 2025 Launch"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/nova" },
          { label: "Nova 2 Models", href: "/services/nova" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">The Nova 2 Family</h2>
          <p className="text-muted-foreground mb-6">
            Amazon Nova 2 is deeply integrated into the AWS ecosystem, especially Amazon Bedrock and AgentCore, offering the tightest integration with AWS services.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Nova 2 Pro</CardTitle>
                    <Badge className="mt-1 bg-purple-500/20 text-purple-300">Flagship</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  State-of-the-art performance for complex reasoning and agentic tasks.
                </p>
                <FeatureList features={[
                  "Outperforms GPT-4.1 in tool orchestration benchmarks",
                  "Best-in-class for complex agentic workflows",
                  "Optimized for multi-step reasoning",
                  "Deep AWS service integration"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Nova 2 Lite</CardTitle>
                    <Badge className="mt-1 bg-blue-500/20 text-blue-300">Cost-Effective</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Fast, cost-effective workhorse for high-volume applications.
                </p>
                <FeatureList features={[
                  "Designed for high-volume, cost-sensitive workloads",
                  "Fast inference for interactive applications",
                  "Excellent price-performance ratio",
                  "Ideal for batch processing"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                    <Mic className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Nova 2 Sonic</CardTitle>
                    <Badge className="mt-1 bg-orange-500/20 text-orange-300">Voice</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Real-time, human-like voice interactions.
                </p>
                <FeatureList features={[
                  "Sub-second latency for natural conversations",
                  "Multiple voice personas and tones",
                  "Streaming audio input/output",
                  "Perfect for voice assistants and call centers"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Nova 2 Omni</CardTitle>
                    <Badge className="mt-1 bg-cyan-500/20 text-cyan-300">Multimodal</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  True, unified multimodal understanding in a single model.
                </p>
                <FeatureList features={[
                  "Unified text, image, audio, and video understanding",
                  "Single model for all modalities",
                  "Simplifies complex multimodal architectures",
                  "Cross-modal reasoning capabilities"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Getting Started</h2>
          <p className="text-muted-foreground mb-6">
            Access Nova 2 models through Amazon Bedrock. Request model access in the AWS Console, then use the Bedrock API.
          </p>
          
          <CodeBlock code={invokeCode} language="python" title="Invoking Nova 2 Pro" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-green-400" />
            Reinforcement Fine-tuning (RFT)
          </h2>
          
          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl font-bold text-green-400">66%</div>
                <p className="text-muted-foreground">average accuracy gains over base models</p>
              </div>
              <p className="text-muted-foreground mb-4">
                Reinforcement Fine-tuning uses RLHF/RLAIF to improve model accuracy and behavior. It's ideal for teaching models complex behaviors and decision-making processes.
              </p>
              <FeatureList features={[
                "Automated and accessible—no deep ML expertise required",
                "Improves decision-making and reasoning capabilities",
                "Requires interaction data, not just labeled examples",
                "Can tune smaller models to perform like larger ones"
              ]} />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Comparison with Competitors</h2>
          
          <div className="space-y-4">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-purple-500/20 text-purple-300 shrink-0">vs. OpenAI GPT</Badge>
                  <p className="text-muted-foreground">GPT models are known for broad general knowledge. Nova 2 Pro is specifically tuned for agentic workflows and tool orchestration with better AWS integration.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-blue-500/20 text-blue-300 shrink-0">vs. Anthropic Claude</Badge>
                  <p className="text-muted-foreground">Claude excels at long context and nuanced reasoning. Nova 2 competes on performance and cost-efficiency with native AWS ecosystem integration.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-green-500/20 text-green-300 shrink-0">vs. Google Gemini</Badge>
                  <p className="text-muted-foreground">Gemini is a strong multimodal competitor. Nova 2 Omni offers similar unified multimodal experience optimized for the AWS ecosystem.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
