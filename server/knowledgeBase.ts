// AI Academy Knowledge Base for RAG
// This contains all the content from the site organized by section and page

import { refreshChunks } from "./knowledgeRefresh2026";

export interface KnowledgeChunk {
  id: string;
  pageUrl: string;
  pageTitle: string;
  section: string;
  heading: string;
  content: string;
  keywords: string[];
}

// Comprehensive knowledge base covering all AI Academy sections
export const knowledgeBase: KnowledgeChunk[] = [
  // STRATEGY & LEARNING - Vision & Roadmap
  {
    id: "vision-1",
    pageUrl: "/platform/vision",
    pageTitle: "Vision & Roadmap",
    section: "Strategy & Learning",
    heading: "AI Academy Vision",
    content: "The Modern AI Academy is a comprehensive educational platform covering Generative AI and Agentic AI technologies. It provides practical, applied learning with interactive checklists, case studies using STAR method, detailed explanations with specific numbers, formulas, and actionable guidance. Multi-cloud coverage includes AWS, Azure, GCP, and Databricks platforms.",
    keywords: ["vision", "roadmap", "strategy", "learning", "platform"]
  },
  {
    id: "vision-2",
    pageUrl: "/platform/vision",
    pageTitle: "Vision & Roadmap",
    section: "Strategy & Learning",
    heading: "Learning Approach",
    content: "The platform emphasizes role-based learning paths for different personas: AI Architects, ML Engineers, Product Managers, and MLOps Engineers. Each path provides targeted content and skills development aligned with specific job responsibilities.",
    keywords: ["learning", "roles", "architects", "engineers", "product"]
  },
  
  // STRATEGY & LEARNING - Capability Overview
  {
    id: "capability-1",
    pageUrl: "/platform/capabilities",
    pageTitle: "Capability Overview",
    section: "Strategy & Learning",
    heading: "AI Capabilities Matrix",
    content: "The capability overview covers foundational AI capabilities including: Foundation Models, Fine-tuning, RAG (Retrieval-Augmented Generation), Prompt Engineering, Agent Frameworks, Multi-Agent Systems, Memory Systems, Knowledge Graphs, and Enterprise Integration patterns.",
    keywords: ["capabilities", "foundation", "models", "rag", "agents"]
  },
  {
    id: "capability-2",
    pageUrl: "/platform/capabilities",
    pageTitle: "Capability Overview",
    section: "Strategy & Learning",
    heading: "Technology Stack Layers",
    content: "The 7-layer architecture includes: L0 Foundation (compute, storage), L1 Models (LLMs, embeddings), L2 Orchestration (agents, workflows), L3 Observability (logging, tracing), L4 Safety (guardrails, evaluation), L5 Integration (APIs, tools), L6 Applications (chatbots, assistants).",
    keywords: ["architecture", "layers", "stack", "foundation", "orchestration"]
  },

  // STRATEGY & LEARNING - Learning Paths
  {
    id: "paths-1",
    pageUrl: "/platform/paths",
    pageTitle: "Learning Paths & Skill Tracks",
    section: "Strategy & Learning",
    heading: "Role-Based Learning Journeys",
    content: "Four role-based paths: AI Architect (design patterns, multi-agent systems, enterprise integration), ML Engineer (model training, fine-tuning, RAG implementation), Product Manager (AI capabilities, use cases, evaluation metrics), MLOps Engineer (deployment, monitoring, observability).",
    keywords: ["learning", "paths", "roles", "architect", "engineer", "product", "mlops"]
  },
  {
    id: "paths-2",
    pageUrl: "/platform/paths",
    pageTitle: "Learning Paths & Skill Tracks",
    section: "Strategy & Learning",
    heading: "Skill Tracks",
    content: "Six skill tracks: Design & Reasoning (agent patterns, planning), RAG & Memory (retrieval, knowledge management), Tools & Integration (MCP, APIs), Models & Customization (fine-tuning, prompting), Security & Governance (guardrails, compliance), Platform Engineering (infrastructure, deployment).",
    keywords: ["skills", "tracks", "design", "rag", "tools", "security", "platform"]
  },

  // CORE AGENT CONCEPTS - Single-Agent Design
  {
    id: "single-agent-1",
    pageUrl: "/architecture/single-agent",
    pageTitle: "Single-Agent Design",
    section: "Core Agent Concepts",
    heading: "Single-Agent Architecture",
    content: "A single agent is the best starting point for most agentic AI use cases. It combines one LLM-driven reasoning engine + system prompt + tools. Core components: LLM (reasoning engine), Tools (environment interaction), System Prompt (behavior guidance). Single-agent is ideal when one agent can handle understanding, planning, acting, and reflecting without overwhelming complexity.",
    keywords: ["single-agent", "architecture", "llm", "tools", "prompt"]
  },
  {
    id: "single-agent-2",
    pageUrl: "/architecture/single-agent",
    pageTitle: "Single-Agent Design",
    section: "Core Agent Concepts",
    heading: "Core Patterns",
    content: "Four core single-agent patterns: ReAct Pattern (Reason + Act) - agent verbalizes reasoning before actions for transparency. Reflection Pattern (Self-Critique) - agent reviews and critiques its own outputs. Tool Use Pattern - agent leverages external tools beyond text generation. Code Execution Pattern - agent writes and executes code for computations.",
    keywords: ["react", "reflection", "tool-use", "code-execution", "patterns"]
  },
  {
    id: "single-agent-3",
    pageUrl: "/architecture/single-agent",
    pageTitle: "Single-Agent Design",
    section: "Core Agent Concepts",
    heading: "Model Context Protocol (MCP)",
    content: "MCP (Model Context Protocol) is the standard for agent tool use. Current spec 2026-07-28 (stateless; mandatory server/discover); governed by the Agentic AI Foundation (AAIF) under the Linux Foundation since 2025-12-09. A2A 1.0 (March 2026, also in AAIF) covers agent-to-agent calls. MCP tool annotations are hints, not enforcement. Benefits: Single protocol for multiple tools and services, dynamic tool discovery without hard-coded tool knowledge, two-way real-time communication, standardized interfaces for easier integration. Components: MCP Hosts (applications), MCP Clients (connections), MCP Servers (tool providers).",
    keywords: ["mcp", "model-context-protocol", "tools", "integration", "standard"]
  },
  {
    id: "single-agent-4",
    pageUrl: "/architecture/single-agent",
    pageTitle: "Single-Agent Design",
    section: "Core Agent Concepts",
    heading: "When to Use Single vs Multi-Agent",
    content: "Use single-agent for: Simple linear tasks or MVPs, needs short-term context or conversation history, needs planning/sequencing in one domain, needs self-correction or review. Consider multi-agent when: Multiple domains, many tools, complex workflows, need for specialized roles or strict separation of duties.",
    keywords: ["single-agent", "multi-agent", "decision", "when-to-use"]
  },

  // CORE AGENT CONCEPTS - Multi-Agent Systems
  {
    id: "multi-agent-1",
    pageUrl: "/architecture/multi-agent",
    pageTitle: "Multi-Agent Systems",
    section: "Core Agent Concepts",
    heading: "Multi-Agent Architecture",
    content: "Multi-agent systems are architectures where multiple specialized agents collaborate under coordination to solve problems that are too complex, risky, or cross-domain for a single agent. Start with 2-3 agents with clear, single responsibilities before adding complexity. The orchestrator's system prompt is critical.",
    keywords: ["multi-agent", "orchestration", "collaboration", "specialized"]
  },
  {
    id: "multi-agent-2",
    pageUrl: "/architecture/multi-agent",
    pageTitle: "Multi-Agent Systems",
    section: "Core Agent Concepts",
    heading: "Core Multi-Agent Patterns",
    content: "Four core patterns: Orchestrator/Supervisor - one agent plans and delegates to specialists. Router - an agent routes each request to the best specialist. Maker-Checker/Evaluator - one agent produces, another validates. Message Bus - agents communicate via structured messages on a central bus.",
    keywords: ["orchestrator", "router", "maker-checker", "message-bus", "patterns"]
  },
  {
    id: "multi-agent-3",
    pageUrl: "/architecture/multi-agent",
    pageTitle: "Multi-Agent Systems",
    section: "Core Agent Concepts",
    heading: "Failure Modes and Mitigations",
    content: "Common failure modes: Ping-pong loops between agents (mitigation: max hop counts, termination rules). Conflicting outputs (mitigation: evaluator/judge agent with tie-breaking). Orchestrator becomes god agent (mitigation: keep focused on coordination). Unbounded fan-out/cost explosions (mitigation: limits on parallel calls, cost budgets).",
    keywords: ["failure", "mitigation", "loops", "conflicts", "cost"]
  },

  // KNOWLEDGE & MEMORY - RAG
  {
    id: "rag-1",
    pageUrl: "/advanced/rag",
    pageTitle: "RAG & Text-to-SQL",
    section: "Knowledge & Memory",
    heading: "RAG Architecture",
    content: "Retrieval-Augmented Generation (RAG) combines retrieval and generation for grounded AI responses. Components: Document chunking (split documents into semantic units), Embeddings (convert text to vectors), Vector store (index and search embeddings), Retrieval (find relevant chunks), Generation (synthesize answer from context).",
    keywords: ["rag", "retrieval", "generation", "embeddings", "vector"]
  },
  {
    id: "rag-2",
    pageUrl: "/advanced/rag",
    pageTitle: "RAG & Text-to-SQL",
    section: "Knowledge & Memory",
    heading: "RAG Best Practices",
    content: "Chunking strategies: Fixed-size chunks (simple but may split concepts), semantic chunking (preserve meaning), hierarchical chunking (parent-child relationships). Retrieval optimization: Hybrid search (keyword + semantic), re-ranking, metadata filtering. Evaluation metrics: Faithfulness, relevance, context precision.",
    keywords: ["chunking", "retrieval", "hybrid-search", "evaluation", "precision"]
  },
  {
    id: "rag-3",
    pageUrl: "/advanced/rag",
    pageTitle: "RAG & Text-to-SQL",
    section: "Knowledge & Memory",
    heading: "Text-to-SQL",
    content: "Text-to-SQL enables natural language queries over structured databases. Components: Schema understanding, query generation, execution, result formatting. Best practices: Provide clear schema descriptions, use few-shot examples, validate generated SQL, handle errors gracefully.",
    keywords: ["text-to-sql", "database", "query", "natural-language"]
  },

  // KNOWLEDGE & MEMORY - Memory Systems
  {
    id: "memory-1",
    pageUrl: "/advanced/memory",
    pageTitle: "Memory Systems",
    section: "Knowledge & Memory",
    heading: "Memory Architecture",
    content: "Memory systems enable agents to persist and recall information across sessions. Types: Short-term memory (conversation context), Long-term memory (persistent storage), Episodic memory (specific events), Semantic memory (general knowledge), Procedural memory (learned skills). Managed options: AgentCore Memory (episodic memory; Cedar-governed, tenant-partitioned access since 2026-08-28), Memory Bank on Gemini Enterprise Agent Platform. Risk: memory poisoning, where an injected instruction persists in long-term memory; validate writes and isolate by namespace.",
    keywords: ["memory", "short-term", "long-term", "episodic", "semantic"]
  },
  {
    id: "memory-2",
    pageUrl: "/advanced/memory",
    pageTitle: "Memory Systems",
    section: "Knowledge & Memory",
    heading: "Memory Implementation",
    content: "Implementation patterns: Conversation buffer (recent messages), Summary memory (compressed history), Vector memory (semantic search over past interactions), Entity memory (track mentioned entities), Time-weighted memory (decay old information).",
    keywords: ["buffer", "summary", "vector", "entity", "time-weighted"]
  },

  // KNOWLEDGE & MEMORY - Knowledge Graphs
  {
    id: "kg-1",
    pageUrl: "/advanced/knowledge-graphs",
    pageTitle: "Knowledge Graphs",
    section: "Knowledge & Memory",
    heading: "Knowledge Graph Fundamentals",
    content: "Knowledge graphs represent information as entities and relationships. Components: Nodes (entities), Edges (relationships), Properties (attributes). Benefits: Explainable reasoning, relationship discovery, context enrichment for RAG. Integration with LLMs: Graph-enhanced retrieval, reasoning over structured data.",
    keywords: ["knowledge-graph", "entities", "relationships", "nodes", "edges"]
  },

  // IMPLEMENTATION - Security & Guardrails
  {
    id: "security-1",
    pageUrl: "/implementation/security",
    pageTitle: "Security & Safety",
    section: "Implementation",
    heading: "AI Security Fundamentals",
    content: "Security for AI systems includes: Input validation (prompt injection prevention), Output filtering (harmful content detection), Access control (role-based permissions), Audit logging (compliance and debugging). Guardrails: Content moderation, PII detection, topic restrictions. For agents, use the OWASP Top 10 for Agentic Applications (2026): ASI01 Agent Goal Hijack (indirect prompt injection via email, documents, tickets) ranks first, ASI02 tool misuse, ASI10 rogue agents. Controls: least-privilege tools, policy enforced outside the model (AgentCore Policy, Cedar, GA March 2026), per-agent identity, human approval for writes.",
    keywords: ["security", "guardrails", "validation", "filtering", "audit"]
  },
  {
    id: "security-2",
    pageUrl: "/implementation/security",
    pageTitle: "Security & Safety",
    section: "Implementation",
    heading: "Prompt Injection Prevention",
    content: "Prompt injection attacks attempt to manipulate AI behavior through malicious inputs. Prevention strategies: Input sanitization, instruction hierarchy, output validation, sandboxed execution. Detection methods: Pattern matching, anomaly detection, semantic analysis. Prompt injection remains unsolved by model hardening alone: treat tool outputs and documents as untrusted data and enforce permissions outside the model.",
    keywords: ["prompt-injection", "prevention", "sanitization", "detection"]
  },

  // IMPLEMENTATION - Evaluation
  {
    id: "eval-1",
    pageUrl: "/implementation/evaluation",
    pageTitle: "Testing & Evaluation",
    section: "Implementation",
    heading: "LLM Evaluation Methods",
    content: "Evaluation approaches: Human evaluation (gold standard but expensive), Automated metrics (BLEU, ROUGE, BERTScore), LLM-as-judge (use LLMs to evaluate outputs), Task-specific metrics (accuracy, F1, exact match). Best practices: Create diverse test sets, establish baselines, track metrics over time.",
    keywords: ["evaluation", "metrics", "bleu", "rouge", "llm-as-judge"]
  },
  {
    id: "eval-2",
    pageUrl: "/implementation/evaluation",
    pageTitle: "Testing & Evaluation",
    section: "Implementation",
    heading: "Agent Evaluation",
    content: "Agent-specific evaluation: Task completion rate, trajectory analysis (step-by-step reasoning), tool usage accuracy, cost efficiency, latency metrics. Managed options: AgentCore Evaluations (GA 2026-03-31), Foundry evaluations. Public benchmarks still informative in Dec 2026: Terminal-Bench 4.0, SWE-bench Pro, OSWorld 2.x (SWE-bench Verified is saturated). Benchmarks rank models; gate releases on your own golden set. Validate LLM judges with Cohen's or Fleiss' kappa against human labels. Continuous evaluation: A/B testing, shadow mode deployment, regression testing.",
    keywords: ["agent-evaluation", "task-completion", "trajectory", "benchmarks"]
  },

  // SERVICES - Agent Frameworks
  {
    id: "frameworks-1",
    pageUrl: "/services/frameworks",
    pageTitle: "Frameworks Deep Dive",
    section: "Services & Platforms",
    heading: "Agent Framework Comparison",
    content: "Major agent frameworks: LangChain (comprehensive, modular), LangGraph (graph-based workflows), Microsoft Agent Framework (successor to AutoGen, which is now legacy and archived), CrewAI (role-based agents), Strands (AWS-native). Selection criteria: Use case complexity, cloud provider, team expertise, production requirements.",
    keywords: ["langchain", "langgraph", "autogen", "crewai", "strands", "frameworks"]
  },
  {
    id: "frameworks-2",
    pageUrl: "/services/strands",
    pageTitle: "Strands Agents",
    section: "Services & Platforms",
    heading: "Strands Agents Framework",
    content: "Strands Agents is AWS's open-source agent SDK (Python v1.69.0 and TypeScript v1.26.0 as of Dec 2026; Harness SDK, Strands Shell and Strands Evals added June 2026). Deploys to AgentCore Runtime or the AgentCore harness. Multi-agent: Swarm, Graph, agents-as-tools, A2A. Features: Native Bedrock integration, built-in tool support, conversation management, streaming responses. Architecture: Agent class, tool decorators, model adapters, memory management.",
    keywords: ["strands", "aws", "bedrock", "agents", "framework"]
  },

  // SERVICES - Amazon Bedrock
  {
    id: "bedrock-1",
    pageUrl: "/services/bedrock",
    pageTitle: "Amazon Bedrock",
    section: "Services & Platforms",
    heading: "Bedrock Overview",
    content: "Amazon Bedrock is a fully managed service for foundation models. Features: Multiple model providers (Anthropic, OpenAI, Meta, Amazon, xAI and others), Knowledge Bases (managed RAG), AgentCore (agents), Guardrails (safety), Fine-tuning. Current models (December 2026) include Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5, Amazon Ergo and Nova 2 Lite. Llama 3.x and Llama 4 are legacy on Bedrock.",
    keywords: ["bedrock", "aws", "foundation-models", "claude", "ergo", "nova"]
  },
  {
    id: "bedrock-2",
    pageUrl: "/services/bedrock",
    pageTitle: "Amazon Bedrock",
    section: "Services & Platforms",
    heading: "Bedrock Knowledge Bases",
    content: "Bedrock Knowledge Bases provide managed RAG. Features: Automatic document chunking, embedding generation, vector storage, retrieval. Supported sources: S3 documents, web crawling, Salesforce, SharePoint. Integration: Use with agents or standalone API calls. For simple enterprise RAG, start with Bedrock Managed Knowledge Base (fully managed, GA 2026-06-17: six connectors, managed vector storage, Agentic Retriever). Amazon S3 Vectors (GA 2025-12) is the low-cost vector store at scale.",
    keywords: ["knowledge-bases", "rag", "s3", "crawling", "embeddings"]
  },

  // GENERATIVE AI - Fundamentals
  {
    id: "genai-1",
    pageUrl: "/genai/fundamentals",
    pageTitle: "GenAI Fundamentals",
    section: "Generative AI",
    heading: "Large Language Model Basics",
    content: "Large Language Models (LLMs) are neural networks trained on vast text data to understand and generate language. Key concepts: Transformers (attention mechanism), Pre-training (next token prediction), Fine-tuning (task-specific training), Prompting (instruction-based interaction).",
    keywords: ["llm", "transformers", "pre-training", "fine-tuning", "prompting"]
  },
  {
    id: "genai-2",
    pageUrl: "/genai/fundamentals",
    pageTitle: "GenAI Fundamentals",
    section: "Generative AI",
    heading: "Prompt Engineering",
    content: "Prompt engineering is the practice of crafting effective prompts for LLMs. Techniques: Zero-shot (no examples), Few-shot (with examples), Chain-of-thought (step-by-step reasoning), System prompts (role definition). Best practices: Be specific, provide context, use structured formats, iterate and test.",
    keywords: ["prompt-engineering", "zero-shot", "few-shot", "chain-of-thought"]
  },
  {
    id: "genai-3",
    pageUrl: "/genai/fine-tuning",
    pageTitle: "Fine-Tuning",
    section: "Generative AI",
    heading: "Fine-Tuning Methods",
    content: "Fine-tuning customizes models for specific tasks. Methods: Full fine-tuning (all parameters), LoRA (low-rank adaptation), QLoRA (quantized LoRA), PEFT (parameter-efficient fine-tuning). Data requirements: High-quality labeled examples, diverse coverage, proper formatting.",
    keywords: ["fine-tuning", "lora", "qlora", "peft", "training"]
  },

  // GENERATIVE AI - Production
  {
    id: "genai-prod-1",
    pageUrl: "/genai/production",
    pageTitle: "GenAI Production",
    section: "Generative AI",
    heading: "Production Deployment",
    content: "Production considerations for GenAI: Latency optimization (caching, batching, model selection), Cost management (prompt caching, batch APIs, tiered models, per-team spend caps such as Bedrock Gateway in gated preview), Model lifecycle (pin exact model IDs, track retirement dates, re-run the golden set before switching), Reliability (fallbacks, retries, circuit breakers), Monitoring (token usage, latency, errors), Scaling (auto-scaling, load balancing).",
    keywords: ["production", "deployment", "latency", "cost", "scaling"]
  },

  // EXECUTIVE LEADERSHIP
  {
    id: "exec-1",
    pageUrl: "/executive",
    pageTitle: "Executive Leadership",
    section: "Executive Leadership",
    heading: "AI Strategy for Executives",
    content: "AI Executive Leadership covers strategic decision-making for AI adoption. Topics: Build vs Buy decisions, ROI frameworks, Risk management, Talent strategy, Vendor selection, Governance frameworks, Change management.",
    keywords: ["executive", "strategy", "roi", "governance", "leadership"]
  },
  {
    id: "exec-2",
    pageUrl: "/executive/frameworks",
    pageTitle: "Executive Frameworks",
    section: "Executive Leadership",
    heading: "Decision Frameworks",
    content: "Key decision frameworks: Build vs Buy Matrix (capability criticality, differentiation), Maturity Assessment (data, talent, infrastructure), Use Case Prioritization (impact, feasibility, risk), Vendor Evaluation (capability, integration, support, cost).",
    keywords: ["frameworks", "build-vs-buy", "maturity", "prioritization"]
  },

  // OPERATIONS - Observability
  {
    id: "obs-1",
    pageUrl: "/operations/observability",
    pageTitle: "Observability",
    section: "Operations",
    heading: "AI Observability",
    content: "Observability for AI systems includes: Logging (inputs, outputs, decisions), Tracing (request flow, agent steps), Metrics (latency, tokens, costs, errors), Alerting (anomaly detection, thresholds). Tools: LangSmith, Phoenix, Weights & Biases, custom dashboards, AgentCore Observability (OpenTelemetry into CloudWatch). OpenTelemetry GenAI semantic conventions are widely emitted but still Development status.",
    keywords: ["observability", "logging", "tracing", "metrics", "alerting"]
  },

  // ARCHITECTURE - Gateways
  {
    id: "gateway-1",
    pageUrl: "/architecture/gateways",
    pageTitle: "Gateway Patterns",
    section: "Architecture",
    heading: "AI Gateway Architecture",
    content: "AI Gateways provide a unified entry point for AI services. Functions: Request routing, authentication, rate limiting, caching, load balancing, model switching. Patterns: Single gateway, federated gateways, sidecar pattern. Benefits: Centralized control, observability, cost management.",
    keywords: ["gateway", "routing", "authentication", "rate-limiting", "caching"]
  },

  // Planning & Reasoning
  {
    id: "planning-1",
    pageUrl: "/advanced/planning",
    pageTitle: "Planning & Reasoning",
    section: "Advanced Topics",
    heading: "Agent Planning Strategies",
    content: "Planning approaches for agents: Task decomposition (break complex tasks into subtasks), Goal-directed planning (work backwards from objectives), Iterative refinement (improve plans based on feedback), Hierarchical planning (multiple levels of abstraction). Reasoning patterns: Chain-of-thought, tree-of-thought, self-consistency.",
    keywords: ["planning", "reasoning", "decomposition", "goals", "chain-of-thought"]
  },

  // Tools & Integration
  {
    id: "tools-1",
    pageUrl: "/services/tools",
    pageTitle: "Agent Tools",
    section: "Services & Platforms",
    heading: "Tool Integration",
    content: "Tools extend agent capabilities beyond text generation. Types: Search tools (web, internal), Code execution (Python, SQL), API integrations (Slack, Jira, databases), File operations (read, write, parse). Best practices: Clear tool descriptions, input validation, error handling, rate limiting.",
    keywords: ["tools", "integration", "api", "search", "code-execution"]
  }
];

// December 2026 refresh: new and updated pages (ids prefixed "dec26-")
knowledgeBase.push(...refreshChunks);

// Simple similarity search based on keyword matching and content overlap
export function searchKnowledge(query: string, topK: number = 5, pageContext?: string): KnowledgeChunk[] {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.split(/\s+/).filter(w => w.length > 2);
  
  const scored = knowledgeBase.map(chunk => {
    let score = 0;
    const contentLower = chunk.content.toLowerCase();
    const headingLower = chunk.heading.toLowerCase();
    const keywordsLower = chunk.keywords.map(k => k.toLowerCase());
    
    // Keyword matches (highest weight)
    for (const keyword of keywordsLower) {
      if (queryLower.includes(keyword)) {
        score += 10;
      }
    }
    
    // Content word matches
    for (const word of queryWords) {
      if (contentLower.includes(word)) {
        score += 2;
      }
      if (headingLower.includes(word)) {
        score += 5;
      }
    }
    
    // Boost for page context match
    if (pageContext && chunk.pageUrl.includes(pageContext)) {
      score += 3;
    }

    // Small boost so December 2026 refresh chunks win ties
    if (score > 0 && chunk.id.startsWith("dec26-")) {
      score += 3;
    }

    return { chunk, score };
  });
  
  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map(s => s.chunk);
}

// Get all unique sections
export function getSections(): string[] {
  return Array.from(new Set(knowledgeBase.map(chunk => chunk.section)));
}

// Get all pages
export function getPages(): { url: string; title: string; section: string }[] {
  const seen = new Set<string>();
  return knowledgeBase
    .filter(chunk => {
      if (seen.has(chunk.pageUrl)) return false;
      seen.add(chunk.pageUrl);
      return true;
    })
    .map(chunk => ({
      url: chunk.pageUrl,
      title: chunk.pageTitle,
      section: chunk.section
    }));
}
