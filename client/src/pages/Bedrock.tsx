import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Sparkles, Shield, Wrench, Database, Brain, Zap } from "lucide-react";

export default function Bedrock() {
  const invokeCode = `import boto3

bedrock = boto3.client(service_name='bedrock-runtime')

response = bedrock.invoke_model(
    modelId='amazon.nova-2-pro-v1',
    body='{"prompt": "Hello, world!", "max_tokens_to_sample": 100}'
)`;

  return (
    <PageLayout>
      <ContentPage
        title="Amazon Bedrock"
        subtitle="The unified AI platform that brings together models, capabilities, and the agent runtime."
        badge="Core Platform"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/bedrock" },
          { label: "Amazon Bedrock", href: "/services/bedrock" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Overview</h2>
          <p className="text-muted-foreground mb-6">
            Amazon Bedrock provides a unified API to access foundation models from Amazon, Anthropic, Meta, Cohere, and others. It's the AI engine that powers the entire agentic ecosystem with models, capabilities, and AgentCore.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            Foundation Models
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Amazon Nova Family</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Nova 2 Lite: Fast, cost-effective workhorse",
                  "Nova 2 Pro: Outperforms GPT-4.1 in tool orchestration",
                  "Nova 2 Sonic: Real-time, human-like voice",
                  "Nova 2 Omni: Unified multimodal (text, image, audio, video)"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Third-Party Models</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Anthropic Claude: Long context, nuanced reasoning",
                  "Meta Llama: Open-source, fine-tuning flexibility",
                  "Cohere Command: Enterprise search and RAG",
                  "Mistral: Fast, efficient inference"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <CodeBlock code={invokeCode} language="python" title="Invoking Nova 2 Pro" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Wrench className="w-6 h-6 text-blue-400" />
            Capabilities
          </h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-4 h-4 text-orange-400" />
                  Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Model distillation",
                  "Quantization",
                  "Prompt caching (90% cost reduction)"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-4 h-4 text-red-400" />
                  Guardrails
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Content filtering",
                  "PII detection and redaction",
                  "Topic-based controls",
                  "Contextual grounding checks"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  Customization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Supervised fine-tuning",
                  "Reinforcement fine-tuning (66% accuracy gains)",
                  "Continued pre-training"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-400" />
            Knowledge Bases
          </h2>
          <p className="text-muted-foreground mb-6">
            Managed RAG service for connecting agents to enterprise data without custom infrastructure.
          </p>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3">Features</h4>
                  <FeatureList features={[
                    "Automatic data ingestion from S3",
                    "Vector embedding generation",
                    "Semantic search and retrieval",
                    "Hybrid search (semantic + keyword)"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">Integrations</h4>
                  <FeatureList features={[
                    "Amazon OpenSearch",
                    "Pinecone",
                    "Redis",
                    "Multiple data sources simultaneously"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">When to Use Each Model</h2>
          
          <div className="space-y-4">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-purple-500/20 text-purple-300 shrink-0">Amazon Nova</Badge>
                  <p className="text-muted-foreground">AWS-native applications, cost-sensitive workloads, agentic workflows requiring tool orchestration</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-blue-500/20 text-blue-300 shrink-0">Claude</Badge>
                  <p className="text-muted-foreground">Complex reasoning, long context (200K tokens), safety-critical applications</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-green-500/20 text-green-300 shrink-0">Llama</Badge>
                  <p className="text-muted-foreground">Open-source requirements, fine-tuning flexibility, deployment on your own infrastructure</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-orange-500/20 text-orange-300 shrink-0">Cohere</Badge>
                  <p className="text-muted-foreground">Enterprise search and RAG applications requiring high-quality embeddings</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
