import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import TLDRBox from "@/components/TLDRBox";
import { Brain, Layers, Users, Database, Lightbulb, Shield, Clock, Sparkles, HardDrive, Network, History, CheckCircle } from "lucide-react";

export default function Memory() {
  return (
    <PageLayout>
      <ContentPage
        title="Memory Systems"
        subtitle="Understanding the critical role of memory in building intelligent and personalized AI agents."
        badge="Session 1: Agentic AI and Memory"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced/memory" },
          { label: "Memory Systems", href: "/advanced/memory" },
        ]}
      >
        <TLDRBox points={[
          "Memory transforms reactive AI into intelligent agents capable of learning and personalization",
          "Four memory types: Short-term (conversation), Long-term (persistent), Semantic (knowledge), Episodic (experiences)",
          "Short-term: 2K-5K tokens for chatbots, 10K-20K for complex agents, limited by context window",
          "Long-term: Improves satisfaction 40%+, enables 'Remember last time...' experiences",
          "Storage options: In-memory (<10ms latency), Database (durable), Vector DB (semantic retrieval)"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">The Power of Memory</h2>
          <p className="text-muted-foreground mb-6">
            Memory is a key component of the context window for AI agents, alongside system prompts, documents (RAG), tools, instructions, and message history. Without memory, agents lack the ability to learn from past interactions and provide personalized experiences.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-8">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Without Memory</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">A basic AI agent can perform tasks but cannot:</p>
                <FeatureList features={[
                  "Remember user preferences",
                  "Understand conversation flow",
                  "Learn from past processes",
                  "Provide personalized experiences"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">With Memory</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Memory-enabled agents can:</p>
                <FeatureList features={[
                  "Remember design preferences",
                  "Understand presentation flow styles",
                  "Recall conversation context",
                  "Learn from past processes"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Three Types of Intelligence</h2>
          
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Contextual Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Elevates accuracy and relevance through contextual understanding and pattern recognition across interactions.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  User Preferences
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Personalizes interactions by remembering preferences and past conversations across multiple sessions.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-cyan-400" />
                  Knowledge Retention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Enables sophisticated problem-solving through persistent memory and continuous learning capabilities.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Four Types of Memory</h2>
          <p className="text-muted-foreground mb-6">
            Understanding the four memory types helps design effective memory strategies for different agent use cases.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  Short-Term Memory
                </CardTitle>
                <Badge variant="outline" className="w-fit">Conversation History</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Stores current conversation history, enabling coherent, context-aware responses within a single session.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Context Window:</span>
                    <span>8K-128K+ tokens</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Retention:</span>
                    <span>5-20 turns or 30-60 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Simple Chatbots:</span>
                    <span>2K-5K tokens</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Complex Agents:</span>
                    <span>10K-20K tokens</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-purple-400" />
                  Long-Term Memory
                </CardTitle>
                <Badge variant="outline" className="w-fit">Persistent Storage</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Persists information across multiple conversations - user preferences, past interactions, learned knowledge.
                </p>
                <ul className="text-xs space-y-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Cross-session context: "Remember last time..."</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">User preferences improve satisfaction 40%+</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Retention: critical data indefinitely, archive 90+ days</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Network className="w-5 h-5 text-green-400" />
                  Semantic Memory
                </CardTitle>
                <Badge variant="outline" className="w-fit">Structured Knowledge</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Stores structured knowledge about the world - concepts, relationships, facts - enabling reasoning and inference.
                </p>
                <ul className="text-xs space-y-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Knowledge graphs: entities as nodes, relationships as edges</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Vector embeddings for similarity-based retrieval</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Ontologies improve reasoning accuracy 20-30%</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <History className="w-5 h-5 text-orange-400" />
                  Episodic Memory
                </CardTitle>
                <Badge variant="outline" className="w-fit">Event Storage</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Stores specific events or episodes - past experiences, interactions, outcomes - enables experience-based learning.
                </p>
                <ul className="text-xs space-y-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Temporal context: when events occurred, sequence, duration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Pattern recognition improves decisions 15-25%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Case-based reasoning for complex problems</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Storage Options</h2>
          <p className="text-muted-foreground mb-6">
            Choose the right storage strategy based on your performance, durability, and scaling requirements.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <HardDrive className="w-5 h-5 text-cyan-400" />
                  In-Memory Storage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Simplest implementation - fast access but volatile (lost on restart).
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Latency:</span>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">&lt;10ms</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Throughput:</span>
                    <span>1000+ ops/sec</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Scale:</span>
                    <span>1K-100K users (with Redis cluster)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Best For:</span>
                    <span>Dev/test, short sessions</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-purple-400" />
                  Database Persistence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Robust, scalable storage - survives restarts, supports complex queries.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Target Latency:</span>
                    <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30">&lt;100ms</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Options:</span>
                    <span>PostgreSQL, MongoDB, DynamoDB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Schema:</span>
                    <span>user_id, session_id, timestamp, content</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Best For:</span>
                    <span>Production, long-term storage</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Context Orchestration</h2>
          <p className="text-muted-foreground mb-6">
            A key architectural concept that involves assembling the context for the AI agent from two sources:
          </p>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-purple-400" />
                  Authoritative Context
                </CardTitle>
                <Badge variant="outline" className="mt-2">What is True?</Badge>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Knowledge bases",
                  "APIs",
                  "Databases"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  Conversational Context
                </CardTitle>
                <Badge variant="outline" className="mt-2">What is Personal?</Badge>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Short-term memory (session history)",
                  "Long-term memory (semantic, user preferences)",
                  "Agent state (current task progress)"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            AgentCore Memory
          </h2>
          <p className="text-muted-foreground mb-6">
            AWS introduced AgentCore Memory, a fully managed service designed to simplify the implementation of memory in AI agents.
          </p>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-4">Two-Tier Structure</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-medium">Short-term Memory</h5>
                    <p className="text-sm text-muted-foreground">Raw storage of interactions within sessions</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Database className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-medium">Long-term Memory</h5>
                    <p className="text-sm text-muted-foreground">Insights stored in a vector store for semantic retrieval</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Faster time-to-value",
                  "Improved operational efficiency",
                  "Increased functionality",
                  "Privacy and transparency controls"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  Privacy Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Users can selectively delete memories",
                  "Administrators can perform purges",
                  "GDPR and CCPA compliance support"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Core Design Principles</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <h4 className="font-medium mb-2">Evals and Test Frameworks</h4>
                <p className="text-sm text-muted-foreground">Continuously evaluate memory extraction and retrieval accuracy</p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <h4 className="font-medium mb-2">Shorter, Targeted Context Windows</h4>
                <p className="text-sm text-muted-foreground">Keep context windows concise and purpose-driven</p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <h4 className="font-medium mb-2">Cross-Agent Memory Interoperability</h4>
                <p className="text-sm text-muted-foreground">Enable agents to share memory safely across boundaries</p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <h4 className="font-medium mb-2">Namespace-based Isolation</h4>
                <p className="text-sm text-muted-foreground">Partition memory by client, user, product, or session</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Use Cases for Memory-Enabled Agents</h2>
          
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Personal assistants",
              "Content creators",
              "Customer support",
              "Learning tutors",
              "Code assistants",
              "Sales and CRM"
            ].map((useCase) => (
              <Card key={useCase} className="border-border/50">
                <CardContent className="pt-4 pb-4">
                  <p className="font-medium">{useCase}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
