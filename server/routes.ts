import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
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
  { id: "gpt-5", name: "GPT-5 (Latest)", provider: "OpenAI" },
  { id: "gpt-5-mini", name: "GPT-5 Mini", provider: "OpenAI" },
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI" },
  { id: "gpt-4o-mini", name: "GPT-4o Mini", provider: "OpenAI" },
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
        content: config?.systemPrompt || "You are a helpful AI assistant focused on AWS Agentic AI technologies. Provide accurate, educational responses about Amazon Bedrock, AgentCore, Strands Agents framework, and related AWS services."
      };
      
      const allMessages = [systemMessage, ...messages];
      
      const modelId = config?.model || "gpt-5";
      
      const response = await openai.chat.completions.create({
        model: modelId,
        messages: allMessages.map(m => ({ role: m.role, content: m.content })),
        max_completion_tokens: config?.maxTokens || 2048,
        temperature: config?.temperature ?? 0.7,
      });
      
      const assistantMessage = response.choices[0]?.message?.content || "I apologize, but I couldn't generate a response.";
      
      res.json({ 
        response: assistantMessage,
        model: modelId,
        usage: response.usage
      });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ error: error.message || "Failed to generate response" });
    }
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
