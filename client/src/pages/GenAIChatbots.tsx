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
  Globe, Building2, Bot, HeadphonesIcon, Shield 
} from "lucide-react";

const chatbotPlatformData = [
  { platform: "Dialogflow CX", provider: "Google", channels: "15+", nlp: "Best", guardrails: true, pricing: "Pay per request", bestFor: "Complex flows" },
  { platform: "AWS Lex", provider: "AWS", channels: "8+", nlp: "High", guardrails: true, pricing: "Pay per request", bestFor: "AWS integration" },
  { platform: "Azure Bot Service", provider: "Microsoft", channels: "10+", nlp: "High", guardrails: true, pricing: "Messages/month", bestFor: "Teams/M365" },
  { platform: "Intercom Fin", provider: "Intercom", channels: "5+", nlp: "High", guardrails: true, pricing: "Per resolution", bestFor: "Support automation" },
  { platform: "Zendesk Advanced", provider: "Zendesk", channels: "8+", nlp: "Good", guardrails: true, pricing: "Per agent seat", bestFor: "Existing Zendesk" },
  { platform: "Ada", provider: "Ada", channels: "10+", nlp: "High", guardrails: true, pricing: "Per resolution", bestFor: "E-commerce" },
  { platform: "Kore.ai", provider: "Kore.ai", channels: "30+", nlp: "Best", guardrails: true, pricing: "Enterprise", bestFor: "Enterprise AI" },
  { platform: "Rasa", provider: "Open Source", channels: "Custom", nlp: "High", guardrails: false, pricing: "Self-hosted", bestFor: "Full control" },
];

const chatbotColumns = [
  { key: "platform", label: "Platform", sortable: true },
  { key: "provider", label: "Provider", sortable: true },
  { key: "channels", label: "Channels" },
  { key: "nlp", label: "NLP Quality", type: "badge" as const },
  { key: "guardrails", label: "Guardrails", type: "boolean" as const },
  { key: "pricing", label: "Pricing Model" },
  { key: "bestFor", label: "Best For", type: "badge" as const },
];

const voiceProviderData = [
  { provider: "OpenAI Whisper", type: "STT", latency: "Low", languages: "99+", accuracy: "Best", pricing: "$0.006/min" },
  { provider: "OpenAI TTS", type: "TTS", latency: "Low", languages: "50+", accuracy: "Best", pricing: "$15/1M chars" },
  { provider: "ElevenLabs", type: "TTS", latency: "Low", languages: "29+", accuracy: "Best", pricing: "$0.30/1K chars" },
  { provider: "AWS Transcribe", type: "STT", latency: "Low", languages: "40+", accuracy: "High", pricing: "$0.024/min" },
  { provider: "AWS Polly", type: "TTS", latency: "Very Low", languages: "60+", accuracy: "High", pricing: "$4/1M chars" },
  { provider: "Google STT", type: "STT", latency: "Very Low", languages: "125+", accuracy: "Best", pricing: "$0.024/min" },
  { provider: "Google TTS", type: "TTS", latency: "Very Low", languages: "40+", accuracy: "High", pricing: "$16/1M chars" },
  { provider: "Deepgram", type: "STT", latency: "Ultra Low", languages: "36+", accuracy: "High", pricing: "$0.0043/min" },
];

const voiceColumns = [
  { key: "provider", label: "Provider", sortable: true },
  { key: "type", label: "Type", type: "badge" as const },
  { key: "latency", label: "Latency", type: "badge" as const },
  { key: "languages", label: "Languages" },
  { key: "accuracy", label: "Quality", type: "badge" as const },
  { key: "pricing", label: "Pricing" },
];

const architectureNodes = [
  { id: "user", label: "User Input", icon: Globe, color: "cyan" },
  { id: "nlp", label: "NLP/Intent", icon: Brain, color: "purple" },
  { id: "memory", label: "Memory", icon: Database, color: "blue" },
  { id: "llm", label: "LLM Response", icon: Bot, color: "green" },
  { id: "channels", label: "Multi-Channel", icon: MessageSquare, color: "orange" },
];

export default function GenAIChatbots() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part VI"
        title="Chatbots & Conversational AI"
        subtitle="Design and build intelligent chatbot assistants with memory systems, conversation management, and multimodal capabilities including voice interfaces."
      >
        <TLDRBox points={[
          "Choose platform based on existing stack: Dialogflow for GCP, Lex for AWS, Azure Bot for Microsoft",
          "Memory systems are critical: short-term (context), long-term (preferences), semantic (similar queries)",
          "Voice adds complexity: consider Whisper for STT, ElevenLabs for natural TTS",
          "Start simple with single intent, expand based on analytics and user feedback"
        ]} />

        <Tabs defaultValue="platforms" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid" data-testid="chatbot-tabs">
            <TabsTrigger value="platforms" data-testid="tab-platforms">Chatbot Platforms</TabsTrigger>
            <TabsTrigger value="voice" data-testid="tab-voice">Voice Providers</TabsTrigger>
            <TabsTrigger value="architecture" data-testid="tab-architecture">Architecture</TabsTrigger>
            <TabsTrigger value="design" data-testid="tab-design">Design Patterns</TabsTrigger>
          </TabsList>

          <TabsContent value="platforms" className="space-y-6">
            <ComparisonTable
              title="Chatbot Platform Comparison"
              description="Compare enterprise chatbot platforms by capabilities, integrations, and pricing models."
              columns={chatbotColumns}
              data={chatbotPlatformData}
              highlightColumn="platform"
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-dialogflow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Dialogflow CX</CardTitle>
                      <CardDescription>Google Cloud</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Enterprise-grade conversational AI with visual flow builder and advanced NLP.</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-blue-400" /> Visual conversation flows
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-blue-400" /> Built-in analytics
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-blue-400" /> Multi-language support
                    </div>
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-300">Best for: Complex enterprise flows</Badge>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-lex">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Amazon Lex</CardTitle>
                      <CardDescription>AWS</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Same technology powering Alexa, deeply integrated with AWS services.</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-orange-400" /> Lambda integration
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-orange-400" /> Connect contact center
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-orange-400" /> Bedrock integration
                    </div>
                  </div>
                  <Badge className="bg-orange-500/20 text-orange-300">Best for: AWS-native apps</Badge>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-intercom">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <HeadphonesIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Intercom Fin</CardTitle>
                      <CardDescription>AI-First Support</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">AI agent that resolves customer queries using your knowledge base.</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-purple-400" /> 50%+ auto-resolution
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-purple-400" /> Custom AI training
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-purple-400" /> Human handoff
                    </div>
                  </div>
                  <Badge className="bg-purple-500/20 text-purple-300">Best for: Support automation</Badge>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="voice" className="space-y-6">
            <ComparisonTable
              title="Voice AI Provider Comparison"
              description="Compare Speech-to-Text (STT) and Text-to-Speech (TTS) providers for voice-enabled chatbots."
              columns={voiceColumns}
              data={voiceProviderData}
              highlightColumn="provider"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-stt">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Mic className="w-5 h-5 text-green-400" />
                    Speech-to-Text (STT)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">OpenAI Whisper</h4>
                      <p className="text-xs text-muted-foreground">Best accuracy, 99+ languages. $0.006/min. Works great for most use cases.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">Deepgram</h4>
                      <p className="text-xs text-muted-foreground">Ultra-low latency for real-time. $0.0043/min. Best for live conversations.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">AWS Transcribe</h4>
                      <p className="text-xs text-muted-foreground">Custom vocabularies, speaker ID. Best for call centers and medical.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-tts">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-purple-400" />
                    Text-to-Speech (TTS)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">ElevenLabs</h4>
                      <p className="text-xs text-muted-foreground">Most natural voices, voice cloning. Premium pricing but unmatched quality.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">OpenAI TTS</h4>
                      <p className="text-xs text-muted-foreground">Simple API, good quality. 6 voices. Best for quick integration.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">AWS Polly</h4>
                      <p className="text-xs text-muted-foreground">Cost-effective, SSML control. 60+ languages. Best for AWS shops.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="architecture" className="space-y-6">
            <ArchitectureShowcase
              title="Chatbot Architecture Overview"
              description="Modern chatbot architecture with NLP, memory systems, and multi-channel delivery."
              nodes={architectureNodes}
              layout="horizontal"
            />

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
                        <p className="text-xs text-muted-foreground">Conversation context within session. Last 10-20 messages. Summarize when exceeding context window.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Database className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Long-Term Memory</h4>
                        <p className="text-xs text-muted-foreground">User preferences, facts, history across sessions. Store in database, retrieve per conversation.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Database className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Semantic Memory</h4>
                        <p className="text-xs text-muted-foreground">Vector embeddings of past interactions. Find similar conversations to inform responses.</p>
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
                        <p className="text-xs text-muted-foreground">Stream responses, pre-compute common replies, optimize prompt length for perceived speed.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Shield className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Safety & Guardrails</h4>
                        <p className="text-xs text-muted-foreground">Content filtering, PII detection, topic restrictions. Graceful fallback for edge cases.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Building2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Human Handoff</h4>
                        <p className="text-xs text-muted-foreground">Detect when to escalate, seamless context transfer, clear indicators for users.</p>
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
                    <p className="text-sm text-muted-foreground">Define clear personality, tone, and expertise. Document in system prompt. Maintain consistency.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-blue-400" />
                      Turn-Taking
                    </h4>
                    <p className="text-sm text-muted-foreground">Balance clarifying questions vs assumptions. Efficient but accurate interactions.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-red-400" />
                      Error Recovery
                    </h4>
                    <p className="text-sm text-muted-foreground">Acknowledge mistakes gracefully. Ask for clarification. Don't repeat errors.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-400" />
                      Multi-Turn Flows
                    </h4>
                    <p className="text-sm text-muted-foreground">Design complex workflows. Handle interruptions. Resume interrupted flows gracefully.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Bot className="w-4 h-4 text-green-400" />
                      Proactive Assistance
                    </h4>
                    <p className="text-sm text-muted-foreground">Anticipate needs, offer suggestions. Balance helpfulness without being intrusive.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Mic className="w-4 h-4 text-cyan-400" />
                      Voice-First Design
                    </h4>
                    <p className="text-sm text-muted-foreground">Shorter responses, clear turn-taking. Avoid long monologues. Audio-only feedback.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5" data-testid="card-metrics">
              <CardHeader>
                <CardTitle className="text-lg">Key Metrics to Track</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-green-400 mb-2">70%+</div>
                    <p className="text-sm text-muted-foreground">Target containment rate (queries resolved without human)</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-blue-400 mb-2">&lt;2s</div>
                    <p className="text-sm text-muted-foreground">Target first response time for good UX</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-purple-400 mb-2">4.0+</div>
                    <p className="text-sm text-muted-foreground">Target CSAT score (out of 5)</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-orange-400 mb-2">&lt;5%</div>
                    <p className="text-sm text-muted-foreground">Target escalation rate to human agents</p>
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
