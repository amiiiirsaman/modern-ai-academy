import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ComparisonTable from "@/components/ComparisonTable";
import ArchitectureShowcase from "@/components/ArchitectureShowcase";
import TLDRBox from "@/components/TLDRBox";
import { 
  Layers, Cloud, Cpu, DollarSign, Zap, Brain, 
  Building2, Globe, Lock, BarChart3, Sparkles 
} from "lucide-react";

const llmComparisonData = [
  { model: "GPT-5.2", provider: "OpenAI", released: "Nov 2025", contextWindow: "256K", inputCost: "$10.00", outputCost: "$30.00", reasoning: "Best", multimodal: true, speed: "Medium" },
  { model: "GPT-5.1 Codex", provider: "OpenAI", released: "Sep 2025", contextWindow: "200K", inputCost: "$8.00", outputCost: "$24.00", reasoning: "Best", multimodal: true, speed: "Medium" },
  { model: "GPT-4.1", provider: "OpenAI", released: "Apr 2025", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", reasoning: "High", multimodal: true, speed: "Fast" },
  { model: "GPT-4o", provider: "OpenAI", released: "May 2024", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", reasoning: "High", multimodal: true, speed: "Fast" },
  { model: "o4-mini", provider: "OpenAI", released: "Apr 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$12.00", reasoning: "Best", multimodal: false, speed: "Medium" },
  { model: "o3", provider: "OpenAI", released: "Apr 2025", contextWindow: "200K", inputCost: "$15.00", outputCost: "$60.00", reasoning: "Best", multimodal: false, speed: "Slow" },
  { model: "o3-mini", provider: "OpenAI", released: "Jan 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$12.00", reasoning: "High", multimodal: false, speed: "Medium" },
  { model: "Claude 4.5 Opus", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$15.00", outputCost: "$75.00", reasoning: "Best", multimodal: true, speed: "Medium" },
  { model: "Claude 4.1 Opus", provider: "Anthropic", released: "May 2025", contextWindow: "200K", inputCost: "$12.00", outputCost: "$60.00", reasoning: "Best", multimodal: true, speed: "Medium" },
  { model: "Claude 4.5 Sonnet", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$3.00", outputCost: "$15.00", reasoning: "High", multimodal: true, speed: "Fast" },
  { model: "Claude 4.5 Haiku", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$0.80", outputCost: "$4.00", reasoning: "Good", multimodal: true, speed: "Very Fast" },
  { model: "Gemini 3 Ultra", provider: "Google", released: "Dec 2025", contextWindow: "2M", inputCost: "$7.00", outputCost: "$21.00", reasoning: "Best", multimodal: true, speed: "Fast" },
  { model: "Gemini 3 Pro", provider: "Google", released: "Dec 2025", contextWindow: "1M", inputCost: "$3.50", outputCost: "$10.50", reasoning: "High", multimodal: true, speed: "Fast" },
  { model: "Gemini 3 Flash", provider: "Google", released: "Dec 2025", contextWindow: "1M", inputCost: "$0.35", outputCost: "$1.05", reasoning: "Good", multimodal: true, speed: "Very Fast" },
  { model: "Grok 4", provider: "xAI", released: "Jul 2025", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", reasoning: "High", multimodal: true, speed: "Fast" },
  { model: "Grok 3", provider: "xAI", released: "Feb 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$9.00", reasoning: "High", multimodal: true, speed: "Fast" },
  { model: "Llama 4 Maverick", provider: "Meta", released: "Apr 2025", contextWindow: "128K", inputCost: "$1.50", outputCost: "$4.50", reasoning: "High", multimodal: true, speed: "Fast" },
  { model: "Llama 4 405B", provider: "Meta", released: "Apr 2025", contextWindow: "128K", inputCost: "$2.00", outputCost: "$6.00", reasoning: "High", multimodal: true, speed: "Medium" },
  { model: "Mistral Large 3", provider: "Mistral", released: "Mar 2025", contextWindow: "128K", inputCost: "$2.00", outputCost: "$6.00", reasoning: "High", multimodal: true, speed: "Fast" },
  { model: "DeepSeek-V3.1", provider: "DeepSeek", released: "Mar 2025", contextWindow: "128K", inputCost: "$0.27", outputCost: "$1.10", reasoning: "High", multimodal: false, speed: "Fast" },
  { model: "DeepSeek-R1", provider: "DeepSeek", released: "Jan 2025", contextWindow: "64K", inputCost: "$0.14", outputCost: "$2.19", reasoning: "High", multimodal: false, speed: "Medium" },
];

const llmColumns = [
  { key: "model", label: "Model", sortable: true },
  { key: "provider", label: "Provider", sortable: true },
  { key: "released", label: "Released", sortable: true },
  { key: "contextWindow", label: "Context", sortable: true },
  { key: "inputCost", label: "Input/1M", sortable: true, type: "text" as const },
  { key: "outputCost", label: "Output/1M", sortable: true, type: "text" as const },
  { key: "reasoning", label: "Reasoning", type: "badge" as const },
  { key: "multimodal", label: "Multimodal", type: "boolean" as const },
  { key: "speed", label: "Speed", type: "badge" as const },
];

const cloudComparisonData = [
  { provider: "Azure AI Foundry", models: "GPT-5, Claude, Grok, DeepSeek, Llama, Mistral (50+)", rag: true, agents: true, guardrails: true, fineTuning: true, bestFor: "Enterprise" },
  { provider: "AWS Bedrock", models: "Claude, Llama, Titan, Mistral, Cohere", rag: true, agents: true, guardrails: true, fineTuning: true, bestFor: "AWS shops" },
  { provider: "Google Vertex", models: "Gemini 3, Model Garden (100+)", rag: true, agents: true, guardrails: true, fineTuning: true, bestFor: "GCP users" },
  { provider: "OpenAI API", models: "Full OpenAI lineup", rag: false, agents: true, guardrails: false, fineTuning: true, bestFor: "Startups" },
  { provider: "Anthropic API", models: "Claude family", rag: false, agents: false, guardrails: true, fineTuning: false, bestFor: "Safety focus" },
];

const cloudColumns = [
  { key: "provider", label: "Provider", sortable: true },
  { key: "models", label: "Available Models" },
  { key: "rag", label: "Managed RAG", type: "boolean" as const },
  { key: "agents", label: "Agent Framework", type: "boolean" as const },
  { key: "guardrails", label: "Guardrails", type: "boolean" as const },
  { key: "fineTuning", label: "Fine-Tuning", type: "boolean" as const },
  { key: "bestFor", label: "Best For", type: "badge" as const },
];

// Architecture comparison data: Transformers vs SSMs
const architectureComparisonData = [
  { 
    architecture: "Transformer", 
    type: "Attention-Based", 
    complexity: "O(n²)", 
    memory: "KV Cache grows with sequence", 
    contextLength: "Up to 2M (expensive)", 
    inferenceSpeed: "Baseline", 
    trainingSpeed: "Parallel (fast)", 
    retrieval: "Excellent", 
    icl: "Excellent",
    maturity: "Production",
    examples: "GPT-4, Claude, Gemini, Llama"
  },
  { 
    architecture: "Mamba 1", 
    type: "Selective SSM", 
    complexity: "O(n)", 
    memory: "Fixed state (no KV cache)", 
    contextLength: "1M+ (efficient)", 
    inferenceSpeed: "5x faster", 
    trainingSpeed: "Parallel scan", 
    retrieval: "Limited", 
    icl: "Moderate",
    maturity: "Research",
    examples: "Mamba-3B, Codestral Mamba"
  },
  { 
    architecture: "Mamba 2", 
    type: "SSD (State Space Duality)", 
    complexity: "O(n)", 
    memory: "16x larger state (64-256)", 
    contextLength: "1M+ (efficient)", 
    inferenceSpeed: "5x faster", 
    trainingSpeed: "2-8x faster than Mamba 1", 
    retrieval: "Improved", 
    icl: "Improved",
    maturity: "Research",
    examples: "Mamba2-2.7B"
  },
  { 
    architecture: "RWKV", 
    type: "RNN-Transformer Hybrid", 
    complexity: "O(n)", 
    memory: "O(1) constant (no cache)", 
    contextLength: "Unlimited (theoretically)", 
    inferenceSpeed: "Very fast (RNN mode)", 
    trainingSpeed: "Parallel (like Transformer)", 
    retrieval: "Weaker", 
    icl: "Moderate",
    maturity: "Production",
    examples: "RWKV-7 Goose (14B)"
  },
  { 
    architecture: "Hyena", 
    type: "Convolutional", 
    complexity: "O(n log n)", 
    memory: "Moderate", 
    contextLength: "100K+ efficient", 
    inferenceSpeed: "2-100x faster at long seq", 
    trainingSpeed: "Fast (FFT convolutions)", 
    retrieval: "Moderate", 
    icl: "Moderate",
    maturity: "Research",
    examples: "StripedHyena-7B"
  },
  { 
    architecture: "Jamba", 
    type: "Hybrid (Mamba + Attention)", 
    complexity: "O(n) SSM + O(n²) attention", 
    memory: "Reduced (fewer attention layers)", 
    contextLength: "256K", 
    inferenceSpeed: "8x faster generation", 
    trainingSpeed: "Fast hybrid", 
    retrieval: "Good (attention layers)", 
    icl: "Good",
    maturity: "Production",
    examples: "Jamba 1.5 Mini/Large"
  },
];

const architectureColumns = [
  { key: "architecture", label: "Architecture", sortable: true },
  { key: "type", label: "Type" },
  { key: "complexity", label: "Complexity", sortable: true },
  { key: "memory", label: "Memory Usage" },
  { key: "contextLength", label: "Context Length" },
  { key: "inferenceSpeed", label: "Inference Speed" },
  { key: "retrieval", label: "Retrieval", type: "badge" as const },
  { key: "icl", label: "In-Context Learning", type: "badge" as const },
  { key: "maturity", label: "Maturity", type: "badge" as const },
];

// Efficient Attention Methods Comparison
const attentionMethodsData = [
  {
    method: "Standard MHA",
    fullName: "Multi-Head Attention",
    complexity: "O(n²)",
    kvCacheSize: "100% (H heads)",
    speedup: "Baseline",
    qualityLoss: "None",
    memoryUsage: "High (grows with seq²)",
    bestFor: "Maximum quality",
    usedBy: "GPT-4, Claude, Gemini (base)",
    maturity: "Standard"
  },
  {
    method: "Flash Attention 2",
    fullName: "IO-Aware Exact Attention",
    complexity: "O(n²) compute, O(n) memory",
    kvCacheSize: "100%",
    speedup: "2-4x",
    qualityLoss: "0% (exact)",
    memoryUsage: "5-20x less",
    bestFor: "All production LLMs",
    usedBy: "Llama 3, Claude, Mistral, GPT-4",
    maturity: "Standard"
  },
  {
    method: "Flash Attention 3",
    fullName: "H100-Optimized Attention",
    complexity: "O(n²) compute, O(n) memory",
    kvCacheSize: "100%",
    speedup: "2-4x over FA2",
    qualityLoss: "0% (exact)",
    memoryUsage: "Optimal on H100",
    bestFor: "Hopper GPUs (H100/H200)",
    usedBy: "Latest frontier models",
    maturity: "New"
  },
  {
    method: "GQA",
    fullName: "Grouped-Query Attention",
    complexity: "O(n²)",
    kvCacheSize: "12.5-25% (G groups)",
    speedup: "2-4x inference",
    qualityLoss: "1-2%",
    memoryUsage: "4-8x less KV cache",
    bestFor: "Production serving",
    usedBy: "Llama 3, Mistral, Qwen",
    maturity: "Standard"
  },
  {
    method: "MQA",
    fullName: "Multi-Query Attention",
    complexity: "O(n²)",
    kvCacheSize: "3% (1 KV head)",
    speedup: "4-10x inference",
    qualityLoss: "3-5%",
    memoryUsage: "Minimal KV cache",
    bestFor: "Edge, high throughput",
    usedBy: "Falcon 40B, PaLM",
    maturity: "Mature"
  },
  {
    method: "MLA",
    fullName: "Multi-Head Latent Attention",
    complexity: "O(n²)",
    kvCacheSize: "5-10% (compressed)",
    speedup: "3-5x inference",
    qualityLoss: "<1%",
    memoryUsage: "Latent compression",
    bestFor: "Quality + efficiency",
    usedBy: "DeepSeek-V2/V3",
    maturity: "New"
  },
  {
    method: "Sliding Window",
    fullName: "Local Window Attention",
    complexity: "O(n × w)",
    kvCacheSize: "Fixed window only",
    speedup: "Linear scaling",
    qualityLoss: "2-5% (context limited)",
    memoryUsage: "O(w) per layer",
    bestFor: "Very long contexts",
    usedBy: "Mistral (4K window)",
    maturity: "Standard"
  },
  {
    method: "Linear Attention",
    fullName: "Kernel-Approximated Attention",
    complexity: "O(n × d²)",
    kvCacheSize: "Constant (d²)",
    speedup: "2-24x throughput",
    qualityLoss: "5-10%",
    memoryUsage: "Constant O(d²)",
    bestFor: "Ultra-long sequences",
    usedBy: "TransNormerLLM, BASED",
    maturity: "Research"
  },
  {
    method: "Ring Attention",
    fullName: "Distributed Sequence Attention",
    complexity: "O(n/d) per device",
    kvCacheSize: "Distributed",
    speedup: "Scales with devices",
    qualityLoss: "0%",
    memoryUsage: "Split across GPUs",
    bestFor: "1M+ token training",
    usedBy: "Gemini, research",
    maturity: "Research"
  },
  {
    method: "Infini-Attention",
    fullName: "Infinite Context Attention",
    complexity: "O(n) with compression",
    kvCacheSize: "Compressive memory",
    speedup: "Infinite context",
    qualityLoss: "Varies",
    memoryUsage: "Bounded",
    bestFor: "Streaming, infinite context",
    usedBy: "Google Research",
    maturity: "Research"
  },
];

const attentionMethodsColumns = [
  { key: "method", label: "Method", sortable: true },
  { key: "fullName", label: "Full Name" },
  { key: "complexity", label: "Complexity", sortable: true },
  { key: "kvCacheSize", label: "KV Cache" },
  { key: "speedup", label: "Speedup" },
  { key: "qualityLoss", label: "Quality Loss" },
  { key: "bestFor", label: "Best For" },
  { key: "usedBy", label: "Used By" },
  { key: "maturity", label: "Status", type: "badge" as const },
];

// Quantization Methods Comparison
const quantizationMethodsData = [
  {
    method: "FP32",
    fullName: "32-bit Floating Point",
    bitsPerWeight: "32 bits",
    memorySavings: "Baseline",
    qualityLoss: "None",
    inferenceSpeed: "Slowest",
    calibrationNeeded: "No",
    hardware: "Any GPU/CPU",
    bestFor: "Training only",
    examples: "70B = 280GB VRAM"
  },
  {
    method: "FP16 / BF16",
    fullName: "16-bit Floating Point",
    bitsPerWeight: "16 bits",
    memorySavings: "2x",
    qualityLoss: "None",
    inferenceSpeed: "Fast",
    calibrationNeeded: "No",
    hardware: "Modern GPUs",
    bestFor: "Standard inference",
    examples: "70B = 140GB VRAM"
  },
  {
    method: "INT8",
    fullName: "8-bit Integer",
    bitsPerWeight: "8 bits",
    memorySavings: "4x",
    qualityLoss: "<1%",
    inferenceSpeed: "Faster",
    calibrationNeeded: "Sometimes",
    hardware: "Most GPUs",
    bestFor: "Production serving",
    examples: "70B = 70GB VRAM"
  },
  {
    method: "GPTQ",
    fullName: "GPT Quantization",
    bitsPerWeight: "2-8 bits (usually 4)",
    memorySavings: "4-8x",
    qualityLoss: "1-3%",
    inferenceSpeed: "Fast on GPU",
    calibrationNeeded: "Yes (128-1024 samples)",
    hardware: "NVIDIA GPU required",
    bestFor: "GPU inference, vLLM",
    examples: "70B = 35GB (4-bit)"
  },
  {
    method: "AWQ",
    fullName: "Activation-Aware Weight Quantization",
    bitsPerWeight: "4 bits",
    memorySavings: "4x (from FP16)",
    qualityLoss: "0.5-2%",
    inferenceSpeed: "Fastest 4-bit",
    calibrationNeeded: "Yes (activation-aware)",
    hardware: "NVIDIA GPU required",
    bestFor: "Production GPU, vLLM",
    examples: "Better quality than GPTQ"
  },
  {
    method: "GGUF/GGML",
    fullName: "GPT-Generated Unified Format",
    bitsPerWeight: "2-8 bits (Q4_K_M common)",
    memorySavings: "4-16x",
    qualityLoss: "1-5%",
    inferenceSpeed: "Fast CPU/hybrid",
    calibrationNeeded: "No (pre-quantized)",
    hardware: "CPU, Apple Silicon, GPU",
    bestFor: "Local/edge, llama.cpp",
    examples: "70B = 35-40GB (Q4)"
  },
  {
    method: "EXL2",
    fullName: "ExLlamaV2 Format",
    bitsPerWeight: "2-8 bits (variable)",
    memorySavings: "4-8x",
    qualityLoss: "0.5-2%",
    inferenceSpeed: "Fastest consumer GPU",
    calibrationNeeded: "Yes",
    hardware: "NVIDIA GPU (RTX)",
    bestFor: "Local GPU inference",
    examples: "Optimized CUDA kernels"
  },
  {
    method: "bitsandbytes",
    fullName: "Dynamic Quantization",
    bitsPerWeight: "4-8 bits",
    memorySavings: "2-4x",
    qualityLoss: "1-2%",
    inferenceSpeed: "Moderate",
    calibrationNeeded: "No (on-the-fly)",
    hardware: "NVIDIA GPU",
    bestFor: "Fine-tuning (QLoRA)",
    examples: "HuggingFace integrated"
  },
];

const quantizationColumns = [
  { key: "method", label: "Method", sortable: true },
  { key: "bitsPerWeight", label: "Bits/Weight" },
  { key: "memorySavings", label: "Memory Savings" },
  { key: "qualityLoss", label: "Quality Loss" },
  { key: "inferenceSpeed", label: "Speed" },
  { key: "calibrationNeeded", label: "Calibration" },
  { key: "hardware", label: "Hardware" },
  { key: "bestFor", label: "Best For" },
];

const architectureNodes = [
  { id: "user", label: "User Query", icon: Globe, color: "cyan" },
  { id: "gateway", label: "API Gateway", icon: Lock, color: "purple" },
  { id: "router", label: "Model Router", icon: Brain, color: "blue" },
  { id: "llm", label: "Foundation Model", icon: Cpu, color: "green" },
  { id: "response", label: "Response", icon: Sparkles, color: "orange" },
];

export default function GenAIModels() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part II"
        title="Foundation Models & Cloud Providers"
        subtitle="Comprehensive comparison of frontier LLMs from OpenAI, Anthropic, Google, and open-source. Latest 2024-2025 models with pricing, capabilities, and cloud provider analysis."
      >
        <TLDRBox points={[
          "GPT-5.2, Claude 4.5 Opus, and Gemini 3 Ultra are the current frontier models for complex reasoning",
          "Azure AI Foundry now offers 50+ models including GPT-5, Claude, Grok, DeepSeek - only cloud with both OpenAI & Anthropic",
          "xAI Grok 4 (NEW) available on Azure - strong for finance, healthcare, and legal applications",
          "DeepSeek-V3.1 and DeepSeek-R1 provide near-frontier capabilities at 90%+ lower cost",
          "Model Router on Azure auto-selects optimal model per prompt for cost/quality optimization"
        ]} />

        <Tabs defaultValue="models" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid" data-testid="models-tabs">
            <TabsTrigger value="models" data-testid="tab-models">LLM Comparison</TabsTrigger>
            <TabsTrigger value="architectures" data-testid="tab-architectures">Model Architectures</TabsTrigger>
            <TabsTrigger value="providers" data-testid="tab-providers">Cloud Providers</TabsTrigger>
            <TabsTrigger value="architecture" data-testid="tab-architecture">Deployment</TabsTrigger>
            <TabsTrigger value="selection" data-testid="tab-selection">Selection Guide</TabsTrigger>
          </TabsList>

          <TabsContent value="models" className="space-y-6">
            <ComparisonTable
              title="Frontier LLM Comparison (2024-2025)"
              description="Compare the latest large language models by pricing, capabilities, and performance. Costs shown per 1 million tokens."
              columns={llmColumns}
              data={llmComparisonData}
              highlightColumn="model"
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-openai">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">OpenAI</CardTitle>
                      <CardDescription>GPT-5, o3/o4 Series</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">GPT-5.2</span>
                    <Badge className="bg-green-500/20 text-green-300">Flagship</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">256K context, native multimodal, best general reasoning. $10/$30 per 1M tokens.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">GPT-5.1 Codex / Codex-Max</span>
                    <Badge className="bg-cyan-500/20 text-cyan-300">Agentic Coding</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Project-scale agentic coding model. Context compaction across millions of tokens. 30% fewer thinking tokens than base. Available via Codex CLI, GitHub Copilot, and API. $8/$24 per 1M.</p>
                  <div className="mt-2 p-3 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                    <p className="text-xs font-medium text-cyan-300 mb-1">Key Capabilities:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>Multi-hour agent loops for deep debugging and refactors</li>
                      <li>PR creation, code review, frontend coding, Q&A</li>
                      <li>Windows native support (first OpenAI model)</li>
                      <li>SWE-Bench Verified: 80% (GPT-5.2 Codex)</li>
                      <li>Install: npm i -g @openai/codex</li>
                    </ul>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">o3 / o4-mini</span>
                    <Badge className="bg-purple-500/20 text-purple-300">Reasoning</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Extended thinking for complex problems. o4-mini supports RFT fine-tuning. $3-15/$12-60 per 1M.</p>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-anthropic">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Anthropic</CardTitle>
                      <CardDescription>Claude 4.5 Family</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Claude 4.5 Opus</span>
                    <Badge className="bg-orange-500/20 text-orange-300">Flagship</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">200K context, best for nuanced analysis and creative writing. $15/$75 per 1M.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Claude 4.5 Sonnet</span>
                    <Badge className="bg-blue-500/20 text-blue-300">Balanced</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Best value for production workloads. Fast with strong capabilities. $3/$15 per 1M.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Claude 4.5 Haiku</span>
                    <Badge className="bg-cyan-500/20 text-cyan-300">Speed</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Ultra-fast for high-volume apps. Near-instant responses. $0.80/$4 per 1M.</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-google">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Google</CardTitle>
                      <CardDescription>Gemini 3 + Model Garden</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Gemini 3 Ultra</span>
                    <Badge className="bg-blue-500/20 text-blue-300">Flagship</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">2M token context - largest in the industry. Native multimodal across all media.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Gemini 3 Flash</span>
                    <Badge className="bg-green-500/20 text-green-300">Cost Leader</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Best cost-efficiency. $0.35/$1.05 per 1M. Great for high-volume applications.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Model Garden</span>
                    <Badge className="bg-purple-500/20 text-purple-300">200+ Models</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Unified hub for Google, partner (Claude, Llama, Mistral), and open-source models.</p>
                  <div className="mt-2 p-3 rounded-md bg-blue-500/10 border border-blue-500/20">
                    <p className="text-xs font-medium text-blue-300 mb-1">Model Garden Features:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>20+ Google models (Gemini, Imagen 4, Veo 3, Codey)</li>
                      <li>15+ partner models (Claude, Llama 4, DeepSeek, Kimi K2)</li>
                      <li>50+ open-source (Gemma 3n, Qwen3, Stable Diffusion)</li>
                      <li>1-click deploy to Vertex AI or GKE</li>
                      <li>Hugging Face integration - deploy HF models directly</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-opensource">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-xl">Open Source & New Entrants</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2">Llama 4 Maverick</h4>
                    <Badge className="mb-2">Meta</Badge>
                    <p className="text-sm text-muted-foreground">17B 128E FP8-optimized. Fast, cost-efficient inference. Open weights.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2">DeepSeek-V3.1</h4>
                    <Badge className="mb-2 bg-green-500/20 text-green-300">Best Value</Badge>
                    <p className="text-sm text-muted-foreground">Hybrid model with tool usage & thinking modes. Enhanced reasoning, function calling.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2">DeepSeek-R1</h4>
                    <Badge className="mb-2 bg-cyan-500/20 text-cyan-300">Reasoning</Badge>
                    <p className="text-sm text-muted-foreground">Reasoning at fraction of o3 cost. Available on Azure. Open weights.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2">xAI Grok 4</h4>
                    <Badge className="mb-2 bg-blue-500/20 text-blue-300">NEW</Badge>
                    <p className="text-sm text-muted-foreground">Advanced reasoning & tool-use. Available on Azure AI Foundry. Finance, healthcare, law focus.</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2">Mistral Large 3</h4>
                    <Badge className="mb-2">Mistral AI</Badge>
                    <p className="text-sm text-muted-foreground">Excellent performance-to-size ratio. Strong at code and European languages.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="architectures" className="space-y-6">
            <ComparisonTable
              title="Model Architecture Comparison: Transformers vs State Space Models"
              description="Compare Transformer architecture used by frontier models with emerging alternatives like Mamba, RWKV, Hyena, and Jamba. These new architectures offer linear complexity O(n) vs quadratic O(n²) for handling longer contexts more efficiently."
              columns={architectureColumns}
              data={architectureComparisonData}
              highlightColumn="architecture"
            />

            <ComparisonTable
              title="Efficient Attention Methods Comparison"
              description="Compare attention optimization techniques used in modern LLMs. Frontier models combine multiple methods: Flash Attention for compute efficiency, GQA/MQA for KV cache reduction, and sliding window for long contexts."
              columns={attentionMethodsColumns}
              data={attentionMethodsData}
              highlightColumn="method"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-flash-attention">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Flash Attention (v2/v3)</CardTitle>
                      <CardDescription>IO-Aware Exact Attention</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Reorders attention computation to minimize GPU memory transfers. Mathematically exact - no approximation, no quality loss.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">How It Works</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Tiles attention into blocks that fit in SRAM (fast)</li>
                      <li>Minimizes reads/writes to HBM (slow)</li>
                      <li>Recomputes softmax on-the-fly vs storing</li>
                      <li>FA-3: Async compute on H100 Hopper GPUs</li>
                    </ul>
                  </div>
                  <div className="p-3 rounded-md bg-green-500/10 border border-green-500/20">
                    <p className="text-xs font-medium text-green-400 mb-1">Performance (A100)</p>
                    <p className="text-xs text-muted-foreground">FA-2: 230 TFLOPs/s (vs 124 baseline). FA-3 on H100: additional 2-4x.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-gqa-mqa">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Layers className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">GQA / MQA / MLA</CardTitle>
                      <CardDescription>KV Cache Reduction Methods</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Reduce KV cache by sharing Key-Value heads across Query heads. Trade small quality loss for massive memory savings.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-blue-400">Method Comparison</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex justify-between"><span>MHA: 32 Q, 32 KV</span><Badge className="bg-purple-500/20 text-purple-300">100% cache</Badge></div>
                      <div className="flex justify-between"><span>GQA-8: 32 Q, 8 KV</span><Badge className="bg-blue-500/20 text-blue-300">25% cache</Badge></div>
                      <div className="flex justify-between"><span>MQA: 32 Q, 1 KV</span><Badge className="bg-green-500/20 text-green-300">3% cache</Badge></div>
                      <div className="flex justify-between"><span>MLA: Latent compress</span><Badge className="bg-cyan-500/20 text-cyan-300">5-10% cache</Badge></div>
                    </div>
                  </div>
                  <div className="p-3 rounded-md bg-blue-500/10 border border-blue-500/20">
                    <p className="text-xs font-medium text-blue-400 mb-1">Industry Standard (2024)</p>
                    <p className="text-xs text-muted-foreground">GQA-8 (32 Q heads, 8 KV heads): Llama 3, Mistral, Qwen. 2-4x faster with less than 2% quality loss.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-sliding-window">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Sliding Window Attention</CardTitle>
                      <CardDescription>Local Context Optimization</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Each token only attends to a fixed window of neighbors. O(n × w) instead of O(n²). Multi-layer stacking provides indirect global context.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-orange-400">Window Sizes</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Small models: 256-512 tokens</li>
                      <li>Mistral 7B: 4,096 tokens</li>
                      <li>Receptive field: window × num_layers</li>
                    </ul>
                  </div>
                  <div className="p-3 rounded-md bg-orange-500/10 border border-orange-500/20">
                    <p className="text-xs font-medium text-orange-400 mb-1">Trade-off</p>
                    <p className="text-xs text-muted-foreground">Linear memory scaling, but limited direct long-range attention. Works well when local context matters most.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-linear-ring">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Linear & Ring Attention</CardTitle>
                      <CardDescription>Next-Gen Research Methods</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Emerging techniques for extreme efficiency or scale. Linear approximates attention, Ring distributes across devices.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-purple-400">Linear Attention</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Kernel approximation: exp(QK) → φ(Q)φ(K)</li>
                      <li>Constant memory, 2-24x throughput</li>
                      <li>Weaker at associative recall</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-pink-400">Ring Attention</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Sequence split across GPU ring</li>
                      <li>O(n/d) per device, enables 1M+ training</li>
                      <li>Used for Gemini's long context</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            <ComparisonTable
              title="Quantization Methods Comparison: GPTQ vs AWQ vs GGUF"
              description="Compare weight quantization formats for running large models on limited hardware. Quantization reduces precision from 32/16 bits to 4-8 bits, cutting memory 2-8x with minimal quality loss."
              columns={quantizationColumns}
              data={quantizationMethodsData}
              highlightColumn="method"
            />

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-gptq">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Cpu className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">GPTQ</CardTitle>
                      <CardDescription>GPU Quantization Standard</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Post-training quantization using second-order optimization (Hessian-based). Requires calibration data but produces high-quality 4-bit models.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-purple-400">How It Works</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Analyzes weight importance via Hessian matrix</li>
                      <li>Quantizes least important weights first</li>
                      <li>Compensates errors layer-by-layer</li>
                      <li>Requires 128-1024 calibration samples</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">Pros</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Excellent GPU inference speed</li>
                      <li>Wide ecosystem support (vLLM, TGI)</li>
                      <li>Many pre-quantized models available</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-red-400">Cons</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>NVIDIA GPU required</li>
                      <li>Slightly lower quality than AWQ</li>
                      <li>Calibration can be slow</li>
                    </ul>
                  </div>
                  <div className="p-3 rounded-md bg-purple-500/10 border border-purple-500/20">
                    <p className="text-xs font-medium text-purple-400 mb-1">Usage</p>
                    <p className="text-xs text-muted-foreground font-mono">vllm serve model-GPTQ --quantization gptq</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-awq">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">AWQ</CardTitle>
                      <CardDescription>Activation-Aware Quantization</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Preserves weights that significantly impact activations. Generally produces better quality than GPTQ at same bit-width.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">How It Works</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Analyzes activation magnitudes, not just weights</li>
                      <li>Protects weights with high activation impact</li>
                      <li>Per-channel scaling for better precision</li>
                      <li>Hardware-friendly 4-bit groups</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-cyan-400">Advantages over GPTQ</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>0.5-1% better accuracy at same bits</li>
                      <li>Faster quantization process</li>
                      <li>Better generalization to new tasks</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-red-400">Cons</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>NVIDIA GPU required</li>
                      <li>Fewer pre-quantized models than GPTQ</li>
                    </ul>
                  </div>
                  <div className="p-3 rounded-md bg-green-500/10 border border-green-500/20">
                    <p className="text-xs font-medium text-green-400 mb-1">Recommended for Production</p>
                    <p className="text-xs text-muted-foreground font-mono">vllm serve model-AWQ --quantization awq</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-gguf">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                      <Layers className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">GGUF / GGML</CardTitle>
                      <CardDescription>CPU & Hybrid Inference</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Unified format for llama.cpp. Runs on CPU, Apple Silicon, or GPU. Perfect for local deployment without dedicated NVIDIA hardware.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-orange-400">Quantization Variants</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Q4_0: Basic 4-bit, fastest, lowest quality</li>
                      <li>Q4_K_M: 4-bit K-quants, best balance</li>
                      <li>Q5_K_M: 5-bit, higher quality</li>
                      <li>Q8_0: 8-bit, near-FP16 quality</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">Pros</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>No GPU required (CPU works!)</li>
                      <li>Apple M1/M2/M3 optimized</li>
                      <li>Huge model library on HuggingFace</li>
                      <li>Easy local deployment</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-red-400">Cons</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Slower than GPTQ/AWQ on GPU</li>
                      <li>Not ideal for production serving</li>
                    </ul>
                  </div>
                  <div className="p-3 rounded-md bg-orange-500/10 border border-orange-500/20">
                    <p className="text-xs font-medium text-orange-400 mb-1">Usage</p>
                    <p className="text-xs text-muted-foreground font-mono">./llama-cli -m model-Q4_K_M.gguf</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-quantization-decision">
              <CardHeader>
                <CardTitle>Quantization Decision Guide</CardTitle>
                <CardDescription>Choose the right quantization method based on your hardware and use case</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Memory Calculation</h4>
                    <div className="space-y-2 text-sm">
                      <div className="p-3 rounded-md bg-background/50 border border-border/50">
                        <p className="font-medium mb-2">Formula: VRAM = (params × bits) / 8 + overhead</p>
                        <div className="space-y-1 text-muted-foreground">
                          <p>70B model at FP32: 70B × 32 / 8 = <span className="text-red-400">280GB</span></p>
                          <p>70B model at FP16: 70B × 16 / 8 = <span className="text-orange-400">140GB</span></p>
                          <p>70B model at INT8: 70B × 8 / 8 = <span className="text-yellow-400">70GB</span></p>
                          <p>70B model at INT4: 70B × 4 / 8 = <span className="text-green-400">35GB</span></p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Quality vs Size Trade-off</h4>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-500/20 text-green-300">Best Quality</Badge>
                          <span>FP16 → INT8 → AWQ-4 → GPTQ-4 → GGUF-Q4</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-blue-500/20 text-blue-300">Best Size</Badge>
                          <span>GGUF-Q2 → GPTQ-3 → AWQ-4 → INT8 → FP16</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Recommendation by Scenario</h4>
                    <div className="space-y-2">
                      <div className="p-3 rounded-md bg-purple-500/10 border border-purple-500/20">
                        <p className="text-sm font-medium text-purple-400 mb-1">Production GPU Serving (A100/H100)</p>
                        <p className="text-xs text-muted-foreground">Use AWQ with vLLM. Best quality-speed trade-off. Pre-quantized models available.</p>
                      </div>
                      <div className="p-3 rounded-md bg-green-500/10 border border-green-500/20">
                        <p className="text-sm font-medium text-green-400 mb-1">Consumer GPU (RTX 3090/4090)</p>
                        <p className="text-xs text-muted-foreground">Use EXL2 with ExLlamaV2, or AWQ/GPTQ with vLLM. 70B fits in 24GB at 4-bit.</p>
                      </div>
                      <div className="p-3 rounded-md bg-orange-500/10 border border-orange-500/20">
                        <p className="text-sm font-medium text-orange-400 mb-1">Apple Silicon (M1/M2/M3)</p>
                        <p className="text-xs text-muted-foreground">Use GGUF with llama.cpp or MLX. Q4_K_M for balance, Q5_K_M for quality.</p>
                      </div>
                      <div className="p-3 rounded-md bg-blue-500/10 border border-blue-500/20">
                        <p className="text-sm font-medium text-blue-400 mb-1">CPU-Only / Edge Devices</p>
                        <p className="text-xs text-muted-foreground">Use GGUF with llama.cpp. Consider smaller models (7-13B) for reasonable speed.</p>
                      </div>
                      <div className="p-3 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                        <p className="text-sm font-medium text-cyan-400 mb-1">Fine-Tuning (QLoRA)</p>
                        <p className="text-xs text-muted-foreground">Use bitsandbytes 4-bit with HuggingFace. Dynamic quantization, no pre-processing.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-md bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                  <p className="text-sm font-medium mb-2">GPTQ vs AWQ vs GGUF: Quick Summary</p>
                  <div className="grid gap-2 md:grid-cols-3 text-sm text-muted-foreground">
                    <div><span className="text-purple-400 font-medium">GPTQ:</span> GPU inference, wide support, good quality. Use with vLLM/TGI.</div>
                    <div><span className="text-green-400 font-medium">AWQ:</span> Better than GPTQ, production recommended. Use with vLLM.</div>
                    <div><span className="text-orange-400 font-medium">GGUF:</span> CPU/Mac/edge, easiest setup. Use with llama.cpp/Ollama.</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="card-attention-stack">
              <CardHeader>
                <CardTitle>Production Attention Stack: What Frontier Models Use</CardTitle>
                <CardDescription>Modern LLMs combine multiple attention optimizations for maximum efficiency</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Badge className="bg-green-500/20 text-green-300">Llama 3</Badge>
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>GQA: 32 Q heads, 8 KV heads</li>
                      <li>Flash Attention 2</li>
                      <li>RoPE positional encoding</li>
                      <li>128K context with scaling</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Badge className="bg-orange-500/20 text-orange-300">Mistral</Badge>
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>GQA: 32 Q heads, 8 KV heads</li>
                      <li>Sliding Window: 4K tokens</li>
                      <li>Flash Attention 2</li>
                      <li>128K effective context</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Badge className="bg-blue-500/20 text-blue-300">DeepSeek-V3</Badge>
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>MLA: Multi-Head Latent Attention</li>
                      <li>5-10% KV cache of MHA</li>
                      <li>Less than 1% quality loss</li>
                      <li>3-5x faster inference</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Badge className="bg-purple-500/20 text-purple-300">GPT-4</Badge>
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>MHA (full attention)</li>
                      <li>Flash Attention variants</li>
                      <li>Proprietary optimizations</li>
                      <li>128K-1M context</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Badge className="bg-cyan-500/20 text-cyan-300">Gemini</Badge>
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Ring Attention for training</li>
                      <li>Flash Attention inference</li>
                      <li>2M token context</li>
                      <li>Multi-modal attention</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Badge className="bg-pink-500/20 text-pink-300">Qwen 3</Badge>
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>GQA-8 standard config</li>
                      <li>YaRN context extension</li>
                      <li>Flash Attention 2</li>
                      <li>128K context</li>
                    </ul>
                  </div>
                </div>
                <div className="p-4 rounded-md bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                  <p className="text-sm font-medium mb-2">Key Insight: Stack Multiple Optimizations</p>
                  <p className="text-sm text-muted-foreground">Flash Attention + GQA + RoPE is the current industry standard. Flash handles compute efficiency (2-4x), GQA handles memory (4-8x less KV cache), and RoPE enables context extension. Combined: 10x+ efficiency gains over naive MHA.</p>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-transformer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Transformer</CardTitle>
                      <CardDescription>The Foundation (2017)</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Self-attention mechanism looks at every token pair. Powers GPT-4, Claude, Gemini, Llama - all frontier models.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">Strengths</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Excellent at retrieval and in-context learning</li>
                      <li>Battle-tested at trillion-token scale</li>
                      <li>Rich ecosystem (vLLM, TensorRT-LLM)</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-red-400">Weaknesses</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>O(n²) complexity - 10x input = 100x compute</li>
                      <li>KV cache grows with sequence length</li>
                      <li>Memory-bound at inference time</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-mamba">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Mamba 1 & 2</CardTitle>
                      <CardDescription>Selective State Space (2023-24)</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Selective SSM with data-dependent parameters. Linear O(n) complexity. Mamba 2 adds SSD framework for 2-8x faster training.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">Key Innovations</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Selective mechanism filters irrelevant info</li>
                      <li>Fixed-size state (no KV cache growth)</li>
                      <li>Mamba 2: 16x larger state, tensor core matmuls</li>
                      <li>5x faster inference than Transformers</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-yellow-400">Trade-offs</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Weaker at exact copying/retrieval tasks</li>
                      <li>Less established ecosystem</li>
                    </ul>
                  </div>
                  <Badge className="bg-green-500/20 text-green-300">github.com/state-spaces/mamba</Badge>
                </CardContent>
              </Card>

              <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="card-rwkv">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                      <Cpu className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">RWKV</CardTitle>
                      <CardDescription>RNN-Transformer Hybrid (2023-24)</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Trains like Transformer (parallel), runs like RNN (sequential). O(1) constant memory at inference. Up to RWKV-7 "Goose" with 14B params.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">Key Features</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Unlimited theoretical context length</li>
                      <li>10-100x less compute for long contexts</li>
                      <li>Linux Foundation project - production ready</li>
                      <li>Shipped to 1.5B Windows devices</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-cyan-400">RWKV-7 Improvements</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Meta-in-context learning</li>
                      <li>Surpasses TC0 complexity limitation</li>
                      <li>Comparable to Qwen2.5, Llama 3.2</li>
                    </ul>
                  </div>
                  <Badge className="bg-cyan-500/20 text-cyan-300">github.com/BlinkDL/RWKV-LM</Badge>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-hyena">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <Layers className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Hyena</CardTitle>
                      <CardDescription>Convolutional (2023)</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">No attention at all - uses implicit long convolutions + data-controlled gating. O(n log n) via FFT.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">Performance</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>2x faster than optimized attention at 8K</li>
                      <li>100x faster at 64K sequence length</li>
                      <li>Matches Transformer with 20% less compute</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-yellow-400">StripedHyena-7B</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Hybrid: Hyena + some attention layers</li>
                      <li>Handles 128K context</li>
                      <li>50%+ reduced memory footprint</li>
                    </ul>
                  </div>
                  <Badge className="bg-orange-500/20 text-orange-300">hazyresearch.stanford.edu</Badge>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-jamba">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Jamba</CardTitle>
                      <CardDescription>Hybrid SSM-Transformer (2024)</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">AI21 Labs hybrid combining Mamba SSM blocks + Transformer attention layers. Best of both worlds.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-400">Architecture</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>58 SSM layers + 6 attention layers</li>
                      <li>SSM for efficiency, attention for retrieval</li>
                      <li>8x faster generation than pure Transformer</li>
                      <li>256K context window</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-blue-400">Available Models</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Jamba 1.5 Mini: Fast, efficient</li>
                      <li>Jamba 1.5 Large: High quality</li>
                      <li>Available via AI21 Studio API</li>
                    </ul>
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-300">ai21.com/jamba</Badge>
                </CardContent>
              </Card>

              <Card className="border-pink-500/20 bg-pink-500/5" data-testid="card-future">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">The Future</CardTitle>
                      <CardDescription>Hybrid Architectures</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Research converging on hybrids that mix SSM efficiency with Transformer expressiveness.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-purple-400">Key Insight</h4>
                    <p className="text-sm text-muted-foreground">Pure architectures are suboptimal. Best results come from mixing:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>SSM layers for long-range dependencies</li>
                      <li>Sparse attention for critical reasoning</li>
                      <li>Convolutions for sequence mixing</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-pink-400">Decision Guide</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Short context + retrieval → Transformer</li>
                      <li>Very long sequences → Mamba/RWKV</li>
                      <li>Balance quality + efficiency → Jamba</li>
                      <li>Edge deployment → RWKV (O(1) memory)</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-gradient-to-r from-purple-500/20 to-blue-500/20" data-testid="card-architecture-details">
              <CardHeader>
                <CardTitle>Technical Deep Dive: Why Architecture Matters</CardTitle>
                <CardDescription>Understanding the complexity trade-offs for production deployment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Complexity Explained</h4>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20">
                        <p className="font-medium text-red-400 mb-1">O(n²) Transformer</p>
                        <p>10x longer input = 100x more compute. 100K tokens requires ~10 billion attention operations. This is why long-context inference is expensive.</p>
                      </div>
                      <div className="p-3 rounded-md bg-green-500/10 border border-green-500/20">
                        <p className="font-medium text-green-400 mb-1">O(n) Mamba/RWKV</p>
                        <p>10x longer input = 10x more compute. Linear scaling makes million-token contexts practical. Memory stays constant.</p>
                      </div>
                      <div className="p-3 rounded-md bg-yellow-500/10 border border-yellow-500/20">
                        <p className="font-medium text-yellow-400 mb-1">O(n log n) Hyena</p>
                        <p>Uses FFT for efficient convolutions. Middle ground between O(n) and O(n²). Excellent for very long sequences.</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Production Considerations</h4>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div className="p-3 rounded-md border border-border/50">
                        <p className="font-medium mb-1">Maturity Levels</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li><span className="text-green-400">Production:</span> Transformer, RWKV, Jamba</li>
                          <li><span className="text-yellow-400">Research:</span> Mamba 1/2, Hyena</li>
                        </ul>
                      </div>
                      <div className="p-3 rounded-md border border-border/50">
                        <p className="font-medium mb-1">Inference Serving</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>Transformers: vLLM, TGI, TensorRT-LLM</li>
                          <li>Mamba: mamba-ssm, limited vLLM support</li>
                          <li>RWKV: RWKV.cpp, HuggingFace</li>
                        </ul>
                      </div>
                      <div className="p-3 rounded-md border border-border/50">
                        <p className="font-medium mb-1">Use Case Match</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>Chatbots, RAG: Transformer (best retrieval)</li>
                          <li>Long documents: Mamba/RWKV</li>
                          <li>Genomics, audio: Mamba (linear scaling)</li>
                          <li>Edge devices: RWKV (constant memory)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="providers" className="space-y-6">
            <ComparisonTable
              title="Cloud AI Provider Comparison"
              description="Compare major cloud providers for enterprise AI deployment with managed RAG, agents, and guardrails."
              columns={cloudColumns}
              data={cloudComparisonData}
              highlightColumn="provider"
            />

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-aws">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                      <Cloud className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">AWS Bedrock</CardTitle>
                      <CardDescription>Enterprise AI Platform</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Key Features</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-orange-400" /> Unified API for 15+ models</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-orange-400" /> Managed RAG with Knowledge Bases</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-orange-400" /> Bedrock Agents for automation</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-orange-400" /> Built-in Guardrails</li>
                    </ul>
                  </div>
                  <Badge className="bg-orange-500/20 text-orange-300">Best for: AWS enterprises</Badge>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-azure">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Azure AI Foundry</CardTitle>
                      <CardDescription>Microsoft's Unified AI Platform</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">2024-2025 Model Expansion</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-blue-400" /> GPT-5.2, GPT-5.1 Codex, o3, o4-mini</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-blue-400" /> Claude 4.5 Opus/Sonnet/Haiku (only cloud with both!)</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-blue-400" /> xAI Grok 4, Grok 3 (NEW)</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-blue-400" /> DeepSeek-R1, DeepSeek-V3.1</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-blue-400" /> Llama 4 Maverick, Mistral Large 3</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-blue-400" /> Model Router (auto-selects best model)</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-blue-400" /> Sora video generation, GPT-image-1</li>
                    </ul>
                  </div>
                  <p className="text-xs text-muted-foreground">50+ models available. Only cloud offering both OpenAI and Anthropic frontier models. Model Router auto-selects optimal model per prompt.</p>
                  <Badge className="bg-blue-500/20 text-blue-300">Best for: Enterprise & Microsoft shops</Badge>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-gcp">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Google Vertex AI</CardTitle>
                      <CardDescription>Google Cloud Platform</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Key Features</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-green-400" /> Native Gemini 3 access (2M context)</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-green-400" /> Model Garden: 100+ models (Llama, Mistral, Claude)</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-green-400" /> AutoML for custom training pipelines</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-green-400" /> Search grounding for accuracy</li>
                      <li className="flex items-center gap-2"><Zap className="w-3 h-3 text-green-400" /> Vertex AI Agent Builder</li>
                    </ul>
                  </div>
                  <p className="text-xs text-muted-foreground">Model Garden provides one-click deployment for 100+ open-source models. AutoML handles training, tuning, and deployment pipelines automatically.</p>
                  <Badge className="bg-green-500/20 text-green-300">Best for: GCP users</Badge>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="architecture" className="space-y-6">
            <ArchitectureShowcase
              title="LLM Request Flow Architecture"
              description="Standard architecture pattern for production LLM applications with security and routing layers."
              nodes={architectureNodes}
              layout="horizontal"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-purple-500/20 bg-purple-500/5">
                <CardHeader>
                  <CardTitle className="text-lg">Model Gateway Pattern</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Centralize LLM access with a unified gateway that handles routing, rate limiting, and cost tracking.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Components</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>API Gateway with authentication</li>
                      <li>Model router for intelligent selection</li>
                      <li>Cost tracking and budget enforcement</li>
                      <li>Fallback and retry logic</li>
                      <li>Response caching layer</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5">
                <CardHeader>
                  <CardTitle className="text-lg">Multi-Model Strategy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Use different models for different tasks to optimize cost and performance.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Routing Strategy</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Simple queries → Haiku/Flash ($0.35-0.80)</li>
                      <li>Standard tasks → Sonnet/Pro ($3)</li>
                      <li>Complex reasoning → Opus/Ultra ($7-15)</li>
                      <li>Math/Code → o1/DeepSeek-R1 ($3-15)</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="selection" className="space-y-6">
            <Card className="border-green-500/20 bg-green-500/5" data-testid="card-selection-guide">
              <CardHeader>
                <CardTitle className="text-xl">Model Selection Decision Tree</CardTitle>
                <CardDescription>Choose the right model based on your requirements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      Cost-Sensitive High Volume
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">10M+ tokens/month, latency not critical</p>
                    <Badge className="bg-green-500/20 text-green-300 mr-2">Gemini 3 Flash</Badge>
                    <Badge className="bg-cyan-500/20 text-cyan-300">Claude 4.5 Haiku</Badge>
                  </div>

                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-400" />
                      Balanced Production
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">Good quality, reasonable cost, fast</p>
                    <Badge className="bg-orange-500/20 text-orange-300 mr-2">Claude 4.5 Sonnet</Badge>
                    <Badge className="bg-blue-500/20 text-blue-300">GPT-4o</Badge>
                  </div>

                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      Complex Reasoning
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">Math, code, multi-step analysis</p>
                    <Badge className="bg-purple-500/20 text-purple-300 mr-2">o1</Badge>
                    <Badge className="bg-green-500/20 text-green-300">DeepSeek-R1</Badge>
                  </div>

                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-blue-400" />
                      Maximum Capability
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">Best quality regardless of cost</p>
                    <Badge className="bg-green-500/20 text-green-300 mr-2">GPT-5.2</Badge>
                    <Badge className="bg-orange-500/20 text-orange-300">Claude 4.5 Opus</Badge>
                  </div>

                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-cyan-400" />
                      Long Context Processing
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">1M+ tokens, document analysis</p>
                    <Badge className="bg-cyan-500/20 text-cyan-300 mr-2">Gemini 3 Pro</Badge>
                    <Badge className="bg-purple-500/20 text-purple-300">Claude 4.5</Badge>
                  </div>

                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-orange-400" />
                      Multimodal Applications
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">Vision, audio, video processing</p>
                    <Badge className="bg-blue-500/20 text-blue-300 mr-2">GPT-4o</Badge>
                    <Badge className="bg-green-500/20 text-green-300">Gemini 3 Ultra</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardHeader>
                <CardTitle className="text-lg">Cost Optimization Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-green-400 mb-2">70%</div>
                    <p className="text-sm text-muted-foreground">Cost savings with model routing vs. single flagship model</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-blue-400 mb-2">40%</div>
                    <p className="text-sm text-muted-foreground">Cache hit rate reduces redundant API calls</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-purple-400 mb-2">96%</div>
                    <p className="text-sm text-muted-foreground">Savings with DeepSeek-R1 vs. o1 for reasoning</p>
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
