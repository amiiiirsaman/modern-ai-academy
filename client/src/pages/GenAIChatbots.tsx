import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageSquare, Mic, CheckCircle2 } from "lucide-react";

const chapters = [
  {
    num: 14,
    title: "Building Chatbot Assistants",
    icon: MessageSquare,
    topics: [
      {
        name: "Chatbot Architecture",
        items: [
          { title: "Conversation Management", desc: "Track context, history, and state across turns. Manage conversation flow, handle interruptions, and maintain coherence." },
          { title: "Intent Recognition", desc: "Classify user goals and route to appropriate handlers. Use LLM for flexible understanding vs. traditional NLU for structured intents." },
          { title: "Entity Extraction", desc: "Identify key information from user input: dates, names, quantities, product codes. Structured extraction for form-filling workflows." },
          { title: "Response Generation", desc: "Generate context-aware, persona-consistent responses. Balance helpfulness with guardrails. Handle uncertainty gracefully." },
          { title: "Fallback Handling", desc: "Gracefully handle out-of-scope queries. Escalate to humans when appropriate. Avoid frustrating loops." }
        ]
      },
      {
        name: "Memory Systems",
        items: [
          { title: "Short-Term Memory", desc: "Conversation history within session. Include recent messages in context. Manage context window limits with summarization." },
          { title: "Long-Term Memory", desc: "User preferences, facts, and history across sessions. Store in database, retrieve relevant memories per conversation." },
          { title: "Semantic Memory", desc: "Vector-based retrieval of relevant past interactions. Find similar previous conversations to inform current response." },
          { title: "Episodic Memory", desc: "Specific events and experiences. 'Last time you asked about X, we discussed Y.' Personalization through history." },
          { title: "Memory Consolidation", desc: "Periodically summarize and consolidate memories. Avoid unlimited growth. Prioritize important information." }
        ]
      },
      {
        name: "Conversation Design",
        items: [
          { title: "Persona Definition", desc: "Define clear personality, tone, and expertise level. Document in system prompt. Maintain consistency across interactions." },
          { title: "Turn-Taking", desc: "Handle when to ask clarifying questions vs. make assumptions. Balance efficiency with accuracy." },
          { title: "Error Recovery", desc: "When misunderstanding occurs, recover gracefully. Acknowledge mistakes, ask for clarification, don't repeat errors." },
          { title: "Multi-Turn Flows", desc: "Design complex workflows spanning multiple turns. Handle interruptions and topic changes. Resume interrupted flows." },
          { title: "Proactive Assistance", desc: "Anticipate user needs, offer relevant suggestions. Balance helpfulness with not being annoying." }
        ]
      },
      {
        name: "Production Considerations",
        items: [
          { title: "Latency Optimization", desc: "Stream responses for perceived speed. Pre-compute common responses. Optimize prompt length." },
          { title: "Cost Management", desc: "Monitor token usage, implement rate limits. Use cheaper models for simple queries, route complex ones to capable models." },
          { title: "Logging and Analytics", desc: "Log conversations for debugging and improvement. Track satisfaction metrics. Identify common failure modes." },
          { title: "Human Handoff", desc: "Detect when to escalate to human agents. Seamless handoff with context transfer. Clear indicators for users." }
        ]
      }
    ]
  },
  {
    num: 15,
    title: "Voice Assistants and Multi-Modal Interfaces",
    icon: Mic,
    topics: [
      {
        name: "Speech-to-Text",
        items: [
          { title: "OpenAI Whisper", desc: "State-of-the-art speech recognition. Multilingual, handles accents well. Available via API or self-hosted." },
          { title: "AWS Transcribe", desc: "Real-time and batch transcription. Custom vocabularies for domain terms. Speaker diarization." },
          { title: "Google Speech-to-Text", desc: "Low latency for real-time applications. Phone call quality optimization. 125+ languages." },
          { title: "Streaming Recognition", desc: "Process audio in real-time as user speaks. Essential for responsive voice assistants. Handle partial results." }
        ]
      },
      {
        name: "Text-to-Speech",
        items: [
          { title: "OpenAI TTS", desc: "Natural-sounding voices. Multiple voices and styles. Simple API integration." },
          { title: "ElevenLabs", desc: "High-quality voice cloning. Emotional expressiveness. Custom voice creation." },
          { title: "AWS Polly", desc: "Neural TTS with SSML control. Many voices and languages. Cost-effective at scale." },
          { title: "Voice Selection", desc: "Match voice to persona. Consider gender, age, accent. Test with users for preferences." }
        ]
      },
      {
        name: "Voice UI Design",
        items: [
          { title: "Conversation Flow", desc: "Design for voice-first: shorter responses, clear turn-taking. Avoid long monologues. Prompt for input." },
          { title: "Error Handling", desc: "Handle recognition errors gracefully. Confirm critical information. Offer easy correction." },
          { title: "Ambient Computing", desc: "Design for hands-free use. Clear wake words. Appropriate response length. Audio-only feedback." },
          { title: "Accessibility", desc: "Voice interfaces increase accessibility. Consider hearing impairments (visual alternatives). Speed adjustments." }
        ]
      },
      {
        name: "Multimodal Integration",
        items: [
          { title: "Vision + Language", desc: "GPT-4o, Gemini handle images natively. Describe images, answer questions about visual content. Document understanding." },
          { title: "Voice + Vision", desc: "Combined modalities for rich interaction. 'What's in this photo?' 'Read this document to me.'" },
          { title: "Video Understanding", desc: "Gemini's 1M token context enables video analysis. Summarize videos, answer questions about content." },
          { title: "Real-Time Multimodal", desc: "OpenAI's real-time API enables streaming audio + text. True conversational AI with voice." }
        ]
      }
    ]
  }
];

export default function GenAIChatbots() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part VI"
        title="Chatbots & Conversational AI"
        description="Design and build intelligent chatbot assistants with memory systems, conversation management, and multimodal capabilities including voice interfaces."
        gradientColors="from-teal-500 to-cyan-500"
      >
        <div className="space-y-8">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-teal-500/20 bg-teal-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-1">Chapter {chapter.num}</Badge>
                      <CardTitle className="text-xl">{chapter.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" className="space-y-2">
                    {chapter.topics.map((topic, topicIdx) => (
                      <AccordionItem key={topicIdx} value={`${chapter.num}-${topicIdx}`} className="border border-border/50 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline" data-testid={`accordion-${chapter.num}-${topicIdx}`}>
                          <span className="text-left font-medium">{topic.name}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3 pt-2">
                            {topic.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex gap-3">
                                <CheckCircle2 className="w-4 h-4 text-teal-400 mt-1 shrink-0" />
                                <div>
                                  <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                  <span className="text-muted-foreground">{item.desc}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
