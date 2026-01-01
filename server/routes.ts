import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";
import { searchKnowledge, getPages, type KnowledgeChunk } from "./knowledgeBase";

// This is using Replit's AI Integrations service, which provides OpenAI-compatible API access without requiring your own OpenAI API key.
const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY
});

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface AgentConfig {
  model: string;
  systemPrompt: string;
  temperature: number;
  maxTokens: number;
  guardrails: {
    blockPII: boolean;
    blockHarmful: boolean;
    blockCodeExecution: boolean;
  };
}

const availableModels = [
  { id: "gpt-4o", name: "GPT-4o (Latest)", provider: "OpenAI" },
  { id: "gpt-4o-mini", name: "GPT-4o Mini", provider: "OpenAI" },
  { id: "gpt-4-turbo", name: "GPT-4 Turbo", provider: "OpenAI" },
  { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", provider: "OpenAI" },
];

function applyGuardrails(content: string, guardrails: AgentConfig['guardrails']): { blocked: boolean; reason?: string } {
  if (guardrails.blockPII) {
    const piiPatterns = [
      /\b\d{3}-\d{2}-\d{4}\b/,
      /\b\d{16}\b/,
      /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/,
    ];
    for (const pattern of piiPatterns) {
      if (pattern.test(content)) {
        return { blocked: true, reason: "Message contains potential PII (personal identifiable information)" };
      }
    }
  }
  
  if (guardrails.blockHarmful) {
    const harmfulPatterns = [
      /how to (make|create|build) (a )?(bomb|weapon|explosive)/i,
      /how to (hack|break into)/i,
    ];
    for (const pattern of harmfulPatterns) {
      if (pattern.test(content)) {
        return { blocked: true, reason: "Message contains potentially harmful content" };
      }
    }
  }
  
  if (guardrails.blockCodeExecution) {
    const codePatterns = [
      /exec\s*\(/i,
      /eval\s*\(/i,
      /system\s*\(/i,
    ];
    for (const pattern of codePatterns) {
      if (pattern.test(content)) {
        return { blocked: true, reason: "Message contains code execution patterns" };
      }
    }
  }
  
  return { blocked: false };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/models", (_req, res) => {
    res.json(availableModels);
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, config } = req.body as { messages: ChatMessage[]; config: AgentConfig };
      
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required" });
      }
      
      const lastMessage = messages[messages.length - 1];
      if (lastMessage && config?.guardrails) {
        const guardrailCheck = applyGuardrails(lastMessage.content, config.guardrails);
        if (guardrailCheck.blocked) {
          return res.json({ 
            response: `[Guardrail Blocked] ${guardrailCheck.reason}`,
            blocked: true
          });
        }
      }
      
      const systemMessage: ChatMessage = {
        role: "system",
        content: config?.systemPrompt || "You are a helpful AI assistant focused on Agentic AI technologies. Provide accurate, educational responses about Amazon Bedrock, AgentCore, Strands Agents framework, and related services."
      };
      
      const allMessages = [systemMessage, ...messages];
      
      const modelId = config?.model || "gpt-4o";
      
      // Note: Some reasoning models (o1, o3) only support temperature=1
      // For these models, we don't send the temperature parameter
      const supportsCustomTemperature = !modelId.startsWith("o1") && !modelId.startsWith("o3");
      
      // Reasoning models (o1, o3) use "reasoning tokens" internally, so they need much higher
      // max_completion_tokens to have enough left over for the actual response
      const isReasoningModel = modelId.startsWith("o1") || modelId.startsWith("o3");
      const effectiveMaxTokens = isReasoningModel 
        ? Math.max(config?.maxTokens || 2048, 8192) // Minimum 8192 for reasoning models
        : (config?.maxTokens || 2048);
      
      const requestOptions: any = {
        model: modelId,
        messages: allMessages.map(m => ({ role: m.role, content: m.content })),
        max_completion_tokens: effectiveMaxTokens,
      };
      
      // Only include temperature if the model supports custom values
      if (supportsCustomTemperature && config?.temperature !== undefined) {
        requestOptions.temperature = config.temperature;
      }
      
      console.log("Making OpenAI request with options:", JSON.stringify(requestOptions, null, 2));
      
      const response = await openai.chat.completions.create(requestOptions);
      
      console.log("OpenAI response:", JSON.stringify(response, null, 2));
      
      const assistantMessage = response.choices[0]?.message?.content;
      
      if (!assistantMessage) {
        console.warn("Empty response from OpenAI. Response object:", JSON.stringify(response, null, 2));
        return res.json({ 
          response: "The AI model returned an empty response. This might be a temporary issue - please try again.",
          model: modelId,
          usage: response.usage
        });
      }
      
      res.json({ 
        response: assistantMessage,
        model: modelId,
        usage: response.usage
      });
    } catch (error: any) {
      console.error("Chat error:", error.message);
      console.error("Full error:", JSON.stringify(error, null, 2));
      res.status(500).json({ error: error.message || "Failed to generate response" });
    }
  });

  // AI Academy Chatbot with RAG
  app.post("/api/academy-chat", async (req, res) => {
    try {
      const { question, pageUrl, mode, depth, sourceMode, history, chipMode } = req.body as {
        question: string;
        pageUrl?: string;
        mode?: "helper" | "expert";
        depth?: "quick" | "standard" | "deep";
        sourceMode?: "academy-only" | "academy-ai" | "academy-ai-web";
        history?: Array<{ role: "user" | "assistant"; content: string }>;
        chipMode?: "explain" | "design-pattern" | "code-example" | "best-practices";
      };

      if (!question || typeof question !== 'string' || question.trim().length === 0) {
        return res.status(400).json({ error: "Question is required" });
      }

      // Search knowledge base with page context bias
      const pageContext = pageUrl ? pageUrl.split('/').filter(Boolean).pop() : undefined;
      const topK = depth === "deep" ? 8 : depth === "quick" ? 3 : 5;
      const relevantChunks = searchKnowledge(question, topK, pageContext);

      // Build context from retrieved chunks
      const context = relevantChunks.length > 0
        ? relevantChunks.map(chunk => 
            `[Source: ${chunk.pageTitle} - ${chunk.heading}]\n${chunk.content}`
          ).join("\n\n")
        : "";

      // Build unique citations (deduplicate by URL)
      const seenUrls = new Set<string>();
      const citations = relevantChunks
        .filter(chunk => {
          if (seenUrls.has(chunk.pageUrl)) return false;
          seenUrls.add(chunk.pageUrl);
          return true;
        })
        .map(chunk => ({
          title: chunk.pageTitle,
          url: chunk.pageUrl,
          section: chunk.heading
        }));

      // Build system prompt based on mode
      const modePrompt = mode === "expert"
        ? "Provide detailed, technical explanations with trade-offs, architecture considerations, and implementation details."
        : "Answer briefly and focus on clarity. Use simple language accessible to beginners.";

      const depthPrompt = depth === "deep"
        ? "Provide comprehensive answers with examples, code snippets where relevant, and detailed explanations."
        : depth === "quick"
        ? "Be very concise - provide the key point in 1-3 sentences."
        : "Provide a balanced answer with key details but stay focused.";

      const chipPrompt = chipMode
        ? {
            "explain": "Explain this concept clearly with analogies and examples. Break down complex ideas into understandable parts.",
            "design-pattern": "Focus on relevant design patterns, architecture diagrams (described in text), and when to use each pattern. Include trade-offs.",
            "code-example": "Provide a practical Python code example that demonstrates this concept. Use your expert knowledge of AI/ML libraries and frameworks (OpenAI, LangChain, AWS Bedrock, Strands, CrewAI, AutoGen, etc.) to write working code. Always include imports, setup, and comments explaining key parts.",
            "best-practices": "Focus on best practices, common pitfalls to avoid, and actionable recommendations. Use bullet points for clarity."
          }[chipMode]
        : "";

      const codeMode = chipMode === "code-example";
      const effectiveSourceMode = sourceMode || "academy-ai";
      
      // Build source mode instructions
      let sourceInstructions = "";
      if (effectiveSourceMode === "academy-only") {
        sourceInstructions = `STRICT RULES:
1. ONLY answer based on the provided context from the AI Academy knowledge base below.
2. If the context doesn't contain relevant information, say "This topic is not covered in the Academy yet. Try switching to 'Academy + AI' mode for broader knowledge."
3. Do NOT use any knowledge outside of the provided Academy context.
4. Always cite your sources using [Source: Page Title] format.`;
      } else if (effectiveSourceMode === "academy-ai") {
        sourceInstructions = `RULES:
1. Use the provided context from the AI Academy as your PRIMARY reference.
2. ${codeMode 
  ? "For code examples: You ARE allowed and encouraged to use your expert knowledge of AI/ML frameworks (OpenAI, LangChain, AWS Bedrock, Strands SDK, CrewAI, AutoGen, HuggingFace, etc.) to provide working Python code examples."
  : "If the Academy context doesn't cover a topic, you MAY use your general AI/ML knowledge to help, but note when information comes from your training vs Academy content."}
3. Always cite Academy sources when referencing them using [Source: Page Title] format.
4. Be helpful, accurate, and educational.`;
      } else if (effectiveSourceMode === "academy-ai-web") {
        sourceInstructions = `RULES:
1. Use the provided context from the AI Academy as your PRIMARY reference.
2. You can supplement with your general AI/ML knowledge for topics not in the Academy.
3. For cutting-edge topics, new releases, or current events - note that you should recommend the user check official documentation for the latest information.
4. ${codeMode 
  ? "For code examples: Provide working Python code examples using current best practices and latest API versions."
  : "Provide comprehensive answers combining Academy knowledge, your training, and recommend official sources for the latest updates."}
5. Always cite Academy sources when referencing them using [Source: Page Title] format.
6. Note: Web search is simulated - recommend official docs for truly current information.`;
      }
      
      const systemPrompt = `You are the AI Academy Assistant, an expert in Generative AI and Agentic AI technologies. You are connected to GPT-4o and help users learn about AI concepts.

${modePrompt}

${depthPrompt}

${chipPrompt}

${sourceInstructions}

Focus on: LLMs, agents, RAG, embeddings, fine-tuning, multi-agent systems, orchestration, prompt engineering, and AI frameworks.

CONTEXT FROM AI ACADEMY:
${context || (effectiveSourceMode === "academy-only" ? "No Academy content found for this query." : "No specific Academy content found, but you can still help with general Generative AI and Agentic AI topics.")}`;

      // Build messages including history
      const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
        { role: "system", content: systemPrompt }
      ];

      if (history && Array.isArray(history)) {
        messages.push(...history.slice(-6)); // Keep last 6 messages for context
      }

      messages.push({ role: "user", content: question });

      const maxTokens = depth === "deep" ? 1500 : depth === "quick" ? 300 : 800;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages,
        max_completion_tokens: maxTokens,
        temperature: 0.7
      });

      const answer = response.choices[0]?.message?.content || "I couldn't generate a response. Please try again.";

      res.json({
        answer,
        citations: relevantChunks.length > 0 ? citations : [],
        hasContent: relevantChunks.length > 0
      });
    } catch (error: any) {
      console.error("Academy chat error:", error.message);
      res.status(500).json({ error: error.message || "Failed to generate response" });
    }
  });

  // Get all Academy pages for reference
  app.get("/api/academy-pages", (_req, res) => {
    const pages = getPages();
    res.json(pages);
  });

  app.post("/api/agent/create", async (req, res) => {
    try {
      const { name, description, config } = req.body;
      
      if (!name || typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({ error: "Agent name is required" });
      }
      
      if (!config || typeof config !== 'object') {
        return res.status(400).json({ error: "Agent configuration is required" });
      }
      
      if (!config.model || typeof config.model !== 'string') {
        return res.status(400).json({ error: "Model selection is required" });
      }
      
      const agentId = `agent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      res.json({
        success: true,
        agentId,
        name: name.trim(),
        description: description?.trim() || "",
        config,
        createdAt: new Date().toISOString()
      });
    } catch (error: any) {
      console.error("Agent creation error:", error);
      res.status(500).json({ error: error.message || "Failed to create agent" });
    }
  });

  return httpServer;
}
