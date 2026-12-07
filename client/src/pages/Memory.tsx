import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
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
          "Agents do not learn between runs unless memory is designed in; memory is a product decision with retention, access and deletion rules",
          "Four memory types: Short-term (conversation), Long-term (persistent), Semantic (knowledge), Episodic (experiences)",
          "Short-term memory is limited by cost, not window size: current flagships take about 1M tokens, so compaction and prompt caching (cache reads 0.025x to 0.1x of input price on current Claude models) decide what stays in context",
          "Long-term: enables 'Remember last time...'; set retention, access and deletion rules before picking a product",
          "Memory is an attack surface: an injected instruction written to long-term memory persists across sessions",
          "With PHI: minimum necessary writes, partition by tenant and member, retention matched to the client's records policy"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Why Memory Matters</h2>
          <p className="text-muted-foreground mb-6">
            Memory is a key component of the context window for AI agents, alongside system prompts, documents (RAG), tools, instructions, and message history. Without memory, an agent starts every session from zero: it cannot use past interactions or preferences.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-8">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex flex-wrap items-center gap-2">What memory changes <NewBadge kind="updated" /></CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  An enterprise agent with memory picks up a case where it left off: prior outreach, decisions already made, documents already requested. Users stop re-explaining, and multi-day work becomes possible.
                </p>
              </CardContent>
            </Card>
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex flex-wrap items-center gap-2">What memory costs <NewBadge kind="updated" /></CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Every stored memory is retained data you must protect, retain on schedule and delete on request. It is also a new attack surface: a poisoned memory is read back in later sessions.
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
                    <span>Up to about 1M tokens (current flagships)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Real limit:</span>
                    <span>Cost and latency per turn</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Levers:</span>
                    <span>Compaction, prompt caching</span>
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
                  Persists information across multiple conversations: user preferences, past interactions, learned knowledge.
                </p>
                <ul className="text-xs space-y-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Cross-session context: "Remember last time..."</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">User preferences and past decisions, written deliberately</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Retention and deletion rules set per data class before launch</span>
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
                  Stores structured knowledge about the world (concepts, relationships, facts), enabling reasoning and inference.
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
                    <span className="text-muted-foreground">Ontologies make entity relationships explicit</span>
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
                  Stores specific events or episodes (past experiences, interactions, outcomes), so the agent can reuse what worked before.
                </p>
                <ul className="text-xs space-y-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Temporal context: when events occurred, sequence, duration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Lets an agent reuse what worked on similar past tasks</span>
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

        <section className="mb-12" data-testid="section-compaction">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">Compaction and Caching <NewBadge /></h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardContent className="pt-6 text-sm text-muted-foreground">
                <h4 className="font-medium text-foreground mb-2">Compaction</h4>
                Summarize older turns when context grows, keeping decisions, open tasks and key facts. A 1M window does not make every token worth paying for on every turn.
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6 text-sm text-muted-foreground">
                <h4 className="font-medium text-foreground mb-2">Prompt caching</h4>
                Put the stable prefix (system prompt, tools, reference documents) first. Claude cache reads cost 0.1x input on most models, 0.05x on Opus 5.5 and Sonnet 5.5, and 0.025x on Fable 5.2. Track hit rate.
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
                  Simplest implementation: fast access but volatile (lost on restart).
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Options:</span>
                    <span>Process memory, Redis</span>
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
                  Robust, scalable storage: survives restarts, supports complex queries.
                </p>
                <div className="space-y-2 text-xs">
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
            Managed Memory Services <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            AgentCore Memory (GA October 2025): short-term session events, long-term extracted memories, episodic memory, and since 2026-08-28 fine-grained, Cedar-governed, tenant-partitioned access. Comparable: Memory Bank (Gemini Enterprise Agent Platform), the Databricks agent memory service on Lakebase, and memory stores in Claude Managed Agents for Amazon Bedrock (preview). Anthropic also has a managed memory consolidation feature ("Dreaming") for Managed Agents in research preview (single source; to confirm). Coding agents often use file-based project memory instead (for example memory files loaded by the Claude Agent SDK).
          </p>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-4">AgentCore Memory structure</h4>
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
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-400" />
                  Memory Poisoning <NewBadge />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  An injected instruction written to long-term memory persists across sessions and users. Validate memory writes, isolate by namespace (tenant, user, session), and log what was written and why.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  Privacy Controls in AgentCore Memory <NewBadge kind="updated" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Retention: eventExpiryDuration on the memory resource (days, up to 3650) and a record expiry per long-term strategy",
                  "Encryption with your own KMS key (encryptionKeyArn)",
                  "Namespaces per tenant, user or session; Cedar-governed, tenant-partitioned access since 2026-08-28",
                  "Delete APIs for individual events and memory records, for deletion requests",
                  "Compliance (HIPAA, GDPR, CCPA) is your configuration plus the BAA or DPA; the service supplies controls, not compliance"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12" data-testid="section-memory-phi">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-red-400" />
            Memory with PHI <NewBadge />
          </h2>
          <Card className="border-red-500/30 bg-red-500/5">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-4">
                Memory is where PHI leaks across sessions. For any health plan agent:
              </p>
              <FeatureList features={[
                "Minimum necessary: write only what the next session needs (case status, open tasks), not full clinical notes or claim lines",
                "Partition by client tenant and by member; use AgentCore Memory namespaces with Cedar-governed, tenant-partitioned access (since 2026-08-28)",
                "Never let one member's memory reach another member's session: scope every retrieval to the member on the current case",
                "Set retention and deletion to the client's records policy, and test deletion before launch",
                "AgentCore is on the AWS HIPAA eligible list (updated 2026-11-16); preview features, including Claude Managed Agents memory stores on Bedrock, are not",
                "Validate memory writes like any other untrusted input, and log what was written, by which agent, and why",
              ]} />
            </CardContent>
          </Card>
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
                <h4 className="font-medium mb-2">Shared Memory Through One Store</h4>
                <p className="text-sm text-muted-foreground">When agents must share memory, give them one managed store (for example one AgentCore Memory resource) with namespace-level permissions, not copies passed between agents</p>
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

        <section className="mb-12" data-testid="section-memory-use-cases">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Health Plan Use Cases for Memory <NewBadge kind="updated" /></h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["Care management agent", "Recalls prior outreach attempts, member preferences for contact, and open care gaps, so the next call starts where the last one ended."],
              ["Appeals agent", "Recalls the case history: documents already requested, criteria already reviewed, and the reviewer's notes, across a multi-week appeal."],
              ["Provider services agent", "Recalls a provider's open credentialing or contract questions across calls and portal messages."],
              ["Analyst assistant", "Recalls an analyst's working definitions and prior queries (no member-level PHI), so repeat analyses stay consistent."],
            ].map(([t, d]) => (
              <Card key={t} className="border-border/50">
                <CardContent className="pt-6">
                  <h4 className="font-medium mb-2">{t}</h4>
                  <p className="text-sm text-muted-foreground">{d}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
