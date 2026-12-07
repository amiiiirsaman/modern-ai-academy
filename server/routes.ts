import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { BedrockRuntimeClient, ConverseCommand, type Message, type ContentBlock } from "@aws-sdk/client-bedrock-runtime";
import { searchKnowledge, getPages, type KnowledgeChunk } from "./knowledgeBase";
import authRouter from "./api/auth";
import adminUsersRouter from "./api/admin/users";
import adminRolesRouter from "./api/admin/roles";
import adminFinanceRouter from "./api/admin/finance";
import pageReviewRouter from "./api/pageReview";
import stripeRouter from "./api/stripe";
import modulesRouter from "./api/modules";
import progressRouter from "./api/progress";
import assessmentsRouter from "./api/assessments";
import certificatesRouter from "./api/certificates";
import { testConnection, ensureSchema } from "./db";
import pageMarksRouter from "./api/pageMarks";
import 'dotenv/config';

// AWS Bedrock client for the assistant
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_DEFAULT_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

// Bedrock model ID: set BEDROCK_MODEL_ID in .env (required in practice).
// The fallback is Claude Opus 5.5 (US cross-region inference profile), the current Claude default.
const CLAUDE_MODEL_ID = process.env.BEDROCK_MODEL_ID || "us.anthropic.claude-opus-5-5";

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

// Current Claude models on Bedrock reject `temperature` (it was removed for them); omitting it is valid for every model.
// Send it only to legacy models that still honor it.
function inferenceFor(modelId: string, maxTokens: number, temperature: number) {
  const isAnthropic = /anthropic\.claude/i.test(modelId);
  const legacyClaude = /claude-3/i.test(modelId);
  // Current Claude models always think, and thinking counts toward maxTokens: keep a floor that leaves room for the answer.
  return isAnthropic && !legacyClaude ? { maxTokens: Math.max(maxTokens, 4096) } : { maxTokens, temperature };
}

/** Joins the text blocks of a Converse reply. With thinking on, the first block can be reasoning, not text. */
function replyText(response: { output?: { message?: { content?: ContentBlock[] } } }): string {
  return (response.output?.message?.content || [])
    .map((b) => ("text" in b && typeof b.text === "string" ? b.text : ""))
    .join("")
    .trim();
}

const availableModels = [
  ...(process.env.BEDROCK_MODEL_ID
    ? [{ id: process.env.BEDROCK_MODEL_ID, name: "Configured model (BEDROCK_MODEL_ID)", provider: "AWS Bedrock" }]
    : []),
  // Claude 3.x models reached end of life on Bedrock in Sep to Nov 2026, so they are no longer offered here.
  // To add a current model, put its Bedrock model ID from the console in BEDROCK_MODEL_ID.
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
  
  // Test database connection
  await testConnection();
  await ensureSchema();

  // Health check endpoint for load balancers and container orchestration
  app.get("/api/health", async (_req, res) => {
    try {
      // Simple health check - could add DB ping here if needed
      res.json({
        status: "healthy",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        version: process.env.npm_package_version || "1.0.0",
      });
    } catch (error) {
      res.status(503).json({
        status: "unhealthy",
        timestamp: new Date().toISOString(),
        error: "Service unavailable",
      });
    }
  });
  
  // Register auth routes
  app.use("/api/auth", authRouter);
  
  // Register admin routes
  app.use("/api/admin/users", adminUsersRouter);
  app.use("/api/admin/roles", adminRolesRouter);
  app.use("/api/admin/finance", adminFinanceRouter);
  app.use("/api/page-review", pageReviewRouter);
  app.use("/api/page-marks", pageMarksRouter);

  // Register Stripe payment routes
  app.use("/api/stripe", stripeRouter);

  // Register content & progress routes
  app.use("/api/modules", modulesRouter);
  app.use("/api/progress", progressRouter);
  app.use("/api/assessments", assessmentsRouter);
  app.use("/api/certificates", certificatesRouter);
  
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
      
      const systemPrompt = config?.systemPrompt || "You are a helpful AI assistant focused on Agentic AI technologies. Provide accurate, educational responses about Amazon Bedrock, AgentCore, Strands Agents framework, and related services.";
      
      const modelId = config?.model || CLAUDE_MODEL_ID;
      const maxTokens = config?.maxTokens || 2048;
      const temperature = config?.temperature ?? 0.7;
      
      // Convert messages to Bedrock format (exclude system messages, handle them separately)
      const bedrockMessages: Message[] = messages
        .filter(m => m.role !== "system")
        .map(m => ({
          role: m.role as "user" | "assistant",
          content: [{ text: m.content }] as ContentBlock[],
        }));
      
      console.log("Making Bedrock request with model:", modelId);
      
      const command = new ConverseCommand({
        modelId,
        messages: bedrockMessages,
        system: [{ text: systemPrompt }],
        inferenceConfig: inferenceFor(modelId, maxTokens, temperature),
      });
      
      const response = await bedrockClient.send(command);
      
      console.log("Bedrock response received");
      
      const assistantMessage = replyText(response);
      
      if (!assistantMessage) {
        console.warn("Empty response from Bedrock");
        return res.json({ 
          response: "The AI model returned an empty response. Please try again.",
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
      const { question, pageUrl, mode, depth, sourceMode, history } = req.body as {
        question: string;
        pageUrl?: string;
        mode?: "helper" | "expert";
        depth?: "quick" | "standard" | "deep";
        sourceMode?: "academy-only" | "academy-ai" | "academy-ai-web";
        history?: Array<{ role: "user" | "assistant"; content: string }>;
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
2. If the Academy context doesn't cover a topic, you MAY use your general AI/ML knowledge to help.
3. For code examples: You ARE allowed and encouraged to use your expert knowledge of AI/ML frameworks (OpenAI, LangChain, AWS Bedrock, Strands SDK, CrewAI, AutoGen, HuggingFace, etc.) to provide working Python code examples when requested.
4. Always cite Academy sources when referencing them using [Source: Page Title] format.
5. Be helpful, accurate, and educational.`;
      } else if (effectiveSourceMode === "academy-ai-web") {
        sourceInstructions = `RULES:
1. Use the provided context from the AI Academy as your PRIMARY reference.
2. You can supplement with your general AI/ML knowledge for topics not in the Academy.
3. For cutting-edge topics, new releases, or current events - recommend checking official documentation for the latest information.
4. For code examples: Provide working Python code examples using current best practices when requested.
5. Always cite Academy sources when referencing them using [Source: Page Title] format.
6. Note: Web search is simulated - recommend official docs for truly current information.`;
      }
      
      const systemPrompt = `You are the AI Academy Assistant, an expert in Generative AI and Agentic AI technologies. You run on Amazon Bedrock (model ${CLAUDE_MODEL_ID}) and help users learn about AI concepts. When asked which model you are, give that Bedrock model ID; do not claim to be any other model.

${modePrompt}

${depthPrompt}

${sourceInstructions}

Focus on: LLMs, agents, RAG, embeddings, fine-tuning, multi-agent systems, orchestration, prompt engineering, and AI frameworks.

CONTEXT FROM AI ACADEMY:
${context || (effectiveSourceMode === "academy-only" ? "No Academy content found for this query." : "No specific Academy content found, but you can still help with general Generative AI and Agentic AI topics.")}`;

      // Build messages including history
      const bedrockMessages: Message[] = [];

      if (history && Array.isArray(history)) {
        for (const msg of history.slice(-6)) {
          bedrockMessages.push({
            role: msg.role as "user" | "assistant",
            content: [{ text: msg.content }] as ContentBlock[],
          });
        }
      }

      bedrockMessages.push({ role: "user", content: [{ text: question }] as ContentBlock[] });

      const maxTokens = depth === "deep" ? 1500 : depth === "quick" ? 300 : 800;

      const command = new ConverseCommand({
        modelId: CLAUDE_MODEL_ID,
        messages: bedrockMessages,
        system: [{ text: systemPrompt }],
        inferenceConfig: inferenceFor(CLAUDE_MODEL_ID, maxTokens, 0.7),
      });

      const response = await bedrockClient.send(command);

      const answer = replyText(response) || "I couldn't generate a response. Please try again.";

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
