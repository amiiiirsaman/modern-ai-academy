import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeBlock from "@/components/CodeBlock";
import FeatureList from "@/components/FeatureList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Zap, Brain, Settings, Target, TrendingUp, AlertTriangle,
  Database, MessageSquare, CheckCircle, Clock, DollarSign,
  Users, FileText, Code
} from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Customization() {
  const rftDataFormat = `# RFT Training Data Format (JSONL)
# Each line contains a conversation with quality ratings

{"messages": [
  {"role": "user", "content": "Analyze this contract for potential risks"},
  {"role": "assistant", "content": "I'll analyze the key risk areas..."}
], "rating": 5, "feedback": "Thorough analysis, identified all key risks"}

{"messages": [
  {"role": "user", "content": "Summarize the quarterly earnings"},
  {"role": "assistant", "content": "Q3 showed strong growth..."}
], "rating": 4, "feedback": "Good summary, could include more metrics"}

{"messages": [
  {"role": "user", "content": "Draft a response to this customer complaint"},
  {"role": "assistant", "content": "Dear valued customer..."}
], "rating": 2, "feedback": "Too generic, didn't address specific issues"}`;

  const rftApiCode = `import boto3

bedrock = boto3.client('bedrock')

# Create RFT training job
response = bedrock.create_model_customization_job(
    jobName="my-rft-job-2025",
    baseModelIdentifier="amazon.nova-2-pro-v1",
    customizationType="REINFORCEMENT_FINETUNING",
    trainingDataConfig={
        "s3Uri": "s3://my-bucket/rft-training-data/"
    },
    outputDataConfig={
        "s3Uri": "s3://my-bucket/custom-models/"
    },
    hyperParameters={
        "epochCount": "3",
        "batchSize": "4",
        "learningRate": "0.0001",
        "rewardModelType": "PREFERENCE",  # or "REWARD_SCORE"
        "ppoClipRange": "0.2",
        "valueCoefficient": "0.5"
    },
    validationDataConfig={
        "s3Uri": "s3://my-bucket/rft-validation-data/",
        "validationFraction": 0.1
    }
)

print(f"Job ARN: {response['jobArn']}")`;

  const sftDataFormat = `# Supervised Fine-tuning Data Format (JSONL)
# Standard prompt-completion pairs for knowledge and format training

{"prompt": "Summarize the Q3 financial results for ACME Corp", 
 "completion": "ACME Corp reported Q3 revenue of $2.4B, up 15% YoY. Key highlights include: Operating margin expanded to 28%, driven by cost optimization initiatives. Cloud services revenue grew 42% to $890M. The company raised full-year guidance to $9.8B in revenue."}

{"prompt": "What are the key risk factors for this investment?",
 "completion": "Based on the prospectus, the primary risk factors include: 1) Market volatility exposure with 40% international revenue, 2) Regulatory uncertainty in key markets, 3) Customer concentration with top 10 clients representing 35% of revenue, 4) Technology obsolescence risk in a rapidly evolving sector."}

{"prompt": "Extract entities from: 'John Smith, CEO of Acme Inc, announced a $50M investment'",
 "completion": "PERSON: John Smith\\nORGANIZATION: Acme Inc\\nROLE: CEO\\nMONEY: $50M\\nEVENT: investment announcement"}`;

  const continuedPretrainingCode = `import boto3

bedrock = boto3.client('bedrock')

# Create Continued Pre-training job
response = bedrock.create_model_customization_job(
    jobName="domain-pretraining-legal-2025",
    baseModelIdentifier="amazon.nova-2-pro-v1",
    customizationType="CONTINUED_PRE_TRAINING",
    trainingDataConfig={
        "s3Uri": "s3://my-bucket/legal-corpus/",
        # Unlabeled domain text - contracts, case law, regulations
    },
    outputDataConfig={
        "s3Uri": "s3://my-bucket/custom-models/"
    },
    hyperParameters={
        "epochCount": "1",
        "batchSize": "8",
        "learningRate": "0.00001",
        "warmupRatio": "0.1"
    }
)`;

  const customizationMethods = [
    {
      method: "Prompt Engineering",
      dataRequired: "None",
      trainingTime: "None",
      cost: "Free",
      useCase: "Most tasks - start here",
      accuracy: "Good",
    },
    {
      method: "RAG",
      dataRequired: "Documents/KB",
      trainingTime: "Minutes",
      cost: "Low",
      useCase: "Knowledge grounding",
      accuracy: "Good+",
    },
    {
      method: "Supervised Fine-tuning",
      dataRequired: "1K-100K examples",
      trainingTime: "Hours",
      cost: "Medium",
      useCase: "Format, style, domain",
      accuracy: "Better",
    },
    {
      method: "Continued Pre-training",
      dataRequired: "1M+ tokens",
      trainingTime: "Days",
      cost: "High",
      useCase: "New domain knowledge",
      accuracy: "Better",
    },
    {
      method: "RFT (RLHF)",
      dataRequired: "Preference data",
      trainingTime: "Hours-Days",
      cost: "Medium-High",
      useCase: "Behavior, reasoning",
      accuracy: "Best",
    },
  ];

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
        <TLDRBox points={[
          "Exhaust prompt engineering and RAG before investing in fine-tuning",
          "RFT delivers 66% average accuracy improvement over base models",
          "Use RFT when you need better reasoning/decision-making, not just knowledge",
          "Reserve fine-tuning for complex, proprietary workflows where base models fall short"
        ]} />

        {/* Pre-training vs Post-training */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" data-testid="heading-pretraining">
            <Brain className="w-6 h-6 text-purple-400" />
            Pre-training vs Post-training
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-purple-400" />
                  Pre-training (Base Model)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Massive self-supervised training on web, books, code, etc. Governs knowledge and raw capabilities.
                </p>
                <FeatureList features={[
                  "Only model vendors run this phase",
                  "Determines language fluency & broad reasoning",
                  "Special programs like 'Nova Forge' allow custom pre-training",
                  "Product teams typically do not run pre-training"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Post-training (Customization)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Everything done after pre-training. This is where most product-side customization happens.
                </p>
                <FeatureList features={[
                  "SFT: Learn from labeled input → output pairs",
                  "Reward methods: RLHF/RFT/DPO/RLAIF",
                  "Preference data shapes model behavior",
                  "Most providers expose post-training options"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* SFT vs RFT Comparison */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" data-testid="heading-sft-rft">
            <Target className="w-6 h-6 text-green-400" />
            SFT vs RFT: When to Use Each
          </h2>
          
          <Card className="border-border/50 mb-6 overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[140px]">Aspect</TableHead>
                    <TableHead>SFT (Supervised Fine-tuning)</TableHead>
                    <TableHead>RFT / RLHF-style Methods</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Objective</TableCell>
                    <TableCell>Match target outputs for given inputs</TableCell>
                    <TableCell>Maximize reward over outputs or trajectories</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Best For</TableCell>
                    <TableCell>Format, style, domain patterns, extraction</TableCell>
                    <TableCell>Multi-step reasoning, tool sequencing, preference alignment</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Strengths</TableCell>
                    <TableCell>
                      <FeatureList features={[
                        "Enforces format and style (JSON, schemas)",
                        "Teaches domain patterns (legal, medical)",
                        "Relatively straightforward to implement"
                      ]} />
                    </TableCell>
                    <TableCell>
                      <FeatureList features={[
                        "Better leverage for behavior & reasoning",
                        "Optimizes multi-step thinking",
                        "Improves constraint following"
                      ]} />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Limitations</TableCell>
                    <TableCell>Only indirectly affects reasoning; doesn't optimize multi-step decision-making</TableCell>
                    <TableCell>Operationally heavy; needs reward models, rollouts, careful engineering</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Who Runs It</TableCell>
                    <TableCell>
                      <Badge className="bg-green-500/20 text-green-300">You (API user)</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-500/20 text-yellow-300">Typically provider-side</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Parameter-efficient SFT variants */}
          <h3 className="text-xl font-semibold mb-4 text-foreground">Parameter-efficient SFT Variants</h3>
          <p className="text-muted-foreground mb-4">
            All of these are still "SFT" in behavior - they differ in efficiency, not capability:
          </p>
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Full-parameter SFT</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Update all weights</p>
                <div className="flex gap-2 flex-wrap">
                  <Badge className="bg-green-500/20 text-green-300 text-xs">Highest capacity</Badge>
                  <Badge className="bg-red-500/20 text-red-300 text-xs">Highest cost</Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">LoRA</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Frozen base + low-rank adapters</p>
                <div className="flex gap-2 flex-wrap">
                  <Badge className="bg-blue-500/20 text-blue-300 text-xs">Much cheaper</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300 text-xs">Modular deltas</Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">QLoRA</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Quantized base + LoRA adapters</p>
                <div className="flex gap-2 flex-wrap">
                  <Badge className="bg-green-500/20 text-green-300 text-xs">Most memory-efficient</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card className="border-yellow-500/30 bg-yellow-500/5 mb-6">
            <CardContent className="pt-4 pb-4">
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
                <span>Parameter-efficient methods make SFT affordable but do <strong>not</strong> turn SFT into RL-style reasoning optimization.</span>
              </p>
            </CardContent>
          </Card>
        </section>

        {/* SFT Options by Model Family */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" data-testid="heading-model-options">
            <Code className="w-6 h-6 text-cyan-400" />
            SFT Options by Model Family (Late 2025)
          </h2>
          
          <Card className="border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[160px]">Model Family</TableHead>
                    <TableHead>Fine-tuning Availability</TableHead>
                    <TableHead>Control Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Anthropic Claude</TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground">
                        <strong>Haiku:</strong> Fine-tuning on major clouds<br/>
                        <strong>Sonnet/Opus:</strong> Limited or private programs only
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-500/20 text-yellow-300">Managed</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">OpenAI GPT</TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground">
                        GA for GPT-4-class and smaller models (varies by tier)
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-500/20 text-yellow-300">Managed SFT</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Meta Llama / Mistral</TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground">
                        Full landscape: run Full-SFT, LoRA, QLoRA yourself via HuggingFace, Axolotl, etc.<br/>
                        Managed options on Databricks, Together, etc.
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-500/20 text-green-300">Full Control</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Google Gemini</TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground">
                        Fine-tuning or adapters on GCP for select variants
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-500/20 text-yellow-300">Managed</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">AWS Nova</TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground">
                        Standard customization + <strong>Nova Forge</strong>: hook into earlier checkpoints, multi-phase post-training (continued pre-training + SFT + RL)
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-purple-500/20 text-purple-300">Advanced</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* Managed Fine-tuning Pricing */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" data-testid="heading-pricing">
            <DollarSign className="w-6 h-6 text-green-400" />
            Managed Fine-tuning Pricing Model
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-green-400" />
                  One-time Training Cost
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Metered in 'custom model units' or GPU hours",
                  "Small ongoing storage/hosting charge",
                  "Checkpoint preserved for inference"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-400" />
                  Ongoing Inference Cost
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Custom endpoint for your tuned model",
                  "Per-token pricing (similar to base model)",
                  "Sometimes distinct 'custom model' rate"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-4 pb-4">
              <p className="text-muted-foreground">
                <strong>Economics Formula:</strong> Total Cost = Base model price ± small uplift for custom tier + upfront fine-tuning bill
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Practical Implications */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" data-testid="heading-practical">
            <Zap className="w-6 h-6 text-amber-400" />
            Practical Implications for Complex LLM Products
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  Use SFT When You Have...
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "High-quality labeled data (100s-1000s of examples)",
                  "Need for better consistency than prompting alone",
                  "Domain adaptation requirements",
                  "Provider that exposes fine-tuning for your model"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-amber-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  SFT Will Improve...
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Extraction accuracy and stability",
                  "Adherence to formats and schemas",
                  "Domain fluency and terminology",
                  "Edge-case handling"
                ]} />
              </CardContent>
            </Card>
          </div>

          <Card className="border-red-500/30 bg-red-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                SFT Will NOT Fix...
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Deep reasoning gaps, multi-tool planning, or long-horizon decision-making. These come from:
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Provider-side Solutions:</p>
                  <FeatureList features={[
                    "Better base models",
                    "Provider RL-style post-training"
                  ]} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Your-side Solutions:</p>
                  <FeatureList features={[
                    "Your own orchestration & tools",
                    "Validation and cross-checks"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Customization Decision Framework */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6" data-testid="heading-decision">Customization Decision Framework</h2>
          
          <Card className="border-border/50 mb-6 overflow-hidden" data-testid="table-methods">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>Data Required</TableHead>
                    <TableHead>Training Time</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Use Case</TableHead>
                    <TableHead>Accuracy</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customizationMethods.map((m) => (
                    <TableRow key={m.method}>
                      <TableCell className="font-medium">{m.method}</TableCell>
                      <TableCell className="text-sm">{m.dataRequired}</TableCell>
                      <TableCell className="text-sm">{m.trainingTime}</TableCell>
                      <TableCell>
                        <Badge className={`text-xs ${
                          m.cost === 'Free' ? 'bg-green-500/20 text-green-300' :
                          m.cost === 'Low' ? 'bg-blue-500/20 text-blue-300' :
                          m.cost === 'Medium' ? 'bg-yellow-500/20 text-yellow-300' :
                          'bg-red-500/20 text-red-300'
                        }`}>
                          {m.cost}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{m.useCase}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{m.accuracy}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-green-500/30 bg-green-500/5" data-testid="card-prompt-first">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                  Prompt Engineering First
                </CardTitle>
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

            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="card-rag">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-400" />
                  RAG for Knowledge
                </CardTitle>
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

            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="card-finetune">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Fine-tuning for Behavior
                </CardTitle>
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

        {/* Fine-tuning Methods Tabs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Settings className="w-6 h-6 text-blue-400" />
            Fine-tuning Methods
          </h2>

          <Tabs defaultValue="rft" className="mt-4">
            <TabsList className="grid w-full grid-cols-3" data-testid="tabs-finetune">
              <TabsTrigger value="rft" data-testid="tab-rft">
                <Zap className="w-4 h-4 mr-2" />
                RFT (RLHF)
              </TabsTrigger>
              <TabsTrigger value="sft" data-testid="tab-sft">
                <FileText className="w-4 h-4 mr-2" />
                Supervised FT
              </TabsTrigger>
              <TabsTrigger value="cpt" data-testid="tab-cpt">
                <Code className="w-4 h-4 mr-2" />
                Continued Pre-training
              </TabsTrigger>
            </TabsList>

            <TabsContent value="rft" className="mt-6">
              <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Reinforcement Fine-tuning (RFT)</CardTitle>
                      <p className="text-sm text-muted-foreground">RLHF/RLAIF for behavioral improvement</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Reinforcement Fine-tuning is an automated feature in Amazon Bedrock that uses Reinforcement Learning from Human (or AI) Feedback (RLHF/RLAIF) to improve model accuracy. Announced as Generally Available at re:Invent 2025, it delivers an average of 66% accuracy gains over base models.
                  </p>

                  <div className="grid gap-4 md:grid-cols-3 mb-6">
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-green-400" />
                          <span className="text-sm font-medium">Accuracy Gain</span>
                        </div>
                        <p className="text-3xl font-bold text-green-400" data-testid="stat-accuracy">66%</p>
                        <p className="text-xs text-muted-foreground">average improvement</p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-blue-400" />
                          <span className="text-sm font-medium">Training Time</span>
                        </div>
                        <p className="text-3xl font-bold text-blue-400">Hours</p>
                        <p className="text-xs text-muted-foreground">not days/weeks</p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-purple-400" />
                          <span className="text-sm font-medium">ML Expertise</span>
                        </div>
                        <p className="text-3xl font-bold text-purple-400">None</p>
                        <p className="text-xs text-muted-foreground">fully automated</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 mb-6">
                    <Card className="border-green-500/30 bg-green-500/5">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Target className="w-5 h-5 text-green-400" />
                          When to Use RFT
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <FeatureList features={[
                          "Improve decision-making and reasoning",
                          "Leverage user interaction/feedback data",
                          "Supervised FT isn't delivering accuracy",
                          "Complex, multi-step workflows",
                          "Nuanced judgment calls needed"
                        ]} />
                      </CardContent>
                    </Card>

                    <Card className="border-purple-500/30 bg-purple-500/5">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Brain className="w-5 h-5 text-purple-400" />
                          Key Benefits
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <FeatureList features={[
                          "66% average accuracy improvement",
                          "Automated RLHF - no ML expertise",
                          "Behavioral tuning for nuanced responses",
                          "Works with existing Bedrock models",
                          "Smaller models can match larger ones"
                        ]} />
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-border/50 mb-6">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        Getting Started with RFT
                      </CardTitle>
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
                          <span>Prepare your feedback data: prompts, model responses, and quality ratings (1-5 scale)</span>
                        </li>
                        <li className="flex gap-3">
                          <Badge variant="outline" className="shrink-0">4</Badge>
                          <span>Upload JSONL data to S3 with at least 500 examples (1000+ recommended)</span>
                        </li>
                        <li className="flex gap-3">
                          <Badge variant="outline" className="shrink-0">5</Badge>
                          <span>Configure training parameters and let Bedrock automate the RLHF process</span>
                        </li>
                      </ol>
                    </CardContent>
                  </Card>

                  <div className="space-y-4">
                    <CodeBlock code={rftDataFormat} language="python" title="RFT Training Data Format" />
                    <CodeBlock code={rftApiCode} language="python" title="RFT API Example" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sft" className="mt-6">
              <Card className="border-blue-500/30 bg-blue-500/5 mb-6">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Supervised Fine-tuning (SFT)</CardTitle>
                      <p className="text-sm text-muted-foreground">Traditional prompt-completion training</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Supervised fine-tuning adapts a model to specific formats, terminology, or domain knowledge using labeled examples. It's ideal when you have clear input-output pairs that demonstrate desired behavior.
                  </p>

                  <div className="grid gap-6 md:grid-cols-2 mb-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Best For</h4>
                      <FeatureList features={[
                        "Consistent output format (JSON, XML)",
                        "Domain-specific terminology",
                        "Style and tone adaptation",
                        "Task-specific responses",
                        "Entity extraction patterns"
                      ]} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Requirements</h4>
                      <FeatureList features={[
                        "Minimum 1,000 examples (10K+ ideal)",
                        "High-quality prompt-completion pairs",
                        "Representative of production use cases",
                        "Balanced across categories",
                        "Validated for accuracy"
                      ]} />
                    </div>
                  </div>

                  <Card className="border-yellow-500/30 bg-yellow-500/5 mb-6">
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold mb-1">When SFT Falls Short</h4>
                          <p className="text-sm text-muted-foreground">
                            SFT teaches the model what to output, not how to reason. If your task requires complex decision-making, 
                            multi-step reasoning, or nuanced judgment, consider RFT instead. SFT is great for format and style; 
                            RFT is better for behavior and reasoning.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <CodeBlock code={sftDataFormat} language="python" title="SFT Training Data Format" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="cpt" className="mt-6">
              <Card className="border-green-500/30 bg-green-500/5 mb-6">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Code className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Continued Pre-training</CardTitle>
                      <p className="text-sm text-muted-foreground">Domain adaptation with unlabeled data</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Continued pre-training exposes the model to large amounts of domain-specific text without explicit labels. This teaches the model new vocabulary, concepts, and domain knowledge before fine-tuning.
                  </p>

                  <div className="grid gap-6 md:grid-cols-2 mb-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Best For</h4>
                      <FeatureList features={[
                        "Highly specialized domains (legal, medical)",
                        "Proprietary terminology and jargon",
                        "Industry-specific knowledge",
                        "Preparing for downstream fine-tuning",
                        "Languages with limited training data"
                      ]} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Requirements</h4>
                      <FeatureList features={[
                        "1M+ tokens of domain text minimum",
                        "Clean, representative corpus",
                        "No labels needed - raw text works",
                        "Higher compute cost than SFT",
                        "Often followed by SFT or RFT"
                      ]} />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3 mb-6">
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Database className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Data Volume</span>
                        </div>
                        <p className="text-2xl font-bold text-green-400">1M+</p>
                        <p className="text-xs text-muted-foreground">tokens minimum</p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Training Time</span>
                        </div>
                        <p className="text-2xl font-bold text-blue-400">Days</p>
                        <p className="text-xs text-muted-foreground">for large corpora</p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Cost</span>
                        </div>
                        <p className="text-2xl font-bold text-yellow-400">High</p>
                        <p className="text-xs text-muted-foreground">more compute needed</p>
                      </CardContent>
                    </Card>
                  </div>

                  <CodeBlock code={continuedPretrainingCode} language="python" title="Continued Pre-training Example" />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Reinforcement Fine-tuning (RFT) */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-green-400" />
            Reinforcement Fine-tuning (RFT)
          </h2>
          
          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl font-bold text-green-400" data-testid="stat-rft">66%</div>
                <p className="text-muted-foreground">average accuracy gains over base models</p>
              </div>
              <p className="text-muted-foreground mb-4">
                Reinforcement Fine-tuning uses RLHF/RLAIF to improve model accuracy and behavior. It's ideal for teaching models complex behaviors and decision-making processes.
              </p>
              <FeatureList features={[
                "Automated and accessible - no deep ML expertise required",
                "Improves decision-making and reasoning capabilities",
                "Requires interaction data, not just labeled examples",
                "Can tune smaller models to perform like larger ones"
              ]} />
            </CardContent>
          </Card>
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Best Practices
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  Do
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Start with prompt engineering - iterate before training",
                  "Collect diverse, representative training data",
                  "Include edge cases and failure modes in training",
                  "Hold out 10-20% of data for validation",
                  "Monitor model drift after deployment",
                  "Version your training data and models"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-red-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Don't
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Skip to fine-tuning without trying prompts first",
                  "Train on synthetic or low-quality data",
                  "Ignore evaluation metrics during training",
                  "Deploy without testing on held-out data",
                  "Forget to document training decisions",
                  "Mix training objectives (knowledge + behavior)"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
