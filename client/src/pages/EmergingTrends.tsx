import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { TrendingUp, Eye, Mic, Video, Brain, Network, Zap, Globe, Layers, Users, Cpu, Server, Smartphone, AlertTriangle, CheckCircle, FileText, Scissors, Filter } from "lucide-react";

const multiModalCapabilities = [
  {
    modality: "Vision",
    capabilities: ["Document understanding", "Visual inspection", "Visual Q&A"],
    models: ["GPT-4V", "Claude 3", "Gemini Pro Vision"],
    useCases: "Manufacturing QC, document processing, retail analytics"
  },
  {
    modality: "Audio",
    capabilities: ["Transcription", "Audio analysis", "Voice assistants"],
    models: ["Whisper", "Deepgram", "AssemblyAI"],
    useCases: "Call centers, accessibility, content creation"
  },
  {
    modality: "Video",
    capabilities: ["Content moderation", "Sports analytics", "Surveillance"],
    models: ["Twelve Labs", "Google Video AI", "AWS Rekognition"],
    useCases: "Security, media, entertainment, retail"
  }
];

const autonomousLearning = [
  {
    type: "Continuous Learning",
    description: "Agents improve from interactions without explicit retraining",
    benefit: "10-30% accuracy improvement over time",
    challenge: "Preventing drift and maintaining safety"
  },
  {
    type: "Self-Improvement",
    description: "Agents identify and address their own weaknesses",
    benefit: "Reduced maintenance overhead",
    challenge: "Validating improvements are beneficial"
  },
  {
    type: "Knowledge Accumulation",
    description: "Build and refine knowledge bases from experience",
    benefit: "Compound learning effects",
    challenge: "Knowledge quality assurance"
  },
  {
    type: "Reinforcement Learning",
    description: "Learn optimal behaviors through trial and reward",
    benefit: "Discovery of novel strategies",
    challenge: "Reward specification and safety"
  }
];

const scalePatterns = [
  {
    scale: "Massive Systems",
    agents: "1,000+",
    coordination: "Hierarchical orchestration",
    challenges: "Communication overhead, emergent behaviors"
  },
  {
    scale: "Distributed Networks",
    agents: "100-1,000",
    coordination: "Peer-to-peer + central registry",
    challenges: "Consistency, fault tolerance"
  },
  {
    scale: "Enterprise Teams",
    agents: "10-100",
    coordination: "Centralized orchestrator",
    challenges: "Role clarity, conflict resolution"
  }
];

const communicationProtocols = [
  { protocol: "MCP", focus: "Tool/resource access", adopters: "Claude, Cursor, IDEs" },
  { protocol: "ACP", focus: "Agent-to-agent messaging", adopters: "Multi-framework systems" },
  { protocol: "Agenspy", focus: "Enterprise multi-protocol", adopters: "Cross-vendor integration" }
];

const edgeDeployment = {
  fundamentals: [
    { name: "On-Device Inference", desc: "Run models directly on edge devices without cloud connectivity", benefit: "Zero latency, privacy" },
    { name: "Model Compression", desc: "Quantization, pruning, distillation to reduce model size", benefit: "10-100x size reduction" },
    { name: "Hybrid Architecture", desc: "Split processing between edge and cloud based on complexity", benefit: "Best of both worlds" },
    { name: "Offline Capability", desc: "Full functionality without network connectivity", benefit: "Mission-critical reliability" }
  ],
  design: [
    { name: "Tiered Inference", desc: "Small models on-device, complex queries to cloud", tradeoff: "Latency vs. capability" },
    { name: "Model Caching", desc: "Cache frequently-used models and responses locally", tradeoff: "Storage vs. performance" },
    { name: "Adaptive Quality", desc: "Adjust model precision based on device capabilities", tradeoff: "Quality vs. availability" },
    { name: "Federated Learning", desc: "Train models across devices without centralizing data", tradeoff: "Privacy vs. training speed" }
  ],
  inference: [
    { technique: "INT8 Quantization", speedup: "2-4x", accuracy: "< 1% loss" },
    { technique: "INT4 Quantization", speedup: "4-8x", accuracy: "1-3% loss" },
    { technique: "Knowledge Distillation", speedup: "10-50x", accuracy: "2-5% loss" },
    { technique: "Speculative Decoding", speedup: "2-3x", accuracy: "Lossless" }
  ]
};

const contextEngineering = {
  windowStrategies: [
    { name: "Sliding Window", desc: "Keep most recent N tokens, drop oldest", useCase: "Long conversations" },
    { name: "Summary Compression", desc: "Periodically summarize and compress old context", useCase: "Extended sessions" },
    { name: "Hierarchical Chunking", desc: "Organize context by importance and recency", useCase: "Complex documents" },
    { name: "Retrieval Augmentation", desc: "Store context externally, retrieve as needed", useCase: "Large knowledge bases" }
  ],
  pruning: [
    { technique: "Attention-Based", desc: "Remove tokens with lowest attention scores", efficiency: "30-50% reduction" },
    { technique: "Semantic Deduplication", desc: "Remove redundant or repetitive content", efficiency: "20-40% reduction" },
    { technique: "Task-Relevant Filtering", desc: "Keep only context relevant to current task", efficiency: "40-60% reduction" },
    { technique: "Token Merging", desc: "Merge similar tokens into representative embeddings", efficiency: "25-45% reduction" }
  ],
  hierarchical: [
    { level: "System", desc: "Persistent instructions and persona", priority: "Always retained" },
    { level: "Session", desc: "Current conversation goals and state", priority: "High retention" },
    { level: "Working", desc: "Active task context and intermediate results", priority: "Medium retention" },
    { level: "Reference", desc: "Supporting documents and examples", priority: "Retrieved on demand" }
  ]
};

export default function EmergingTrends() {
  return (
    <PageLayout>
      <ContentPage
        title="Emerging Trends in Agentic AI"
        subtitle="Multi-modal agents, autonomous learning, massive scale, and the future of agent ecosystems."
        badge="Chapter 19"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced" },
          { label: "Emerging Trends", href: "/advanced/trends" },
        ]}
      >
        <TLDRBox points={[
          "Multi-modal: Vision (GPT-4V, Claude 3), Audio (Whisper), Video (Twelve Labs) - unified reasoning across modalities",
          "Autonomous learning: 10-30% accuracy improvement over time through continuous learning and self-improvement",
          "Edge deployment: INT4 quantization (4-8x speedup), knowledge distillation (10-50x size reduction) enable on-device inference",
          "Context engineering: Hierarchical context (System/Session/Working/Reference), pruning techniques (30-60% reduction)",
          "Scale & protocols: 1,000+ agent systems, MCP (tools), ACP (agent messaging) for cross-vendor collaboration"
        ]} />

        <Tabs defaultValue="multimodal" className="mb-12">
          <div className="space-y-2 mb-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="multimodal" data-testid="tab-multimodal">Multi-Modal</TabsTrigger>
              <TabsTrigger value="learning" data-testid="tab-learning">Learning</TabsTrigger>
              <TabsTrigger value="scale" data-testid="tab-scale">Scale</TabsTrigger>
            </TabsList>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="protocols" data-testid="tab-protocols">Protocols</TabsTrigger>
              <TabsTrigger value="edge" data-testid="tab-edge">Edge Deployment</TabsTrigger>
              <TabsTrigger value="context" data-testid="tab-context">Context Engineering</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="multimodal" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Eye className="w-6 h-6 text-purple-400" />
                Multi-Modal Agents
              </h2>
              <p className="text-muted-foreground mb-6">
                Next-generation agents that can see, hear, and reason across multiple modalities simultaneously.
              </p>
              
              <div className="grid gap-6 md:grid-cols-3">
                {multiModalCapabilities.map((mod) => (
                  <Card key={mod.modality} className="border-border/50" data-testid={`card-modality-${mod.modality.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {mod.modality === "Vision" && <Eye className="w-5 h-5 text-purple-400" />}
                        {mod.modality === "Audio" && <Mic className="w-5 h-5 text-cyan-400" />}
                        {mod.modality === "Video" && <Video className="w-5 h-5 text-green-400" />}
                        {mod.modality}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-semibold mb-1">Capabilities</h4>
                          <div className="flex flex-wrap gap-1">
                            {mod.capabilities.map((c) => (
                              <Badge key={c} variant="outline" className="text-xs">{c}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold mb-1">Key Models</h4>
                          <p className="text-xs text-muted-foreground">{mod.models.join(", ")}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold mb-1">Use Cases</h4>
                          <p className="text-xs text-cyan-400">{mod.useCases}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Layers className="w-5 h-5 text-purple-400" />
                    Cross-Modal Reasoning
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    The frontier: agents that seamlessly combine multiple modalities for complex reasoning tasks.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <p className="font-semibold text-sm">Video + Text</p>
                      <p className="text-xs text-muted-foreground">Analyze video content with text queries</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <p className="font-semibold text-sm">Audio + Vision</p>
                      <p className="text-xs text-muted-foreground">Meeting analysis with slides + speech</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <p className="font-semibold text-sm">Document Understanding</p>
                      <p className="text-xs text-muted-foreground">Charts, tables, images in documents</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="learning" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Brain className="w-6 h-6 text-green-400" />
                Autonomous Learning
              </h2>
              <p className="text-muted-foreground mb-6">
                Agents that improve themselves over time without explicit retraining or human intervention.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                {autonomousLearning.map((item) => (
                  <Card key={item.type} className="border-border/50" data-testid={`card-learning-${item.type.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{item.type}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-3">{item.description}</p>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 bg-green-500/10 rounded-md">
                          <p className="text-xs font-semibold text-green-400">Benefit</p>
                          <p className="text-xs text-muted-foreground">{item.benefit}</p>
                        </div>
                        <div className="p-2 bg-orange-500/10 rounded-md">
                          <p className="text-xs font-semibold text-orange-400">Challenge</p>
                          <p className="text-xs text-muted-foreground">{item.challenge}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-green-500/30 bg-green-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="grid gap-4 md:grid-cols-3 text-center">
                    <div>
                      <p className="text-3xl font-bold text-green-400">10-30%</p>
                      <p className="text-sm text-muted-foreground">Accuracy improvement over time</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-green-400">50-70%</p>
                      <p className="text-sm text-muted-foreground">Reduced maintenance overhead</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-green-400">2-5x</p>
                      <p className="text-sm text-muted-foreground">Compound learning effects</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="scale" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Network className="w-6 h-6 text-cyan-400" />
                Massive Scale Agent Systems
              </h2>
              <p className="text-muted-foreground mb-6">
                From enterprise teams to massive distributed networks with thousands of agents.
              </p>
              
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                {scalePatterns.map((pattern) => (
                  <Card key={pattern.scale} className="border-border/50" data-testid={`card-scale-${pattern.scale.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{pattern.scale}</CardTitle>
                        <Badge variant="outline" className="text-cyan-400">{pattern.agents} agents</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs font-semibold">Coordination</p>
                          <p className="text-sm text-muted-foreground">{pattern.coordination}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold">Challenges</p>
                          <p className="text-sm text-orange-400">{pattern.challenges}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="w-5 h-5 text-cyan-400" />
                    Emergent Behaviors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    At scale, agent systems exhibit emergent behaviors that weren't explicitly programmed. This is both an opportunity and a risk.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold text-sm text-green-400 mb-2">Positive Emergence</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Novel problem-solving strategies</li>
                        <li>Efficient resource allocation</li>
                        <li>Self-organizing task distribution</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-orange-400 mb-2">Risks to Manage</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Unexpected feedback loops</li>
                        <li>Goal drift from intended objectives</li>
                        <li>Resource hoarding or conflicts</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="protocols" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Globe className="w-6 h-6 text-purple-400" />
                Standardized Communication Protocols
              </h2>
              <p className="text-muted-foreground mb-6">
                Emerging standards enabling interoperability between agents from different vendors and frameworks.
              </p>
              
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                {communicationProtocols.map((proto) => (
                  <Card key={proto.protocol} className="border-border/50" data-testid={`card-protocol-${proto.protocol.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{proto.protocol}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs font-semibold">Focus</p>
                          <p className="text-sm text-muted-foreground">{proto.focus}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold">Adopters</p>
                          <p className="text-sm text-cyan-400">{proto.adopters}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-purple-500/30 bg-purple-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Future Vision: Agent Marketplaces</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Unified marketplaces where agents from different vendors discover and collaborate through standardized protocols.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <Zap className="w-6 h-6 mx-auto text-purple-400 mb-2" />
                      <p className="font-semibold text-sm">Dynamic Discovery</p>
                      <p className="text-xs text-muted-foreground">Agents find and negotiate collaboration</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <Network className="w-6 h-6 mx-auto text-purple-400 mb-2" />
                      <p className="font-semibold text-sm">Cross-Vendor</p>
                      <p className="text-xs text-muted-foreground">LangGraph + AutoGen + CrewAI agents collaborate</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-md">
                      <Globe className="w-6 h-6 mx-auto text-purple-400 mb-2" />
                      <p className="font-semibold text-sm">Global Networks</p>
                      <p className="text-xs text-muted-foreground">Internet-scale agent ecosystems</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="edge" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Cpu className="w-6 h-6 text-orange-400" />
                Edge Deployment
              </h2>
              <p className="text-muted-foreground mb-6">
                Running AI agents on edge devices for low-latency, privacy-preserving, and offline-capable applications.
              </p>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-orange-400" />
                    Edge Fundamentals
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {edgeDeployment.fundamentals.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-edge-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-orange-400">{item.benefit}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Server className="w-5 h-5 text-cyan-400" />
                    Edge Design Patterns
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {edgeDeployment.design.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-edge-design-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-cyan-400">{item.tradeoff}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Card className="border-orange-500/30 bg-orange-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="w-5 h-5 text-orange-400" />
                      Efficient Inference Techniques
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {edgeDeployment.inference.map((item) => (
                        <div key={item.technique} className="text-center p-3 bg-muted/30 rounded-md">
                          <p className="font-semibold text-sm">{item.technique}</p>
                          <p className="text-lg font-bold text-orange-400">{item.speedup}</p>
                          <p className="text-xs text-muted-foreground">{item.accuracy}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="context" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-400" />
                Context Engineering
              </h2>
              <p className="text-muted-foreground mb-6">
                Advanced techniques for managing context windows, optimizing token usage, and maintaining coherent agent memory.
              </p>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-400" />
                    Context Window Strategies
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {contextEngineering.windowStrategies.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-context-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-blue-400">{item.useCase}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Scissors className="w-5 h-5 text-purple-400" />
                    Context Pruning Techniques
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {contextEngineering.pruning.map((item) => (
                      <Card key={item.technique} className="border-border/50" data-testid={`card-pruning-${item.technique.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.technique}</CardTitle>
                            <Badge variant="outline" className="text-purple-400">{item.efficiency}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Filter className="w-5 h-5 text-blue-400" />
                      Hierarchical Context Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Organize context into layers with different retention policies for optimal token utilization.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {contextEngineering.hierarchical.map((item) => (
                        <div key={item.level} className="p-3 bg-muted/30 rounded-md">
                          <p className="font-semibold text-sm text-blue-400">{item.level}</p>
                          <p className="text-xs text-muted-foreground mb-2">{item.desc}</p>
                          <Badge variant="outline" className="text-xs">{item.priority}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
