/**
 * Seed script to populate the modules table with all 116 learning content pages.
 * Run: npx tsx scripts/seed-modules.ts
 */
import { db } from "../server/db";
import { modules } from "../shared/schema";
import { sql } from "drizzle-orm";
import 'dotenv/config';

interface ModuleSeed {
  slug: string;
  title: string;
  description: string;
  track: string;
  order: number;
  estimatedMinutes: number;
  isPremium: boolean;
  isPublished: boolean;
}

const moduleData: ModuleSeed[] = [
  // ============ AGENTIC AI TRACK (43 modules) ============
  { slug: "platform-vision", title: "Platform Vision", description: "Overview of the Agentic AI platform vision and strategic direction.", track: "agentic", order: 1, estimatedMinutes: 20, isPremium: false, isPublished: true },
  { slug: "platform-capabilities", title: "Capability Overview", description: "Comprehensive overview of AI platform capabilities and features.", track: "agentic", order: 2, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "platform-portfolio", title: "Portfolio", description: "Complete portfolio of AI services and solutions.", track: "agentic", order: 3, estimatedMinutes: 20, isPremium: false, isPublished: true },
  { slug: "platform-eli5", title: "ELI5 (Explain Like I'm 5)", description: "Simple explanations of complex agentic AI concepts.", track: "agentic", order: 4, estimatedMinutes: 15, isPremium: false, isPublished: true },
  { slug: "services-bedrock", title: "Amazon Bedrock", description: "Deep dive into Amazon Bedrock — the fully managed foundation model service.", track: "agentic", order: 5, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "services-agentcore", title: "AgentCore", description: "Amazon AgentCore for building, deploying, and managing AI agents at scale.", track: "agentic", order: 6, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "services-nova", title: "Amazon Nova", description: "Amazon Nova models — next-generation foundation models.", track: "agentic", order: 7, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "services-strands", title: "Strands Agents", description: "Building intelligent agents with the Strands Agents framework.", track: "agentic", order: 8, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "services-tools", title: "Agent Tools", description: "Tools and integrations available for AI agents.", track: "agentic", order: 9, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "services-buy-vs-make", title: "Buy vs Make", description: "Framework for deciding when to build vs buy AI solutions.", track: "agentic", order: 10, estimatedMinutes: 20, isPremium: false, isPublished: true },
  { slug: "services-catalog", title: "Services Catalog", description: "Complete catalog of AI services and their capabilities.", track: "agentic", order: 11, estimatedMinutes: 20, isPremium: false, isPublished: true },
  { slug: "services-bi-tools", title: "BI Tools", description: "Business intelligence tools integration with AI agents.", track: "agentic", order: 12, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "services-frameworks", title: "Frameworks Deep Dive", description: "In-depth comparison and analysis of agent frameworks.", track: "agentic", order: 13, estimatedMinutes: 35, isPremium: false, isPublished: true },
  { slug: "architecture-gateways", title: "Gateways", description: "Gateway patterns for routing and managing AI agent traffic.", track: "agentic", order: 14, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "architecture-multi-agent", title: "Multi-Agent Systems", description: "Designing and implementing multi-agent architectures.", track: "agentic", order: 15, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "architecture-foundation", title: "Foundation Architecture", description: "Core architectural patterns for AI agent systems.", track: "agentic", order: 16, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "architecture-single-agent", title: "Single Agent Patterns", description: "Design patterns for single-agent systems.", track: "agentic", order: 17, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "operations-observability", title: "Observability", description: "Monitoring, logging, and tracing for AI agent systems.", track: "agentic", order: 18, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "operations-hitl", title: "HITL Workflows", description: "Human-in-the-loop workflows for AI agent oversight.", track: "agentic", order: 19, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "operations-legal", title: "Legal & Compliance", description: "Legal considerations and compliance requirements for AI agents.", track: "agentic", order: 20, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "advanced-memory", title: "Memory", description: "Memory systems and state management for AI agents.", track: "agentic", order: 21, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "advanced-knowledge-graphs", title: "Knowledge Graphs", description: "Building and using knowledge graphs with AI agents.", track: "agentic", order: 22, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "advanced-rag", title: "RAG & Text-to-SQL", description: "Retrieval-augmented generation and text-to-SQL techniques.", track: "agentic", order: 23, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "advanced-customization", title: "Customization", description: "Customizing and fine-tuning AI agents for specific use cases.", track: "agentic", order: 24, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "advanced-specialized-agents", title: "Specialized Agents", description: "Building domain-specific specialized AI agents.", track: "agentic", order: 25, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "advanced-planning", title: "Planning & Reasoning", description: "Advanced planning and reasoning capabilities for AI agents.", track: "agentic", order: 26, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "advanced-trends", title: "Emerging Trends", description: "Latest trends and future directions in agentic AI.", track: "agentic", order: 27, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "advanced-protocols", title: "Communication Protocols", description: "Inter-agent communication protocols and standards.", track: "agentic", order: 28, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "implementation-use-cases", title: "Use Cases", description: "Real-world use cases and applications of AI agents.", track: "agentic", order: 29, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "implementation-getting-started", title: "Getting Started", description: "Step-by-step guide to building your first AI agent.", track: "agentic", order: 30, estimatedMinutes: 20, isPremium: false, isPublished: true },
  { slug: "implementation-best-practices", title: "Best Practices", description: "Best practices for designing and deploying AI agents.", track: "agentic", order: 31, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "implementation-evaluation", title: "Evaluation", description: "Methods and metrics for evaluating AI agent performance.", track: "agentic", order: 32, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "implementation-security", title: "Security & Safety", description: "Security best practices and safety measures for AI agents.", track: "agentic", order: 33, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "implementation-platforms", title: "Enterprise Platforms", description: "Enterprise AI platforms and deployment strategies.", track: "agentic", order: 34, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "development-playground", title: "Agent Playground", description: "Interactive playground for experimenting with AI agents.", track: "agentic", order: 35, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "development-builder", title: "Agent Builder", description: "Visual agent builder for creating custom AI agents.", track: "agentic", order: 36, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "development-kiro", title: "Kiro", description: "Kiro — AI-powered development environment.", track: "agentic", order: 37, estimatedMinutes: 25, isPremium: false, isPublished: true },

  // ============ GENAI TRACK (24 modules) ============
  { slug: "genai-home", title: "GenAI Home", description: "Introduction to the Generative AI learning track.", track: "genai", order: 1, estimatedMinutes: 15, isPremium: false, isPublished: true },
  { slug: "genai-content", title: "GenAI Content", description: "Content generation capabilities and techniques.", track: "genai", order: 2, estimatedMinutes: 20, isPremium: false, isPublished: true },
  { slug: "genai-fundamentals", title: "GenAI Fundamentals", description: "Core concepts and foundations of generative AI.", track: "genai", order: 3, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "genai-models", title: "GenAI Models", description: "Overview of foundation models and their architectures.", track: "genai", order: 4, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "genai-working-with-llms", title: "Working with LLMs", description: "Practical techniques for working with large language models.", track: "genai", order: 5, estimatedMinutes: 35, isPremium: false, isPublished: true },
  { slug: "genai-fine-tuning", title: "Fine-Tuning", description: "Fine-tuning techniques for customizing foundation models.", track: "genai", order: 6, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "genai-rag", title: "GenAI RAG", description: "Retrieval-augmented generation patterns and implementation.", track: "genai", order: 7, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "genai-chatbots", title: "Chatbots", description: "Building conversational AI chatbots with generative AI.", track: "genai", order: 8, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "genai-evaluation", title: "GenAI Evaluation", description: "Evaluating generative AI outputs — metrics and methods.", track: "genai", order: 9, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "genai-advanced", title: "GenAI Advanced", description: "Advanced topics in generative AI.", track: "genai", order: 10, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "genai-safety", title: "GenAI Safety", description: "Safety, alignment, and responsible AI practices.", track: "genai", order: 11, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "genai-production", title: "GenAI Production", description: "Deploying generative AI models to production.", track: "genai", order: 12, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "genai-implementation", title: "GenAI Implementation", description: "End-to-end implementation of generative AI solutions.", track: "genai", order: 13, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "genai-enterprise", title: "GenAI Enterprise", description: "Enterprise adoption strategies for generative AI.", track: "genai", order: 14, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "genai-nextgen", title: "GenAI Next Gen", description: "Next-generation generative AI technologies and trends.", track: "genai", order: 15, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "genai-economics", title: "GenAI Economics", description: "Economic analysis and ROI of generative AI.", track: "genai", order: 16, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "genai-emerging", title: "GenAI Emerging", description: "Emerging applications and frontiers of generative AI.", track: "genai", order: 17, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "genai-applications", title: "GenAI Applications", description: "Practical applications of generative AI across industries.", track: "genai", order: 18, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "genai-playground", title: "GenAI Playground", description: "Interactive playground for experimenting with generative AI.", track: "genai", order: 19, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "genai-executives", title: "GenAI for Executives", description: "Executive guide to generative AI strategy and adoption.", track: "genai", order: 20, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "genai-protocols", title: "Communication Protocols", description: "Communication protocols for generative AI systems.", track: "genai", order: 21, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "genai-rft", title: "Reinforcement Fine-Tuning", description: "RLHF and reinforcement learning-based fine-tuning techniques.", track: "genai", order: 22, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "genai-healthcare", title: "GenAI Healthcare", description: "Generative AI applications in healthcare and life sciences.", track: "genai", order: 23, estimatedMinutes: 30, isPremium: false, isPublished: true },

  // ============ EXECUTIVE TRACK (17 modules) ============
  { slug: "executive-home", title: "Executive Home", description: "Executive leadership track — AI strategy for business leaders.", track: "executive", order: 1, estimatedMinutes: 15, isPremium: false, isPublished: true },
  { slug: "executive-frameworks", title: "Executive Frameworks", description: "Strategic frameworks for AI adoption and governance.", track: "executive", order: 2, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "executive-book1", title: "Executive Book 1", description: "AI foundations for business leaders — Book 1.", track: "executive", order: 3, estimatedMinutes: 45, isPremium: false, isPublished: true },
  { slug: "executive-book1-cases", title: "Book 1 Case Studies", description: "Real-world case studies from Book 1.", track: "executive", order: 4, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "executive-book1-technical-literacy", title: "Technical Literacy", description: "Building technical literacy for executive decision-making.", track: "executive", order: 5, estimatedMinutes: 35, isPremium: false, isPublished: true },
  { slug: "executive-book2", title: "Executive Book 2", description: "Data strategy and AI product development — Book 2.", track: "executive", order: 6, estimatedMinutes: 45, isPremium: true, isPublished: true },
  { slug: "executive-book2-cases", title: "Book 2 Case Studies", description: "Real-world case studies from Book 2.", track: "executive", order: 7, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "executive-book2-data-strategy", title: "Data Strategy", description: "Enterprise data strategy for AI-driven organizations.", track: "executive", order: 8, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "executive-book2-ai-product", title: "AI Product", description: "Building and managing AI-powered products.", track: "executive", order: 9, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "executive-book3", title: "Executive Book 3", description: "AI governance and organizational transformation — Book 3.", track: "executive", order: 10, estimatedMinutes: 45, isPremium: true, isPublished: true },
  { slug: "executive-book3-cases", title: "Book 3 Case Studies", description: "Real-world case studies from Book 3.", track: "executive", order: 11, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "executive-book4", title: "Executive Book 4", description: "Network effects and AI ecosystem — Book 4.", track: "executive", order: 12, estimatedMinutes: 45, isPremium: true, isPublished: true },
  { slug: "executive-book4-cases", title: "Book 4 Case Studies", description: "Real-world case studies from Book 4.", track: "executive", order: 13, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "executive-book4-network", title: "Executive Network", description: "Building executive networks for AI leadership.", track: "executive", order: 14, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "executive-book5", title: "Executive Book 5", description: "Future of AI and agentic systems — Book 5.", track: "executive", order: 15, estimatedMinutes: 45, isPremium: true, isPublished: true },
  { slug: "executive-book5-cases", title: "Book 5 Case Studies", description: "Real-world case studies from Book 5.", track: "executive", order: 16, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "executive-book5-agentic-ai", title: "Agentic AI (Executive)", description: "Executive perspective on agentic AI systems.", track: "executive", order: 17, estimatedMinutes: 35, isPremium: true, isPublished: true },

  // ============ ML TRACK (32 modules) ============
  { slug: "ml-home", title: "ML Home", description: "Machine Learning track — from fundamentals to production.", track: "ml", order: 1, estimatedMinutes: 15, isPremium: false, isPublished: true },
  { slug: "ml-intro", title: "ML Introduction", description: "Introduction to machine learning concepts and terminology.", track: "ml", order: 2, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "ml-data-prep", title: "Data Preparation", description: "Data cleaning, transformation, and feature engineering.", track: "ml", order: 3, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-evaluation", title: "ML Evaluation", description: "Model evaluation metrics and validation techniques.", track: "ml", order: 4, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-imbalanced", title: "Imbalanced Data", description: "Handling imbalanced datasets in machine learning.", track: "ml", order: 5, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "ml-linear-regression", title: "Linear Regression", description: "Linear regression — theory, implementation, and applications.", track: "ml", order: 6, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-regularized-regression", title: "Regularized Regression", description: "Ridge, Lasso, and Elastic Net regularization techniques.", track: "ml", order: 7, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-advanced-regression", title: "Advanced Regression", description: "Advanced regression methods and non-linear models.", track: "ml", order: 8, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-logistic-regression", title: "Logistic Regression", description: "Logistic regression for classification problems.", track: "ml", order: 9, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-svm", title: "Support Vector Machines", description: "SVM theory, kernel methods, and implementation.", track: "ml", order: 10, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-tree-classifiers", title: "Tree Classifiers", description: "Decision trees and tree-based classification methods.", track: "ml", order: 11, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-ensemble-methods", title: "Ensemble Methods", description: "Random forests, boosting, and ensemble learning.", track: "ml", order: 12, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-probabilistic-classifiers", title: "Probabilistic Classifiers", description: "Naive Bayes and other probabilistic classification methods.", track: "ml", order: 13, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-instance-based", title: "Instance-Based Learning", description: "KNN and instance-based learning algorithms.", track: "ml", order: 14, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "ml-clustering", title: "Clustering", description: "K-means, DBSCAN, hierarchical clustering algorithms.", track: "ml", order: 15, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-dimensionality", title: "Dimensionality Reduction", description: "PCA, t-SNE, and dimensionality reduction techniques.", track: "ml", order: 16, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-anomaly", title: "Anomaly Detection", description: "Techniques for detecting anomalies and outliers.", track: "ml", order: 17, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-association", title: "Association Rules", description: "Association rule mining and market basket analysis.", track: "ml", order: 18, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "ml-neural-networks", title: "Neural Networks", description: "Fundamentals of artificial neural networks.", track: "ml", order: 19, estimatedMinutes: 40, isPremium: true, isPublished: true },
  { slug: "ml-conv-nets", title: "Convolutional Networks", description: "CNNs for image recognition and computer vision.", track: "ml", order: 20, estimatedMinutes: 40, isPremium: true, isPublished: true },
  { slug: "ml-recurrent-nets", title: "Recurrent Networks", description: "RNNs, LSTMs, and sequence modeling.", track: "ml", order: 21, estimatedMinutes: 40, isPremium: true, isPublished: true },
  { slug: "ml-reinforcement-learning", title: "Reinforcement Learning", description: "Introduction to reinforcement learning concepts.", track: "ml", order: 22, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-value-based", title: "Value-Based Methods", description: "Q-learning and value-based reinforcement learning.", track: "ml", order: 23, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-policy-based", title: "Policy-Based Methods", description: "Policy gradient and policy-based reinforcement learning.", track: "ml", order: 24, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-rl-applications", title: "RL Applications", description: "Real-world applications of reinforcement learning.", track: "ml", order: 25, estimatedMinutes: 30, isPremium: true, isPublished: true },
  { slug: "ml-time-series", title: "Time Series", description: "Time series analysis and forecasting with ML.", track: "ml", order: 26, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-recommenders", title: "Recommender Systems", description: "Collaborative filtering and recommendation algorithms.", track: "ml", order: 27, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-nlp", title: "Natural Language Processing", description: "NLP fundamentals and text processing with ML.", track: "ml", order: 28, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-hyperparameter", title: "Hyperparameter Tuning", description: "Systematic hyperparameter optimization strategies.", track: "ml", order: 29, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-deployment", title: "ML Deployment", description: "Deploying ML models to production environments.", track: "ml", order: 30, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-mlops", title: "MLOps", description: "ML operations — CI/CD, monitoring, and model lifecycle.", track: "ml", order: 31, estimatedMinutes: 35, isPremium: true, isPublished: true },
  { slug: "ml-ethics", title: "ML Ethics", description: "Ethical considerations and fairness in machine learning.", track: "ml", order: 32, estimatedMinutes: 25, isPremium: false, isPublished: true },
  { slug: "ml-explainability", title: "Explainability", description: "Interpretable ML and explainable AI techniques.", track: "ml", order: 33, estimatedMinutes: 30, isPremium: false, isPublished: true },
  { slug: "ml-monitoring", title: "ML Monitoring", description: "Model monitoring, drift detection, and retraining.", track: "ml", order: 34, estimatedMinutes: 30, isPremium: false, isPublished: true },
];

async function seedModules() {
  console.log("🌱 Seeding modules...");

  try {
    // Clear existing modules
    await db.delete(modules);
    console.log("  ✅ Cleared existing modules");

    // Insert all modules in batches of 20
    const batchSize = 20;
    let inserted = 0;

    for (let i = 0; i < moduleData.length; i += batchSize) {
      const batch = moduleData.slice(i, i + batchSize);
      await db.insert(modules).values(batch);
      inserted += batch.length;
      console.log(`  ✅ Inserted batch ${Math.ceil((i + 1) / batchSize)} (${inserted}/${moduleData.length} modules)`);
    }

    // Verify
    const result = await db.select({ count: sql<number>`count(*)` }).from(modules);
    console.log(`\n✅ Module seeding complete! Total modules in DB: ${result[0].count}`);

    // Summary by track
    const tracks = ["agentic", "genai", "executive", "ml"];
    for (const track of tracks) {
      const trackCount = moduleData.filter(m => m.track === track).length;
      const premiumCount = moduleData.filter(m => m.track === track && m.isPremium).length;
      console.log(`  📚 ${track}: ${trackCount} modules (${premiumCount} premium)`);
    }

  } catch (error) {
    console.error("❌ Failed to seed modules:", error);
    throw error;
  }

  process.exit(0);
}

seedModules();
