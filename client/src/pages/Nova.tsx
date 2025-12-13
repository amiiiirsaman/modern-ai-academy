import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import TLDRBox from "@/components/TLDRBox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, Zap, Mic, Eye, Brain, TrendingUp, 
  Hammer, Monitor, Rocket, Shield, Code, Users,
  Clock, DollarSign, Target, CheckCircle
} from "lucide-react";

export default function Nova() {
  const invokeCode = `import boto3

bedrock = boto3.client(service_name='bedrock-runtime')

response = bedrock.invoke_model(
    modelId='amazon.nova-2-pro-v1',
    body='{"prompt": "Analyze this quarterly report...", "max_tokens_to_sample": 500}'
)

print(response['body'].read().decode('utf-8'))`;

  const forgeCode = `# Nova Forge - Custom Model Training Pipeline
import boto3
from datetime import datetime

forge_client = boto3.client('bedrock-forge')

# Create a custom training job
training_job = forge_client.create_training_job(
    jobName=f"my-custom-nova-{datetime.now().strftime('%Y%m%d')}",
    baseModelId="amazon.nova-2-pro-v1",
    trainingDataConfig={
        "s3Uri": "s3://my-bucket/training-data/",
        "dataType": "JSONL"
    },
    hyperParameters={
        "epochs": 3,
        "batchSize": 8,
        "learningRate": 1e-5,
        "warmupSteps": 100
    },
    preferenceTuning={
        "enabled": True,
        "method": "DPO",  # Direct Preference Optimization
        "preferenceDataUri": "s3://my-bucket/preferences/"
    },
    outputConfig={
        "s3Uri": "s3://my-bucket/models/output/"
    }
)

print(f"Training job started: {training_job['jobArn']}")`;

  const actCode = `# Nova Act - UI Automation Agent
from nova_act import NovaActClient, UIAction
import asyncio

async def automate_workflow():
    client = NovaActClient()
    
    # Create an automation session
    session = await client.create_session(
        target_url="https://app.example.com",
        viewport={"width": 1920, "height": 1080}
    )
    
    # Define the workflow using natural language
    workflow = await session.execute_workflow(
        instructions="""
        1. Log into the application using test credentials
        2. Navigate to the Reports section
        3. Generate a Q4 Financial Report
        4. Download the PDF and save to /reports/
        5. Log out and close the session
        """,
        credentials_secret="arn:aws:secretsmanager:us-east-1:xxx:secret/app-creds"
    )
    
    # Monitor execution
    async for step in workflow.stream_progress():
        print(f"Step {step.number}: {step.description}")
        print(f"  Status: {step.status}")
        if step.screenshot:
            step.screenshot.save(f"step_{step.number}.png")
    
    return workflow.result

# Run the automation
result = asyncio.run(automate_workflow())`;

  const kiroAgentCode = `# Kiro Autonomous Agent - Development Tasks
from kiro import KiroAgent, TaskSpec
import asyncio

async def autonomous_development():
    agent = KiroAgent(
        project_path="/workspace/my-app",
        capabilities=["code", "test", "deploy", "review"]
    )
    
    # Define a complex task
    task = TaskSpec(
        objective="Implement user authentication with OAuth2",
        requirements=[
            "Support Google and GitHub providers",
            "Store sessions in Redis",
            "Add rate limiting to login endpoints",
            "Write comprehensive tests",
            "Update API documentation"
        ],
        constraints=[
            "Use existing FastAPI patterns",
            "Maintain backwards compatibility",
            "No breaking changes to public APIs"
        ],
        deadline_hours=8
    )
    
    # Start autonomous execution
    execution = await agent.execute(task)
    
    # Monitor progress
    async for update in execution.stream():
        print(f"[{update.timestamp}] {update.phase}: {update.message}")
        
        if update.type == "code_change":
            print(f"  Modified: {update.files_changed}")
        elif update.type == "test_result":
            print(f"  Tests: {update.passed}/{update.total} passed")
        elif update.type == "review_request":
            # Agent can request human review for critical decisions
            approved = await get_human_approval(update.question)
            await execution.respond(approved)
    
    return execution.summary

result = asyncio.run(autonomous_development())`;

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
        <TLDRBox points={[
          "Nova 2 Pro outperforms GPT-4.1 in tool orchestration benchmarks",
          "Nova Forge enables building custom frontier models with your data",
          "Nova Act provides production-grade UI automation at scale",
          "Frontier Agents (Kiro, Security, DevOps) work autonomously for hours/days"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="heading-nova-family">The Nova 2 Family</h2>
          <p className="text-muted-foreground mb-6">
            Amazon Nova 2 is deeply integrated into the AWS ecosystem, especially Amazon Bedrock and AgentCore, offering the tightest integration with AWS services.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="card-nova-pro">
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
            
            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="card-nova-lite">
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
            
            <Card className="border-orange-500/30 bg-orange-500/5" data-testid="card-nova-sonic">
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
            
            <Card className="border-cyan-500/30 bg-cyan-500/5" data-testid="card-nova-omni">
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

        {/* Nova Advanced Capabilities - Tabbed Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Rocket className="w-6 h-6 text-amber-400" />
            Advanced Nova Capabilities
          </h2>
          <Badge className="mb-4 bg-amber-500/20 text-amber-300">re:Invent 2025</Badge>
          
          <Tabs defaultValue="forge" className="mt-6">
            <TabsList className="grid w-full grid-cols-3" data-testid="tabs-nova-advanced">
              <TabsTrigger value="forge" data-testid="tab-forge">
                <Hammer className="w-4 h-4 mr-2" />
                Nova Forge
              </TabsTrigger>
              <TabsTrigger value="act" data-testid="tab-act">
                <Monitor className="w-4 h-4 mr-2" />
                Nova Act
              </TabsTrigger>
              <TabsTrigger value="frontier" data-testid="tab-frontier">
                <Sparkles className="w-4 h-4 mr-2" />
                Frontier Agents
              </TabsTrigger>
            </TabsList>

            <TabsContent value="forge" className="mt-6">
              <Card className="border-amber-500/30 bg-amber-500/5 mb-6">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Hammer className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Nova Forge - Build Your Own Frontier Models</CardTitle>
                      <p className="text-sm text-muted-foreground">Industry-first open-training program</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Nova Forge is a first-of-its-kind program offering the easiest and most cost-effective way to build your own frontier models. It introduces industry-first open-training models where customers can use proprietary data and preferences at every phase of model training.
                  </p>
                  
                  <div className="grid gap-6 md:grid-cols-2 mb-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground flex items-center gap-2">
                        <Code className="w-4 h-4 text-amber-400" />
                        Open Training Approach
                      </h4>
                      <FeatureList features={[
                        "Full control over pre-training with your data",
                        "Custom preference alignment (RLHF/DPO)",
                        "Domain-specific vocabulary and tokenization",
                        "Proprietary data integration at all stages"
                      ]} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground flex items-center gap-2">
                        <Target className="w-4 h-4 text-amber-400" />
                        Key Benefits
                      </h4>
                      <FeatureList features={[
                        "Build models tailored to your industry",
                        "Maintain data sovereignty and IP control",
                        "Reduce costs vs third-party training",
                        "Accelerate custom model development"
                      ]} />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3 mb-6">
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Training Time</span>
                        </div>
                        <p className="text-2xl font-bold text-amber-400">Days</p>
                        <p className="text-xs text-muted-foreground">vs weeks with alternatives</p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Cost Savings</span>
                        </div>
                        <p className="text-2xl font-bold text-green-400">40-60%</p>
                        <p className="text-xs text-muted-foreground">vs external training</p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Data Security</span>
                        </div>
                        <p className="text-2xl font-bold text-blue-400">100%</p>
                        <p className="text-xs text-muted-foreground">data never leaves AWS</p>
                      </CardContent>
                    </Card>
                  </div>

                  <CodeBlock code={forgeCode} language="python" title="Nova Forge Training Pipeline" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="act" className="mt-6">
              <Card className="border-teal-500/30 bg-teal-500/5 mb-6">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                      <Monitor className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Nova Act - UI Automation Agents</CardTitle>
                      <p className="text-sm text-muted-foreground">Production-grade computer-use at scale</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Nova Act enables building and managing fleets of agents for automating production UI workflows. Powered by a custom Nova computer-use model, it provides high reliability, fastest time-to-value, and ease of implementation at scale.
                  </p>
                  
                  <div className="grid gap-4 md:grid-cols-3 mb-6">
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center mb-3">
                          <Users className="w-5 h-5 text-teal-400" />
                        </div>
                        <h4 className="font-semibold mb-2 text-foreground">Fleet Management</h4>
                        <p className="text-sm text-muted-foreground">
                          Build and manage fleets of UI automation agents operating across your enterprise applications.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center mb-3">
                          <Eye className="w-5 h-5 text-teal-400" />
                        </div>
                        <h4 className="font-semibold mb-2 text-foreground">Computer-Use Model</h4>
                        <p className="text-sm text-muted-foreground">
                          Custom Nova model trained specifically for understanding and interacting with user interfaces.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50">
                      <CardContent className="pt-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center mb-3">
                          <Rocket className="w-5 h-5 text-teal-400" />
                        </div>
                        <h4 className="font-semibold mb-2 text-foreground">Production Scale</h4>
                        <p className="text-sm text-muted-foreground">
                          High reliability for production UI workflows with enterprise-grade observability and governance.
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 mb-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Use Cases</h4>
                      <FeatureList features={[
                        "Automated testing across web applications",
                        "Legacy system integration without APIs",
                        "Data entry and form automation",
                        "Cross-application workflow orchestration",
                        "Compliance and audit automation"
                      ]} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Capabilities</h4>
                      <FeatureList features={[
                        "Natural language workflow definitions",
                        "Visual element recognition and interaction",
                        "Multi-step task execution with recovery",
                        "Secure credential management",
                        "Detailed execution logging and screenshots"
                      ]} />
                    </div>
                  </div>

                  <CodeBlock code={actCode} language="python" title="Nova Act - UI Automation Example" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="frontier" className="mt-6">
              <div className="mb-6">
                <p className="text-muted-foreground mb-6">
                  Frontier agents represent a new class of autonomous, massively scalable agents that work for hours or days without requiring intervention. These agents transform the software development lifecycle.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3 mb-6">
                <Card className="border-violet-500/30 bg-violet-500/5" data-testid="card-kiro">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">Kiro Autonomous Agent</CardTitle>
                        <Badge className="mt-1 bg-violet-500/20 text-violet-300">Development</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Accelerate development with a frontier agent that handles your tasks, so you can focus on what matters most.
                    </p>
                    <FeatureList features={[
                      "Autonomous task completion",
                      "Multi-hour/day workflows",
                      "Code generation and refactoring",
                      "Deep codebase understanding"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-red-500/30 bg-red-500/5" data-testid="card-security-agent">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">AWS Security Agent</CardTitle>
                        <Badge className="mt-1 bg-red-500/20 text-red-300">Security</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Proactively secure your applications with a frontier agent that scales security expertise from design to deployment.
                    </p>
                    <FeatureList features={[
                      "Proactive security scanning",
                      "Design-to-deployment coverage",
                      "Automated vulnerability remediation",
                      "Scales security expertise"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-emerald-500/30 bg-emerald-500/5" data-testid="card-devops-agent">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">AWS DevOps Agent</CardTitle>
                        <Badge className="mt-1 bg-emerald-500/20 text-emerald-300">Operations</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Drive operational excellence with a frontier agent that resolves and proactively prevents incidents.
                    </p>
                    <FeatureList features={[
                      "Incident resolution automation",
                      "Proactive incident prevention",
                      "Operational excellence at scale",
                      "Continuous improvement insights"
                    ]} />
                  </CardContent>
                </Card>
              </div>

              <Card className="border-violet-500/30 bg-violet-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-violet-400" />
                    How Frontier Agents Work
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 mb-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Autonomous Execution</h4>
                      <FeatureList features={[
                        "Work for hours or days without human intervention",
                        "Self-correcting with built-in error recovery",
                        "Request human approval only for critical decisions",
                        "Maintain context across long-running tasks"
                      ]} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Enterprise Integration</h4>
                      <FeatureList features={[
                        "Deep integration with AWS services",
                        "IAM-based access controls and audit logs",
                        "Secure secrets management",
                        "Observable with CloudWatch metrics"
                      ]} />
                    </div>
                  </div>

                  <CodeBlock code={kiroAgentCode} language="python" title="Kiro Autonomous Agent - Development Task" />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
