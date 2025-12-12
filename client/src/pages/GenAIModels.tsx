import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Layers, Cloud, CheckCircle2 } from "lucide-react";

const chapters = [
  {
    num: 4,
    title: "Foundation Models Landscape",
    icon: Layers,
    topics: [
      {
        name: "OpenAI Models",
        items: [
          { title: "GPT-4o", desc: "Multimodal flagship model supporting text, image, and audio. Pricing: $5/$15 per 1M input/output tokens. 128K context window with native vision capabilities." },
          { title: "GPT-4 Turbo", desc: "128K context, optimized for speed with lower cost than GPT-4. Best for complex reasoning when you need large context at reasonable cost." },
          { title: "o1 Series (Reasoning)", desc: "Reasoning models with extended thinking. o1: 83% AIME accuracy, $15/$60 per 1M tokens. o1-mini: 70% AIME, $3/$12. 10-120s latency for complex reasoning." },
          { title: "GPT-3.5 Turbo", desc: "Cost-effective for simpler tasks at $0.50/$1.50 per 1M tokens. 16K context window. Good for classification, simple generation, and high-volume applications." },
          { title: "Embeddings (ada-002)", desc: "Text embeddings at $0.10 per 1M tokens. 1536 dimensions. Used for semantic search, clustering, and RAG applications." }
        ]
      },
      {
        name: "Anthropic Claude",
        items: [
          { title: "Claude 4 Opus", desc: "Most capable Claude model for complex reasoning. $15/$75 per 1M tokens. 200K context window. Best for nuanced analysis, creative writing, and multi-step reasoning." },
          { title: "Claude 4 Sonnet", desc: "Balanced performance/cost at $3/$15 per 1M tokens. 200K context. Ideal for most production workloads requiring strong capabilities." },
          { title: "Claude 3.5 Haiku", desc: "Fast and affordable at $0.25/$1.25 per 1M tokens. Best for high-volume, latency-sensitive applications like chatbots and real-time analysis." },
          { title: "Extended Thinking", desc: "Claude's thinking mode enables step-by-step reasoning with configurable thinking budget. Visible reasoning process helps with debugging and trust." },
          { title: "Constitutional AI", desc: "Claude is trained with Constitutional AI principles, making it more likely to refuse harmful requests while maintaining helpfulness." }
        ]
      },
      {
        name: "Google Gemini",
        items: [
          { title: "Gemini 2.5 Pro", desc: "1M+ token context window, native multimodal understanding. Competitive with GPT-4 on benchmarks. Strong code and math capabilities." },
          { title: "Gemini Flash", desc: "Optimized for speed and cost efficiency. Great for high-volume, latency-sensitive workloads. Significantly cheaper than Pro models." },
          { title: "Multimodal Native", desc: "Native understanding of text, image, video, and audio in a single model. No need for separate vision or audio models." },
          { title: "Google Integration", desc: "Deep integration with Google Cloud and Workspace. Grounding with Google Search for up-to-date information." }
        ]
      },
      {
        name: "Open Source Models",
        items: [
          { title: "Meta Llama 3.1", desc: "Available in 8B/70B/405B parameters. Permissive license for commercial use. Strong performance, especially Llama 3.1 405B which rivals GPT-4." },
          { title: "Mistral", desc: "7B and 8x7B MoE models with excellent performance-to-size ratio. Apache 2.0 license. Mistral Large competes with GPT-4 at lower cost." },
          { title: "DeepSeek-R1", desc: "Reasoning model at 96-98% lower cost than o1. 60-70% AIME accuracy. Open weights available for self-hosting. Best for high-volume reasoning." },
          { title: "Qwen", desc: "Alibaba's open model family. Qwen 2.5 72B is highly capable with strong multilingual support, especially for Chinese." },
          { title: "Self-Hosting Benefits", desc: "Full control over data privacy, no per-token costs, customization options. Requires ML infrastructure expertise and significant compute investment." }
        ]
      },
      {
        name: "Model Selection Criteria",
        items: [
          { title: "Task Complexity", desc: "Simple tasks (classification, extraction): Use smaller/cheaper models. Complex reasoning: Invest in frontier models. Match model capability to task requirements." },
          { title: "Latency Requirements", desc: "Real-time chat: Need <1s response. Batch processing: Latency less important. Reasoning models may take 10-120s for complex problems." },
          { title: "Cost at Scale", desc: "Calculate monthly costs at projected volume. A 10x cheaper model at 90% quality may be the right choice for high-volume applications." },
          { title: "Data Privacy", desc: "Sensitive data may require self-hosted models or enterprise agreements. Evaluate vendor data retention and training policies." }
        ]
      }
    ]
  },
  {
    num: 5,
    title: "Cloud Providers and AI Services",
    icon: Cloud,
    topics: [
      {
        name: "AWS Bedrock",
        items: [
          { title: "Unified API", desc: "Single API to access multiple foundation models: Claude, Llama, Titan, Mistral, Cohere, and more. Switch models without code changes." },
          { title: "Knowledge Bases", desc: "Managed RAG with automatic chunking, embedding, and vector storage. Sync with S3, Confluence, SharePoint, and other data sources." },
          { title: "Bedrock Agents", desc: "Autonomous agents that can call APIs, query databases, and complete multi-step tasks. Built-in orchestration and memory management." },
          { title: "Guardrails", desc: "Content filtering, PII detection, and topic blocking. Apply consistent safety policies across all models and applications." },
          { title: "Model Customization", desc: "Fine-tune models on your data with continued pre-training or instruction tuning. Keep custom models private in your AWS account." }
        ]
      },
      {
        name: "Azure OpenAI Service",
        items: [
          { title: "Enterprise GPT-4", desc: "Same OpenAI models with Azure's enterprise security, compliance, and SLAs. SOC 2, HIPAA, and other certifications available." },
          { title: "Private Endpoints", desc: "Deploy models in your virtual network. Data never leaves your Azure environment. Regional deployment for data residency requirements." },
          { title: "Azure AI Studio", desc: "Unified development environment for building, training, and deploying AI solutions. Prompt flow for visual orchestration." },
          { title: "Responsible AI", desc: "Built-in content filtering, abuse monitoring, and transparency features. Aligns with Microsoft's responsible AI principles." }
        ]
      },
      {
        name: "Google Vertex AI",
        items: [
          { title: "Gemini Models", desc: "Native access to Gemini Pro and Ultra with multimodal capabilities. Competitive pricing and Google's infrastructure." },
          { title: "Model Garden", desc: "100+ open and proprietary models available. Easy experimentation and comparison. One-click deployment to endpoints." },
          { title: "AutoML", desc: "Train custom models without ML expertise. Vision, text, tabular, and video classification with automatic architecture search." },
          { title: "Search Grounding", desc: "Ground model responses with Google Search for up-to-date information. Reduces hallucination with real-time fact checking." }
        ]
      },
      {
        name: "Choosing a Provider",
        items: [
          { title: "Existing Infrastructure", desc: "Already on AWS? Bedrock integrates seamlessly. Azure shop? Azure OpenAI makes sense. Consider where your data and applications already live." },
          { title: "Model Availability", desc: "Each provider has exclusive models. Claude is only on AWS Bedrock (among hyperscalers). GPT-4 is best on Azure. Gemini is Google-exclusive." },
          { title: "Enterprise Requirements", desc: "Evaluate compliance certifications, data residency options, SLAs, and support levels. Enterprise agreements may offer significant discounts." },
          { title: "Multi-Cloud Strategy", desc: "Some organizations use multiple providers for redundancy or to access the best models from each. Consider abstraction layers for portability." }
        ]
      }
    ]
  }
];

export default function GenAIModels() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part II"
        title="Foundation Models & Cloud Providers"
        description="Comprehensive overview of major foundation models from OpenAI, Anthropic, Google, and open-source communities. Compare capabilities, pricing, and cloud provider offerings."
        gradientColors="from-blue-500 to-cyan-500"
      >
        <div className="space-y-8">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-blue-500/20 bg-blue-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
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
                                <CheckCircle2 className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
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
