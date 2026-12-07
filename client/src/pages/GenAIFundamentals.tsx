import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Cpu, MessageSquare, CheckCircle2, Sparkles, Zap, History, Layers, Database, Wand2, Code } from "lucide-react";
import { FlowDiagram, ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

/** Rewritten in the December 2026 refresh (stale model names replaced). */
const UPDATED_TOPICS = new Set(["LLM Definition", "Model Sizes", "Tokenization", "Core Inference Parameters", "Parameter Differences by Provider", "Key Applications", "Emergent Abilities", "What a Leader Needs", "Pre-training Process", "Transformer Revolution", "Historical Context", "Understanding Generative AI"]);

const chapters = [
  {
    num: 1,
    title: "Understanding Generative AI Fundamentals",
    icon: Brain,
    topics: [
      {
        name: "Understanding Generative AI",
        items: [
          { title: "Core Definition", desc: "Generative AI creates new, original content (text, images, audio, code) by learning patterns from training data. Unlike traditional AI that classifies existing data, generative AI produces novel outputs that have never existed before." },
          { title: "Pattern Learning", desc: "Generative models learn probability distributions over datasets. They identify underlying structures and patterns, then sample from these distributions to create new, similar data points." },
          { title: "Training Data Importance", desc: "The quality and diversity of training data directly determines the quality and range of generated outputs. Biased or limited training data produces biased or limited generations." },
          { title: "Probabilistic Nature", desc: "Generative AI operates on probabilities, not certainties. Each generation is a sample from a learned distribution, which is why running the same prompt multiple times can produce different results." },
          { title: "Multimodal Capabilities", desc: "Modern generative AI can work across multiple modalities: text, images, audio, video, and code. Understanding which modality fits your use case is the first step in implementation planning." }
        ]
      },
      {
        name: "Historical Context",
        items: [
          { title: "Early Attempts (1950s-1980s)", desc: "Early generative models like Markov chains could generate simple text by predicting the next word based on previous words. These were limited to short, often nonsensical outputs." },
          { title: "Neural Network Revolution", desc: "Neural networks introduced the ability to learn complex, non-linear patterns. Early generative neural networks could produce simple images and text, though quality was limited." },
          { title: "Deep Learning Breakthrough (2012)", desc: "AlexNet's victory in ImageNet 2012 demonstrated that deep neural networks could outperform traditional methods. This sparked the deep learning revolution enabling modern generative AI." },
          { title: "Transformer Architecture (2017)", desc: "The 'Attention is All You Need' paper introduced Transformers, enabling massive parallelization and scaling. The original Transformer was encoder-decoder (for translation). BERT kept only the encoder; GPT and today's LLMs (Claude, GPT-6.x, Gemini 4, Muse, and open-weight MoE models) are decoder-only, with causal self-attention." },
          { title: "GPT-1 and BERT (2018)", desc: "OpenAI's GPT-1 and Google's BERT demonstrated the power of pre-training on large text corpora. This paradigm shift showed that unsupervised learning could produce highly capable models." },
          { title: "GPT-3 (2020)", desc: "With 175 billion parameters, GPT-3 showed emergent capabilities: few-shot learning, code generation, and reasoning. This was the breakthrough that captured public imagination." },
          { title: "ChatGPT (2022)", desc: "ChatGPT made generative AI accessible to everyone. Within 2 months, it reached 100 million users. This triggered massive industry investment and the current AI boom." }
        ]
      },
      {
        name: "Model Types",
        items: [
          { title: "Large Language Models (LLMs)", desc: "Transformer-based models trained on vast text corpora. They understand and generate human language, perform reasoning, answer questions, and generate code." },
          { title: "LLM Strengths", desc: "LLMs are highly versatile, handling diverse tasks without task-specific training. They demonstrate strong reasoning, can follow complex instructions, and improve with scale." },
          { title: "LLM Weaknesses", desc: "LLMs are prone to hallucination (generating plausible but false information), computationally expensive to train and run, and can be confidently wrong. Ground them in sources and evaluate them on your own tasks." },
          { title: "Diffusion Models", desc: "Generate images/videos by learning to reverse a gradual noising process. They start with random noise and iteratively refine it into coherent output (e.g., Stable Diffusion, Midjourney, and the retired DALL-E 3)." },
          { title: "Generative Adversarial Networks (GANs)", desc: "Two neural networks compete: a generator creates fake data, a discriminator tries to detect fakes. Competition drives quality improvement." },
          { title: "Variational Autoencoders (VAEs)", desc: "Compress data to a latent space, then reconstruct. The latent space can be sampled to generate new data. Good for controlled generation and interpolation." }
        ]
      },
      {
        name: "Key Applications",
        items: [
          { title: "Content Creation: Text", desc: "Generate blog posts, product descriptions, email campaigns, social media content, ad copy, and reports. Human oversight ensures accuracy, brand voice, and quality. Measure time saved against your own baseline." },
          { title: "Content Creation: Images", desc: "Create marketing visuals, product mockups, social media graphics, illustrations, and concept art. Democratizes design capabilities, enabling non-designers to produce professional-quality visuals." },
          { title: "Software Development", desc: "Coding is the lead commercial use case in 2026. Coding agents (Claude Code, OpenAI Codex, GitHub Copilot, Kiro, Cursor, Google Antigravity) plan, edit, test and review code across a repository, not just complete lines." },
          { title: "Customer Service", desc: "AI chatbots handle customer inquiries 24/7, reducing wait times and costs. Best for FAQ-type queries; complex issues still need human agents. Track resolution rate and escalation rate against a baseline." },
          { title: "Health Plan (Payer) Applications", desc: "Summarize claims, appeals and prior-authorization packets; answer medical-policy and benefit questions with citations; draft member and provider letters. A licensed clinician or human reviewer makes any adverse determination, and PHI stays on BAA-covered services." },
          { title: "Financial Services", desc: "Generate market analysis reports, summarize financial documents, draft client communications, and automate compliance reporting. Strict accuracy requirements demand human verification." }
        ]
      }
    ]
  },
  {
    num: 2,
    title: "Transformer Architecture Deep Dive",
    icon: Cpu,
    topics: [
      {
        name: "Transformer Revolution",
        items: [
          { title: "The Paradigm Shift (2017)", desc: "The 'Attention is All You Need' paper by Vaswani et al. from Google Brain introduced Transformers, fundamentally changing how AI processes sequences. Every frontier model in 2026 (Claude, GPT, Gemini, Muse) is Transformer-based, most open-weight leaders as mixture-of-experts (MoE)." },
          { title: "Problem with RNNs", desc: "Before Transformers, Recurrent Neural Networks processed data sequentially (word by word), which was slow and couldn't be parallelized. Example: To process 'The cat sat on the mat', RNNs read one word at a time, creating a bottleneck. Training took weeks instead of days." },
          { title: "Vanishing Gradient Problem", desc: "RNNs struggled to maintain context over long sequences. Example: In 'The cat, which was orange and fluffy, sat on the mat', by the time the RNN reaches 'sat', it may have forgotten 'cat'. Gradients shrink exponentially (0.9^100 = 0.00003), losing early information." },
          { title: "The Transformer Solution", desc: "Transformers process ALL tokens simultaneously using attention. Example: When processing 'The cat sat on the mat', every word can directly attend to every other word in a single step. No more sequential bottleneck." },
          { title: "Parallelization Breakthrough", desc: "Transformers are highly parallelizable, which made GPU-cluster training at scale practical. GPT-3 would have taken an estimated 355 years on one V100; parallel training across thousands of GPUs cut that to weeks." }
        ]
      },
      {
        name: "Attention Mechanism Basics",
        items: [
          { title: "What is Attention?", desc: "Attention allows a model to weigh the importance of different parts of the input when producing output. Example: In 'The animal didn't cross the street because it was too tired', attention helps the model understand 'it' refers to 'animal' (not 'street') by learning which words relate to each other." },
          { title: "Query, Key, Value (QKV)", desc: "Each token becomes 3 vectors: Query (Q) = 'What am I looking for?', Key (K) = 'What do I contain?', Value (V) = 'What information do I provide?'. Example: When 'it' queries, 'animal' and 'street' both have keys. The model learns 'animal's key matches 'it's query better." },
          { title: "Attention Formula", desc: "Attention(Q,K,V) = softmax(QK^T / sqrt(d_k)) * V. The dot product QK^T measures similarity between queries and keys. Division by sqrt(d_k) prevents large values that would make softmax too peaked. Example: d_k=64 means divide by 8." },
          { title: "Self-Attention vs Cross-Attention", desc: "Self-attention: tokens attend to other tokens in the same sequence (used in GPT). Cross-attention: tokens attend to a different sequence (used in translation: French words attend to English words). GPT uses only self-attention." },
          { title: "Masked Attention (Causal)", desc: "GPT uses masked self-attention: each token can only attend to previous tokens, not future ones. This prevents 'cheating' during training. Example: When predicting 'sat', the model can see 'The cat' but not 'on the mat'." }
        ]
      },
      {
        name: "What a Leader Needs",
        items: [
          { title: "Next-Token Prediction", desc: "Transformers predict the next token. Chat, code and agents are all built on that loop." },
          { title: "Cost Scales With Size and Context", desc: "A forward pass costs about 2 x parameters FLOPs per token (about 350 GFLOPs per token for GPT-3). Attention cost grows with the square of context length, so long prompts cost more." },
          { title: "Open-Weight MoE Is the Norm", desc: "Trillion-parameter mixture-of-experts with 40-105B active parameters per token is the open-weight norm in 2026. Only the active experts run per token, but all weights must sit in memory." },
          { title: "Self-Host Memory", desc: "Weights take about 2 bytes per parameter at FP16 and about 0.5 at 4-bit: a 70B model needs about 140GB at FP16 or about 35GB at 4-bit, plus KV cache." },
          { title: "Training Data Rule of Thumb", desc: "Chinchilla (2022): about 20 training tokens per parameter is compute-optimal for a fixed budget. Frontier labs no longer publish their training figures." },
          { title: "Hardware", desc: "Training and self-hosting run on NVIDIA GPUs, Google TPUs or AWS Trainium (Trn3 UltraServers GA 2025-12). Price from current cloud quotes; hardware list prices go stale fast." }
        ]
      }
    ]
  },
  {
    num: 3,
    title: "Large Language Models (LLMs)",
    icon: MessageSquare,
    topics: [
      {
        name: "LLM Definition",
        items: [
          { title: "What are LLMs?", desc: "Large Language Models are generative AI models with billions to trillions of parameters trained on vast text datasets. GPT-3 has 175B parameters; today's largest open-weight models reach trillions (Kimi K3.1 Pro: 2.8T total, 104B active per token)." },
          { title: "Transformer Foundation", desc: "Every frontier LLM is based on the Transformer architecture introduced in 2017. Trillion-parameter MoE with 40-105B active parameters is the open-weight norm in 2026." },
          { title: "Context Windows", desc: "Context window is the maximum tokens the model processes at once. GPT-3 (2020): 2K. Today the flagship Claude (Opus 5.5, Fable 5.2), OpenAI (GPT-6.2, 1.05M) and Google (Gemini 4) models all handle about 1M tokens." }
        ]
      },
      {
        name: "Pre-training Process",
        items: [
          { title: "Computational Intensity", desc: "Pre-training a 70B model takes on the order of 1-2M GPU-hours (Llama 2 70B, now legacy: about 1.7M A100-hours). GPT-3 used about 3,640 petaflop-days. Frontier labs no longer publish figures." },
          { title: "Training Duration", desc: "Pre-training runs for weeks to months on thousands of accelerators, followed by post-training (instruction tuning, RL) before release." },
          { title: "Training Data Sources", desc: "Web crawls, reference works, books, code and licensed or synthetic data. Current vendors do not publish exact mixes." },
          { title: "Next Token Prediction", desc: "LLMs are trained to predict the next token given previous tokens. This simple objective, at scale, produces remarkably capable models." },
          { title: "Data Quality Matters", desc: "Garbage in, garbage out. Careful curation, deduplication, and filtering dramatically improve model quality. Quality > raw quantity." }
        ]
      },
      {
        name: "Model Sizes",
        items: [
          { title: "Small / On-Device", desc: "Gemma 4 E2B and E4B run in about 5 GB RAM at 4-bit. Qwen4-35B-A3B is a 35B MoE that activates about 3B parameters per token. Good for edge and narrow, high-volume tasks." },
          { title: "Mid-Size Open Models (26B-35B)", desc: "Gemma 4 (26B MoE, 31B dense), Muse Glimmer (30B, Apache 2.0). Self-hostable on one or two GPUs with quantization; fine-tuning is practical." },
          { title: "Open-Weight Frontier (trillion-scale MoE)", desc: "Kimi K3.1 Pro (2.8T total, 104B active), Muse Spark Open (816B, 42B active), Mistral Large 4 (about 1.05T, about 52B active), Amazon Ergo (reported about 1.1T total, about 55B active; to confirm against the AWS model card), DeepSeek V4. All weights must be in memory, so these need multi-GPU servers." },
          { title: "Closed frontier models (parameter counts not disclosed)", desc: "Claude Fable 5.2 and Opus 5.5, GPT-6.2 Astra, Gemini 4 Carbon, Muse Wonder. Mostly API-only access, though open-weight models such as Kimi K3.1 Pro now approach the frontier. Best quality, highest cost. Used for complex reasoning and generation tasks." }
        ]
      },
      {
        name: "Tokenization",
        items: [
          { title: "Tokens vs Words", desc: "Tokens are subword units that models process. Rule of thumb: 1 token ≈ 4 characters ≈ 0.75 words. This means 4 tokens ≈ 3 words. 'Artificial intelligence' = 3-4 tokens. Understanding token count is crucial for cost estimation and context window management." },
          { title: "Token Math Examples", desc: "100 tokens ≈ 75 words ≈ 400 characters. A typical paragraph is 100-150 tokens. A page of text is ~500-700 tokens. A 1M-token context (current Claude, GPT-6.x and Gemini 4 flagships) ≈ 750,000 words or ~1,500 pages." },
          { title: "BPE (Byte Pair Encoding)", desc: "GPT models use BPE, which starts with individual characters and iteratively merges the most frequent pairs into single tokens. Common words become single tokens; rare words are split into subwords." },
          { title: "No Out-of-Vocabulary (OOV)", desc: "Subword tokenization eliminates OOV problems. Any word can be represented by breaking it into known subwords. 'ChatGPT' might be ['Chat', 'G', 'PT']. New words, typos, and rare terms are handled gracefully without special tokens." },
          { title: "Vocabulary Size", desc: "GPT-2/GPT-3: 50,257 tokens. GPT-4 (cl100k, now legacy): about 100,000. Larger vocabularies handle more languages but increase model size. Each token is a row in the embedding matrix." },
          { title: "Multilingual Challenges", desc: "Non-English languages often require more tokens per word. Chinese text may use 2-3x more tokens than English for equivalent content. This affects both cost and effective context length for non-English users." },
          { title: "API Pricing Impact", desc: "API pricing is per million tokens (for example, Sonnet 5.5 at $2 in / $10 out per 1M). Output and thinking tokens cost more than input. Token counting tools: tiktoken (OpenAI), tokenizers (Hugging Face). Always estimate costs before scaling." }
        ]
      },
      {
        name: "Emergent Abilities",
        items: [
          { title: "In-Context Learning", desc: "LLMs can learn new tasks from examples in the prompt without weight updates. Provide 2-5 examples and the model generalizes to new inputs." },
          { title: "Chain-of-Thought Reasoning", desc: "Models solve complex problems better when they reason step by step. In 2026 this is built into every flagship as thinking, steered by an effort setting." },
          { title: "Code Generation", desc: "LLMs write, debug, test and explain code in dozens of languages; coding agents now work across whole repositories." },
          { title: "Multilingual Capabilities", desc: "Large LLMs handle 100+ languages, can translate between them, and even learn new languages from limited examples in the prompt." }
        ]
      },
      {
        name: "Core Inference Parameters",
        items: [
          { title: "Temperature", desc: "Sampling randomness, range 0-2: low (0-0.3) for factual and extraction work, higher (0.7-1.0) for brainstorming. Applies to models you host (see the provider note below)." },
          { title: "Top-p (Nucleus Sampling)", desc: "Samples only from the smallest set of tokens whose cumulative probability reaches top_p (range 0-1). Lower narrows output, higher broadens it. Same scope as temperature." },
          { title: "Effort", desc: "The main quality, latency and cost dial on current flagships: low to max on Claude and GPT-6.x (GPT-6.1 Terra and GPT-6 Luna also allow none). Opus 5.5 defaults to medium, Fable 5.2 to high. Thinking tokens bill as output." },
          { title: "Max Tokens / max_new_tokens", desc: "Hard cap on how many tokens the model can generate in one call. Trade-off: higher = more complete answers but increased latency and cost. Current Claude and GPT-6.x models allow up to 128K output tokens; Gemini 4 models allow 64K." },
          { title: "Stop Sequences", desc: "Strings or token patterns that terminate output when generated (e.g., '\\n\\nHuman:', '</response>'). Crucial for agents/tools and bounding outputs. Prevents runaway generation and enforces structured responses." },
          { title: "System & Tool Settings", desc: "Not numeric but critical config: system prompt (sets behavior/persona), tools/function definitions, tool_choice (auto/required/none), schema-constrained structured outputs (GA on Claude; JSON Schema on OpenAI and Gemini), logit_bias (token-level probability adjustments; OpenAI only)." }
        ]
      },
      {
        name: "Parameter Differences by Provider",
        items: [
          { title: "Sampling vs Effort", desc: "Current Claude rejects temperature, top_p and top_k (API 2026-10-21); other vendors' reasoning models may ignore them. Tune effort on flagships; use temperature only on models you host. max_tokens and stop sequences work everywhere." },
          { title: "Provider-Specific Flags", desc: "Schema-constrained outputs (Claude, OpenAI and Gemini, with different field names), safety settings (Google), effort (Anthropic, OpenAI) and thinking levels (Gemini 4 Hydrogen, single source). Check each model's docs before porting a prompt." },
          { title: "Test Before You Switch", desc: "Parameter defaults differ by model. Re-run your golden set whenever you change model, effort or prompt." }
        ]
      }
    ]
  }
];

export default function GenAIFundamentals() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part I"
        title="Foundations of Generative AI"
        description="Understanding the core concepts, history, and architecture of generative AI systems. From the Transformer revolution to modern Large Language Models."
        gradientColors="from-purple-500 to-blue-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Evolution of Generative AI"
            events={[
              { year: "2017", title: "Transformer Architecture", description: "Attention Is All You Need paper revolutionizes sequence modeling" },
              { year: "2018", title: "GPT-1 & BERT", description: "Pre-training on large text corpora becomes standard" },
              { year: "2020", title: "GPT-3", description: "175B parameters demonstrates emergent capabilities" },
              { year: "2022", title: "ChatGPT", description: "100M users in 2 months triggers AI boom" },
              { year: "2023", title: "GPT-4 & Claude", description: "Multimodal capabilities and improved reasoning" }, // historical timeline entry
              { year: "2024", title: "GPT-4o & Gemini", description: "Real-time multimodal and million-token contexts" }, // historical timeline entry
              { year: "2025", title: "GPT-5 & Agentic AI", description: "Extended thinking, agent frameworks, and autonomous systems" }, // historical timeline entry
              { year: "2026", title: "Claude 5, GPT-6 & Gemini 4", description: "Thinking built into every flagship and steered by effort; 1M-token context as standard" },
            ]}
          />
          <ComparisonDiagram
            title="Generative vs Traditional AI"
            headers={["Generative AI", "Traditional AI"]}
            headerColors={["text-purple-400", "text-blue-400"]}
            items={[
              { label: "Goal", values: ["Create new content", "Classify/predict"] },
              { label: "Output", values: ["Text, images, code", "Labels, scores"] },
              { label: "Training", values: ["Learn P(X) distribution", "Learn P(Y|X) mapping"] },
              { label: "Data needs", values: ["Unlabeled data (abundant)", "Labeled data (expensive)"] },
              { label: "Architecture", values: ["Transformers, diffusion", "CNNs, RNNs, trees"] },
              { label: "Flexibility", values: ["General purpose", "Task-specific"] },
              { label: "Interpretability", values: ["Black box, harder", "Often explainable"] },
              { label: "Example", values: ["Write a poem", "Is this spam?"] },
            ]}
          />
        </div>

        <div className="mb-2 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Decoder-only stack used by GPT-style LLMs and every 2026 frontier model (BERT is encoder-only; the 2017 original was encoder-decoder).</span>
          <NewBadge kind="updated" />
        </div>
        <LayeredDiagram
          title="Decoder-Only Transformer (modern LLMs)"
          className="mb-10"
          layers={[
            { name: "Output", components: ["Softmax over Vocabulary", "Next-Token Probabilities"], color: "bg-purple-500/20", description: "Converts the final hidden state into a probability for every token in the vocabulary; the model samples or picks the next token and repeats." },
            { name: "Decoder Blocks (×N)", components: ["Masked (Causal) Self-Attention", "Feed-Forward or MoE Experts", "Layer Norm", "Residual Connections"], color: "bg-blue-500/20", description: "Each token attends only to earlier tokens. In MoE models a router sends each token to a few experts, so only the active parameters run per token." },
            { name: "Input", components: ["Token Embeddings", "Position Information"], color: "bg-emerald-500/20", description: "Converts tokens to vectors and adds position information, since attention by itself ignores order." },
          ]}
        />

        <div className="space-y-10">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <section key={chapter.num} data-testid={`section-chapter-${chapter.num}`}>
                <div className="mb-6 flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold leading-tight">{chapter.title}</h2>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {chapter.topics.map((topic, topicIdx) => (
                    <Card key={topicIdx} className="border-purple-500/20 bg-purple-500/5" data-testid={`card-topic-${chapter.num}-${topicIdx}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-purple-400" />
                          {topic.name}
                          {UPDATED_TOPICS.has(topic.name) && <NewBadge kind="updated" />}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex flex-row items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                              <div>
                                <span className="font-medium text-sm text-foreground">{item.title}</span>
                                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
