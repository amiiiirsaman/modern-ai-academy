import { NewBadge } from "@/components/NewBadge";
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
  // Shape follows the Bedrock RFT reward-function contract (docs, accessed 2026-12-06).
  // Synthetic payer example. Check the exact dataset schema for your base model in the
  // Bedrock user guide before running a job.
  const rftDataFormat = `# What the grader receives for each sampled response (JSON array)
# Bedrock samples several responses per prompt; your grader scores each one.
[{
  "id": "denial-0001",
  "messages": [
    {"role": "user", "content": "Map this denial note to a CARC code and one RARC code: 'Service not covered when billed without prior authorization on file.'"},
    {"role": "assistant", "content": "{\\"carc\\": \\"197\\", \\"rarc\\": \\"M62\\"}"}
  ],
  "metadata": {
    "reference_answer": {"carc": "197", "rarc_allowed": ["M62"]}
  }
}]`;

  const rftApiCode = `# Lambda reward function (RLVR): deterministic grader for the CARC/RARC task
import json

def lambda_handler(event, context):
    results = []
    for item in event:  # list of sampled responses
        ref = item["metadata"]["reference_answer"]
        try:
            out = json.loads(item["messages"][-1]["content"])
        except (ValueError, KeyError):
            out = {}
        carc_ok = 1.0 if out.get("carc") == ref["carc"] else 0.0
        rarc_ok = 1.0 if out.get("rarc") in ref["rarc_allowed"] else 0.0
        format_ok = 1.0 if out else 0.0
        results.append({
            "id": item["id"],
            "aggregate_reward_score": 0.6 * carc_ok + 0.3 * rarc_ok + 0.1 * format_ok,
            "metrics_list": [
                {"name": "carc_exact", "value": carc_ok, "type": "Reward"},
                {"name": "rarc_valid", "value": rarc_ok, "type": "Metric"},
            ],
        })
    return results

# Create the job in the Bedrock console (Custom models > Reinforcement fine-tuning)
# or via CreateModelCustomizationJob; see
# docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html`;

  const sftDataFormat = `# Supervised fine-tuning data (JSONL), synthetic payer example
# The exact schema varies by base model (prompt/completion or messages);
# check the Bedrock user guide for the model you tune.

{"prompt": "Extract the medical-necessity criteria from this policy section as JSON: <policy text: lumbar fusion, section 3>",
 "completion": "{\\"procedure\\": \\"lumbar spinal fusion\\", \\"criteria\\": [\\"6 months failed conservative therapy\\", \\"imaging confirms instability\\"], \\"exclusions\\": [\\"active infection\\"]}"}

{"prompt": "Extract the medical-necessity criteria from this policy section as JSON: <policy text: sleep study, section 2>",
 "completion": "{\\"procedure\\": \\"attended polysomnography\\", \\"criteria\\": [\\"home study inconclusive or contraindicated\\"], \\"exclusions\\": []}"}`;

  const continuedPretrainingCode = `import boto3

bedrock = boto3.client('bedrock')

# Create Continued Pre-training job
response = bedrock.create_model_customization_job(
    jobName="domain-pretraining-payer-policy",
    baseModelIdentifier="<supported-base-model-id>",  # check Bedrock console; Legacy-state models cannot start new jobs
    customizationType="CONTINUED_PRE_TRAINING",
    trainingDataConfig={
        "s3Uri": "s3://my-bucket/payer-policy-corpus/",
        # Unlabeled, de-identified domain text: medical policies, provider manuals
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
      method: "Prompt / context engineering",
      dataRequired: "None (an eval set)",
      trainingTime: "None",
      cost: "Lowest",
      useCase: "Start here: prompts, retrieval, tools, caching",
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
      method: "Distillation",
      dataRequired: "Prompts; teacher model labels them",
      trainingTime: "Hours",
      cost: "Medium",
      useCase: "Same quality from a smaller, cheaper model at scale",
      accuracy: "Near teacher on the task",
    },
    {
      method: "Supervised Fine-tuning",
      dataRequired: "A few hundred expert-validated examples to start; grow until held-out eval stops improving",
      trainingTime: "Hours",
      cost: "Medium",
      useCase: "Format, style, domain",
      accuracy: "Better",
    },
    {
      method: "Continued Pre-training",
      dataRequired: "Large domain corpus; check the model-specific minimum",
      trainingTime: "Days",
      cost: "High",
      useCase: "New domain knowledge",
      accuracy: "Better",
    },
    {
      method: "RFT (reward-graded RL)",
      dataRequired: "Prompts + grader (Lambda or model judge)",
      trainingTime: "Hours-Days",
      cost: "Medium-High",
      useCase: "Tasks with checkable answers; rule following",
      accuracy: "Task-dependent",
    },
    {
      method: "RLHF / DPO",
      dataRequired: "Human preference pairs",
      trainingTime: "Days",
      cost: "High",
      useCase: "Style and preference alignment; mostly provider-side or open-weight",
      accuracy: "Task-dependent",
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
          "Default order: context engineering first, distillation for cost at scale, fine-tuning last",
          "RFT optimizes against a grader you write (Lambda or model judge); RLHF learns a reward model from human preferences. They are different tools",
          "On Bedrock, RFT supports a short list of base models (Nova 2 Lite, gpt-oss-20B and Qwen3 32B, a superseded Qwen generation, as of Dec 2026); Claude 5.5 fine-tuning on Bedrock is to confirm",
          "Gate every customization with a before and after eval on a held-out set; train on PHI only in HIPAA-eligible services, de-identified where possible"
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
                    <TableHead>RFT (reward-graded RL) <NewBadge kind="updated" /></TableHead>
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
                    <TableCell>Only as good as the grader: a weak grader gets gamed (reward hacking). Needs checkable success criteria</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Who Runs It</TableCell>
                    <TableCell>
                      <Badge className="bg-green-500/20 text-green-300">You (API user)</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-500/20 text-yellow-300">You, via managed RFT (Bedrock, OpenAI), or provider-side</Badge>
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
            Fine-tuning Options by Model Family (Dec 2026)
           <NewBadge kind="updated" /></h2>
          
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
                        <strong>Bedrock fine-tuning</strong> was offered for Claude 3 Haiku, now retired. Fine-tuning for the 5.5 generation: <strong>to confirm</strong> with AWS or Anthropic.<br/>
                        Plan on prompts, retrieval, caching and distillation for Claude.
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
                        Available for selected current models (varies by model and tier)
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-500/20 text-yellow-300">Managed SFT</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Open weights (Amazon Ergo, Muse Spark Open, Mistral Large 4, Qwen4, Gemma 4)</TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground">
                        Full SFT, LoRA, QLoRA and RL yourself (Hugging Face, Axolotl), or managed on Databricks AI Runtime and Foundry Managed/Programmed Training (preview). Llama is legacy.<br/>
                        Bedrock RFT supports gpt-oss-20B and Qwen3 32B (per Bedrock docs, accessed 2026-12-06).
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
                        Nova 2 Lite supports Bedrock RFT and SFT. <strong>Nova Forge</strong> (kept through the Nova wind-down): earlier checkpoints, multi-phase post-training (continued pre-training + SFT + RL)
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-purple-500/20 text-purple-300">Advanced</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Microsoft Foundry / Databricks <NewBadge /></TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground">
                        Foundry Managed Training and Programmed Training: SFT and RL on supported open-weight models (preview, Ignite 2026). Databricks AI Runtime: fine-tuning and RL of custom models on serverless GPUs.
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-500/20 text-green-300">Managed, open-weight</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* Default order, distillation, eval and PHI */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" data-testid="heading-order">
            <TrendingUp className="w-6 h-6 text-green-400" />
            Default Order of Operations <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">1. Context engineering</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Prompts, retrieval, tools and memory. Cheaper than ever: 1M context, cache reads at 2.5 to 5% of base input on top Claude models, structured outputs for format.
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">2. Distillation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  A large teacher model labels your prompts; a smaller student is trained on its outputs to cut cost per call at volume. Bedrock offers model distillation (confirm current teacher and student support per model); open weights (Ergo, Qwen4, Gemma 4) can be distilled and self-hosted.
                </p>
              </CardContent>
            </Card>
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">3. Fine-tuning last</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  SFT for format, style or narrow domains; RFT when success can be checked by a grader. Expect to redo it when the base model is retired.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-400" />
                  Eval gate before and after
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Baseline the best prompt-only setup on a held-out, expert-labeled set first",
                  "Ship the tuned model only if it beats that baseline on the same set, at acceptable cost",
                  "Re-run the set when the base model, data or grader changes"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-rose-500/30 bg-rose-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                  PHI in training data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Train only in services covered by the BAA (Amazon Bedrock and SageMaker AI are HIPAA eligible); preview services are out of scope",
                  "De-identify where the task allows (HIPAA Safe Harbor or Expert Determination)",
                  "A tuned model can memorize training text: restrict who can invoke it and log access",
                  "Client data trains only that client's model unless the contract says otherwise"
                ]} />
              </CardContent>
            </Card>
          </div>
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
                  Use SFT When You Have... <NewBadge kind="updated" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "A few hundred high-quality, expert-validated examples to start, and a held-out eval set",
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
                SFT Will NOT Fix... <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                SFT teaches the model what to output, not how to reason. It will not fix deep reasoning gaps, multi-tool planning, or long-horizon decision-making. For tasks with checkable answers, consider RFT. Otherwise these come from:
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
          <h2 className="text-2xl font-bold mb-6" data-testid="heading-decision">Customization Decision Framework <NewBadge kind="updated" /></h2>
          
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
                          m.cost === 'Lowest' ? 'bg-green-500/20 text-green-300' :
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
                  Start here. Lowest cost and no training; the cost is tokens and engineering time.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">No training</Badge>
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
                  <Badge variant="outline">Eval-gated</Badge>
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
                RFT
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
                      <CardTitle className="text-xl flex items-center gap-2">Reinforcement Fine-tuning (RFT) <NewBadge kind="updated" /></CardTitle>
                      <p className="text-sm text-muted-foreground">Reward functions grade sampled responses</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Bedrock samples several responses per training prompt, scores each with your reward function, and updates the model with Group Relative Policy Optimization (GRPO). Reward functions are Lambda graders for checkable answers (RLVR) or a Bedrock-hosted model as judge for subjective criteria (RLAIF); a Lambda can combine several checks. AWS reports accuracy gains of up to 66% on average over base models (AWS-reported, task-dependent).
                  </p>

                  <div className="grid gap-4 md:grid-cols-3 mb-6">
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-green-400" />
                          <span className="text-sm font-medium">Reward</span>
                        </div>
                        <p className="text-2xl font-bold text-green-400" data-testid="stat-accuracy">Grader</p>
                        <p className="text-xs text-muted-foreground">Lambda code or model judge</p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-blue-400" />
                          <span className="text-sm font-medium">Start size</span>
                        </div>
                        <p className="text-2xl font-bold text-blue-400">100-200</p>
                        <p className="text-xs text-muted-foreground">examples (AWS guidance), then scale</p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-purple-400" />
                          <span className="text-sm font-medium">Base models</span>
                        </div>
                        <p className="text-2xl font-bold text-purple-400">3</p>
                        <p className="text-xs text-muted-foreground">Nova 2 Lite, gpt-oss-20B, Qwen3 32B (superseded generation, still the Bedrock option; Dec 2026)</p>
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
                          "Success can be checked: a code, a value, a format, a rule",
                          "Many valid answers, some clearly better",
                          "Adherence to complex business rules (for example payer policy criteria)",
                          "Baseline reward is above zero (if near 0%, do SFT first; if above 95%, RFT may be unnecessary)"
                        ]} />
                      </CardContent>
                    </Card>

                    <Card className="border-purple-500/30 bg-purple-500/5">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Brain className="w-5 h-5 text-purple-400" />
                          Watch For
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <FeatureList features={[
                          "Reward hacking: the model learns the grader's blind spots",
                          "Overfitting: training reward rises while validation reward falls",
                          "Slow graders: keep each Lambda call to seconds",
                          "Model-judge graders need validation against human labels"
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
                          <span>Baseline the base model on a held-out set with the same grader</span>
                        </li>
                        <li className="flex gap-3">
                          <Badge variant="outline" className="shrink-0">2</Badge>
                          <span>Write the reward function (start from a console template or your own Lambda) and test it on known good and bad answers</span>
                        </li>
                        <li className="flex gap-3">
                          <Badge variant="outline" className="shrink-0">3</Badge>
                          <span>Prepare prompts with reference answers in metadata, de-identified, in S3 (or use existing invocation logs)</span>
                        </li>
                        <li className="flex gap-3">
                          <Badge variant="outline" className="shrink-0">4</Badge>
                          <span>Create the RFT job in Bedrock (Custom models), starting with 100-200 examples</span>
                        </li>
                        <li className="flex gap-3">
                          <Badge variant="outline" className="shrink-0">5</Badge>
                          <span>Monitor average reward and validation reward; promote only if the tuned model beats the baseline</span>
                        </li>
                      </ol>
                    </CardContent>
                  </Card>

                  <div className="space-y-4">
                    <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={rftDataFormat} language="json" title="Reward function input (payer example)" /></div>
                    <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={rftApiCode} language="python" title="Lambda grader" /></div>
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
                      <h4 className="font-semibold mb-3 text-foreground">Requirements <NewBadge kind="updated" /></h4>
                      <FeatureList features={[
                        "Start with a few hundred high-quality, expert-validated examples, grow the set until the held-out eval stops improving, and check the model-specific minimum in the Bedrock user guide",
                        "High-quality prompt-completion pairs",
                        "Representative of production use cases",
                        "Balanced across categories",
                        "Validated for accuracy"
                      ]} />
                    </div>
                  </div>

                  <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={sftDataFormat} language="python" title="SFT Training Data Format" /></div>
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
                      <h4 className="font-semibold mb-3 text-foreground">Requirements <NewBadge kind="updated" /></h4>
                      <FeatureList features={[
                        "Large domain corpus; check the model-specific minimum in the Bedrock user guide",
                        "Clean, representative, de-identified corpus",
                        "No labels needed: raw text works",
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
                        <p className="text-2xl font-bold text-green-400">Large</p>
                        <p className="text-xs text-muted-foreground">check the model-specific minimum</p>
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

                  <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={continuedPretrainingCode} language="python" title="Continued Pre-training Example" /></div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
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
                  "Start with prompt and context engineering; iterate before training",
                  "Collect diverse, representative training data",
                  "Include edge cases and failure modes in training",
                  "Hold out 10-20% of data for validation",
                  "Monitor model drift after deployment",
                  "Version your training data and models",
                  "Keep training data in HIPAA-eligible services, de-identified where possible"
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
                  "Train on unvalidated synthetic or low-quality data",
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
