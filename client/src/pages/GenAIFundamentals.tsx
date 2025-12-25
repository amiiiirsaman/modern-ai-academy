import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Brain, Cpu, MessageSquare, CheckCircle2, Sparkles, Zap, History, Layers, Database, Wand2, Code } from "lucide-react";
import { FlowDiagram, ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

const aiHardwareComparison = [
  { chip: "NVIDIA H100", memory: "80GB HBM3", bandwidth: "3.35 TB/s", compute: "3,958 TFLOPS (FP8)", power: "700W", purchase: "$25K-$30K", cloud: "$2.99-$9.98/hr", bestFor: "Production, broad compatibility" },
  { chip: "NVIDIA H200", memory: "141GB HBM3e", bandwidth: "4.8 TB/s", compute: "3,958 TFLOPS (FP8)", power: "700W", purchase: "$30K-$40K", cloud: "$3.72-$10.60/hr", bestFor: "70B+ models, long context" },
  { chip: "NVIDIA B200", memory: "192GB HBM3e", bandwidth: "8 TB/s", compute: "4,500 TFLOPS (FP4)", power: "1000W", purchase: "$30K-$40K (est.)", cloud: "Coming 2025", bestFor: "Frontier training, future-proof" },
  { chip: "AMD MI300X", memory: "192GB HBM3", bandwidth: "5.3 TB/s", compute: "2,615 TFLOPS (FP8)", power: "750W", purchase: "$10K-$15K", cloud: "$1.85-$6.00/hr", bestFor: "Memory-bound, cost-sensitive" },
  { chip: "Google TPU v5p", memory: "95GB HBM", bandwidth: "4.8 TB/s", compute: "459 TFLOPS (BF16)", power: "~400W", purchase: "Cloud-only", cloud: "Competitive", bestFor: "Google Cloud, massive scale" },
  { chip: "AWS Trainium", memory: "32GB HBM", bandwidth: "0.8 TB/s", compute: "~840 TFLOPS (FP8)", power: "~350W", purchase: "Cloud-only", cloud: "$1.34/hr (Trn1)", bestFor: "AWS-native training" },
  { chip: "AWS Inferentia2", memory: "32GB HBM", bandwidth: "0.8 TB/s", compute: "~380 TFLOPS", power: "~200W", purchase: "Cloud-only", cloud: "$0.76/hr (Inf2)", bestFor: "Low-cost inference" },
  { chip: "Intel Gaudi 2", memory: "96GB HBM2e", bandwidth: "2.45 TB/s", compute: "~866 TFLOPS (BF16)", power: "600W", purchase: "~$15K", cloud: "Limited", bestFor: "Intel ecosystem, on-prem" },
];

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
          { title: "Creation vs Classification", desc: "Traditional AI answers 'What is this?' while generative AI answers 'Create something new like this.' This fundamental shift transforms AI from an analytical tool to a creative partner in business and innovation." },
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
          { title: "Transformer Architecture (2017)", desc: "The 'Attention is All You Need' paper introduced Transformers, enabling massive parallelization and scaling. The architecture mirrors data flow: Input layer (bottom) → Encoder blocks (multi-head attention + feed-forward) → Decoder blocks (self-attention + cross-attention) → Output layer (top). This 'bottom = data in, top = predictions out' design powers GPT, BERT, and virtually all modern LLMs." },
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
          { title: "LLM Weaknesses", desc: "LLMs are prone to hallucination (generating plausible but false information), computationally expensive to train and run, and lack true understanding—they're pattern matching, not reasoning." },
          { title: "Diffusion Models", desc: "Generate images/videos by learning to reverse a gradual noising process. They start with random noise and iteratively refine it into coherent output (e.g., DALL-E 3, Stable Diffusion, Midjourney)." },
          { title: "Generative Adversarial Networks (GANs)", desc: "Two neural networks compete: a generator creates fake data, a discriminator tries to detect fakes. Competition drives quality improvement." },
          { title: "Variational Autoencoders (VAEs)", desc: "Compress data to a latent space, then reconstruct. The latent space can be sampled to generate new data. Good for controlled generation and interpolation." }
        ]
      },
      {
        name: "Key Applications",
        items: [
          { title: "Content Creation: Text", desc: "Generate blog posts, product descriptions, email campaigns, social media content, ad copy, and reports. Human oversight ensures accuracy, brand voice, and quality. Productivity gains of 30-50% are common." },
          { title: "Content Creation: Images", desc: "Create marketing visuals, product mockups, social media graphics, illustrations, and concept art. Democratizes design capabilities, enabling non-designers to produce professional-quality visuals." },
          { title: "Software Development", desc: "GitHub Copilot, Amazon CodeWhisperer, and ChatGPT assist with code generation, debugging, documentation, test creation, and code review. Developers report 20-40% productivity gains." },
          { title: "Customer Service", desc: "AI chatbots handle customer inquiries 24/7, reducing wait times and costs. Best for FAQ-type queries; complex issues still need human agents. 50-70% query resolution without human intervention." },
          { title: "Healthcare Applications", desc: "Assist with medical documentation, clinical note generation, patient communication drafting, and research summarization. Always requires physician oversight for patient-facing content." },
          { title: "Financial Services", desc: "Generate market analysis reports, summarize financial documents, draft client communications, and automate compliance reporting. Strict accuracy requirements demand human verification." }
        ]
      },
      {
        name: "Traditional vs Generative AI",
        items: [
          { title: "Goal Distinction", desc: "Traditional (discriminative) AI classifies, predicts, or identifies patterns in existing data. Generative AI creates new data resembling training data. Example: spam classifier (discriminative) vs email writer (generative)." },
          { title: "Mathematical Formulation", desc: "Discriminative models learn P(Y|X): probability of label Y given input X. Generative models learn P(X): probability distribution of data X itself, or P(X|condition) for conditional generation." },
          { title: "Training Objectives", desc: "Discriminative models minimize classification error (cross-entropy loss). Generative models maximize likelihood of training data or minimize reconstruction error. LLMs specifically minimize next-token prediction loss." },
          { title: "KL Divergence in Training", desc: "KL (Kullback-Leibler) divergence measures how one probability distribution differs from another. In generative AI, we minimize KL divergence between the model's distribution and the true data distribution. Lower KL = model better matches real data." },
          { title: "Data Efficiency", desc: "Discriminative models often need labeled data (expensive). Generative models can learn from unlabeled data (abundant), enabling training on internet-scale datasets without human annotation." },
          { title: "Output Types Comparison", desc: "Discriminative: labels, predictions, classifications, rankings. Generative: new content—text, images, code, audio, video. The output is creative rather than analytical. Many modern systems combine both approaches." }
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
          { title: "The Paradigm Shift (2017)", desc: "The 'Attention is All You Need' paper by Vaswani et al. from Google Brain introduced Transformers, fundamentally changing how AI processes sequences. This single architecture now powers GPT, Claude, Gemini, Llama, and virtually all modern AI." },
          { title: "Problem with RNNs", desc: "Before Transformers, Recurrent Neural Networks processed data sequentially (word by word), which was slow and couldn't be parallelized. Example: To process 'The cat sat on the mat', RNNs read one word at a time, creating a bottleneck. Training took weeks instead of days." },
          { title: "Vanishing Gradient Problem", desc: "RNNs struggled to maintain context over long sequences. Example: In 'The cat, which was orange and fluffy, sat on the mat', by the time the RNN reaches 'sat', it may have forgotten 'cat'. Gradients shrink exponentially (0.9^100 = 0.00003), losing early information." },
          { title: "The Transformer Solution", desc: "Transformers process ALL tokens simultaneously using attention. Example: When processing 'The cat sat on the mat', every word can directly attend to every other word in a single step. No more sequential bottleneck." },
          { title: "Real-World Analogy", desc: "RNNs are like reading a book word-by-word while forgetting earlier pages. Transformers are like having the entire book spread out on a table, allowing you to look at any page instantly while writing your summary." },
          { title: "Parallelization Breakthrough", desc: "Transformers are highly parallelizable, training 10-100x faster than RNNs on GPU clusters. GPT-3's training would have taken 355 years on a single GPU, but finished in 34 days using 10,000 GPUs in parallel." }
        ]
      },
      {
        name: "Attention Mechanism Basics",
        items: [
          { title: "What is Attention?", desc: "Attention allows a model to weigh the importance of different parts of the input when producing output. Example: In 'The animal didn't cross the street because it was too tired', attention helps the model understand 'it' refers to 'animal' (not 'street') by learning which words relate to each other." },
          { title: "Query, Key, Value (QKV)", desc: "Each token becomes 3 vectors: Query (Q) = 'What am I looking for?', Key (K) = 'What do I contain?', Value (V) = 'What information do I provide?'. Example: When 'it' queries, 'animal' and 'street' both have keys. The model learns 'animal's key matches 'it's query better." },
          { title: "Attention Formula", desc: "Attention(Q,K,V) = softmax(QK^T / sqrt(d_k)) * V. The dot product QK^T measures similarity between queries and keys. Division by sqrt(d_k) prevents large values that would make softmax too peaked. Example: d_k=64 means divide by 8." },
          { title: "Attention Score Example", desc: "For 'The cat sat': When generating 'sat', attention scores might be: 'The'=0.05, 'cat'=0.85, 'sat'=0.10. The model 'pays attention' mostly to 'cat' because cats are the ones that sit. These scores are learned during training." },
          { title: "Self-Attention vs Cross-Attention", desc: "Self-attention: tokens attend to other tokens in the same sequence (used in GPT). Cross-attention: tokens attend to a different sequence (used in translation: French words attend to English words). GPT uses only self-attention." },
          { title: "Masked Attention (Causal)", desc: "GPT uses masked self-attention: each token can only attend to previous tokens, not future ones. This prevents 'cheating' during training. Example: When predicting 'sat', the model can see 'The cat' but not 'on the mat'." }
        ]
      },
      {
        name: "Multi-Head Attention",
        items: [
          { title: "Why Multiple Heads?", desc: "Single attention can only capture one type of relationship. Multiple heads learn different patterns simultaneously. Example: In 'The doctor told the nurse she was tired', one head might track subject-verb, another might track 'she' to 'nurse' reference." },
          { title: "Head Count & Dimensions", desc: "GPT-3: 96 heads, 12288 embedding dim (128 per head). GPT-4: ~128 heads. Formula: d_model / num_heads = d_head. Each head independently learns what to attend to, then outputs are concatenated and projected." },
          { title: "Example: Multi-Head in Action", desc: "For 'The bank by the river was flooded': Head 1 might attend 'bank' to 'flooded' (what happened). Head 2 might attend 'bank' to 'river' (which bank—financial or riverbank). Multiple perspectives help disambiguate meaning." },
          { title: "Specialized Heads", desc: "Research shows heads specialize: some track syntax (subject-verb), others track semantics (synonyms), others track position (previous/next word). In BERT, specific heads track coreference ('it' to 'dog') with 90%+ accuracy." },
          { title: "Computation Cost", desc: "Multi-head attention is O(n^2 * d) where n=sequence length, d=dimension. For 4096 tokens with 12288 dim: 4096^2 * 12288 = 206 billion operations per layer. This is why context windows are expensive to extend." }
        ]
      },
      {
        name: "Positional Encoding",
        items: [
          { title: "The Position Problem", desc: "Transformers process all tokens in parallel with no inherent sense of order. Example: 'dog bites man' vs 'man bites dog' would be identical without positions. Position encoding adds order information to each token." },
          { title: "Sine/Cosine (Original)", desc: "PE(pos,2i) = sin(pos/10000^(2i/d)), PE(pos,2i+1) = cos(...). Each dimension oscillates at different frequency. Example: Position 0 might be [0, 1, 0, 1...], position 1 might be [0.84, 0.54, 0.009, 0.999...]. Allows model to learn relative positions." },
          { title: "Learned Positions (GPT-2/3)", desc: "Learn a 2048x768 matrix where each row is a position embedding. More flexible than sinusoidal but strictly limited to training length. GPT-3 uses 2048 learned positions." },
          { title: "RoPE (Rotary Position Embedding)", desc: "Used by Llama, Mistral, Qwen. Rotates query and key vectors based on position. Relative positions are preserved after rotation. Example: Tokens 5 apart always have same relative rotation regardless of absolute position. Enables context extension via interpolation." },
          { title: "ALiBi (Attention Linear Biases)", desc: "Used by Falcon, MPT, BLOOM. Adds penalty to attention: score = QK^T - m*distance. Closer tokens get higher scores. No learnable params, excellent extrapolation. Example: Token 10 positions away gets -0.5*10 = -5 penalty." }
        ]
      },
      {
        name: "Complete Transformer Block",
        items: [
          { title: "Block Architecture", desc: "Each transformer block: Input to LayerNorm to Multi-Head Attention to Add&Norm to Feed-Forward to Add&Norm to Output. GPT-3 has 96 blocks stacked. Each block refines representations." },
          { title: "Feed-Forward Network (FFN)", desc: "After attention, each token passes through FFN: FFN(x) = GELU(xW1 + b1)W2 + b2. Typical expansion: 4x hidden dim. GPT-3: 12288 to 49152 back to 12288. This is where 'knowledge' is stored." },
          { title: "Why FFN Matters", desc: "FFN contains most of the model's parameters (~67%). Research shows FFN neurons activate for specific concepts: neuron 1234 might fire for 'Paris', neuron 5678 for 'programming'. This is the model's 'memory'." },
          { title: "Residual Connections", desc: "Each sublayer adds its output to its input: output = x + Sublayer(x). This allows gradients to flow directly back, preventing vanishing gradients. Enables training 100+ layer models." },
          { title: "Layer Normalization", desc: "Normalizes activations: LayerNorm(x) = (x - mean) / std * gamma + beta. Applied before each sublayer (Pre-LN, used in GPT) or after (Post-LN, original). Stabilizes training of deep networks." },
          { title: "Example: One Forward Pass", desc: "Input 'The cat sat': 1) Embed tokens (3x768). 2) Add positions. 3) For each of 12 blocks: attention to mix information between tokens, FFN to process each token. 4) Final layer outputs logits for next token. Total: ~175B operations for GPT-3." }
        ]
      },
      {
        name: "Scaling Laws",
        items: [
          { title: "Kaplan Scaling Laws (2020)", desc: "OpenAI discovered that model performance improves predictably with scale. Doubling parameters gives consistent accuracy gains across many benchmarks. Loss = C * (Parameters)^(-0.076). This predictability revolutionized AI planning." },
          { title: "Chinchilla Scaling (2022)", desc: "DeepMind empirically trained hundreds of models of different sizes and dataset sizes, then fit scaling curves for loss vs. parameters vs. tokens. They found that, under a fixed compute budget, performance is best when the token-to-parameter ratio is around 20:1 (the 'Chinchilla point'). Formula: For each learnable parameter, show roughly 20 training tokens. A 70B model × 20 = 1.4T tokens needed." },
          { title: "Why 20 Tokens Per Parameter?", desc: "Fewer tokens per parameter → model is undertrained (too many weights, not enough data to learn from). More tokens per parameter → you could usually get better performance by using the same compute on a slightly larger model instead. GPT-3 (175B params, 300B tokens) was severely undertrained. Chinchilla (70B params, 1.4T tokens) outperformed GPT-3 with less compute." },
          { title: "Chinchilla Implications", desc: "Many early models were over-parameterized and under-trained. For fixed compute: better to train smaller model on more data. Llama 2 70B trained on 2T tokens. PaLM 2 also followed compute-optimal principles. This shifted industry toward more data, not just bigger models." },
          { title: "Compute-Optimal Training Formula", desc: "C ≈ 6 × N × D where C = total compute in FLOPs (your fixed budget), N = model parameters, D = training tokens. Given fixed C, you can't increase N without reducing D (or vice versa) because N × D must stay roughly constant. The formula means 'training FLOPs scale with parameters times tokens, up to a constant factor.'" },
          { title: "Why the Factor of 6?", desc: "The '6' represents the approximate FLOPs per parameter per token for training transformers. Breakdown: Forward pass ~1-2 FLOPs/param/token, backward pass (gradients) ~2-3× forward cost, plus optimizer overhead. Summed and rounded = 6. Different architectures or precisions can shift this constant, but 6 is the standard rule from Chinchilla/Kaplan scaling research." },
          { title: "C's Unit: FLOPs Explained", desc: "C is measured in floating-point operations (FLOPs)—total math operations during training across all tokens and parameters. Often reported as petaFLOPs (10^15 FLOPs) or petaFLOP-days when combined with time. Example: GPT-3 training used ~3.14×10^23 FLOPs." },
          { title: "Undertrained Models (Big N, Small D)", desc: "Too large model with insufficient data = undertrained. Many parameters but not enough tokens to learn useful patterns. Result: worse test loss and downstream performance than optimal. Example: GPT-3 (175B params, 300B tokens = 1.7 tokens/param) was severely undertrained vs Chinchilla's 20:1 ratio." },
          { title: "Over-Small Models (Small N, Big D)", desc: "Too small model with lots of data = wasted compute. The model 'sees' many tokens but lacks capacity to represent all structure. You're pushing a small network through too much data. Better to use that compute on a larger model." },
          { title: "The Compute-Optimal Sweet Spot", desc: "For any budget C, there exists an optimal pair (N_opt, D_opt) where performance is best. Empirically, Chinchilla found this at ~20 tokens per parameter. Planning pretraining: don't just 'max out parameters'—choose N and D so N×D matches your budget via C≈6ND, with tokens-per-parameter near 20:1." },
          { title: "Emergent Abilities", desc: "Certain capabilities appear suddenly at scale thresholds, not gradually. Chain-of-thought reasoning: emerges ~100B params. Multi-step math: emerges ~10B+ with CoT. In-context learning: emerges ~1B+. These thresholds guide 'capability planning' for new models." },
          { title: "Power Law Relationships", desc: "Performance vs. compute follows power laws: 10x compute ≈ 0.1 improvement in loss. This predictability enables planning: you can forecast model capabilities before training. Used by labs to justify billion-dollar training runs." }
        ]
      },
      {
        name: "GPU Computing & CUDA",
        items: [
          { title: "Why GPUs for AI?", desc: "GPUs excel at parallel computation—thousands of cores executing the same operation on different data. Matrix multiplications (the core of neural networks) map perfectly to GPU architecture. A single A100 GPU delivers 312 TFLOPS, vs ~1 TFLOP for a high-end CPU." },
          { title: "CUDA Ecosystem", desc: "CUDA is NVIDIA's comprehensive platform for GPU computing. It's a vast collection of hardware, software (CUDA Toolkit, libraries like cuDNN, TensorRT), tools (Nsight), and programming models (C++, Python, Fortran). CUDA abstracts complex GPU hardware for simplified AI development and deployment." },
          { title: "cuDNN (Deep Neural Networks)", desc: "NVIDIA's GPU-accelerated library for deep learning primitives: convolutions, attention, normalization, activations. Highly optimized for each GPU generation. PyTorch, TensorFlow, JAX all use cuDNN under the hood. Critical for training and inference performance." },
          { title: "TensorRT", desc: "NVIDIA's inference optimizer. Converts trained models to highly optimized engines. Techniques: layer fusion, precision calibration (FP16/INT8), kernel auto-tuning. Achieves 2-6x speedup over native framework inference. Essential for production deployment." },
          { title: "GPU Memory Hierarchy", desc: "A100: 80GB HBM2e @ 2TB/s bandwidth. Memory is often the bottleneck for large models. Strategies: gradient checkpointing, mixed precision (FP16/BF16), model parallelism. 70B model needs ~140GB just for weights in FP32." },
          { title: "Multi-GPU Training", desc: "Data parallelism: replicate model across GPUs, split batches. Model parallelism: split model layers across GPUs. Pipeline parallelism: split model stages, overlap computation. Libraries: DeepSpeed, FSDP, Megatron-LM. Training GPT-3 used thousands of GPUs." }
        ]
      },
      {
        name: "Parameters & Weights in Frontier LLMs",
        items: [
          { title: "What is a Parameter?", desc: "In LLMs, parameters = learned scalar values (weights + biases) in: token embeddings (input/output matrices), self-attention (Q/K/V/output projections), and feed-forward/MLP layers (two big linear layers per block). Identical to weights in any deep net—training adjusts them via gradient descent." },
          { title: "70B = 70 Billion Scalars", desc: "A '70B parameter model' literally means ~70 billion scalar weights/biases across all matrices. A '400B frontier model' is the same concept, just more capacity and compute cost. These encode language, world knowledge, and behavior patterns." },
          { title: "Embedding Parameters", desc: "Matrix of size vocab_size × d_model mapping tokens to vectors (often reused as LM head). For a 100K vocab and 8K-dim embeddings, that's ~0.8B parameters just in embeddings. This is where token meanings are stored." },
          { title: "Transformer Block Parameters", desc: "Repeated L times: Attention (Q/K/V/output projections, each ~d_model × d_model) + MLP (two big linear layers d_model × d_ff and d_ff × d_model). MLPs often dominate parameter count. Norms and biases are relatively minor." },
          { title: "Head/Output Layer", desc: "Often the transposed embedding matrix (weight tying), so not new parameters but a reuse. This projects final hidden states back to vocabulary logits for next-token prediction." },
          { title: "How Frontier Models Scale", desc: "Increase parameter count by: more depth (more layers L), more width (larger d_model, d_ff), or both. These choices determine total N and thus memory and compute requirements. GPT-3: 96 layers, 12288 d_model. GPT-4: estimated 128 layers." },
          { title: "20 Tokens Per Parameter Rule", desc: "Chinchilla scaling says: test loss scales best when #tokens ≈ 20 × #parameters for decoder-only LMs. A 70B model should see ~1.4T tokens for compute-optimal training. This doesn't change what a parameter is—it's guidance for how much data to feed." },
          { title: "Intuition Behind the Ratio", desc: "Each parameter needs enough distinct gradients from data to 'earn its keep.' Too few tokens per parameter → undertrained (weights don't see enough variety). Too many tokens → you'd be better off adding more parameters. Sweet spot ≈ 20:1." },
          { title: "Why Parameter Count Matters", desc: "Capacity: More params → more complex distributions, better long-tail patterns, stronger in-context learning/emergent reasoning. Compute: Training FLOPs scale ~6×N×D; inference per token scales with N; VRAM scales with N. Policy: Frontier definitions often use param count (tens/hundreds of billions) as risk proxy." }
        ]
      },
      {
        name: "AI Hardware Comparison",
        items: [
          { title: "NVIDIA H100", desc: "Flagship AI GPU (Hopper architecture). 80GB HBM3, 3.35 TB/s bandwidth, ~3,958 TFLOPS FP8, 700W power. Purchase: $25K-$30K. Cloud: $2.99-$9.98/hr. Widest software ecosystem (CUDA), proven reliability. Best for: production workloads, broad compatibility." },
          { title: "NVIDIA H200", desc: "H100 refresh with massive memory upgrade. 141GB HBM3e (76% more), 4.8 TB/s bandwidth (43% higher), same compute as H100. Purchase: $30K-$40K. Cloud: $3.72-$10.60/hr. Can fit 70B model on single GPU (vs 2x H100). Best for: large models (70B-400B), long-context inference (32K+ tokens)." },
          { title: "NVIDIA B200 (Blackwell)", desc: "Next-gen architecture (2024). 192GB HBM3e, 8 TB/s bandwidth, ~4.5 PFLOPS FP4. 2x performance per watt vs H100. Features: second-gen Transformer Engine, FP4 precision, NVLink 5.0. Best for: training frontier models, future-proofing infrastructure." },
          { title: "AMD MI300X", desc: "AMD's flagship AI accelerator (CDNA 3). 192GB HBM3 (largest), 5.3 TB/s bandwidth, ~2,615 TFLOPS FP8, 750W. Purchase: $10K-$15K (est.). Cloud: $1.85-$6.00/hr (25% cheaper than H100). Best for: memory-bound workloads, cost-sensitive deployments, 70B+ models." },
          { title: "Google TPU v5e/v5p", desc: "Google's custom AI ASIC. v5e: cost-optimized for inference/fine-tuning. v5p: high-performance training. Pod architecture scales to thousands of chips. Optimized for TensorFlow/JAX. Cloud-only (no purchase). Best for: Google Cloud users, massive-scale training, transformer workloads." },
          { title: "AWS Trainium/Inferentia", desc: "AWS custom chips. Trainium: training-optimized, ~$1.34/hr (Trn1). Inferentia2: inference-optimized, ~$0.76/hr (Inf2). 40-50% cheaper than comparable NVIDIA. Requires Neuron SDK. Best for: AWS-native workloads, cost-sensitive inference at scale." },
          { title: "Intel Gaudi 2/3", desc: "Intel's AI accelerator. Gaudi 2: 96GB HBM2e, competitive with A100. Gaudi 3 (2024): targeting H100 performance. Purchase: ~$15K. Cloud: limited availability. Best for: Intel ecosystem, on-prem deployments, diversifying from NVIDIA." },
          { title: "Choosing AI Hardware", desc: "Best ecosystem: NVIDIA (H100/H200). Best memory capacity: AMD MI300X (192GB). Best value cloud: AMD MI300X (~$1.85/hr). Best for Google Cloud: TPU v5. Best for AWS: Trainium/Inferentia. Consider: software compatibility, memory needs, budget, cloud vs on-prem." }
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
          { title: "What are LLMs?", desc: "Large Language Models are generative AI models with billions to trillions of parameters trained on vast text datasets. GPT-3 has 175B parameters, GPT-4 is estimated at 1.7T." },
          { title: "Transformer Foundation", desc: "99% of modern LLMs are based on the Transformer architecture introduced in 2017. Transformers enable parallel processing and long-range dependencies." },
          { title: "Parameter Scale", desc: "Small models: <7B parameters. Medium: 7B-70B. Large: >70B. Each parameter is a learned weight. More parameters = more capacity to learn patterns." },
          { title: "Context Windows", desc: "Context window is the maximum tokens the model processes at once. GPT-3: 4K. GPT-4: 128K. Claude 3.5: 200K. Gemini: 1M+ tokens." }
        ]
      },
      {
        name: "Pre-training Process",
        items: [
          { title: "Computational Intensity", desc: "Pre-training an LLM requires 10,000-25,000 GPU-days for a 70B model. GPT-3 used ~3,640 petaflop-days of compute. GPT-4 likely used 50-100x more." },
          { title: "Training Duration", desc: "Training a frontier LLM takes 1-6 months of continuous computation. GPT-3 trained for ~34 days on 10,000 V100 GPUs." },
          { title: "Training Data Sources", desc: "Common Crawl (250B+ web pages, ~70%), Wikipedia (6M+ articles, ~3%), Books (50B+ tokens, ~10%), GitHub (150M+ repos, ~10%)." },
          { title: "Next Token Prediction", desc: "LLMs are trained to predict the next token given previous tokens. This simple objective, at scale, produces remarkably capable models." },
          { title: "Data Quality Matters", desc: "Garbage in, garbage out. Careful curation, deduplication, and filtering dramatically improve model quality. Quality > raw quantity." }
        ]
      },
      {
        name: "Model Sizes",
        items: [
          { title: "Small Models (<7B)", desc: "Phi-3 Mini (3.8B), Gemma 2B, TinyLlama (1.1B) run on consumer hardware. Good for specific tasks, edge deployment, and cost-sensitive applications." },
          { title: "Medium Models (7B-13B)", desc: "Llama 3 8B, Mistral 7B require 16-32GB GPU. Strong performance on most tasks at reasonable cost. Sweet spot for many enterprise applications." },
          { title: "Large Models (30B-70B)", desc: "Llama 3 70B, Falcon 40B require 80-160GB GPU memory. Excellent performance, approaching frontier model quality on many benchmarks." },
          { title: "Frontier Models (100B+)", desc: "GPT-4, Claude 3 Opus, Gemini Ultra. API-only access. Best quality, highest cost. Used for complex reasoning and generation tasks." }
        ]
      },
      {
        name: "Tokenization",
        items: [
          { title: "Tokens vs Words", desc: "Tokens are subword units that models process. Rule of thumb: 1 token ≈ 4 characters ≈ 0.75 words. This means 4 tokens ≈ 3 words. 'Artificial intelligence' = 3-4 tokens. Understanding token count is crucial for cost estimation and context window management." },
          { title: "Token Math Examples", desc: "100 tokens ≈ 75 words ≈ 400 characters. A typical paragraph is 100-150 tokens. A page of text is ~500-700 tokens. GPT-4's 128K context ≈ 96,000 words or ~200 pages." },
          { title: "BPE (Byte Pair Encoding)", desc: "GPT models use BPE, which starts with individual characters and iteratively merges the most frequent pairs into single tokens. Common words become single tokens; rare words are split into subwords." },
          { title: "No Out-of-Vocabulary (OOV)", desc: "Subword tokenization eliminates OOV problems. Any word can be represented by breaking it into known subwords. 'ChatGPT' might be ['Chat', 'G', 'PT']. New words, typos, and rare terms are handled gracefully without special tokens." },
          { title: "Vocabulary Size", desc: "GPT-2: 50,257 tokens. GPT-3/4: 100,000 tokens. Llama: 32,000 tokens. Larger vocabularies handle more languages but increase model size. Each token is a row in the embedding matrix." },
          { title: "Multilingual Challenges", desc: "Non-English languages often require more tokens per word. Chinese text may use 2-3x more tokens than English for equivalent content. This affects both cost and effective context length for non-English users." },
          { title: "API Pricing Impact", desc: "API pricing is per token (e.g., $0.01 per 1K tokens). Longer prompts cost more. Token counting tools: tiktoken (OpenAI), tokenizers (Hugging Face). Always estimate costs before scaling." }
        ]
      },
      {
        name: "Emergent Abilities",
        items: [
          { title: "In-Context Learning", desc: "LLMs can learn new tasks from examples in the prompt without weight updates. Provide 2-5 examples and the model generalizes to new inputs." },
          { title: "Chain-of-Thought Reasoning", desc: "Models can solve complex problems by generating step-by-step reasoning. Simply adding 'Let's think step by step' improves math accuracy by 20-40%." },
          { title: "Code Generation", desc: "LLMs can write, debug, and explain code in dozens of programming languages. GitHub Copilot suggestions are accepted ~30% of the time." },
          { title: "Multilingual Capabilities", desc: "Large LLMs handle 100+ languages, can translate between them, and even learn new languages from limited examples in the prompt." }
        ]
      },
      {
        name: "Core Inference Parameters",
        items: [
          { title: "Temperature", desc: "Controls randomness of sampling: lower values (0-0.3) = deterministic/focused outputs, higher values (0.7-1.0) = creative/varied. Range: 0-2. Use low for factual tasks, high for brainstorming. Default: ~0.7." },
          { title: "Top-p (Nucleus Sampling)", desc: "Keep only the smallest set of tokens whose cumulative probability ≥ top_p, then sample from that set. Range: 0-1. Lower values (0.1-0.5) narrow candidates for focused output; higher (0.9-1.0) broaden for diversity. Often used with temperature." },
          { title: "Top-k", desc: "Consider only the top-k most probable tokens and sample among them. Common in local/open-source stacks (vLLM, HuggingFace). Some hosted APIs hide this parameter. Lower k = more deterministic, higher k = more variety." },
          { title: "Max Tokens / max_new_tokens", desc: "Hard cap on how many tokens the model can generate in one call. Trade-off: higher = more complete answers but increased latency and cost. GPT-4 Turbo allows up to 4,096 output tokens; Claude 3 allows up to 4,096." },
          { title: "Stop Sequences", desc: "Strings or token patterns that terminate output when generated (e.g., '\\n\\nHuman:', '</response>'). Crucial for agents/tools and bounding outputs. Prevents runaway generation and enforces structured responses." },
          { title: "Frequency/Presence Penalties", desc: "Penalize tokens that have already appeared to reduce repetition. Frequency penalty: scales with count (more repeats = higher penalty). Presence penalty: flat penalty if token appeared at all. Range: -2.0 to 2.0. Positive = discourage repeats." },
          { title: "Seed / Deterministic Mode", desc: "Fix random seed to make sampling reproducible where supported. Same seed + same prompt = same output. Useful for testing, debugging, and reproducible experiments. Not all providers support this." },
          { title: "System & Tool Settings", desc: "Not numeric but critical config: system prompt (sets behavior/persona), tools/function definitions, tool_choice (auto/required/none), response_format (JSON mode), logit_bias (token-level probability adjustments)." }
        ]
      },
      {
        name: "Parameter Differences by Provider",
        items: [
          { title: "Universal Parameters", desc: "Temperature, max_tokens, top_p, and stop sequences are nearly universal across OpenAI, Anthropic, Google, Bedrock, and Azure. These form the baseline API surface for all major providers." },
          { title: "Reasoning Model Quirks", desc: "Some reasoning models (OpenAI o-series, extended-thinking modes) ignore or clip certain ranges. Temperature may be locked low. Internal 'thinking budget' replaces some sampling controls. Check model-specific docs." },
          { title: "Provider-Specific Flags", desc: "JSON-only mode (OpenAI), safety profiles (Google), tool routing options (Anthropic), thinking budget for extended-reasoning models. Each vendor adds unique behavioral controls beyond the standard set." },
          { title: "Local/OSS Stacks", desc: "Libraries like vLLM or HuggingFace expose more knobs: top_k, typical_p, beam search, repetition_penalty, length_penalty. Plus system-level params: batch size, max concurrency, KV cache size (affect throughput/latency, not output semantics)." },
          { title: "Training vs Inference Params", desc: "Training hyperparameters (learning rate, batch size, weight decay, epochs) are set when training/fine-tuning. Inference hyperparameters (temperature, top_p, max_tokens) are set when calling the model. API users control inference params only." },
          { title: "Practical Guidance", desc: "For factual/deterministic: temp=0.1-0.3, top_p=0.9. For creative: temp=0.7-1.0, top_p=0.95. For code: temp=0.2-0.4. Always test with your specific use case—optimal settings vary by task and model." }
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
              { year: "2023", title: "GPT-4 & Claude", description: "Multimodal capabilities and improved reasoning" },
              { year: "2024", title: "GPT-4o & Gemini", description: "Real-time multimodal and million-token contexts" },
              { year: "2025", title: "GPT-5 & Agentic AI", description: "Extended thinking, agent frameworks, and autonomous systems" },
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

        <LayeredDiagram
          title="Transformer Architecture Overview"
          className="mb-6"
          layers={[
            { name: "Output Layer", components: ["Softmax", "Token Probabilities", "Next Token Prediction"], color: "bg-purple-500/20", description: "Use for: Final predictions, text generation. Why: Converts logits to probability distribution over vocabulary." },
            { name: "Decoder Blocks (×N)", components: ["Self-Attention", "Cross-Attention", "Feed-Forward", "Layer Norm"], color: "bg-blue-500/20", description: "Use for: Text generation, translation. Why: Autoregressive generation with causal masking prevents future token leakage." },
            { name: "Encoder Blocks (×N)", components: ["Multi-Head Attention", "Position-wise FFN", "Residual Connections"], color: "bg-cyan-500/20", description: "Use for: Understanding, classification. Why: Bidirectional attention captures full context for embeddings." },
            { name: "Input Layer", components: ["Token Embeddings", "Positional Encoding", "Input Sequence"], color: "bg-emerald-500/20", description: "Use for: All tasks. Why: Converts text to vectors and injects position information since attention is order-agnostic." },
          ]}
        />

        <Card className="mb-10 border-purple-500/20 bg-purple-500/5" data-testid="card-transformer-flow-explanation">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-400" />
              Why This Order? Understanding Data Flow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              The diagram is ordered to mirror the data flow in a standard encoder-decoder transformer. The vertical order is essentially <strong>"bottom = data in"</strong> to <strong>"top = predictions out"</strong>, which matches how information actually passes through the network.
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="p-3 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/30 flex items-center justify-center text-xs font-bold text-emerald-300">1</div>
                  <span className="font-medium text-sm">Input Layer (Bottom)</span>
                </div>
                <p className="text-xs text-muted-foreground">Tokens and positional encodings enter first. The model can't do anything until the input sequence is embedded into vectors.</p>
              </div>
              <div className="p-3 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/30 flex items-center justify-center text-xs font-bold text-cyan-300">2</div>
                  <span className="font-medium text-sm">Encoder Blocks</span>
                </div>
                <p className="text-xs text-muted-foreground">Multi-head attention + feed-forward layers build contextual representations of the whole input. These outputs become "memory" for the decoder.</p>
              </div>
              <div className="p-3 rounded-md bg-blue-500/10 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-300">3</div>
                  <span className="font-medium text-sm">Decoder Blocks</span>
                </div>
                <p className="text-xs text-muted-foreground">Use self-attention over previously generated tokens plus cross-attention over encoder outputs to generate the next token step by step.</p>
              </div>
              <div className="p-3 rounded-md bg-purple-500/10 border border-purple-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center text-xs font-bold text-purple-300">4</div>
                  <span className="font-medium text-sm">Output Layer (Top)</span>
                </div>
                <p className="text-xs text-muted-foreground">A final linear/softmax layer converts decoder hidden states into token probabilities for next-token prediction.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-10" data-testid="card-ai-hardware-comparison">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" />
              AI Hardware Comparison: Silicon for Generative AI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Comprehensive comparison of AI accelerators for training and inference. Memory bandwidth and capacity are critical for LLMs. Cloud pricing varies by provider and commitment level.
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="whitespace-nowrap">Chip</TableHead>
                    <TableHead className="whitespace-nowrap">Memory</TableHead>
                    <TableHead className="whitespace-nowrap">Bandwidth</TableHead>
                    <TableHead className="whitespace-nowrap">Compute</TableHead>
                    <TableHead className="whitespace-nowrap">Power</TableHead>
                    <TableHead className="whitespace-nowrap">Purchase</TableHead>
                    <TableHead className="whitespace-nowrap">Cloud/hr</TableHead>
                    <TableHead className="whitespace-nowrap">Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {aiHardwareComparison.map((hw) => (
                    <TableRow key={hw.chip} data-testid={`row-hardware-${hw.chip.toLowerCase().replace(/\s+/g, '-')}`}>
                      <TableCell className="font-medium whitespace-nowrap">{hw.chip}</TableCell>
                      <TableCell className="whitespace-nowrap">{hw.memory}</TableCell>
                      <TableCell className="whitespace-nowrap">{hw.bandwidth}</TableCell>
                      <TableCell className="whitespace-nowrap text-xs">{hw.compute}</TableCell>
                      <TableCell className="whitespace-nowrap">{hw.power}</TableCell>
                      <TableCell className="whitespace-nowrap">{hw.purchase}</TableCell>
                      <TableCell className="whitespace-nowrap">{hw.cloud}</TableCell>
                      <TableCell className="text-xs">{hw.bestFor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="p-3 rounded-md bg-muted/50">
                <div className="text-xs text-muted-foreground">Best Ecosystem</div>
                <div className="font-medium">NVIDIA (CUDA)</div>
              </div>
              <div className="p-3 rounded-md bg-muted/50">
                <div className="text-xs text-muted-foreground">Best Memory</div>
                <div className="font-medium">AMD MI300X (192GB)</div>
              </div>
              <div className="p-3 rounded-md bg-muted/50">
                <div className="text-xs text-muted-foreground">Best Value Cloud</div>
                <div className="font-medium">AMD MI300X (~$1.85/hr)</div>
              </div>
              <div className="p-3 rounded-md bg-muted/50">
                <div className="text-xs text-muted-foreground">Cheapest Inference</div>
                <div className="font-medium">AWS Inferentia2 ($0.76/hr)</div>
              </div>
            </div>
          </CardContent>
        </Card>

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
