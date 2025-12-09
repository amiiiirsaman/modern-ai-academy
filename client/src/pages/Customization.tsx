import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeBlock from "@/components/CodeBlock";
import { Lightbulb, Zap, Brain, Settings, Target } from "lucide-react";

export default function Customization() {
  return (
    <PageLayout>
      <ContentPage
        title="Model Customization"
        subtitle="Fine-tuning and reinforcement learning techniques to optimize foundation models for your specific use cases."
        badge="Advanced AI"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced Topics", href: "/advanced/customization" },
          { label: "Customization", href: "/advanced/customization" },
        ]}
      >
        <Card className="border-amber-500/30 bg-amber-500/5 mb-12">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                <p className="text-muted-foreground">
                  Before investing in fine-tuning, exhaust prompt engineering and RAG approaches. Reinforcement Fine-tuning (RFT) is most valuable when you need to improve decision-making and reasoning, not just knowledge. Reserve it for complex, proprietary workflows where base models fall short.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-purple-400" />
            Reinforcement Fine-tuning (RFT)
          </h2>
          <p className="text-muted-foreground mb-6">
            Reinforcement Fine-tuning is an automated feature in Amazon Bedrock that uses Reinforcement Learning from Human (or AI) Feedback (RLHF/RLAIF) to improve model accuracy. Announced as Generally Available at re:Invent 2025, it delivers an average of 66% accuracy gains over base models.
          </p>

          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-400" />
                  When to Use RFT
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Improve decision-making and reasoning capabilities</p>
                <p>Leverage user interaction or feedback data</p>
                <p>Supervised fine-tuning isn't delivering required accuracy</p>
                <p>Specialize for complex, proprietary workflows</p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Key Benefits
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>66% average accuracy improvement over base models</p>
                <p>Automated RLHF pipeline - no ML expertise required</p>
                <p>Behavioral tuning for nuanced responses</p>
                <p>Works with existing Bedrock models</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50 mb-8">
            <CardHeader>
              <CardTitle>Getting Started with RFT</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <Badge variant="outline" className="shrink-0">1</Badge>
                  <span>Navigate to Amazon Bedrock &gt; Custom models in the AWS Console</span>
                </li>
                <li className="flex gap-3">
                  <Badge variant="outline" className="shrink-0">2</Badge>
                  <span>Click Create and select Reinforcement fine-tuning</span>
                </li>
                <li className="flex gap-3">
                  <Badge variant="outline" className="shrink-0">3</Badge>
                  <span>Prepare your feedback data: prompts, model responses, and quality ratings</span>
                </li>
                <li className="flex gap-3">
                  <Badge variant="outline" className="shrink-0">4</Badge>
                  <span>Configure training parameters and let Bedrock automate the RLHF process</span>
                </li>
              </ol>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Settings className="w-6 h-6 text-blue-400" />
            Supervised Fine-tuning
          </h2>
          <p className="text-muted-foreground mb-6">
            For cases where you need to adapt a model to specific formats, terminology, or domain knowledge, supervised fine-tuning remains a valuable option.
          </p>

          <CodeBlock
            title="Fine-tuning Data Format"
            language="json"
            code={`{
  "prompt": "Summarize the Q3 financial results for ACME Corp",
  "completion": "ACME Corp reported Q3 revenue of $2.4B, up 15% YoY..."
}

{
  "prompt": "What are the key risk factors for this investment?",
  "completion": "Based on the prospectus, the primary risk factors include..."
}`}
          />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Customization Decision Framework</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Prompt Engineering First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Start here. 80% of use cases can be solved with good prompts.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Zero cost</Badge>
                  <Badge variant="outline">Instant iteration</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">RAG for Knowledge</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  When the model needs access to your specific data and documents.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">No training</Badge>
                  <Badge variant="outline">Up-to-date data</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Fine-tuning for Behavior</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  When you need to change how the model reasons or responds.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">66% accuracy gain</Badge>
                  <Badge variant="outline">Custom workflows</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
