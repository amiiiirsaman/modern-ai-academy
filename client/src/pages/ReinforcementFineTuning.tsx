import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { 
  Brain, Zap, DollarSign, Clock, Target, TrendingUp,
  CheckCircle, AlertTriangle, ArrowRight, BarChart3,
  Users, ThumbsUp, ThumbsDown, Sparkles
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ReinforcementFineTuning() {
  const rlhfCode = `# RLHF Training Pipeline
from transformers import AutoModelForCausalLM, AutoTokenizer
from trl import PPOTrainer, PPOConfig, AutoModelForCausalLMWithValueHead
from trl import RewardTrainer, RewardConfig
import torch

# Stage 1: Supervised Fine-Tuning (SFT)
# Train on demonstration data (100-1K high-quality examples)
sft_model = AutoModelForCausalLM.from_pretrained("meta-llama/Llama-3.1-8B")
tokenizer = AutoTokenizer.from_pretrained("meta-llama/Llama-3.1-8B")

# Fine-tune on demonstrations
trainer = SFTTrainer(
    model=sft_model,
    train_dataset=demonstrations,  # 100-1K examples
    dataset_text_field="text",
    max_seq_length=2048,
)
trainer.train()

# Stage 2: Reward Model Training
# Train on human preference comparisons (1K-10K pairs)
reward_model = AutoModelForSequenceClassification.from_pretrained(
    "meta-llama/Llama-3.1-8B",
    num_labels=1  # Single scalar reward
)

reward_trainer = RewardTrainer(
    model=reward_model,
    tokenizer=tokenizer,
    train_dataset=preference_dataset,  # 1K-10K comparison pairs
    # Each sample: (prompt, chosen_response, rejected_response)
)
reward_trainer.train()

# Stage 3: RL Training with PPO
# Optimize policy using the reward model
ppo_config = PPOConfig(
    learning_rate=1e-5,
    batch_size=64,
    mini_batch_size=8,
    gradient_accumulation_steps=4,
    ppo_epochs=4,
    kl_penalty="kl",  # KL divergence penalty to prevent reward hacking
    init_kl_coef=0.2,
)

ppo_model = AutoModelForCausalLMWithValueHead.from_pretrained(sft_model)
ppo_trainer = PPOTrainer(
    config=ppo_config,
    model=ppo_model,
    tokenizer=tokenizer,
    ref_model=sft_model,  # Reference for KL penalty
)

# Training loop
for batch in ppo_dataloader:
    query_tensors = batch["input_ids"]
    
    # Generate responses
    response_tensors = ppo_trainer.generate(query_tensors)
    
    # Compute rewards
    rewards = compute_rewards(reward_model, query_tensors, response_tensors)
    
    # PPO update
    stats = ppo_trainer.step(query_tensors, response_tensors, rewards)`;

  const dpoCode = `# Direct Preference Optimization (DPO)
# Simpler alternative to RLHF - no reward model needed
from trl import DPOTrainer, DPOConfig

# DPO directly optimizes from preference pairs
dpo_config = DPOConfig(
    beta=0.1,  # Controls deviation from reference model
    learning_rate=5e-7,
    max_length=1024,
    max_prompt_length=512,
)

# Preference dataset format:
# {
#     "prompt": "Explain quantum computing",
#     "chosen": "Quantum computing uses quantum bits...",  # Preferred
#     "rejected": "It's like a really fast computer..."   # Not preferred
# }

dpo_trainer = DPOTrainer(
    model=sft_model,
    ref_model=sft_model,  # Reference for regularization
    train_dataset=preference_dataset,
    tokenizer=tokenizer,
    args=dpo_config,
)

dpo_trainer.train()

# Key advantages over RLHF:
# - No reward model to train (saves 30-50% of cost)
# - Simpler training loop (standard supervised learning)
# - More stable convergence (no RL instability)
# - 85-93% of RLHF quality at 20-50% of the cost`;

  const bedrockRftCode = `# Amazon Bedrock Reinforcement Fine-Tuning
import boto3

bedrock = boto3.client('bedrock')

# Create a fine-tuning job with reinforcement learning
response = bedrock.create_model_customization_job(
    jobName='customer-support-rft',
    customModelName='customer-support-agent-v1',
    baseModelIdentifier='amazon.nova-2-pro-v1',
    roleArn='arn:aws:iam::123456789:role/BedrockFineTuningRole',
    
    # Reinforcement fine-tuning configuration
    customizationType='REINFORCEMENT_FINE_TUNING',
    
    trainingDataConfig={
        's3Uri': 's3://my-bucket/training-data/',
        # Training data format for RFT:
        # {
        #     "prompt": "How do I reset my password?",
        #     "chosen": "I'll help you reset your password...",
        #     "rejected": "Have you tried turning it off and on?"
        # }
    },
    
    validationDataConfig={
        's3Uri': 's3://my-bucket/validation-data/'
    },
    
    outputDataConfig={
        's3Uri': 's3://my-bucket/output/'
    },
    
    hyperParameters={
        'epochCount': '3',
        'batchSize': '8',
        'learningRate': '0.00005',
        'beta': '0.1',  # DPO beta parameter
    }
)

# Monitor job progress
job_arn = response['jobArn']
status = bedrock.get_model_customization_job(jobIdentifier=job_arn)
print(f"Status: {status['status']}")

# After completion, the custom model is available
# Model ARN: arn:aws:bedrock:us-east-1:123456789:custom-model/customer-support-agent-v1`;

  const costComparison = [
    { method: "RLHF (Full)", sftData: "100-1K", prefData: "1K-10K", totalCost: "$35K-$270K", time: "4-8 weeks", quality: "95%+" },
    { method: "DPO", sftData: "100-1K", prefData: "1K-10K", totalCost: "$5K-$50K", time: "1-2 weeks", quality: "85-93%" },
    { method: "ORPO", sftData: "100-1K", prefData: "1K-5K", totalCost: "$3K-$30K", time: "1 week", quality: "80-90%" },
    { method: "SFT Only", sftData: "1K-10K", prefData: "-", totalCost: "$1K-$10K", time: "2-3 days", quality: "70-85%" },
    { method: "Bedrock RFT", sftData: "100-500", prefData: "500-2K", totalCost: "$2K-$20K", time: "1-3 days", quality: "85-92%" },
  ];

  const rlhfStages = [
    { stage: "SFT Data Collection", examples: "100-1K", cost: "$1K-$50K", time: "1-2 weeks" },
    { stage: "SFT Training", examples: "-", cost: "$50-$500", time: "1-24 hours" },
    { stage: "Response Generation", examples: "1K-10K prompts", cost: "$500-$5K", time: "1-3 days" },
    { stage: "Human Preference Labeling", examples: "1K-10K pairs", cost: "$5K-$100K", time: "2-4 weeks" },
    { stage: "Reward Model Training", examples: "-", cost: "$500-$5K", time: "1-3 days" },
    { stage: "PPO Training", examples: "-", cost: "$5K-$50K", time: "1-2 weeks" },
  ];

  return (
    <PageLayout>
      <ContentPage
        title="Reinforcement Fine-Tuning (RFT)"
        subtitle="Comprehensive guide to RLHF, DPO, and preference-based model alignment for production AI systems."
        badge="Advanced Training"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "GenAI", href: "/genai" },
          { label: "Reinforcement Fine-Tuning", href: "/genai/rft" },
        ]}
      >
        {/* Overview Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="heading-overview">
            Why Reinforcement Fine-Tuning?
          </h2>
          <p className="text-muted-foreground mb-6">
            Reinforcement Fine-Tuning (RFT) aligns model behavior with human preferences and values. 
            Unlike supervised fine-tuning which teaches what to say, RFT teaches how to be helpful, 
            harmless, and honest. It's how ChatGPT, Claude, and other assistants became useful conversational AI.
          </p>
          
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="stat-improvement">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-purple-400">30-50%</div>
                <p className="text-sm text-muted-foreground">Helpfulness Improvement</p>
              </CardContent>
            </Card>
            <Card className="border-green-500/30 bg-green-500/5" data-testid="stat-harmful">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-green-400">&lt;5%</div>
                <p className="text-sm text-muted-foreground">Harmful Outputs</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="stat-satisfaction">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-blue-400">85-95%</div>
                <p className="text-sm text-muted-foreground">User Satisfaction</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5" data-testid="stat-bedrock">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-cyan-400">66%</div>
                <p className="text-sm text-muted-foreground">Bedrock RFT Gains</p>
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-border/50" data-testid="card-success-stories">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                Success Stories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2">ChatGPT</h4>
                  <p className="text-sm text-muted-foreground">RLHF-aligned GPT-3.5 achieved 85-95% user satisfaction, &lt;5% harmful outputs, and 100M+ users within months of launch.</p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2">Claude</h4>
                  <p className="text-sm text-muted-foreground">Constitutional AI + RLHF training created one of the most helpful and harmless assistants, trusted by enterprises.</p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2">Llama 2 Chat</h4>
                  <p className="text-sm text-muted-foreground">Open-source RLHF training data and process enabled community alignment of open models.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* RLHF Deep Dive */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-400" />
            RLHF: The Three-Stage Process
          </h2>
          
          <Tabs defaultValue="overview" className="mb-6">
            <TabsList data-testid="tabs-rlhf">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="stages">Stage Details</TabsTrigger>
              <TabsTrigger value="code">Implementation</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                    <span className="text-lg font-bold text-purple-400">1</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Supervised Fine-Tuning (SFT)</h4>
                    <p className="text-sm text-muted-foreground">Train on 100-1K high-quality demonstrations to create a baseline model that knows how to respond helpfully.</p>
                  </div>
                  <Badge className="bg-purple-500/20 text-purple-300 shrink-0">$50-$500</Badge>
                </div>
                
                <ArrowRight className="w-6 h-6 mx-auto text-muted-foreground" />
                
                <div className="flex items-center gap-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                    <span className="text-lg font-bold text-blue-400">2</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Reward Model Training</h4>
                    <p className="text-sm text-muted-foreground">Train a model to predict human preferences from 1K-10K comparison pairs (chosen vs rejected responses).</p>
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-300 shrink-0">$5K-$100K</Badge>
                </div>
                
                <ArrowRight className="w-6 h-6 mx-auto text-muted-foreground" />
                
                <div className="flex items-center gap-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0">
                    <span className="text-lg font-bold text-green-400">3</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">PPO Training (RL Optimization)</h4>
                    <p className="text-sm text-muted-foreground">Use the reward model to optimize the policy with Proximal Policy Optimization while staying close to the SFT model.</p>
                  </div>
                  <Badge className="bg-green-500/20 text-green-300 shrink-0">$5K-$50K</Badge>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="stages">
              <Card className="border-border/50 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Stage</TableHead>
                      <TableHead>Data Required</TableHead>
                      <TableHead className="text-right">Cost</TableHead>
                      <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rlhfStages.map((stage) => (
                      <TableRow key={stage.stage}>
                        <TableCell className="font-medium">{stage.stage}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{stage.examples}</TableCell>
                        <TableCell className="text-right font-mono text-sm">{stage.cost}</TableCell>
                        <TableCell className="text-right text-sm">{stage.time}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
            
            <TabsContent value="code">
              <CodeBlock code={rlhfCode} language="python" title="Full RLHF Training Pipeline" />
            </TabsContent>
          </Tabs>
        </section>

        {/* DPO Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Zap className="w-6 h-6 text-yellow-400" />
            Direct Preference Optimization (DPO)
          </h2>
          <p className="text-muted-foreground mb-6">
            DPO is a simpler, more stable alternative to RLHF. It directly optimizes from preference pairs 
            without training a separate reward model or using RL, achieving 85-93% of RLHF quality at 
            20-50% of the cost.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <CardTitle className="text-lg">DPO Advantages</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "No reward model needed (saves 30-50%)",
                  "Simpler training loop (standard supervised)",
                  "More stable convergence (no RL instability)",
                  "Faster iteration (days vs weeks)",
                  "Easier to debug and interpret"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-red-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  <CardTitle className="text-lg">RLHF Challenges</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Complex three-stage process",
                  "RL training can diverge (20-40% failure)",
                  "Requires RL expertise",
                  "Expensive labeling ($5K-$100K)",
                  "Risk of reward hacking"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <CodeBlock code={dpoCode} language="python" title="DPO Training (Simpler Alternative)" />
        </section>

        {/* Cost Comparison */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-green-400" />
            Method Comparison
          </h2>
          
          <Card className="border-border/50 mb-6 overflow-hidden" data-testid="table-cost-comparison">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>SFT Data</TableHead>
                    <TableHead>Preference Data</TableHead>
                    <TableHead className="text-right">Total Cost</TableHead>
                    <TableHead className="text-right">Time</TableHead>
                    <TableHead className="text-right">Quality</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costComparison.map((method) => (
                    <TableRow key={method.method}>
                      <TableCell className="font-medium">{method.method}</TableCell>
                      <TableCell className="text-sm">{method.sftData}</TableCell>
                      <TableCell className="text-sm">{method.prefData}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{method.totalCost}</TableCell>
                      <TableCell className="text-right text-sm">{method.time}</TableCell>
                      <TableCell className="text-right">
                        <Badge className={`${method.quality.includes('95') ? 'bg-green-500/20 text-green-300' : 'bg-blue-500/20 text-blue-300'}`}>
                          {method.quality}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* Amazon Bedrock RFT */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-cyan-400" />
            Amazon Bedrock Reinforcement Fine-Tuning
          </h2>
          <p className="text-muted-foreground mb-6">
            Amazon Bedrock offers managed reinforcement fine-tuning that delivers up to 66% accuracy gains 
            for domain-specific tasks. No infrastructure management, automatic hyperparameter tuning, and 
            enterprise-grade security.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-6 h-6 text-cyan-400" />
                  <h4 className="font-semibold">Fully Managed</h4>
                </div>
                <p className="text-sm text-muted-foreground">No GPU infrastructure. Upload data to S3, define job, get fine-tuned model.</p>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                  <h4 className="font-semibold">66% Accuracy Gains</h4>
                </div>
                <p className="text-sm text-muted-foreground">Demonstrated improvements on domain-specific tasks vs base models.</p>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-6 h-6 text-green-400" />
                  <h4 className="font-semibold">Fast Turnaround</h4>
                </div>
                <p className="text-sm text-muted-foreground">Fine-tuning jobs complete in 1-3 days depending on data size.</p>
              </CardContent>
            </Card>
          </div>
          
          <CodeBlock code={bedrockRftCode} language="python" title="Bedrock Reinforcement Fine-Tuning" />
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-yellow-400" />
            Best Practices
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-400" />
                  Data Quality
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "High-quality SFT data (100-1K diverse examples)",
                  "Multiple labelers per comparison (3-5)",
                  "Clear annotation guidelines",
                  "Representative prompt distribution",
                  "Regular labeler calibration"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-4 h-4 text-green-400" />
                  Training Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Start with DPO for most applications",
                  "Use RLHF only for highest-stakes tasks",
                  "Monitor for reward hacking",
                  "Maintain KL constraint to SFT model",
                  "Validate on held-out preferences"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* When to Use */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">When to Use Each Method</h2>
          
          <div className="space-y-4">
            <Card className="border-purple-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-purple-500/20 text-purple-300 shrink-0">Full RLHF</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Highest-stakes applications requiring maximum alignment quality</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Use when:</span> Safety-critical, consumer-facing, unlimited budget</p>
                    <p className="text-sm"><span className="font-medium text-yellow-400">Example:</span> ChatGPT, Claude, production assistants</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-blue-500/20 text-blue-300 shrink-0">DPO</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Best cost-performance for most enterprise applications</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Use when:</span> Limited RL expertise, faster iteration needed</p>
                    <p className="text-sm"><span className="font-medium text-yellow-400">Example:</span> Internal tools, customer support, domain-specific assistants</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-cyan-500/20 text-cyan-300 shrink-0">Bedrock RFT</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Managed solution for AWS environments with no ML infrastructure</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Use when:</span> AWS-native, minimal ML ops overhead desired</p>
                    <p className="text-sm"><span className="font-medium text-yellow-400">Example:</span> Enterprise agents, regulatory compliance, quick POCs</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
