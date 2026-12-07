import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ComparisonTable from "@/components/ComparisonTable";
import ArchitectureShowcase from "@/components/ArchitectureShowcase";
import TLDRBox from "@/components/TLDRBox";
import {
  MessageSquare, Mic, Brain, Database, Zap,
  Globe, Building2, Bot, HeadphonesIcon, Shield, HeartPulse
} from "lucide-react";

/**
 * 2026 agentic contact-center and support-agent choices a payer actually buys.
 * AWS rows: docs/investigations/cloud-services-2026-12.md (lines 79, 213, 271).
 * Non-AWS product names are marked "to confirm" until checked against vendor docs.
 */
const chatbotPlatformData = [
  { platform: "Amazon Connect Customer", provider: "AWS", category: "Contact center suite", agentic: "AI agents for self-service, agent assist, handoff flags; evaluation scores for self-service AI agents (Nov 2026)", phi: "HIPAA eligible (AWS list, 2026-11-16)", bestFor: "AWS-centric payers" },
  { platform: "Amazon Connect Health", provider: "AWS", category: "Contact center, healthcare", agentic: "Healthcare member of the Amazon Connect family; feature scope to confirm with AWS", phi: "HIPAA eligible (AWS list, 2026-11-16)", bestFor: "Member and patient services" },
  { platform: "Copilot Studio / Foundry Agent Service (to confirm)", provider: "Microsoft", category: "Agent builder and runtime", agentic: "Low-code agents (Copilot Studio) and managed runtime (Foundry Agent Service) with Entra Agent ID", phi: "Confirm scope on the Service Trust Portal", bestFor: "Microsoft 365 and Teams estates" },
  { platform: "Customer Engagement Suite (to confirm)", provider: "Google", category: "Contact center AI", agentic: "Virtual agents and agent assist on Gemini models", phi: "Confirm on the Google Cloud HIPAA list (GA products only)", bestFor: "Google Cloud estates" },
  { platform: "Salesforce Agentforce (to confirm)", provider: "Salesforce", category: "CRM-native AI agents", agentic: "Agents acting on CRM records and service cases", phi: "Confirm BAA scope with Salesforce", bestFor: "Service Cloud shops" },
  { platform: "Intercom Fin (to confirm)", provider: "Intercom", category: "Support AI agent", agentic: "Answers from your knowledge base with human handoff; priced per resolution", phi: "Confirm BAA with Intercom", bestFor: "Digital chat support" },
  { platform: "Kore.ai (to confirm)", provider: "Kore.ai", category: "Enterprise agent platform", agentic: "Multi-channel voice and chat agents, contact center modules", phi: "Confirm BAA with Kore.ai", bestFor: "Multi-vendor contact centers" },
  // Incumbent CCaaS suites most payers already run. Not in the Dec 2026 dossiers, so all marked "to confirm".
  { platform: "Genesys Cloud CX (to confirm)", provider: "Genesys", category: "Incumbent CCaaS suite", agentic: "Native AI agents and agent assist; bot connector for external agents", phi: "Confirm BAA scope with Genesys", bestFor: "Payers already on Genesys" },
  { platform: "NICE CXone (to confirm)", provider: "NICE", category: "Incumbent CCaaS suite", agentic: "Native AI agents and agent assist; bot connector for external agents", phi: "Confirm BAA scope with NICE", bestFor: "Payers already on NICE" },
  { platform: "Five9 (to confirm)", provider: "Five9", category: "Incumbent CCaaS suite", agentic: "Native AI agents and agent assist; bot connector for external agents", phi: "Confirm BAA scope with Five9", bestFor: "Payers already on Five9" },
  { platform: "Dynamics 365 Contact Center (to confirm)", provider: "Microsoft", category: "Incumbent CCaaS suite", agentic: "Microsoft's contact center product, with native AI agents and agent assist", phi: "Confirm scope on the Service Trust Portal", bestFor: "Dynamics 365 and Teams estates" },
];

const chatbotColumns = [
  { key: "platform", label: "Product", sortable: true },
  { key: "provider", label: "Vendor", sortable: true },
  { key: "category", label: "Category", type: "badge" as const },
  { key: "agentic", label: "Agentic capability" },
  { key: "phi", label: "PHI path" },
  { key: "bestFor", label: "Fits", type: "badge" as const },
];

/** Speech-to-text options. Prices and model versions change quarterly, so none are listed. */
const sttProviderData = [
  { provider: "Amazon Transcribe (incl. AWS HealthScribe)", realtime: "Yes", phi: "HIPAA eligible (AWS)", notes: "Custom vocabularies, call analytics; HealthScribe for clinical conversations", bestFor: "AWS contact centers" },
  { provider: "Azure Speech", realtime: "Yes", phi: "Confirm scope (Azure)", notes: "Custom speech models, broad language coverage", bestFor: "Microsoft stack" },
  { provider: "Google Speech-to-Text", realtime: "Yes", phi: "Covered (GCP); do not opt in to data logging", notes: "Broad language coverage", bestFor: "Google Cloud stack" },
  { provider: "OpenAI transcription models", realtime: "Yes", phi: "Confirm BAA with OpenAI", notes: "Check current model names in OpenAI docs", bestFor: "OpenAI-centric builds" },
  { provider: "Deepgram", realtime: "Yes", phi: "Confirm BAA with vendor", notes: "Streaming focus, low latency", bestFor: "Real-time pipelines" },
  { provider: "AssemblyAI", realtime: "Yes", phi: "Confirm BAA with vendor", notes: "Speaker diarization and audio intelligence features", bestFor: "Call analytics" },
];

const sttColumns = [
  { key: "provider", label: "Provider", sortable: true },
  { key: "realtime", label: "Streaming", type: "badge" as const },
  { key: "phi", label: "PHI path" },
  { key: "notes", label: "Notes" },
  { key: "bestFor", label: "Fits" },
];

/** Text-to-speech options. Prices and model versions change quarterly, so none are listed. */
const ttsProviderData = [
  { provider: "Amazon Polly", cloning: "No", phi: "HIPAA eligible (AWS)", notes: "Neural and generative voices, SSML, native to Connect", bestFor: "AWS contact centers" },
  { provider: "Azure Speech", cloning: "Gated", phi: "Confirm scope (Azure)", notes: "Large neural voice catalog, SSML", bestFor: "Microsoft stack" },
  { provider: "Google Text-to-Speech", cloning: "Check", phi: "Confirm on GCP HIPAA list", notes: "Large voice catalog", bestFor: "Google Cloud stack" },
  { provider: "OpenAI TTS models", cloning: "No", phi: "Confirm BAA with OpenAI", notes: "Check current model names in OpenAI docs", bestFor: "OpenAI-centric builds" },
  { provider: "ElevenLabs", cloning: "Yes", phi: "Confirm BAA with vendor", notes: "Natural voices, voice cloning", bestFor: "Voice quality" },
  { provider: "Cartesia", cloning: "Yes", phi: "Confirm BAA with vendor", notes: "Streaming focus, low latency", bestFor: "Real-time pipelines" },
];

const ttsColumns = [
  { key: "provider", label: "Provider", sortable: true },
  { key: "cloning", label: "Voice clone", type: "badge" as const },
  { key: "phi", label: "PHI path" },
  { key: "notes", label: "Notes" },
  { key: "bestFor", label: "Fits" },
];

const architectureNodes = [
  { id: "user", label: "User Input", icon: Globe, color: "cyan" },
  { id: "nlp", label: "Understand and Route", icon: Brain, color: "purple" },
  { id: "memory", label: "Memory and Retrieval", icon: Database, color: "blue" },
  { id: "llm", label: "LLM Response", icon: Bot, color: "green" },
  { id: "channels", label: "Multi-Channel", icon: MessageSquare, color: "orange" },
];

export default function GenAIChatbots() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part VI"
        title="Chatbots & Conversational AI"
        subtitle="Agentic contact-center platforms, voice options and conversation design, with the payer member-services view. As of December 2026."
      >
        <TLDRBox points={[
          "Most payers add AI agents to the contact center they already run (Genesys, NICE, Five9, Amazon Connect, Dynamics 365 Contact Center): compare the incumbent's native agents with your own Bedrock or Foundry agent behind its bot connector",
          "Every service that touches call audio or transcripts must be HIPAA eligible and covered by your BAA",
          "Disclose the AI at the start of the conversation, and never let the bot deny coverage: it answers, collects and routes",
          "Choose speech-to-speech (GPT-Realtime-2.1, Gemini 4 Live, Nova 2 Sonic) for low-latency voice agents; use an STT + LLM + TTS pipeline when you need per-step control or logging",
          "Set containment and escalation targets from your own baseline, and track first-contact resolution and grievance rate alongside them"
        ]} />

        <Tabs defaultValue="platforms" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid" data-testid="chatbot-tabs">
            <TabsTrigger value="platforms" data-testid="tab-platforms">Platforms</TabsTrigger>
            <TabsTrigger value="payer" data-testid="tab-payer">Member Services</TabsTrigger>
            <TabsTrigger value="voice" data-testid="tab-voice">Voice</TabsTrigger>
            <TabsTrigger value="architecture" data-testid="tab-architecture">Architecture</TabsTrigger>
            <TabsTrigger value="design" data-testid="tab-design">Design and Metrics</TabsTrigger>
          </TabsList>

          <TabsContent value="platforms" className="space-y-6">
            <ComparisonTable
              title={<span className="flex items-center gap-2 flex-wrap">Agentic Contact Center and Support Agent Platforms <NewBadge kind="updated" /></span>}
              description="What a health plan buys in 2026. Non-AWS product names are marked 'to confirm' until checked against current vendor docs. Most health plans add AI to their incumbent CCaaS rather than migrating. Compare the incumbent's native AI agents with a Bedrock or Foundry agent connected through the platform's bot connector, and confirm BAA scope for each."
              columns={chatbotColumns}
              data={chatbotPlatformData}
              highlightColumn="platform"
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-connect">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                      <HeadphonesIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2 flex-wrap">Amazon Connect Customer <NewBadge kind="updated" /></CardTitle>
                      <CardDescription>AWS</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">The contact center product formerly called Amazon Connect; "Amazon Connect" is now the family name (2026-04-28). Amazon Connect Health is the healthcare member of the family.</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-orange-400 mt-1 shrink-0" /> Agentic self-service that predicts needs, resolves across teams and flags human handoff
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-orange-400 mt-1 shrink-0" /> Evaluation scores for self-service AI agents (Nov 2026)
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-orange-400 mt-1 shrink-0" /> Agent assist for human reps (formerly Amazon Q in Connect; rename to confirm)
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-orange-400 mt-1 shrink-0" /> Voice ID reached end of support on 2026-05-20: do not design caller authentication on it
                    </div>
                  </div>
                  <Badge className="bg-orange-500/20 text-orange-300">HIPAA eligible: Connect Customer and Connect Health</Badge>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-hyperscaler-alternatives">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2 flex-wrap">Microsoft and Google <NewBadge /></CardTitle>
                      <CardDescription>Names to confirm on vendor docs</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Choose these when the payer's identity, collaboration and data already sit on that cloud.</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-blue-400 mt-1 shrink-0" /> Microsoft: Dynamics 365 Contact Center is the contact center product; Copilot Studio is an agent builder (not a contact center), Foundry Agent Service the managed runtime, Entra Agent ID for agent identity
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-blue-400 mt-1 shrink-0" /> Google: Customer Engagement Suite for virtual agents and agent assist, on Gemini Enterprise Agent Platform
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-blue-400 mt-1 shrink-0" /> PHI: confirm each service is in BAA scope; Google excludes pre-GA products
                    </div>
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-300">Fits: Microsoft or Google estates</Badge>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-third-party">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2 flex-wrap">CRM and Specialist Vendors <NewBadge /></CardTitle>
                      <CardDescription>Names to confirm on vendor docs</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Useful when the service desk already runs on the vendor's platform.</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-purple-400 mt-1 shrink-0" /> Salesforce Agentforce: agents that act on service cases and CRM records
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-purple-400 mt-1 shrink-0" /> Intercom Fin: knowledge-base answers with handoff, priced per resolution
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Zap className="w-3 h-3 text-purple-400 mt-1 shrink-0" /> Kore.ai: multi-channel voice and chat agents across contact center vendors
                    </div>
                  </div>
                  <Badge className="bg-purple-500/20 text-purple-300">Get a signed BAA before any member data</Badge>
                </CardContent>
              </Card>
            </div>

            <Card className="border-amber-500/20 bg-amber-500/5" data-testid="card-incumbent-ccaas">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2 flex-wrap">Incumbent CCaaS: Where the Decision Starts <NewBadge /></CardTitle>
                    <CardDescription>Genesys Cloud CX, NICE CXone, Five9, Dynamics 365 Contact Center (names to confirm on vendor docs)</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Most health plans add AI to the contact center they already run rather than migrating telephony, routing and workforce management. The real choice is build inside the incumbent or connect your own agent to it.</p>
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">Option A: incumbent's native AI</h4>
                    <p className="text-xs text-muted-foreground">Fastest to deploy and already wired to routing and reporting. Limits model choice and ties agent logic to the vendor.</p>
                  </div>
                  <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">Option B: your agent via bot connector</h4>
                    <p className="text-xs text-muted-foreground">A Bedrock or Foundry agent plugged into the platform's bot connector. Keeps model choice, retrieval and guardrails in the payer's cloud; adds an integration to own.</p>
                  </div>
                  <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">Either way</h4>
                    <p className="text-xs text-muted-foreground">Confirm BAA scope for the CCaaS AI features and for every service behind the connector. Run both options on the same labeled call sample before committing.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payer" className="space-y-6">
            <Card className="border-rose-500/20 bg-rose-500/5" data-testid="card-payer-member-services">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                  <HeartPulse className="w-5 h-5 text-rose-400" />
                  Payer Member Services: What Must Be True <NewBadge />
                </CardTitle>
                <CardDescription>Member services is the main voice and chat use case for health plans: eligibility, benefits, claim status, ID cards, provider search, prior-auth status.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">HIPAA-eligible voice services</h4>
                    <p className="text-xs text-muted-foreground">On AWS, Amazon Transcribe (including AWS HealthScribe), Amazon Polly, Amazon Connect Customer and Amazon Connect Health are on the HIPAA eligible list (updated 2026-11-16), as are Bedrock and AgentCore. Nova 2 Sonic HIPAA eligibility: to confirm.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">BAA covers every hop</h4>
                    <p className="text-xs text-muted-foreground">Call audio, transcripts, prompts, traces and analytics are all PHI. Every service that touches them, including third-party STT, TTS and analytics vendors, must be in BAA scope. Preview features are generally out of scope.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">Tell members they are talking to an AI</h4>
                    <p className="text-xs text-muted-foreground">EU AI Act Article 50 (live since 2026-08-02) requires chatbot disclosure and is a good model for US programs. Several US states have AI-disclosure laws for consumer interactions: to confirm per state with counsel before launch.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">The bot never denies coverage</h4>
                    <p className="text-xs text-muted-foreground">The agent answers questions, collects information and routes. Coverage, appeal and grievance outcomes go to the right human queue. Grievance language detected in a call must trigger the grievance workflow, not a deflection.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">Authenticate before PHI</h4>
                    <p className="text-xs text-muted-foreground">Verify the caller with knowledge or token checks before disclosing claim or benefit detail. Connect Voice ID is end of support, so plan another method.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1">Ground answers in plan documents</h4>
                    <p className="text-xs text-muted-foreground">Benefit answers cite the member's plan documents and current policy, retrieved per plan and line of business. When retrieval confidence is low, hand off rather than guess.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="voice" className="space-y-6">
            <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="card-speech-to-speech">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">Speech-to-Speech Models <NewBadge kind="updated" /></CardTitle>
                <CardDescription>Every major lab now ships a real-time voice model that listens and speaks directly, without a separate STT and TTS step.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li><strong>OpenAI:</strong> GPT-Realtime-2.1 (and mini), for speech-to-speech agents</li>
                  <li><strong>Google:</strong> Gemini 4 Live, real-time voice and video</li>
                  <li><strong>AWS:</strong> Nova 2 Sonic, speech-to-speech on Bedrock (HIPAA eligibility to confirm)</li>
                  <li><strong>xAI:</strong> grok-voice-3.0</li>
                  <li><strong>Microsoft:</strong> MAI Realtime 1 (announced at Ignite, November 2026)</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">Pick a pipeline (tables below) when you need per-step control, a transcript for audit before the reply, or a specific voice.</p>
              </CardContent>
            </Card>

            <ComparisonTable
              title={<span className="flex items-center gap-2 flex-wrap">Speech-to-Text (STT) Options <NewBadge kind="updated" /></span>}
              description="Prices and model versions change quarterly, so compare on your own call audio (accents, line noise, medical and plan terms) and check current pricing pages."
              columns={sttColumns}
              data={sttProviderData}
              highlightColumn="provider"
            />

            <ComparisonTable
              title={<span className="flex items-center gap-2 flex-wrap">Text-to-Speech (TTS) Options <NewBadge kind="updated" /></span>}
              description="Prices and model versions change quarterly. Judge voices with real members and test pronunciation of drug, plan and provider names."
              columns={ttsColumns}
              data={ttsProviderData}
              highlightColumn="provider"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-stt">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Mic className="w-5 h-5 text-green-400" />
                    STT Selection Guide <NewBadge kind="updated" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-green-500/20 bg-green-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-green-400">Start with what is in BAA scope</h4>
                      <p className="text-xs text-muted-foreground">On AWS, Amazon Transcribe is HIPAA eligible and native to Connect. A third-party engine needs its own BAA and a measured accuracy gain.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-cyan-400">Measure word error rate on your audio</h4>
                      <p className="text-xs text-muted-foreground">Score a labeled sample of real calls, split by language, accent and channel quality. Vendor benchmarks do not transfer to telephony audio.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-blue-500/20 bg-blue-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-blue-400">Vocabulary matters more than the engine</h4>
                      <p className="text-xs text-muted-foreground">Custom vocabularies for plan names, drug names and provider names usually move accuracy more than switching vendors.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-tts">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-purple-400" />
                    TTS Selection Guide <NewBadge kind="updated" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-purple-500/20 bg-purple-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-purple-400">Clarity over personality</h4>
                      <p className="text-xs text-muted-foreground">Members call about money and care. A clear, steady voice that reads numbers and dates correctly beats an expressive one.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-green-500/20 bg-green-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-green-400">Latency budget</h4>
                      <p className="text-xs text-muted-foreground">Streaming TTS keeps turn gaps short in a pipeline. If the gap is still too long, test a speech-to-speech model.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-orange-500/20 bg-orange-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-orange-400">Voice cloning</h4>
                      <p className="text-xs text-muted-foreground">Avoid cloning real staff voices for member calls; it undercuts AI disclosure and adds consent obligations.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-voice-stack">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">Reference Voice Stacks <NewBadge kind="updated" /></CardTitle>
                <CardDescription>Three patterns, from most to least common for a health plan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="bg-orange-500/20 text-orange-300 mb-2">AWS member services</Badge>
                    <p className="text-sm font-medium mb-1">Connect Customer + Transcribe + Polly + Bedrock</p>
                    <p className="text-xs text-muted-foreground">All HIPAA eligible under one BAA. Transcript available before each reply, which simplifies audit.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="bg-green-500/20 text-green-300 mb-2">Lowest latency</Badge>
                    <p className="text-sm font-medium mb-1">Speech-to-speech model</p>
                    <p className="text-xs text-muted-foreground">Most natural turn-taking. Confirm BAA coverage and that you can log a transcript for every call.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="bg-purple-500/20 text-purple-300 mb-2">Best-of-breed pipeline</Badge>
                    <p className="text-sm font-medium mb-1">Third-party STT + LLM + third-party TTS</p>
                    <p className="text-xs text-muted-foreground">Use only where a measured accuracy or voice gain justifies extra vendors and BAAs.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="architecture" className="space-y-6">
            <ArchitectureShowcase
              title="Chatbot Architecture Overview"
              description="An agentic assistant: understand and route, retrieve, respond under guardrails, deliver across channels."
              nodes={architectureNodes}
              layout="horizontal"
            />

            <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="card-architecture-steps">
              <CardHeader>
                <CardTitle className="text-lg">Architecture Flow: Step by Step</CardTitle>
                <CardDescription>How a message flows through the system from input to response</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 font-bold text-sm shrink-0">1</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Globe className="w-4 h-4 text-cyan-400" />
                        User Input
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">Member arrives by phone, web chat, app or messaging. Voice is transcribed (or handled by a speech-to-speech model). The AI disclosure plays first.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 font-bold text-sm shrink-0">2</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Brain className="w-4 h-4 text-purple-400" />
                        Understand and Route
                       <NewBadge kind="updated" /></h4>
                      <p className="text-xs text-muted-foreground mt-1">The model identifies what the member needs and the details required, for example intent "claim_status" with a claim number and date of service. Authentication runs before any PHI is disclosed. Coverage disputes and grievances route straight to people.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 font-bold text-sm shrink-0">3</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Database className="w-4 h-4 text-blue-400" />
                        Memory and Retrieval
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">Fetch conversation history, the member's plan documents and relevant knowledge articles (RAG), and call tools for claim or eligibility status through governed APIs.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500/20 text-green-400 font-bold text-sm shrink-0">4</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Bot className="w-4 h-4 text-green-400" />
                        LLM Response Generation
                       <NewBadge kind="updated" /></h4>
                      <p className="text-xs text-muted-foreground mt-1">Construct the prompt with system instructions, retrieved context and the member message. Send to the model (Claude, GPT-6.2, Gemini 4, etc.). Apply guardrails to filter unsafe content and PII leaks. Stream the response for lower perceived latency.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 font-bold text-sm shrink-0">5</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-orange-400" />
                        Multi-Channel Delivery
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">Format for the channel (rich cards for web, plain text for SMS, TTS for voice). Log the interaction in BAA-covered storage. Hand off with full context when needed.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-memory">
                <CardHeader>
                  <CardTitle className="text-lg">Memory Systems</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <Database className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Short-Term Memory</h4>
                        <p className="text-xs text-muted-foreground">Conversation context within the session. Summarize when it grows long.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Database className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Long-Term Memory</h4>
                        <p className="text-xs text-muted-foreground">Preferences and history across sessions. For members this is PHI: store it in BAA-covered services with retention rules.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Database className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Managed Memory</h4>
                        <p className="text-xs text-muted-foreground">Platform memory services (for example AgentCore Memory with tenant-partitioned access) replace hand-built vector stores for most teams.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-production">
                <CardHeader>
                  <CardTitle className="text-lg">Production Considerations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Latency Optimization</h4>
                        <p className="text-xs text-muted-foreground">Stream responses, cache stable prompt prefixes, keep voice answers short.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Shield className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Safety & Guardrails</h4>
                        <p className="text-xs text-muted-foreground">Content filtering, PII detection, topic restrictions, and a hard rule that the agent cannot state coverage decisions.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Building2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Human Handoff</h4>
                        <p className="text-xs text-muted-foreground">Detect when to escalate, pass the full context so the member does not repeat themselves, and make the handoff obvious.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="design" className="space-y-6">
            <Card className="border-teal-500/20 bg-teal-500/5" data-testid="card-design-practices">
              <CardHeader>
                <CardTitle className="text-xl">Conversation Design Best Practices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      Persona Definition
                    </h4>
                    <p className="text-sm text-muted-foreground">Define tone and scope in the system prompt. State plainly that the assistant is an AI.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-blue-400" />
                      Turn-Taking
                    </h4>
                    <p className="text-sm text-muted-foreground">Ask a clarifying question when the answer depends on plan, date of service or member identity.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-red-400" />
                      Error Recovery
                    </h4>
                    <p className="text-sm text-muted-foreground">Acknowledge mistakes, ask for clarification, and offer a human after a second failure.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-400" />
                      Multi-Turn Flows
                    </h4>
                    <p className="text-sm text-muted-foreground">Handle interruptions and resume flows such as ID card requests or provider search.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Bot className="w-4 h-4 text-green-400" />
                      Proactive Assistance
                    </h4>
                    <p className="text-sm text-muted-foreground">Offer the next likely step (for example, a claim status after an EOB question) without pushing.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Mic className="w-4 h-4 text-cyan-400" />
                      Voice-First Design
                    </h4>
                    <p className="text-sm text-muted-foreground">Short responses, clear turn-taking, and read back numbers and dates for confirmation.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5" data-testid="card-metrics">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">Key Metrics to Track <NewBadge kind="updated" /></CardTitle>
                <CardDescription>Set targets from your own baseline before launch. Containment and escalation are two sides of one number, so track them together with outcome metrics.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1 text-green-400">Containment and escalation</h4>
                    <p className="text-xs text-muted-foreground">Share of contacts resolved without a person, and the share handed off. Containment that raises repeat calls is not savings.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1 text-blue-400">First-contact resolution</h4>
                    <p className="text-xs text-muted-foreground">Member issue resolved with no repeat contact within a set window (for example 7 days), measured across bot and human.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1 text-purple-400">Handle time deflected</h4>
                    <p className="text-xs text-muted-foreground">Agent minutes avoided plus the change in handle time on handed-off calls (good handoff context shortens them).</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1 text-orange-400">Complaint and grievance rate</h4>
                    <p className="text-xs text-muted-foreground">Complaints and grievances per 1,000 contacts, compared with the human-only baseline. A rise is a stop signal.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1 text-cyan-400">Answer accuracy</h4>
                    <p className="text-xs text-muted-foreground">Sampled transcripts scored against plan documents by trained reviewers, plus the platform's AI agent evaluation scores.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold text-sm mb-1 text-rose-400">Member satisfaction</h4>
                    <p className="text-xs text-muted-foreground">Post-contact survey on one consistent scale, split by bot-only, handed-off and human-only contacts.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
