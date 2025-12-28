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

// Speech-to-Text (STT) Providers - All pricing in $/min
const sttProviderData = [
  { provider: "OpenAI Whisper", model: "whisper-1", latency: "Low", languages: "99+", accuracy: "Best", realtime: "No", pricing: "$0.006", bestFor: "Accuracy, multilingual" },
  { provider: "Deepgram", model: "Nova-2", latency: "Ultra Low", languages: "36+", accuracy: "High", realtime: "Yes", pricing: "$0.0043", bestFor: "Real-time, low cost" },
  { provider: "Google STT", model: "Chirp 2", latency: "Very Low", languages: "125+", accuracy: "Best", realtime: "Yes", pricing: "$0.024", bestFor: "Language coverage" },
  { provider: "AWS Transcribe", model: "Standard", latency: "Low", languages: "40+", accuracy: "High", realtime: "Yes", pricing: "$0.024", bestFor: "AWS integration" },
  { provider: "Azure Speech", model: "v3.2", latency: "Low", languages: "100+", accuracy: "High", realtime: "Yes", pricing: "$0.016", bestFor: "Microsoft stack" },
  { provider: "AssemblyAI", model: "Universal-2", latency: "Low", languages: "50+", accuracy: "Best", realtime: "Yes", pricing: "$0.015", bestFor: "Speaker diarization" },
];

const sttColumns = [
  { key: "provider", label: "Provider", sortable: true },
  { key: "model", label: "Model" },
  { key: "latency", label: "Latency", type: "badge" as const },
  { key: "languages", label: "Languages" },
  { key: "accuracy", label: "Quality", type: "badge" as const },
  { key: "realtime", label: "Real-time", type: "badge" as const },
  { key: "pricing", label: "$/min" },
  { key: "bestFor", label: "Best For" },
];

// Text-to-Speech (TTS) Providers - All pricing in $/1K chars
const ttsProviderData = [
  { provider: "ElevenLabs", model: "Multilingual v2", latency: "Low", languages: "29+", quality: "Best", voices: "1000+", cloning: "Yes", pricing: "$0.30", bestFor: "Voice cloning, quality" },
  { provider: "OpenAI TTS", model: "tts-1-hd", latency: "Low", languages: "50+", quality: "Best", voices: "6", cloning: "No", pricing: "$0.015", bestFor: "Cost, simplicity" },
  { provider: "AWS Polly", model: "Neural", latency: "Very Low", languages: "60+", quality: "High", voices: "60+", cloning: "No", pricing: "$0.004", bestFor: "Low latency, AWS" },
  { provider: "Google TTS", model: "WaveNet", latency: "Very Low", languages: "40+", quality: "High", voices: "380+", cloning: "No", pricing: "$0.016", bestFor: "Voice variety" },
  { provider: "Azure Speech", model: "Neural", latency: "Low", languages: "100+", quality: "High", voices: "400+", cloning: "Yes", pricing: "$0.016", bestFor: "Enterprise, SSML" },
  { provider: "PlayHT", model: "PlayHT 2.0", latency: "Low", languages: "30+", quality: "Best", voices: "800+", cloning: "Yes", pricing: "$0.20", bestFor: "Voice cloning alt" },
  { provider: "Cartesia", model: "Sonic", latency: "Ultra Low", languages: "10+", quality: "High", voices: "50+", cloning: "Yes", pricing: "Custom", bestFor: "Real-time streaming" },
];

const ttsColumns = [
  { key: "provider", label: "Provider", sortable: true },
  { key: "model", label: "Model" },
  { key: "latency", label: "Latency", type: "badge" as const },
  { key: "languages", label: "Languages" },
  { key: "quality", label: "Quality", type: "badge" as const },
  { key: "voices", label: "Voices" },
  { key: "cloning", label: "Voice Clone", type: "badge" as const },
  { key: "pricing", label: "$/1K chars" },
  { key: "bestFor", label: "Best For" },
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
              title="Speech-to-Text (STT) Providers"
              description="Convert spoken audio to text. Key factors: latency for real-time apps, accuracy for transcription quality, and language support."
              columns={sttColumns}
              data={sttProviderData}
              highlightColumn="provider"
            />

            <ComparisonTable
              title="Text-to-Speech (TTS) Providers"
              description="Generate spoken audio from text. Key factors: voice quality, voice cloning capabilities, and latency for real-time streaming."
              columns={ttsColumns}
              data={ttsProviderData}
              highlightColumn="provider"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-stt">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Mic className="w-5 h-5 text-green-400" />
                    STT Selection Guide
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-green-500/20 bg-green-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-green-400">Best Accuracy</h4>
                      <p className="text-xs text-muted-foreground">OpenAI Whisper or AssemblyAI. Whisper supports 99+ languages. AssemblyAI has best speaker diarization.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-cyan-400">Lowest Latency (Real-time)</h4>
                      <p className="text-xs text-muted-foreground">Deepgram Nova-2 at $0.0043/min. Ultra-low latency for live conversations and voice agents.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-blue-500/20 bg-blue-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-blue-400">Most Languages</h4>
                      <p className="text-xs text-muted-foreground">Google STT Chirp 2 with 125+ languages. Best for global applications.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-orange-500/20 bg-orange-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-orange-400">Cloud Integration</h4>
                      <p className="text-xs text-muted-foreground">AWS Transcribe for AWS, Azure Speech for Microsoft stack. Custom vocabularies and speaker ID.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-tts">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-purple-400" />
                    TTS Selection Guide
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-purple-500/20 bg-purple-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-purple-400">Best Quality + Voice Cloning</h4>
                      <p className="text-xs text-muted-foreground">ElevenLabs Multilingual v2. 1000+ voices, custom voice cloning. Premium at $0.30/1K chars.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-green-500/20 bg-green-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-green-400">Best Value</h4>
                      <p className="text-xs text-muted-foreground">OpenAI TTS at $15/1M chars. Simple API, 6 high-quality voices. Great for quick integration.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-cyan-400">Ultra-Low Latency</h4>
                      <p className="text-xs text-muted-foreground">Cartesia Sonic for real-time streaming. AWS Polly Neural also very fast at $4/1M chars.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-orange-500/20 bg-orange-500/5">
                      <h4 className="font-semibold text-sm mb-1 text-orange-400">Voice Variety</h4>
                      <p className="text-xs text-muted-foreground">Azure Speech (400+ voices) or Google WaveNet (380+ voices). Best for diverse character needs.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-voice-stack">
              <CardHeader>
                <CardTitle className="text-lg">Recommended Voice Stacks</CardTitle>
                <CardDescription>Common STT + TTS combinations for different use cases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="bg-green-500/20 text-green-300 mb-2">Voice Agents / Real-time</Badge>
                    <p className="text-sm font-medium mb-1">Deepgram + Cartesia</p>
                    <p className="text-xs text-muted-foreground">Ultra-low latency for conversational AI. Sub-200ms round-trip.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="bg-purple-500/20 text-purple-300 mb-2">Premium Quality</Badge>
                    <p className="text-sm font-medium mb-1">Whisper + ElevenLabs</p>
                    <p className="text-xs text-muted-foreground">Best accuracy + most natural voices. Higher cost, best experience.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="bg-blue-500/20 text-blue-300 mb-2">Cost-Effective</Badge>
                    <p className="text-sm font-medium mb-1">Deepgram + AWS Polly</p>
                    <p className="text-xs text-muted-foreground">Lowest cost at scale. $0.0043/min + $4/1M chars.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="architecture" className="space-y-6">
            <ArchitectureShowcase
              title="Chatbot Architecture Overview"
              description="Modern chatbot architecture with NLP, memory systems, and multi-channel delivery."
              nodes={architectureNodes}
              layout="horizontal"
            />

            <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="card-architecture-steps">
              <CardHeader>
                <CardTitle className="text-lg">Architecture Flow: Step by Step</CardTitle>
                <CardDescription>How a message flows through the chatbot system from input to response</CardDescription>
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
                      <p className="text-xs text-muted-foreground mt-1">User sends message via web chat, mobile app, voice, or messaging platform (Slack, Teams, WhatsApp). Input is normalized to text format. For voice, STT converts speech to text first.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 font-bold text-sm shrink-0">2</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Brain className="w-4 h-4 text-purple-400" />
                        NLP / Intent Classification
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">Parse user message to extract intent (what they want) and entities (key details). Examples: intent="book_flight", entities=[destination: "NYC", date: "tomorrow"]. Can use rule-based, ML classifiers, or LLM-based extraction.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 font-bold text-sm shrink-0">3</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Database className="w-4 h-4 text-blue-400" />
                        Memory Retrieval
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">Fetch relevant context: conversation history (last 10-20 messages), user profile and preferences, similar past conversations via vector search, and any relevant knowledge base articles (RAG).</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500/20 text-green-400 font-bold text-sm shrink-0">4</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Bot className="w-4 h-4 text-green-400" />
                        LLM Response Generation
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">Construct prompt with system instructions, retrieved context, and user message. Send to LLM (GPT-4, Claude, etc.). Apply guardrails to filter unsafe content. Stream response for lower perceived latency.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 font-bold text-sm shrink-0">5</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-orange-400" />
                        Multi-Channel Delivery
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">Format response for target channel (rich cards for web, plain text for SMS, TTS for voice). Log interaction for analytics. Update memory systems with new context. Handle follow-up actions if needed.</p>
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
