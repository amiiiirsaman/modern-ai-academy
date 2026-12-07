import { NewBadge } from "@/components/NewBadge";
import { useEffect, useState } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Crown, Users, Brain, Target, Building2, Heart, 
  Bot, BarChart3, AlertTriangle, Globe, Handshake, 
  MessageSquare, Shield, Scale, Lightbulb, CheckCircle2, 
  Sparkles, BookOpen, Quote, ListOrdered, ArrowRight,
  ChevronRight, ArrowDown, DollarSign, FileText, Cpu
} from "lucide-react";
import { Link } from "wouter";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

/** Sections rewritten in the December 2026 refresh. */
const UPDATED_SECTIONS = new Set(["1.1", "7.5.1", "7.5.2", "7.5.3", "7.5.4", "14.1", "14.2"]);
/** Sections added in the December 2026 refresh (payer chapters, governance standards). */
const NEW_SECTIONS = new Set(["4.1", "4.2", "4.3", "6.1", "6.2", "6.3", "13.4"]);

/** Reads #chapter-N from the URL so links from the Executive home open the right chapter. */
function chapterFromHash(): number | null {
  if (typeof window === "undefined") return null;
  const m = window.location.hash.match(/^#chapter-([\d.]+)$/);
  return m ? Number(m[1]) : null;
}

const chapters = [
  {
    num: 1,
    title: "Executive Presence & Leadership Fundamentals",
    icon: Crown,
    description: "Executive presence is the foundation of leadership effectiveness. It encompasses the ability to project confidence, inspire trust, and command respect in any situation.",
    sections: [
      {
        id: "1.1",
        title: "The Three Pillars of Executive Presence",
        content: "Sylvia Ann Hewlett's Executive Presence (2014), based on Center for Talent Innovation research, names three components: gravitas, communication, and appearance.",
        points: [
          { title: "Gravitas", desc: "The substance of your leadership: confidence, decisiveness, and emotional intelligence. Leaders with gravitas remain calm under pressure." },
          { title: "Communication", desc: "Ability to articulate ideas clearly, listen actively, and adapt your message to different audiences." },
          { title: "Appearance", desc: "Professional presentation that reinforces your message. Encompasses dress, grooming, body language, and demeanor." }
        ]
      },
      {
        id: "1.2",
        title: "Emotional Intelligence for Executives",
        content: "Emotional intelligence (EQ) is the ability to recognize, understand, and manage your own emotions while also recognizing and influencing the emotions of others.",
        points: [
          { title: "Self-Awareness", desc: "Understanding your emotional triggers, strengths, limitations, and impact on others." },
          { title: "Self-Management", desc: "Controlling your emotional reactions and adapting your behavior to different situations." },
          { title: "Social Awareness", desc: "Understanding others' emotions, perspectives, and needs." },
          { title: "Relationship Management", desc: "Using emotional understanding to build productive relationships and influence outcomes." }
        ]
      },
      {
        id: "1.3",
        title: "Managing Up, Down, and Across",
        content: "Effective executives manage relationships in all directions: with superiors, direct reports, and peers.",
        points: [
          { title: "Managing Up", desc: "Understanding their priorities, communicating proactively, bringing solutions not problems." },
          { title: "Managing Down", desc: "Setting clear expectations, providing feedback and coaching, removing obstacles for your team." },
          { title: "Managing Across", desc: "Understanding peer objectives, finding win-win solutions, influencing without authority." }
        ]
      },
      {
        id: "1.4",
        title: "Building Trust and Credibility",
        content: "Trust is the foundation of leadership effectiveness. Without trust, even the most brilliant strategies fail to gain traction.",
        points: [
          { title: "Consistency", desc: "Aligning words and actions over time. Following through on commitments." },
          { title: "Competence", desc: "Knowledge, skills, and judgment for your role. Sound decision-making and delivering results." },
          { title: "Character", desc: "Integrity, values, and ethical standards. Honesty and courage to do right." }
        ]
      }
    ]
  },
  {
    num: 2,
    title: "Strategic Business Acumen & Quantifiable Impact",
    icon: Target,
    description: "Technical expertise in AI is necessary but insufficient for executive leadership. Successful AI executives must understand business fundamentals and quantify the impact of AI investments.",
    sections: [
      {
        id: "2.1",
        title: "Understanding Financial Statements",
        content: "Every executive must understand how businesses create and capture value through financial literacy. Think in levels of profit, not always strict 'greater than' numbers.",
        points: [
          { title: "Income Statement", desc: "Shows revenue, expenses, and profitability over a period. Key metrics flow: Revenue → Gross Profit → Operating Income → Net Income." },
          { title: "Balance Sheet", desc: "Snapshot of assets, liabilities, and equity at a point in time. Understanding capital structure." },
          { title: "Cash Flow Statement", desc: "How cash moves through the business. Operating, investing, and financing activities." }
        ],
        profitLevels: [
          { level: "Revenue", formula: "Total sales or income from business operations", arrow: true },
          { level: "Gross Profit", formula: "Revenue − COGS (direct costs like materials, labor)", arrow: true },
          { level: "Operating Income", formula: "Gross Profit − Operating Expenses (salaries, rent, marketing)", arrow: true },
          { level: "Net Income", formula: "Operating Income − Interest, Taxes, and Non-Operating Items", arrow: false }
        ]
      },
      {
        id: "2.2",
        title: "AI Value Creation Framework",
        content: "AI investments must be tied to measurable business outcomes. Understanding how AI creates value is essential.",
        points: [
          { title: "Revenue Enhancement", desc: "New products, improved pricing, increased conversion, customer lifetime value." },
          { title: "Cost Reduction", desc: "Automation, efficiency gains, reduced errors, optimized resource allocation." },
          { title: "Risk Mitigation", desc: "Fraud detection, predictive maintenance, compliance automation, quality assurance." },
          { title: "Strategic Advantage", desc: "Market differentiation, speed to market, competitive moats, network effects." }
        ]
      },
      {
        id: "2.3",
        title: "ROI Calculation for AI Projects",
        content: "Quantifying AI ROI requires understanding costs, benefits, and realistic timelines.",
        points: [
          { title: "Direct Costs", desc: "Infrastructure, talent, data, tools, and ongoing operational expenses." },
          { title: "Indirect Costs", desc: "Opportunity cost, change management, integration effort, risk of failure." },
          { title: "Measurable Benefits", desc: "Revenue impact, cost savings, productivity gains, error reduction." },
          { title: "Intangible Benefits", desc: "Employee satisfaction, customer experience, brand perception, strategic positioning." }
        ]
      }
    ]
  },
  {
    num: 3,
    title: "Strategic Thinking & Vision Development",
    icon: Brain,
    description: "Strategic thinking enables executives to see beyond day-to-day operations and shape the future direction of AI initiatives within their organizations.",
    sections: [
      {
        id: "3.1",
        title: "Systems Thinking for AI Leaders",
        content: "Understanding how AI systems interact with broader organizational and market systems.",
        points: [
          { title: "Interconnections", desc: "How AI impacts different parts of the organization: processes, people, culture, technology." },
          { title: "Feedback Loops", desc: "Understanding reinforcing and balancing loops in AI adoption and impact." },
          { title: "Emergent Properties", desc: "Anticipating unexpected outcomes from complex AI system interactions." }
        ]
      },
      {
        id: "3.2",
        title: "Developing AI Vision",
        content: "Creating a compelling vision that aligns AI capabilities with organizational strategy.",
        points: [
          { title: "Current State Assessment", desc: "Honest evaluation of AI maturity, capabilities, and gaps." },
          { title: "Future State Definition", desc: "What does AI-enabled success look like in 3-5 years?" },
          { title: "Gap Analysis", desc: "What capabilities, talent, and investments are needed to bridge the gap?" },
          { title: "Roadmap Creation", desc: "Prioritized sequence of initiatives with clear milestones." }
        ]
      },
      {
        id: "3.3",
        title: "Scenario Planning",
        content: "Preparing for multiple possible futures rather than betting on a single prediction.",
        points: [
          { title: "Technology Scenarios", desc: "How might AI capabilities evolve? What disruptions are possible?" },
          { title: "Market Scenarios", desc: "How might competitive dynamics shift? New entrants? Industry convergence?" },
          { title: "Regulatory Scenarios", desc: "What new regulations might emerge? How might they constrain or enable AI use?" }
        ]
      }
    ]
  },
  {
    num: 4,
    title: "Health Plans I: Claims, Payment Integrity & Provider Networks",
    icon: Building2,
    description: "Where AI earns its place in a health plan's core operations. The pattern is the same throughout: models read and flag, code computes, a person decides anything that changes a payment or a member's care.",
    sections: [
      {
        id: "4.1",
        title: "Claims Adjudication and Payment Integrity",
        content: "Claims arrive as X12 837 transactions and are paid by rules in the claims system. AI works around the rules engine, not in place of it.",
        points: [
          { title: "Pre-pay review", desc: "Models score claims for likely overpayment, coding errors or missing documentation before payment. Flagged claims go to a reviewer; the claims system still applies the rules." },
          { title: "Post-pay recovery", desc: "Models read medical records and itemized bills against policy and contract terms, and draft findings with citations for an auditor to confirm." },
          { title: "Fraud, waste and abuse", desc: "Anomaly detection and graph analysis find unusual billing patterns and linked providers. Output is a lead for an investigator, never an automatic denial." },
          { title: "What to measure", desc: "Precision of flags (reviewer time is the cost), dollars confirmed per reviewer hour, and provider abrasion from false positives." }
        ]
      },
      {
        id: "4.2",
        title: "Provider Contracts and Network Data",
        content: "Contract rates and provider directory data are mostly locked in documents and inconsistent files.",
        points: [
          { title: "Contract extraction", desc: "Read reimbursement terms from provider contracts into structured, cited rates that configuration analysts approve before loading. This is the running example on the Architecture page." },
          { title: "Network and directory accuracy", desc: "Reconcile roster files, credentialing data and directory entries; flag mismatches for outreach." },
          { title: "Network analytics", desc: "Graph and rate benchmarking to support adequacy, contracting strategy and steerage." }
        ]
      },
      {
        id: "4.3",
        title: "Member Services and Operations",
        content: "High-volume service work where GenAI drafts and a person sends.",
        points: [
          { title: "Contact center assist", desc: "Summarize the member's history, retrieve the right benefit language with citations, draft the after-call note." },
          { title: "Correspondence and appeals", desc: "Draft letters and appeal summaries from the case file; a reviewer approves. Required notice language stays templated." },
          { title: "Where it goes wrong first", desc: "Answers from outdated benefit documents. Retrieval must be filtered by plan, product and plan year." }
        ]
      }
    ]
  },
  {
    num: 5,
    title: "AI in Healthcare Delivery & Life Sciences",
    icon: Heart,
    description: "Healthcare AI promises to improve patient outcomes, reduce costs, and accelerate drug discovery while navigating unique regulatory and ethical challenges.",
    sections: [
      {
        id: "5.1",
        title: "Clinical Applications",
        content: "AI is being applied across the clinical care continuum from diagnosis to treatment.",
        points: [
          { title: "Diagnostic AI", desc: "Medical imaging analysis, pathology, radiology, dermatology using computer vision." },
          { title: "Clinical Decision Support", desc: "Evidence-based recommendations, drug interaction alerts, treatment optimization." },
          { title: "Predictive Analytics", desc: "Patient deterioration prediction, readmission risk, disease progression modeling." }
        ]
      },
      {
        id: "5.2",
        title: "Drug Discovery and Development",
        content: "AI is accelerating the pharmaceutical development pipeline.",
        points: [
          { title: "Target Discovery", desc: "Identifying drug targets using genomics, proteomics, and network analysis." },
          { title: "Molecule Design", desc: "Generative AI for designing novel drug candidates with desired properties." },
          { title: "Clinical Trials", desc: "Patient recruitment, trial design optimization, real-world evidence analysis." }
        ]
      },
      {
        id: "5.3",
        title: "Healthcare Operations",
        content: "AI improves operational efficiency across healthcare organizations.",
        points: [
          { title: "Capacity Management", desc: "Predicting patient flow, optimizing bed allocation, scheduling optimization." },
          { title: "Revenue Cycle", desc: "Coding accuracy, claims denial prediction, prior authorization automation." },
          { title: "Population Health", desc: "Risk stratification, care management, preventive intervention targeting." }
        ]
      }
    ]
  },
  {
    num: 6,
    title: "Health Plans II: Medical Policy, Prior Authorization & Compliance",
    icon: Shield,
    description: "Utilization management is where payer AI meets the most regulation. Know the dates and the one line every rule draws: AI may assist, a qualified person decides.",
    sections: [
      {
        id: "6.1",
        title: "Medical Policy and Prior Authorization",
        content: "Prior authorization is moving to electronic, API-based exchange on a fixed federal date.",
        points: [
          { title: "CMS-0057-F", desc: "MA, Medicaid, CHIP and QHP payers must run FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs by 2027-01-01. It sets every payer client's integration roadmap for 2026 and 2027." },
          { title: "Where AI helps", desc: "Match the request and clinical documentation to the medical policy criteria, draft the summary with citations, route clear approvals fast and send everything else to a clinician." },
          { title: "Medical policy upkeep", desc: "Compare policies against new evidence and coding changes, and draft redlines for the policy committee." }
        ]
      },
      {
        id: "6.2",
        title: "AI in Utilization Management: the Rules",
        content: "The rules a payer's compliance lead will raise first.",
        points: [
          { title: "CMS, Medicare Advantage", desc: "42 CFR 422.101(c) (CMS-4201-F) and the CMS FAQ of February 2024: an algorithm may assist, but a medical necessity decision rests on the individual's circumstances, not on the algorithm alone." },
          { title: "State UM laws", desc: "California SB 1120 (effective 2025-01-01): a licensed physician or qualified health professional makes medical necessity decisions when AI is used. Texas and Arizona have similar laws; check each client's states." },
          { title: "NAIC Model Bulletin", desc: "Adopted 2023-12-04 and by many states: a written AI program, governance and risk controls, and oversight of third-party AI vendors, which includes us." },
          { title: "Watch list", desc: "CMS WISeR model (AI-assisted prior authorization in Original Medicare, 2026 to 2031). A CMS rule specific to AI in MA prior authorization is not confirmed; do not cite one." }
        ]
      },
      {
        id: "6.3",
        title: "Evidence a Payer Will Ask For",
        content: "What lets a payer's compliance team, and a state regulator, say yes.",
        points: [
          { title: "AI inventory and risk tier", desc: "Every model and use case, with a higher tier for anything that touches a member or provider decision." },
          { title: "Decision audit trail", desc: "For each case: the inputs, the model and prompt version, the citations, and the named clinician who decided." },
          { title: "HIPAA and BAA scope", desc: "PHI only on services covered by the BAA; prompts, logs and vector indexes are in the HIPAA risk analysis." },
          { title: "Bias and accuracy evidence", desc: "Golden-set accuracy and outcome checks across member groups, rerun on every model change." }
        ]
      }
    ]
  },
  {
    num: 7,
    title: "Human-AI Collaboration & Workforce Transformation",
    icon: Users,
    description: "The most successful AI implementations augment human capabilities rather than replace them. Understanding human-AI collaboration is essential for AI executives.",
    sections: [
      {
        id: "7.1",
        title: "Augmentation vs. Automation",
        content: "Distinguishing between AI that replaces human work and AI that enhances human capabilities.",
        points: [
          { title: "Task Analysis", desc: "Breaking down jobs into tasks. Which are automatable? Which require human judgment?" },
          { title: "Augmentation Design", desc: "Designing AI systems that amplify human strengths and compensate for limitations." },
          { title: "Human-in-the-Loop", desc: "Keeping humans in control of critical decisions while leveraging AI assistance." }
        ]
      },
      {
        id: "7.2",
        title: "Workforce Reskilling",
        content: "Preparing the workforce for AI-augmented roles and new career paths.",
        points: [
          { title: "Skills Assessment", desc: "Understanding current workforce capabilities and future skill requirements." },
          { title: "Learning Programs", desc: "Developing AI literacy, technical skills, and human skills that complement AI." },
          { title: "Career Pathways", desc: "Creating new roles and career progressions in an AI-augmented organization." }
        ]
      },
      {
        id: "7.3",
        title: "Change Management for AI",
        content: "Leading organizational change as AI transforms work processes and culture.",
        points: [
          { title: "Communication Strategy", desc: "Transparent communication about AI's role, impact, and organizational commitment." },
          { title: "Fear and Resistance", desc: "Addressing concerns about job displacement, skill obsolescence, and loss of control." },
          { title: "Quick Wins", desc: "Demonstrating early value to build momentum and reduce resistance." }
        ]
      }
    ]
  },
  {
    num: 7.5,
    title: "Technical Literacy for AI Executives",
    icon: Cpu,
    description: "You don't need to code, but you do need to speak the language. This chapter gives you the technical fluency to have credible conversations with engineers, evaluate vendor claims, and make informed technology decisions.",
    sections: [
      {
        id: "7.5.1",
        title: "The AI Stack Demystified",
        content: "Understanding the technology layers that power modern AI systems: from hardware to applications.",
        points: [
          { title: "Hardware Layer", desc: "Current accelerators: NVIDIA Blackwell and Vera Rubin GPUs (AWS EC2 P7-VeraRubin and P7-Rubin instances launching December 2026), AWS Trainium3 (Trn3 UltraServers GA December 2025), and Google TPUs (Ironwood, seventh generation, GA; eighth-generation availability to confirm). A consulting firm rents this capacity through managed services; the practical constraints are model quota, region availability and price per token, not chips." },
          { title: "Cloud Platforms", desc: "AWS (Bedrock, Bedrock AgentCore, SageMaker AI), Azure (Microsoft Foundry, Foundry Agent Service), Google Cloud (Gemini Enterprise Agent Platform). Go where the client's data, identity provider and security approvals already are, and keep pipeline logic in portable containers so a second cloud is possible without a rebuild." },
          { title: "Frameworks & Libraries", desc: "PyTorch is the default for training and fine-tuning. Most enterprise GenAI work calls models through an API and builds on an agent SDK (Claude Agent SDK, OpenAI Agents SDK, Google ADK, AWS Strands, LangGraph). Hugging Face hosts open-weight models and datasets. Choose by team skills and the client's cloud, not by hype." },
          { title: "Model Types", desc: "LLMs (GPT-6.2, Claude, Gemini 4, open-weight models such as Muse Spark Open) for text. Image models (GPT-Image-2.6, Nano Banana 2.1, Midjourney, Stable Diffusion) for images. Real-time voice models (GPT-Realtime-2.1, Gemini 4 Live) for speech. Each has different cost/quality/speed tradeoffs. A workhorse model such as Claude Sonnet 5.5 or GPT-6.2 Sol lists at about $2 input / $10 output per 1M tokens. Open-weight models: free to download but require infrastructure." }
        ]
      },
      {
        id: "7.5.2",
        title: "How LLMs Actually Work: The 5-Minute MBA",
        content: "A non-technical explanation of the core concepts powering modern AI language models.",
        points: [
          { title: "Tokens: The Words", desc: "LLMs don't read words: they read 'tokens' (word pieces). 'Understanding' = 'Under' + 'stand' + 'ing' = 3 tokens. Current flagships (Claude Opus 5.5, GPT-6.2, Gemini 4) handle about 1M tokens per request. You pay per token: a workhorse model lists at about $2 per 1M input tokens and $10 per 1M output tokens. Average email = 200 tokens." },
          { title: "Embeddings: The Meanings", desc: "Each token becomes a list of hundreds to thousands of numbers (the dimension depends on the model) representing its meaning. Similar concepts have similar numbers. 'King' - 'Man' + 'Woman' ≈ 'Queen' mathematically. This is how AI understands relationships without being explicitly taught." },
          { title: "Attention: The Focus", desc: "The 'Transformer' architecture uses 'attention' to determine which words relate to which. When processing 'The bank by the river,' attention helps distinguish financial bank from riverbank. Attention cost grows with context length, which is why very long prompts cost more and run slower; prompt caching reduces the cost of repeated context." },
          { title: "Training: The Learning", desc: "Models learn by predicting the next token across trillions of tokens of text, then are tuned with human and AI feedback to follow instructions. Only a few labs train frontier models. Your costs are inference (price per token times volume) and the engineering around it: retrieval, evaluation, review and monitoring." }
        ]
      },
      {
        id: "7.5.3",
        title: "Key Terminology & Buzzword Buster",
        content: "A practical glossary of AI terms every executive needs to know, and the hype to ignore.",
        points: [
          { title: "Fine-Tuning vs. RAG", desc: "Fine-tuning further trains a model on your examples; it suits a stable format or behavior that prompting cannot reach, and needs labeled data. RAG (retrieval-augmented generation) keeps the model as is and retrieves your documents at query time, so answers stay current and can cite sources. In document work RAG is almost always the first choice; fine-tune rarely." },
          { title: "Hallucination", desc: "Plausible but false output. The rate depends on the model, the task and whether the answer is grounded in retrieved sources, so measure it on your own golden set rather than quoting a general figure. Controls: retrieval with citations, validation in code, a confidence threshold that routes doubt to a person." },
          { title: "Scaling and Reasoning Models", desc: "Capability still improves with more training compute and with more compute at answer time (reasoning or effort settings), but each generation's gain is smaller and costs vary widely. For a buyer the question is the cheapest model that passes your evaluation set, chosen per step." },
          { title: "Workflows vs. Agents", desc: "Agents are in production in December 2026 on managed runtimes (Amazon Bedrock AgentCore, Microsoft Foundry Agent Service, Gemini Enterprise Agent Platform), with MCP for tools (governed by the Agentic AI Foundation) and A2A 1.0 for agent-to-agent calls. The design decision is a fixed workflow when steps are known and must be auditable, an agent when the path depends on the question, and human approval at every step that writes. See Architecture, step 6." }
        ]
      },
      {
        id: "7.5.4",
        title: "Reading a Technical Paper (for Non-Techies)",
        content: "How to extract value from AI research without getting lost in the mathematics.",
        points: [
          { title: "The Abstract & Introduction", desc: "Read the first 2 paragraphs: What problem do they solve? What's the claimed improvement? Look for specific numbers: '23% better than the previous model on a named benchmark' means something. 'State-of-the-art performance' without numbers means nothing." },
          { title: "The Diagrams & Tables", desc: "Skip to figures. The architecture diagram shows how it works. The benchmark tables show if it works. Find your use case in the benchmarks. If they only test on academic datasets, real-world performance is unknown." },
          { title: "Limitations Section", desc: "Always read this. Honest researchers disclose: What doesn't work? What wasn't tested? What resources are required? If there's no limitations section, be skeptical. Every system has limitations." },
          { title: "The Business Translation", desc: "For each paper, answer: (1) Does this solve a problem we have? (2) Is it ready for production or just research? (3) What would it cost to implement? (4) Who else is using it? If answers are unclear, the paper isn't relevant yet." }
        ]
      }
    ]
  },
  {
    num: 8,
    title: "AI Maturity Assessment & Roadmap Development",
    icon: BarChart3,
    description: "Understanding your organization's current AI maturity is essential for developing realistic and effective AI strategies.",
    sections: [
      {
        id: "8.1",
        title: "AI Maturity Frameworks",
        content: "Assessing organizational readiness across multiple dimensions.",
        points: [
          { title: "Data Maturity", desc: "Data quality, accessibility, governance, and infrastructure readiness." },
          { title: "Technical Maturity", desc: "AI/ML capabilities, tooling, infrastructure, and talent." },
          { title: "Organizational Maturity", desc: "Culture, processes, leadership support, and cross-functional collaboration." },
          { title: "Strategic Maturity", desc: "AI vision clarity, business alignment, and investment commitment." }
        ]
      },
      {
        id: "8.2",
        title: "Building the AI Roadmap",
        content: "Translating maturity assessment into actionable plans.",
        points: [
          { title: "Prioritization", desc: "Balancing quick wins with transformational initiatives. Value vs. feasibility analysis." },
          { title: "Sequencing", desc: "Building capabilities progressively. Dependencies and prerequisites." },
          { title: "Resource Planning", desc: "Talent, technology, and budget requirements across the roadmap timeline." }
        ]
      },
      {
        id: "8.3",
        title: "Success Metrics and Governance",
        content: "Measuring progress and maintaining accountability.",
        points: [
          { title: "Leading Indicators", desc: "Early signals of progress: talent acquisition, data quality improvements, pilot results." },
          { title: "Lagging Indicators", desc: "Business outcomes: revenue impact, cost reduction, customer satisfaction." },
          { title: "Governance Structure", desc: "Review cadence, decision rights, escalation paths, and course correction." }
        ]
      }
    ]
  },
  {
    num: 9,
    title: "Crisis Preparedness & AI Risk Management",
    icon: AlertTriangle,
    description: "AI systems can fail in unexpected ways. Executives must be prepared to manage AI-related crises and mitigate risks proactively.",
    sections: [
      {
        id: "9.1",
        title: "AI Risk Categories",
        content: "Understanding the spectrum of risks associated with AI systems.",
        points: [
          { title: "Technical Risks", desc: "Model failures, data quality issues, security vulnerabilities, performance degradation." },
          { title: "Ethical Risks", desc: "Bias, fairness concerns, privacy violations, lack of transparency." },
          { title: "Operational Risks", desc: "Integration failures, dependency risks, scaling challenges, maintenance debt." },
          { title: "Strategic Risks", desc: "Competitive disruption, technology obsolescence, regulatory changes." }
        ]
      },
      {
        id: "9.2",
        title: "Crisis Response Planning",
        content: "Preparing for AI-related incidents before they occur.",
        points: [
          { title: "Incident Classification", desc: "Severity levels, escalation criteria, and response protocols." },
          { title: "Response Teams", desc: "Cross-functional teams with clear roles: technical, legal, communications, executive." },
          { title: "Communication Plans", desc: "Stakeholder-specific messaging for customers, regulators, media, and employees." }
        ]
      },
      {
        id: "9.3",
        title: "Building Resilience",
        content: "Creating systems and organizations that can withstand and recover from AI failures.",
        points: [
          { title: "Redundancy", desc: "Fallback systems, human override capabilities, graceful degradation." },
          { title: "Monitoring", desc: "Real-time performance monitoring, anomaly detection, early warning systems." },
          { title: "Learning Culture", desc: "Post-incident reviews, blameless retrospectives, continuous improvement." }
        ]
      }
    ]
  },
  {
    num: 10,
    title: "Building and Leading High-Performance AI Teams",
    icon: Users,
    description: "The success of AI initiatives depends heavily on the quality and cohesion of the teams that build and deploy them.",
    sections: [
      {
        id: "10.1",
        title: "AI Team Composition",
        content: "Building teams with the right mix of skills and perspectives.",
        points: [
          { title: "Core Technical Roles", desc: "Data scientists, ML engineers, data engineers, MLOps specialists." },
          { title: "Supporting Roles", desc: "Product managers, UX designers, domain experts, ethics specialists." },
          { title: "Team Structures", desc: "Centralized vs. embedded models. Hub-and-spoke. Federated approaches." }
        ]
      },
      {
        id: "10.2",
        title: "Talent Acquisition and Retention",
        content: "Competing for scarce AI talent requires compelling value propositions.",
        points: [
          { title: "Employer Branding", desc: "Technical reputation, interesting problems, impact visibility, culture." },
          { title: "Compensation Strategy", desc: "Market competitive pay, equity, learning budgets, flexibility." },
          { title: "Career Development", desc: "Technical and management tracks, growth opportunities, mentorship programs." }
        ]
      },
      {
        id: "10.3",
        title: "Team Culture and Performance",
        content: "Creating environments where AI teams thrive.",
        points: [
          { title: "Psychological Safety", desc: "Freedom to experiment, fail, and learn. Encouraging intellectual risk-taking." },
          { title: "Collaboration", desc: "Cross-functional partnerships, knowledge sharing, breaking down silos." },
          { title: "Purpose and Impact", desc: "Connecting AI work to business outcomes and societal benefit." }
        ]
      }
    ]
  },
  {
    num: 11,
    title: "Stakeholder Management & Executive Communication",
    icon: MessageSquare,
    description: "AI executives must communicate effectively with diverse stakeholders, from boards to frontline employees, translating technical concepts into business language.",
    sections: [
      {
        id: "11.1",
        title: "Board and C-Suite Communication",
        content: "Presenting AI strategy and progress to senior leadership.",
        points: [
          { title: "Strategic Narrative", desc: "Connecting AI initiatives to business strategy, competitive positioning, and value creation." },
          { title: "Risk Communication", desc: "Balanced presentation of AI risks and mitigation strategies without fear-mongering." },
          { title: "Investment Cases", desc: "Clear articulation of costs, expected returns, and success metrics." }
        ]
      },
      {
        id: "11.2",
        title: "Cross-Functional Partnerships",
        content: "Building productive relationships with business unit leaders.",
        points: [
          { title: "Value Discovery", desc: "Collaborative identification of AI opportunities in business processes." },
          { title: "Expectation Management", desc: "Realistic timelines, iterative approaches, and honest capability assessment." },
          { title: "Joint Accountability", desc: "Shared ownership of outcomes, not just technology delivery." }
        ]
      },
      {
        id: "11.3",
        title: "External Communication",
        content: "Representing the organization's AI work to external audiences.",
        points: [
          { title: "Thought Leadership", desc: "Industry events, publications, and public commentary on AI trends." },
          { title: "Regulatory Engagement", desc: "Proactive dialogue with regulators and policymakers." },
          { title: "Media Relations", desc: "Responsible communication about AI capabilities and limitations." }
        ]
      }
    ]
  },
  {
    num: 12,
    title: "Personal Brand & Thought Leadership",
    icon: Sparkles,
    description: "Building a strong personal brand amplifies your influence and creates opportunities for career advancement and industry impact.",
    sections: [
      {
        id: "12.1",
        title: "Developing Your Brand",
        content: "Defining and communicating your unique value proposition as an AI leader.",
        points: [
          { title: "Self-Assessment", desc: "Understanding your strengths, expertise, values, and differentiation." },
          { title: "Target Audience", desc: "Who do you want to influence? Peers, employers, policymakers, industry?" },
          { title: "Consistent Messaging", desc: "Aligning all communications with your brand identity and values." }
        ]
      },
      {
        id: "12.2",
        title: "Thought Leadership Platforms",
        content: "Channels for sharing your perspectives and building influence.",
        points: [
          { title: "Speaking Opportunities", desc: "Conferences, webinars, panels, podcasts. Building a speaking portfolio." },
          { title: "Written Content", desc: "LinkedIn articles, blog posts, whitepapers, industry publications." },
          { title: "Social Media", desc: "Strategic use of LinkedIn, X, and other platforms for visibility." }
        ]
      },
      {
        id: "12.3",
        title: "Network Building",
        content: "Creating and nurturing professional relationships that advance your career.",
        points: [
          { title: "Industry Communities", desc: "Professional associations, AI-focused groups, executive networks." },
          { title: "Mentorship", desc: "Both as mentor and mentee. Learning from others while giving back." },
          { title: "Board Positions", desc: "Advisory roles, nonprofit boards, and corporate board opportunities." }
        ]
      }
    ]
  },
  {
    num: 13,
    title: "AI Governance Frameworks",
    icon: Shield,
    description: "Governance frameworks ensure AI systems are developed and deployed responsibly, with appropriate oversight and accountability.",
    sections: [
      {
        id: "13.1",
        title: "Governance Structure Design",
        content: "Creating organizational structures for AI oversight.",
        points: [
          { title: "AI Ethics Board", desc: "Cross-functional body for reviewing high-risk AI applications and setting policy." },
          { title: "Decision Rights", desc: "Clear accountability for AI development, deployment, and monitoring decisions." },
          { title: "Policy Framework", desc: "Policies covering data use, model development, and deployment standards." }
        ]
      },
      {
        id: "13.2",
        title: "Model Risk Management",
        content: "Managing risks throughout the AI model lifecycle.",
        points: [
          { title: "Model Inventory", desc: "A catalog of AI models with risk classifications and ownership." },
          { title: "Validation Standards", desc: "Independent validation of model performance, fairness, and robustness." },
          { title: "Ongoing Monitoring", desc: "Performance drift detection, periodic revalidation, and deprecation policies." }
        ]
      },
      {
        id: "13.3",
        title: "Documentation and Transparency",
        content: "Maintaining clear records of AI system design and behavior.",
        points: [
          { title: "Model Cards", desc: "Standardized documentation of model purpose, training data, and limitations." },
          { title: "Data Lineage", desc: "Tracking data sources, transformations, and quality throughout the pipeline." },
          { title: "Audit Trails", desc: "Logging decisions, changes, and access for compliance and debugging." }
        ]
      },
      {
        id: "13.4",
        title: "Standards to Build On",
        content: "Two standards give a governance program a recognizable structure.",
        points: [
          { title: "NIST AI RMF 1.0 and NIST AI 600-1", desc: "Voluntary US framework (Govern, Map, Measure, Manage), January 2023, with the Generative AI Profile of July 2024. A revision has been announced; no draft was out as of 2026-10. Use it to structure the risk register." },
          { title: "ISO/IEC 42001:2023", desc: "The certifiable AI management system standard. Use it when a client's third-party risk review asks for certification; it pairs with ISO 27001." },
          { title: "For health plans", desc: "Map both to the NAIC Model Bulletin's expectations: written AI program, risk controls, vendor oversight. See Chapter 6." }
        ]
      }
    ]
  },
  {
    num: 14,
    title: "Regulatory Compliance & Legal Considerations",
    icon: Scale,
    description: "AI executives must navigate an evolving landscape of regulations and legal requirements that vary by jurisdiction and industry.",
    sections: [
      {
        id: "14.1",
        title: "Current Regulatory Landscape",
        content: "Understanding existing and emerging AI regulations.",
        points: [
          { title: "EU AI Act", desc: "Risk-based framework with requirements for high-risk AI. In force Aug 2024; GPAI enforcement and Article 50 transparency Aug 2, 2026; high-risk Annex III Dec 2, 2027; Annex I Aug 2, 2028 (Digital Omnibus)." },
          { title: "US Approach", desc: "No federal statute preempts state AI law; EO 14365 drives DOJ challenges to state laws but cannot override them. State law binds first: Colorado SB 26-189 (replaces the Colorado AI Act, effective 2027-01-01, gives the insurance commissioner AI rulemaking authority) and California SB 53 (in force 2026-01-01). NIST AI RMF remains the voluntary federal reference." },
          { title: "Which Rules Bind First", desc: "For a US payer book, state law and CMS bind first; the EU AI Act applies only where outputs are used in the EU (Annex III covers health and life insurance risk assessment and pricing from 2027-12-02)." }
        ]
      },
      {
        id: "14.2",
        title: "Industry-Specific Requirements",
        content: "Regulatory considerations for specific sectors.",
        points: [
          { title: "Financial Services", desc: "Model risk management (SR 11-7), fair lending, algorithmic trading rules." },
          { title: "Healthcare (payers)", desc: "HIPAA and the BAA (PHI only on covered services; Security Rule update proposed January 2025, not final). CMS-0057-F FHIR prior authorization APIs due 2027-01-01. CMS and state rules on AI in utilization management, and the NAIC AI Model Bulletin (Chapter 6). FDA software-as-a-medical-device rules apply to clinical tools, rarely to payer operations." },
          { title: "Employment", desc: "Federal anti-discrimination law (Title VII, ADA) still applies to AI hiring tools, though the EEOC withdrew its AI guidance in January 2025; NYC Local Law 144 bias audits; state laws such as the Illinois Human Rights Act amendment (effective 2026-01-01) and Colorado SB 26-189 (2027-01-01)." }
        ]
      },
      {
        id: "14.3",
        title: "Legal Risk Management",
        content: "Managing legal exposure from AI systems.",
        points: [
          { title: "Liability Frameworks", desc: "Product liability, negligence, and contractual considerations for AI systems." },
          { title: "IP Considerations", desc: "AI-generated content ownership, training data rights, patent eligibility." },
          { title: "Contractual Protections", desc: "Vendor agreements, indemnification, and limitation of liability." }
        ]
      }
    ]
  },
  {
    num: 15,
    title: "Ethical AI Leadership",
    icon: Heart,
    description: "AI executives bear responsibility for ensuring AI systems are developed and deployed in ways that benefit society and respect human values.",
    sections: [
      {
        id: "15.1",
        title: "Ethical Frameworks for AI",
        content: "Philosophical and practical approaches to AI ethics.",
        points: [
          { title: "Beneficence", desc: "AI should benefit individuals and society. Maximizing positive outcomes." },
          { title: "Non-maleficence", desc: "AI should not harm. Identifying and mitigating potential negative impacts." },
          { title: "Autonomy", desc: "Respecting human agency and decision-making. Avoiding manipulation." },
          { title: "Justice", desc: "Fair distribution of AI benefits and burdens across society." }
        ]
      },
      {
        id: "15.2",
        title: "Bias and Fairness",
        content: "Addressing algorithmic bias and ensuring fair outcomes.",
        points: [
          { title: "Bias Sources", desc: "Historical bias in data, selection bias, measurement bias, aggregation bias." },
          { title: "Fairness Metrics", desc: "Different definitions of fairness and their trade-offs." },
          { title: "Mitigation Strategies", desc: "Pre-processing, in-processing, and post-processing approaches to bias reduction." }
        ]
      },
      {
        id: "15.3",
        title: "Human-Centered AI",
        content: "Designing AI systems that serve human needs and values.",
        points: [
          { title: "Stakeholder Inclusion", desc: "Involving affected communities in AI design and deployment decisions." },
          { title: "Explainability", desc: "Making AI decisions understandable to those affected by them." },
          { title: "Human Oversight", desc: "Ensuring appropriate human control over AI systems, especially for high-stakes decisions." }
        ]
      }
    ]
  }
];

export default function ExecutiveBook1() {
  const [selectedChapter, setSelectedChapter] = useState(() => {
    const n = chapterFromHash();
    return n !== null && chapters.some(c => c.num === n) ? n : 1;
  });
  useEffect(() => {
    const onHash = () => {
      const n = chapterFromHash();
      if (n !== null && chapters.some(c => c.num === n)) setSelectedChapter(n);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const chapter = chapters.find(c => c.num === selectedChapter)!;
  const Icon = chapter.icon;

  return (
    <PageLayout>
      <ContentPage
        badge="Book 1 of 5"
        title="Executive Foundation & Leadership Presence"
        description="Chapters 1-15: Building your leadership foundation for AI executive roles. Master executive presence, develop strategic business acumen, and lead with ethical AI principles."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="mb-10">
          <Link href="/executive/book1/cases">
            <Button 
              size="lg" 
              className="h-auto w-full whitespace-normal py-4 text-base leading-snug sm:py-6 sm:text-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white gap-3" 
              data-testid="link-case-studies"
            >
              <Target className="w-6 h-6" />
              Start with Practical Application: Case Studies & Exercises
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground" data-testid="book1-deeper-links">
            <NewBadge />
            <span>Go deeper:</span>
            <Link href="/executive/tech/architecture#step-6" className="text-amber-400 underline">Architecture, step 6: the AI layer, workflows vs agents</Link>
            <Link href="/executive/ai-playbook-health-plans" className="text-amber-400 underline">AI Playbook for Health Plans</Link>
            <Link href="/executive/tech/security#payer-ai" className="text-amber-400 underline">Payer AI rules</Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Executive AI Leadership Journey"
            events={[
              { year: "Phase 1", title: "Foundation (Ch 1-3)", description: "Executive presence, business acumen, strategic thinking" },
              { year: "Phase 2", title: "Specialization (Ch 4-6)", description: "Health plans: claims, networks, prior authorization, compliance; healthcare delivery" },
              { year: "Phase 3", title: "Integration (Ch 7-9)", description: "Human-AI collaboration, maturity assessment, crisis prep" },
              { year: "Phase 4", title: "Influence (Ch 10-12)", description: "Team leadership, stakeholder management, personal brand" },
              { year: "Phase 5", title: "Governance (Ch 13-15)", description: "AI governance, regulatory compliance, ethical AI" },
            ]}
          />
          <ComparisonDiagram
            title="Where Book 1 covers each framework"
            headers={["What it governs", "Chapters"]}
            headerColors={["text-amber-400", "text-orange-400"]}
            items={[
              { label: "NIST AI RMF and AI 600-1", values: ["AI risk register and controls", "Ch 13"] },
              { label: "ISO/IEC 42001", values: ["Certifiable AI management system", "Ch 13"] },
              { label: "EU AI Act and US state law", values: ["Binding obligations by jurisdiction", "Ch 14"] },
              { label: "NAIC bulletin, CMS and state UM rules", values: ["Payer AI programs and medical necessity decisions", "Ch 6, 14"] },
              { label: "HIPAA and BAA", values: ["Where PHI may go", "Ch 6, 14"] },
            ]}
          />
        </div>

        <div className="flex gap-6 mt-8">
          <Card className="w-80 shrink-0 border-amber-500/20 bg-amber-500/5 h-fit sticky top-4" data-testid="chapter-nav">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-400" />
                Select a Chapter
              </CardTitle>
              <p className="text-xs text-muted-foreground">Click to view chapter content</p>
            </CardHeader>
            <CardContent className="p-2">
              <ScrollArea className="h-[500px] pr-2">
                <div className="space-y-1">
                  {chapters.map((ch) => {
                    const ChIcon = ch.icon;
                    const isSelected = ch.num === selectedChapter;
                    return (
                      <div
                        key={ch.num}
                        role="button"
                        tabIndex={0}
                        className={`w-full cursor-pointer rounded-md py-3 px-3 transition-colors hover-elevate ${
                          isSelected 
                            ? 'bg-amber-500/20 border border-amber-500/30' 
                            : 'bg-transparent border border-transparent hover:bg-muted/50'
                        }`}
                        onClick={() => setSelectedChapter(ch.num)}
                        onKeyDown={(e) => e.key === 'Enter' && setSelectedChapter(ch.num)}
                        data-testid={`btn-chapter-${ch.num}`}
                      >
                        <div className="flex items-center gap-3 w-full">
                          <div className={`p-1.5 rounded-md shrink-0 ${isSelected ? 'bg-amber-500/30' : 'bg-muted'}`}>
                            <ChIcon className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-muted-foreground'}`} />
                          </div>
                          <p className={`text-sm flex-1 line-clamp-2 ${isSelected ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                            {ch.title}
                          </p>
                          {isSelected && <ChevronRight className="w-4 h-4 text-amber-400 shrink-0" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <div className="flex-1 min-w-0">
            <Card className="border-amber-500/20" data-testid={`chapter-content-${selectedChapter}`}>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20">
                    <Icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10">Chapter {chapter.num}</Badge>
                  <Badge variant="secondary" className="ml-auto">{chapter.sections.length} sections</Badge>
                </div>
                <CardTitle className="text-xl">{chapter.title}</CardTitle>
                <p className="text-muted-foreground mt-2">{chapter.description}</p>
              </CardHeader>
              <CardContent>
                <Accordion type="multiple" className="space-y-3" defaultValue={[`section-${chapter.sections[0]?.id}`]}>
                  {chapter.sections.map((section) => (
                    <AccordionItem 
                      key={section.id} 
                      value={`section-${section.id}`}
                      className="border border-border/50 rounded-lg px-4 bg-muted/20"
                      data-testid={`accordion-${section.id}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-${section.id}`}>
                        <div className="flex items-center gap-3">
                          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 shrink-0">{section.id}</Badge>
                          <span className="text-left font-medium">{section.title}</span>
                          {UPDATED_SECTIONS.has(section.id) && <NewBadge kind="updated" />}
                          {NEW_SECTIONS.has(section.id) && <NewBadge kind="new" />}
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <p className="text-muted-foreground mb-4">{section.content}</p>
                        <div className="grid gap-3">
                          {section.points.map((point, idx) => (
                            <div key={idx} className="flex gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-amber-500/30 transition-colors">
                              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                              <div>
                                <span className="font-medium text-foreground text-sm">{point.title}</span>
                                <p className="text-muted-foreground text-sm mt-1">{point.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        {section.profitLevels && (
                          <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                            <h5 className="font-semibold text-sm mb-4 flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-amber-400" />
                              Financial Metrics Hierarchy (Profit Levels)
                            </h5>
                            <div className="flex flex-col gap-2">
                              {section.profitLevels.map((item: { level: string; formula: string; arrow: boolean }, idx: number) => (
                                <div key={idx}>
                                  <div className="flex items-start gap-3 p-3 rounded-md bg-background/60 border border-border/30">
                                    <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 shrink-0" />
                                    <div className="flex-1">
                                      <span className="font-semibold text-amber-400">{item.level}</span>
                                      <p className="text-sm text-muted-foreground mt-1">{item.formula}</p>
                                    </div>
                                  </div>
                                  {item.arrow && (
                                    <div className="flex justify-center py-1">
                                      <ArrowDown className="w-4 h-4 text-amber-400/60" />
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
