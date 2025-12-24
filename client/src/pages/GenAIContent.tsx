import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Brain, Cpu, Wand2, Database, MessageSquare, Shield, 
  TrendingUp, Zap, Code, Layers, Settings, BarChart3, 
  Building2, Sparkles, BookOpen, CheckCircle2
} from "lucide-react";

const genaiContent = {
  foundations: {
    title: "Part I: Foundations of Generative AI",
    icon: Brain,
    color: "purple",
    chapters: [
      {
        num: 1,
        title: "Understanding Generative AI Fundamentals",
        topics: [
          {
            name: "Core Definition",
            items: [
              "Generative AI creates new, original content (text, images, audio, code) by learning patterns from training data",
              "Unlike traditional AI that classifies existing data, generative AI produces novel outputs that have never existed before",
              "Generative models learn probability distributions over datasets to create similar data points"
            ]
          },
          {
            name: "Historical Context",
            items: [
              "Neural networks introduced the ability to learn complex, non-linear patterns in the 1990s-2000s",
              "Deep Learning Breakthrough (2012): AlexNet's victory in ImageNet sparked the deep learning revolution",
              "Transformer Architecture (2017): 'Attention is All You Need' enabled massive parallelization and scaling",
              "GPT-1 and BERT (2018): Demonstrated pre-training paradigm for language models"
            ]
          },
          {
            name: "Key Applications",
            items: [
              "Text Generation: Content creation, code generation, translation, summarization",
              "Image Generation: Art creation, product design, marketing materials",
              "Audio/Video: Voice synthesis, music generation, video production",
              "Code Generation: GitHub Copilot, Amazon CodeWhisperer, Cursor"
            ]
          }
        ]
      },
      {
        num: 2,
        title: "Transformer Architecture Deep Dive",
        topics: [
          {
            name: "Self-Attention Mechanism",
            items: [
              "Self-attention computes relationships between all tokens in a sequence simultaneously",
              "Query, Key, Value matrices enable parallel computation of attention weights",
              "Multi-head attention allows capturing different types of relationships",
              "Positional encodings add sequence order information to the model"
            ]
          },
          {
            name: "Architecture Components",
            items: [
              "Encoder: Processes input sequence into contextual representations",
              "Decoder: Generates output sequence using encoder representations and self-attention",
              "Feed-Forward Networks: Process attention outputs through dense layers",
              "Layer Normalization: Stabilizes training and improves convergence"
            ]
          },
          {
            name: "Scaling Laws",
            items: [
              "Model performance improves predictably with scale (parameters, data, compute)",
              "Chinchilla scaling: Optimal compute allocation between model size and data",
              "Emergent abilities appear at specific scale thresholds",
              "Power law relationships govern performance improvements"
            ]
          }
        ]
      },
      {
        num: 3,
        title: "Large Language Models (LLMs)",
        topics: [
          {
            name: "LLM Fundamentals",
            items: [
              "LLMs are neural networks trained on massive text corpora to predict next tokens",
              "Parameters range from billions (7B) to trillions (GPT-4 estimated 1.7T)",
              "Context windows: GPT-4 (128K), Claude (200K), Gemini (1M+ tokens)",
              "Tokenization breaks text into subword units for processing"
            ]
          },
          {
            name: "Training Process",
            items: [
              "Pre-training: Unsupervised learning on large text corpora (books, web, code)",
              "Fine-tuning: Task-specific training on curated datasets",
              "RLHF: Reinforcement Learning from Human Feedback for alignment",
              "Instruction tuning: Training to follow diverse instructions"
            ]
          },
          {
            name: "Emergent Abilities",
            items: [
              "In-context learning: Learning from examples in the prompt without weight updates",
              "Chain-of-thought reasoning: Step-by-step problem solving",
              "Code generation and debugging capabilities",
              "Multilingual translation and understanding"
            ]
          }
        ]
      }
    ]
  },
  models: {
    title: "Part II: Foundation Models & Cloud Providers",
    icon: Layers,
    color: "blue",
    chapters: [
      {
        num: 4,
        title: "Foundation Models Landscape",
        topics: [
          {
            name: "OpenAI Models",
            items: [
              "GPT-4o: Multimodal flagship, text/image/audio, $5/$15 per 1M tokens",
              "GPT-4 Turbo: 128K context, optimized for speed, lower cost than GPT-4",
              "o1 Series: Reasoning models with extended thinking, AIME 83% accuracy",
              "GPT-3.5 Turbo: Cost-effective for simpler tasks, $0.50/$1.50 per 1M tokens"
            ]
          },
          {
            name: "Anthropic Claude",
            items: [
              "Claude 4 Opus: Most capable, complex reasoning, $15/$75 per 1M tokens",
              "Claude 4 Sonnet: Balanced performance/cost, $3/$15 per 1M tokens",
              "Claude 3.5 Haiku: Fast and affordable, $0.25/$1.25 per 1M tokens",
              "Extended thinking mode for complex reasoning tasks"
            ]
          },
          {
            name: "Google Gemini",
            items: [
              "Gemini 2.5 Pro: 1M+ context, multimodal, competitive with GPT-4",
              "Gemini Flash: Optimized for speed and cost efficiency",
              "Native multimodal understanding (text, image, video, audio)",
              "Deep Google Cloud and Workspace integration"
            ]
          },
          {
            name: "Open Source Models",
            items: [
              "Meta Llama 3.1: 8B/70B/405B parameters, permissive license",
              "Mistral: 7B/8x7B MoE, excellent performance-to-size ratio",
              "DeepSeek-R1: Reasoning model, 96-98% cheaper than o1",
              "Qwen, Falcon, and other community models"
            ]
          }
        ]
      },
      {
        num: 5,
        title: "Cloud Providers and AI Services",
        topics: [
          {
            name: "AWS Bedrock",
            items: [
              "Unified API for multiple foundation models (Claude, Llama, Titan, Mistral)",
              "Knowledge Bases for RAG with managed vector storage",
              "Agents for autonomous task completion",
              "AgentCore for production deployment and governance"
            ]
          },
          {
            name: "Azure OpenAI",
            items: [
              "Enterprise-grade GPT-4 and GPT-4o access",
              "Private endpoints and data residency options",
              "Integration with Azure AI Studio and Copilot Studio",
              "Responsible AI features and content filtering"
            ]
          },
          {
            name: "Google Vertex AI",
            items: [
              "Gemini models with multimodal capabilities",
              "Model Garden with 100+ models",
              "AutoML and custom training pipelines",
              "Grounding with Google Search"
            ]
          }
        ]
      }
    ]
  },
  working: {
    title: "Part III: Working with LLMs",
    icon: Settings,
    color: "cyan",
    chapters: [
      {
        num: 6,
        title: "LLM Parameters and Configuration",
        topics: [
          {
            name: "Temperature",
            items: [
              "Controls randomness: 0.0 = deterministic, 1.0 = creative, 2.0 = chaotic",
              "Low (0.0-0.3): Factual tasks, code generation, data extraction",
              "Medium (0.4-0.7): Balanced creativity, general conversation",
              "High (0.8-1.0): Creative writing, brainstorming, exploration"
            ]
          },
          {
            name: "Top-P (Nucleus Sampling)",
            items: [
              "Limits token selection to cumulative probability threshold",
              "0.1: Very focused, top 10% probability mass",
              "0.9: More diverse, includes long-tail tokens",
              "Combine with temperature for fine-grained control"
            ]
          },
          {
            name: "Max Tokens",
            items: [
              "Limits output length to control cost and response time",
              "Consider input + output for total context usage",
              "Reasoning models need higher limits (8K-16K) for thinking",
              "Balance between completeness and efficiency"
            ]
          }
        ]
      },
      {
        num: 7,
        title: "Advanced Prompt Engineering",
        topics: [
          {
            name: "Chain of Thought",
            items: [
              "Explicit reasoning steps improve accuracy on complex tasks",
              "'Let's think step by step' can improve math accuracy by 20-40%",
              "Show your work prompting for transparent reasoning",
              "Structured output with reasoning sections"
            ]
          },
          {
            name: "Few-Shot Learning",
            items: [
              "Provide 2-5 examples to demonstrate desired format and behavior",
              "Examples should cover edge cases and variations",
              "Order matters: place most relevant examples last",
              "Balance diversity with relevance"
            ]
          },
          {
            name: "Role Prompting",
            items: [
              "Assign specific personas for consistent behavior",
              "'You are an expert Python developer' improves code quality",
              "Define expertise level, communication style, constraints",
              "System prompts for persistent context across turns"
            ]
          }
        ]
      }
    ]
  },
  finetuning: {
    title: "Part IV: Fine-Tuning & Model Training",
    icon: Cpu,
    color: "orange",
    chapters: [
      {
        num: 8,
        title: "Extended Thinking and Reasoning Models",
        topics: [
          {
            name: "OpenAI o1 Series",
            items: [
              "o1: 83% AIME accuracy, $15/$60 per 1M tokens, 10-120s latency",
              "o1-mini: 70% AIME, $3/$12 per 1M, faster for simpler reasoning",
              "Uses internal chain-of-thought with reasoning tokens",
              "Best for math, science, coding, complex analysis"
            ]
          },
          {
            name: "Claude Extended Thinking",
            items: [
              "Claude 3.7 with extended thinking mode",
              "Transparent reasoning process visible to users",
              "Configurable thinking budget for cost control",
              "Hybrid routing for simple vs complex queries"
            ]
          },
          {
            name: "DeepSeek-R1",
            items: [
              "60-70% AIME accuracy, $0.14-$0.55 per 1M tokens",
              "96-98% cheaper than o1 with competitive quality",
              "Best for high-volume reasoning at scale",
              "Open weights available for self-hosting"
            ]
          }
        ]
      },
      {
        num: 9,
        title: "Fine-Tuning Large Language Models",
        topics: [
          {
            name: "Fine-Tuning Methods",
            items: [
              "Full fine-tuning: Update all parameters, highest quality, highest cost",
              "LoRA: Low-Rank Adaptation, 90% parameter reduction, minimal quality loss",
              "QLoRA: Quantized LoRA, even more efficient for consumer hardware",
              "Prefix tuning: Add learnable tokens, preserve base model"
            ]
          },
          {
            name: "Dataset Preparation",
            items: [
              "Minimum 100-1000 high-quality examples for most tasks",
              "Format: instruction-response pairs with consistent structure",
              "Quality > quantity: Curated data beats large noisy datasets",
              "Include edge cases and failure modes"
            ]
          },
          {
            name: "Training Best Practices",
            items: [
              "Start with small learning rate (1e-5 to 5e-5)",
              "Use gradient accumulation for larger effective batch sizes",
              "Monitor validation loss to prevent overfitting",
              "Save checkpoints for evaluation and rollback"
            ]
          }
        ]
      },
      {
        num: 10,
        title: "Post-Training and Alignment",
        topics: [
          {
            name: "RLHF",
            items: [
              "Reinforcement Learning from Human Feedback for alignment",
              "Train reward model on human preferences (1K-10K comparisons)",
              "Use PPO or DPO to optimize policy against reward model",
              "Reduces harmful outputs by 70-90%"
            ]
          },
          {
            name: "DPO (Direct Preference Optimization)",
            items: [
              "Simpler alternative to RLHF without separate reward model",
              "Directly optimizes policy on preference pairs",
              "40-60% lower cost than traditional RLHF",
              "Faster training with comparable quality"
            ]
          }
        ]
      }
    ]
  },
  rag: {
    title: "Part V: Retrieval Augmented Generation (RAG)",
    icon: Database,
    color: "green",
    chapters: [
      {
        num: 11,
        title: "RAG Fundamentals",
        topics: [
          {
            name: "RAG Pipeline",
            items: [
              "Index: Chunk documents, generate embeddings, store in vector database",
              "Retrieve: Query vector database for relevant chunks (top-k)",
              "Generate: Augment prompt with retrieved context, generate response",
              "Reduces hallucinations by 40-60% with grounded responses"
            ]
          },
          {
            name: "Embeddings",
            items: [
              "OpenAI ada-002: 1536 dimensions, $0.10 per 1M tokens",
              "Cohere Embed v3: 1024 dimensions, multilingual support",
              "Open source: BGE, E5, GTE models for self-hosting",
              "Semantic similarity enables meaning-based retrieval"
            ]
          },
          {
            name: "Vector Databases",
            items: [
              "Pinecone: Managed, serverless, easy to scale",
              "Weaviate: Open source, hybrid search, GraphQL API",
              "Chroma: Lightweight, embedded, great for prototyping",
              "pgvector: PostgreSQL extension for existing infrastructure"
            ]
          }
        ]
      },
      {
        num: 12,
        title: "Advanced RAG Techniques",
        topics: [
          {
            name: "Hybrid Search",
            items: [
              "Combine dense (vector) and sparse (BM25) retrieval",
              "10-20% improvement over pure vector search",
              "Reciprocal Rank Fusion for score combination",
              "Best of both: semantic understanding + keyword matching"
            ]
          },
          {
            name: "Re-Ranking",
            items: [
              "Cross-encoder models score query-document pairs",
              "More accurate than bi-encoder similarity scores",
              "Cohere Rerank, BGE-Reranker, ColBERT",
              "5-15% accuracy improvement on retrieved results"
            ]
          },
          {
            name: "Query Transformation",
            items: [
              "HyDE: Generate hypothetical answer, retrieve with that",
              "Multi-query: Generate multiple query variants",
              "Step-back prompting: Abstract query for broader retrieval",
              "Improves recall for complex or ambiguous queries"
            ]
          }
        ]
      }
    ]
  },
  chatbots: {
    title: "Part VI: Chatbots & Conversational AI",
    icon: MessageSquare,
    color: "teal",
    chapters: [
      {
        num: 14,
        title: "Building Chatbot Assistants",
        topics: [
          {
            name: "Architecture",
            items: [
              "Conversation management: Track context, history, state",
              "Intent recognition: Classify user goals and routing",
              "Entity extraction: Identify key information from input",
              "Response generation: Context-aware, persona-consistent"
            ]
          },
          {
            name: "Memory Systems",
            items: [
              "Short-term: Conversation history within session",
              "Long-term: User preferences, facts across sessions",
              "Semantic memory: Vector-based retrieval of relevant history",
              "Procedural memory: Learned workflows and skills"
            ]
          }
        ]
      }
    ]
  },
  evaluation: {
    title: "Part VII: Evaluation & Benchmarking",
    icon: BarChart3,
    color: "violet",
    chapters: [
      {
        num: 16,
        title: "LLM Evaluation Metrics",
        topics: [
          {
            name: "Traditional Metrics",
            items: [
              "BLEU: N-gram overlap for translation quality",
              "ROUGE: Recall-based summarization metrics",
              "Perplexity: How well model predicts test data",
              "F1 Score: Balance precision and recall"
            ]
          },
          {
            name: "LLM-Specific Metrics",
            items: [
              "Factual accuracy: Ground truth verification",
              "Hallucination rate: False information detection",
              "Coherence: Logical flow and consistency",
              "Instruction following: Task completion accuracy"
            ]
          },
          {
            name: "LLM-as-Judge",
            items: [
              "Use capable LLM (GPT-4, Claude) to evaluate outputs",
              "Rubric-based scoring for consistent evaluation",
              "Pairwise comparison for relative quality",
              "Correlates 85-95% with human judgments"
            ]
          }
        ]
      },
      {
        num: 17,
        title: "LLM Benchmarks and Leaderboards",
        topics: [
          {
            name: "Key Benchmarks",
            items: [
              "MMLU: 57 subjects, knowledge breadth (GPT-4: 86%)",
              "HumanEval: Code generation (GPT-4: 67%)",
              "GSM8K: Grade school math (o1: 95%)",
              "AIME: Competition math (o1: 83%)"
            ]
          },
          {
            name: "Benchmark Limitations",
            items: [
              "Data contamination: Training data may include test sets",
              "Narrow scope: May not reflect real-world performance",
              "Gaming: Models optimized for benchmarks, not utility",
              "Use multiple benchmarks + real-world evaluation"
            ]
          }
        ]
      }
    ]
  },
  advanced: {
    title: "Part VIII: Advanced Topics",
    icon: Zap,
    color: "amber",
    chapters: [
      {
        num: 18,
        title: "Mixture of Experts (MoE)",
        topics: [
          {
            name: "MoE Architecture",
            items: [
              "Multiple expert networks with sparse activation",
              "Router selects top-k experts per token (typically k=2)",
              "10x more parameters with similar inference cost",
              "Examples: GPT-4 (rumored 8 experts), Mixtral 8x7B"
            ]
          },
          {
            name: "Benefits & Trade-offs",
            items: [
              "Higher capacity without proportional compute increase",
              "Specialization: Different experts for different domains",
              "Memory requirements higher (all experts in memory)",
              "Load balancing challenges during training"
            ]
          }
        ]
      },
      {
        num: 19,
        title: "Hallucination Detection and Mitigation",
        topics: [
          {
            name: "Detection Methods",
            items: [
              "Self-consistency: Generate multiple responses, check agreement",
              "Retrieval verification: Cross-reference with knowledge base",
              "Uncertainty quantification: Token-level confidence scores",
              "Entailment checking: Verify claims against sources"
            ]
          },
          {
            name: "Mitigation Strategies",
            items: [
              "RAG: Ground responses in retrieved documents",
              "Chain-of-verification: Ask model to verify own claims",
              "Constrained decoding: Limit outputs to verified facts",
              "Human-in-the-loop: Flag uncertain responses for review"
            ]
          }
        ]
      }
    ]
  },
  safety: {
    title: "Part IX: Safety, Ethics & Responsible AI",
    icon: Shield,
    color: "red",
    chapters: [
      {
        num: 21,
        title: "Prompt Guardrails and Content Filtering",
        topics: [
          {
            name: "Input Guardrails",
            items: [
              "Prompt injection detection: Identify manipulation attempts",
              "PII detection and masking: Protect sensitive data",
              "Topic filtering: Block prohibited content categories",
              "Rate limiting: Prevent abuse and resource exhaustion"
            ]
          },
          {
            name: "Output Guardrails",
            items: [
              "Toxicity filtering: Block harmful or offensive content",
              "Factuality checking: Flag potentially false claims",
              "Format validation: Ensure structured outputs match schema",
              "AWS Bedrock Guardrails, NeMo Guardrails, Guardrails AI"
            ]
          }
        ]
      }
    ]
  },
  production: {
    title: "Part X: Production & Operations",
    icon: Code,
    color: "indigo",
    chapters: [
      {
        num: 24,
        title: "LLMOps - Operations for LLMs",
        topics: [
          {
            name: "Deployment Patterns",
            items: [
              "API-based: Use managed services (OpenAI, Bedrock, Vertex)",
              "Self-hosted: Deploy models on own infrastructure",
              "Hybrid: Route between API and self-hosted based on load/cost",
              "Edge deployment: Run smaller models on device"
            ]
          },
          {
            name: "Monitoring",
            items: [
              "Latency: p50, p95, p99 response times",
              "Cost: Token usage, API costs per request",
              "Quality: Accuracy, hallucination rate, user satisfaction",
              "Drift: Model performance degradation over time"
            ]
          }
        ]
      },
      {
        num: 25,
        title: "Scaling and Performance Optimization",
        topics: [
          {
            name: "Inference Optimization",
            items: [
              "Batching: Process multiple requests together",
              "Caching: Store common prompts and responses",
              "Quantization: Reduce model precision (INT8, INT4)",
              "Speculative decoding: Use small model to propose tokens"
            ]
          },
          {
            name: "Cost Optimization",
            items: [
              "Prompt caching: 50% discount on repeated prefixes",
              "Batch API: 50% discount for async processing",
              "Model routing: Use cheaper models for simpler tasks",
              "Token optimization: Reduce prompt length, use compression"
            ]
          }
        ]
      }
    ]
  }
};

const colorClasses: Record<string, { border: string; bg: string; icon: string; badge: string }> = {
  purple: { border: "border-purple-500/30", bg: "bg-purple-500/10", icon: "text-purple-400", badge: "bg-purple-500/20 text-purple-300" },
  blue: { border: "border-blue-500/30", bg: "bg-blue-500/10", icon: "text-blue-400", badge: "bg-blue-500/20 text-blue-300" },
  cyan: { border: "border-cyan-500/30", bg: "bg-cyan-500/10", icon: "text-cyan-400", badge: "bg-cyan-500/20 text-cyan-300" },
  orange: { border: "border-orange-500/30", bg: "bg-orange-500/10", icon: "text-orange-400", badge: "bg-orange-500/20 text-orange-300" },
  green: { border: "border-green-500/30", bg: "bg-green-500/10", icon: "text-green-400", badge: "bg-green-500/20 text-green-300" },
  teal: { border: "border-teal-500/30", bg: "bg-teal-500/10", icon: "text-teal-400", badge: "bg-teal-500/20 text-teal-300" },
  violet: { border: "border-violet-500/30", bg: "bg-violet-500/10", icon: "text-violet-400", badge: "bg-violet-500/20 text-violet-300" },
  amber: { border: "border-amber-500/30", bg: "bg-amber-500/10", icon: "text-amber-400", badge: "bg-amber-500/20 text-amber-300" },
  red: { border: "border-red-500/30", bg: "bg-red-500/10", icon: "text-red-400", badge: "bg-red-500/20 text-red-300" },
  indigo: { border: "border-indigo-500/30", bg: "bg-indigo-500/10", icon: "text-indigo-400", badge: "bg-indigo-500/20 text-indigo-300" }
};

export default function GenAIContent() {
  return (
    <PageLayout>
      <ContentPage
        title="Generative AI Knowledge Base"
        subtitle="Comprehensive coverage of Generative AI fundamentals, techniques, and best practices across 35 chapters and 2,000+ learning items."
        badge="35 Chapters"
        breadcrumbs={[
          { label: "GenAI Home", href: "/genai" },
          { label: "Content", href: "/genai/content" }
        ]}
      >
        <div className="space-y-12">
          {Object.entries(genaiContent).map(([key, section]) => {
            const colors = colorClasses[section.color];
            const Icon = section.icon;
            
            return (
              <section key={key} className="mb-12" data-testid={`section-${key}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${section.color}-500 to-${section.color}-600 flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{section.title}</h2>
                </div>

                <Accordion type="multiple" className="space-y-4">
                  {section.chapters.map((chapter) => (
                    <AccordionItem 
                      key={chapter.num} 
                      value={`ch-${chapter.num}`}
                      className={`${colors.border} ${colors.bg} rounded-lg overflow-hidden`}
                    >
                      <AccordionTrigger 
                        className="px-6 py-4 hover:no-underline"
                        data-testid={`accordion-ch-${chapter.num}`}
                      >
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="shrink-0">Ch {chapter.num}</Badge>
                          <span className="text-lg font-semibold text-left">{chapter.title}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        <div className="space-y-6">
                          {chapter.topics.map((topic, tidx) => (
                            <Card key={tidx} className="border-border/50">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base flex items-center gap-2">
                                  <BookOpen className="w-4 h-4 text-muted-foreground" />
                                  {topic.name}
                                </CardTitle>
                              </CardHeader>
                              <CardContent>
                                <ul className="space-y-2">
                                  {topic.items.map((item, iidx) => (
                                    <li key={iidx} className="flex flex-row items-start gap-2 text-sm text-muted-foreground">
                                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
