import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import TLDRBox from "@/components/TLDRBox";
import { FlowDiagram } from "@/components/FlowDiagram";
import type { ReactNode } from "react";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import {
  Boxes,
  Brain,
  Cable,
  Cpu,
  Database,
  FileText,
  Gauge,
  Route,
  Target,
} from "lucide-react";
import {
  Callout,
  ConceptGrid,
  Connects,
  QAList,
  RUNNING_EXAMPLE_FLOW,
  RUNNING_EXAMPLE_SCENARIO,
  RefTable,
  SectionHeading,
  SubHeading,
  SubSteps,
  TECH_ROUTES,
  TechPageIntro,
  TechSectionNav,
  WHERE_IT_FAILS_FIRST,
  useHashScroll,
  type Concept,
} from "@/components/exec-tech/TechKit";

/* ------------------------------------------------------------------ */
/* Running example walk-through: which step decides each stage          */
/* ------------------------------------------------------------------ */

const WALKTHROUGH_STEP: Record<string, string> = {
  Upload: "Step 7 (async contract, 202 and job id) and step 8 (client SSO)",
  Land: "Step 3 (private network, encryption) and step 4 (object storage, versioned)",
  Queue: "Step 5 (queue plus workflow engine)",
  Read: "Step 1.6 (buy OCR as a managed service)",
  Classify: "Step 6 (small model for a narrow task)",
  Chunk: "Step 6 (structure-aware chunking)",
  Extract: "Step 6 (frontier model, citation and confidence per field)",
  Validate: "Step 6 (models interpret, code computes)",
  Review: "Step 6 (confidence threshold, human in the loop)",
  Store: "Step 4 (relational for numbers, vector index for passages)",
  Deliver: "Step 7 (signed webhook, staged file, client reconciles)",
  Watch: "Step 9 (five signal layers including output quality)",
  Report: "Step 4 (OLAP warehouse, not the transactional database)",
};

/* ------------------------------------------------------------------ */
/* Step 1                                                              */
/* ------------------------------------------------------------------ */

const STEP1_PIN: string[][] = [
  ["Problem and owner", "Who does the work today, how often, how painful", "12 configuration analysts key contract rates by hand every cycle"],
  ["Decision fed", "What action changes because of the output", "Claims system is configured to pay the contracted rate"],
  ["Baseline", "Today's time, cost and error rate, measured before you build", "Three weeks per cycle; audit finds about 4% of rates configured wrong"],
  ["Success metric", "A business number, not a technical one", "Cycle from three weeks to three days; overpayment leakage down"],
  ["Stakeholders", "Users, approvers, operators, security, procurement, finance", "Analysts use it, contracting director signs, client security reviews, IT runs the claims system"],
  ["Scope", "In, out, and later. Phasing is a design decision.", "Professional contracts first, facility contracts in phase two"],
  ["Constraints", "Budget, date, existing platforms, client cloud, skills", "Client is Azure-only, so the design must not assume one cloud"],
  ["Assumptions", "What you believe but have not proven. Write them down.", "Scans are readable; rate exhibits use a handful of layouts"],
];

const BUILD_BUY: string[][] = [
  ["Buy", "Commodity capability, not a differentiator", "OCR: use a managed service"],
  ["Build", "It is the differentiator or the domain knowledge", "Extraction logic and the payer-contract ontology"],
  ["Partner / integrate", "A system of record already owns the job", "Claims system: integrate with it, never replace it"],
];

const STEP1_CONCEPTS: Concept[] = [
  {
    term: "Platform vs point solution",
    what: "A platform is shared capability (ingestion, model gateway, evaluation harness) reused across use cases; a point solution solves one problem end to end.",
    why: "Point solutions win the first demo; platforms win the third use case. Reuse is where margin comes from.",
    ask: "Which parts of this build will the next engagement reuse by configuration, and which parts are one-off?",
  },
  {
    term: "Partner when a vendor owns the category",
    what: "If a mature vendor already does this job well, integrate it and put your own effort where the domain knowledge is.",
    why: "The least mature discipline in most firms is choosing not to build. Building a commodity burns budget that should go to the differentiator.",
    answer: "I recommend not building when a vendor already owns the category, or when there is no second buyer for the capability.",
  },
  {
    term: "Exit terms",
    what: "What happens to the data and the service when the contract ends: export format, deletion, transition support.",
    why: "Every buy or partner decision is also a lock-in decision. Exit is cheapest to negotiate before signing.",
    ask: "If we leave this vendor in year three, how do we get our data out, in what format, and who certifies deletion?",
  },
];

/* ------------------------------------------------------------------ */
/* Step 2                                                              */
/* ------------------------------------------------------------------ */

const FUNC_VS_NFR: string[][] = [
  ["Asks", "What the system does", "How well it does it"],
  ["Examples", "Extract the termination date; export to Excel; a reviewer can approve", "95% accuracy on critical fields; under 2 seconds; HIPAA; 100 concurrent users; 99.9% uptime"],
  ["Tested by", "Does the feature work", "Load, security, accuracy and resilience testing"],
  ["Fails as", "A missing feature, visible immediately", "A system that works in demo and dies in production"],
];

const NFR_CATEGORIES: string[][] = [
  ["Performance", "p95 latency, time to first token", "Search returns in under 2 seconds at p95"],
  ["Throughput and scale", "Volume per hour, peak vs steady", "Backlog of 40,000 in 2 weeks, then about 500 a month"],
  ["Accuracy", "Field-level precision and recall on a golden set", "95% on critical rate fields; every value has a citation"],
  ["Availability", "Uptime percentage, support hours", "99.9% during business hours"],
  ["Recoverability", "RTO and RPO", "Back within 8 hours, lose at most 1 hour of work"],
  ["Security", "Controls and who verifies them", "Encryption everywhere, SSO, quarterly access review"],
  ["Compliance", "Laws, frameworks, contracts", "HIPAA, BAA in place, data stays in the US"],
  ["Retention", "How long, then what", "Keep per client policy, then delete with a certificate"],
  ["Maintainability", "Time to change, who can change it", "A new contract type added by configuration, not code"],
  ["Usability and accessibility", "Task time, WCAG level", "WCAG 2.1 AA; reviewer clears an item in under a minute"],
  ["Cost", "Cost per outcome ceiling", "Under a fixed cost per contract processed"],
  ["Portability", "Cloud or vendor lock-in tolerance", "Deployable on AWS or Azure"],
];

const NINES: string[][] = [
  ["99%", "About 7.3 hours", "Internal tools, batch back office"],
  ["99.9%", "About 44 minutes", "Most business SaaS"],
  ["99.95%", "About 22 minutes", "Customer-facing, revenue-bearing"],
  ["99.99%", "About 4 minutes", "Payments, core transactions. Expensive, usually multi-region."],
];

const PERF_VOCAB: string[][] = [
  ["Latency", "How long one request takes"],
  ["Throughput", "How many requests per second the system handles"],
  ["Concurrency", "How many are in flight at once. Usually the real constraint with model APIs."],
  ["p50 / p95 / p99", "The median, and the slowest 5% and 1%. Always quote p95, never the average."],
  ["Cold start", "First-call delay while a serverless function spins up"],
  ["Backpressure", "Slowing intake so a downstream system is not overwhelmed"],
  ["Time to first token", "AI-specific. Perceived speed depends on this far more than total time."],
];

const CAPACITY: string[][] = [
  ["Volume", "40,000 contracts in 10 working days", "4,000 a day, about 500 an hour over 8 hours"],
  ["Work per item", "About 10 minutes of model time per contract", "500 an hour times 10 minutes = 5,000 minutes per hour"],
  ["Concurrency needed", "5,000 divided by 60", "About 84 contracts in flight at once"],
  ["Check the limit", "Is 84 concurrent within the model rate limit?", "If not: extend the timeline, request quota, or use batch inference"],
];

/* ------------------------------------------------------------------ */
/* Step 4                                                              */
/* ------------------------------------------------------------------ */

const STORE_BY_QUESTION: string[][] = [
  ["Original PDF", "Object storage, versioned, encrypted", "Only ever retrieved whole; versioning proves what we received"],
  ["OCR output with coordinates", "Object storage as JSON", "Large, written once, reread when reprocessing"],
  ["Extracted terms and rates", "Relational (PostgreSQL)", "Needs joins, integrity and exact filters: all contracts with rate above X"],
  ["Clause embeddings", "Vector index keyed to contract and page", "Find clauses by meaning, then cite the source"],
  ["Job status and sessions", "Key-value", "Fast lookups by one key, high write rate"],
  ["Dashboards and trends", "Warehouse (OLAP)", "Aggregation across millions of rows without touching production"],
];

const RELATIONAL_TYPES: string[][] = [
  ["Transactional (OLTP)", "PostgreSQL, MySQL, SQL Server, Oracle, Aurora", "Application state, metadata, anything needing integrity and joins"],
  ["Analytical (OLAP)", "Snowflake, Redshift, BigQuery, Databricks SQL", "Aggregation over large volumes, reporting, client analytics"],
  ["Embedded / in-process", "SQLite, DuckDB", "Local or browser-side analytics with no server round trip; a single-user tool or a pipeline step"],
];

const NON_RELATIONAL: string[][] = [
  ["Document", "JSON records with flexible fields", "Content, profiles, output whose shape varies by contract type", "MongoDB, Cosmos DB"],
  ["Key-value", "A key and a value", "Sessions, caching, job status, feature flags", "Redis, DynamoDB"],
  ["Wide-column", "Dynamic column families", "Very high write volume, time series, IoT", "Cassandra, ScyllaDB"],
  ["Graph", "Nodes and edges", "Provider networks, referral patterns, fraud rings", "Neo4j, Amazon Neptune"],
  ["Vector", "High-dimensional embeddings", "Semantic search, retrieval for LLMs", "pgvector, OpenSearch, Qdrant, S3 Vectors"],
  ["Search", "Inverted text index", "Full-text search, faceting, keyword half of hybrid retrieval", "OpenSearch, Elasticsearch"],
];

const STORAGE_TYPES: string[][] = [
  ["Object", "Whole files as opaque blobs under a key", "Give me the file at this path", "Amazon S3, Azure Blob, Google Cloud Storage"],
  ["Block", "A raw disk attached to one machine", "Nothing directly; a database runs on it", "Amazon EBS, Azure Disk"],
  ["File", "A shared filesystem many machines mount", "Open this directory", "Amazon EFS, FSx, Azure Files"],
];

const PLATFORM_SHAPES: string[][] = [
  ["Warehouse", "Structured, modeled, query-ready", "Fast and governed; schema decided before loading"],
  ["Lake", "Raw files of any shape on cheap storage", "Keeps everything; becomes a swamp without catalog and governance"],
  ["Lakehouse", "Lake storage with warehouse table semantics (Delta, Iceberg)", "The current default: transactions and schema over cheap storage"],
  ["Data mart", "A subset shaped for one business function", "Fast for that team; multiplies and drifts across teams"],
];

const DATA_TYPES: string[][] = [
  ["Structured", "Rows and columns, fixed schema", "Claims, rates, the extracted contract terms"],
  ["Semi-structured", "Tags or keys, no fixed schema", "JSON payloads, logs, API responses, X12 and FHIR messages"],
  ["Unstructured", "Free text, images, audio", "Contracts, medical policies, provider manuals. Most of our input."],
];

const CONSISTENCY: string[][] = [
  ["ACID", "Atomic, consistent, isolated, durable: the transaction fully happens or does not", "Rates that drive payment"],
  ["BASE", "Basically available, soft state, eventually consistent", "Search index, caches"],
  ["CAP", "Under a network partition a distributed store chooses consistency or availability, not both", "Pick per store: payment data favors consistency"],
  ["Idempotency", "Running the same operation twice has the same effect as once", "Safe retries (step 11)"],
];

const STEP4_CONCEPTS: Concept[] = [
  {
    term: "Pick the store by the shape of the question",
    what: "Exact and joined questions go relational, meaning-based questions go to a vector index, whole files go to object storage, single-key lookups go key-value, trends go to a warehouse.",
    why: "Forcing every question into one store is where performance and cost go wrong. Several stores is normal; the cost is the discipline of keeping them consistent.",
    answer: "I keep the store count low and key everything back to one contract id.",
  },
  {
    term: "OLTP vs OLAP",
    what: "OLTP (PostgreSQL, SQL Server, Aurora) is many small writes with strict correctness. OLAP (Snowflake, Redshift, BigQuery, Databricks SQL) is few huge reads on columnar storage. Embedded engines (SQLite for transactions, DuckDB for analytics) run inside the application with no server at all.",
    why: "Running analytics on the transactional database is the classic mistake: it works in the demo and slows production the first month the client uses the dashboard. At the other end, a single-user tool or a pipeline step often needs no database server: DuckDB over Parquet files is enough.",
    ask: "Where do the dashboards query from, and can a heavy report slow down the application?",
    fresh: "updated",
  },
  {
    term: "Object storage vs document database (the naming trap)",
    what: "Object storage holds actual files and cannot see inside them. A document database stores JSON records with flexible fields that you can query inside.",
    why: "People hear 'documents' and pick the wrong one. The line: object storage is where the document lives, the database is where what we learned from the document lives.",
  },
  {
    term: "ACID vs BASE, CAP, and idempotency",
    what: "ACID: a transaction fully happens or does not. BASE: basically available, eventually consistent, typical of distributed NoSQL. CAP: when the network partitions, a distributed store must choose consistency or availability. Idempotency: running an operation twice has the same effect as once.",
    why: "Payment-grade data needs ACID and favors consistency; a search index can be eventually consistent and favor availability. Idempotency is what makes retries safe later in step 11.",
    ask: "Which data here must be strictly correct, and which can lag a few seconds?",
    fresh: "updated",
  },
  {
    term: "Medallion and star schema",
    what: "Medallion: bronze raw, silver cleaned, gold business-ready. Star schema: a fact table surrounded by dimension tables for reporting. Normalized (3NF) for transactions.",
    why: "Medallion lets you reprocess from raw when the extraction improves. Star schema makes reporting fast and readable for analysts.",
  },
  {
    term: "Number vs passage: SQL vs retrieval",
    what: "A vector store finds things by meaning and is approximate. A SQL query is exact.",
    why: "If the answer is a number, use SQL. If the answer is a passage, use retrieval. Mixing them is how numeric answers come back wrong.",
    answer: "\"Which cardiology contracts pay above 120% of Medicare?\" is SQL over the relational store. \"Which contracts let the provider terminate without cause?\" is retrieval over the vector index, then the model reads and cites the passages.",
  },
  {
    term: "Where vectors live: pgvector, a dedicated store, object storage, or managed RAG",
    what: "pgvector adds vector search inside PostgreSQL. Dedicated stores (OpenSearch, Qdrant and similar) are built for vector search at scale. Object-store vectors (Amazon S3 Vectors, GA 2025-12-02) keep vectors in object storage at the lowest cost. Managed RAG (Amazon Bedrock Managed Knowledge Base, GA 2026-06-17) runs ingestion, storage and retrieval for you.",
    why: "Fewer moving parts versus scale, filtered-search speed and cost. This is a decision record, not a preference.",
    answer: "pgvector when volume is moderate and joins with relational data matter. A dedicated store when scale or filtered-search speed demands it. Object-store vectors for very large corpora with modest query rates. Managed RAG when we do not want to run retrieval, after checking it is on the client's BAA list and that retrieval quality can be measured.",
    fresh: "updated",
  },
  {
    term: "Data contracts and schema drift",
    what: "A data contract is an agreed, tested schema for each inbound feed. Schema drift is the client changing a field without telling anyone.",
    why: "Silent wrong output is the outcome to design against. A changed field should fail the job loudly, not produce plausible garbage.",
    answer: "Land raw first, transform after, and contract-test the inputs so a changed field fails loudly.",
  },
  {
    term: "Moving data: ETL, ELT, batch, streaming, CDC",
    what: "ETL transforms before loading; ELT loads raw and transforms in the warehouse (the modern default). CDC streams row-level changes from a source log.",
    why: "Batch is good enough for most reporting. Streaming is for when seconds matter. CDC keeps a copy current without hammering the source system.",
  },
  {
    term: "Lineage and governance",
    what: "Catalog (what exists), lineage (where a value came from), data quality, master data, retention and deletion.",
    why: "Lineage is what makes a number defensible to an auditor: this rate came from page 14, extraction v3.2, approved by a named reviewer.",
    ask: "For any value in the output, can we show the source page, the model and prompt version, and who approved it?",
  },
];

/* ------------------------------------------------------------------ */
/* Step 5                                                              */
/* ------------------------------------------------------------------ */

const APP_STYLES: string[][] = [
  ["Monolith", "One deployable unit", "Small team, early product. Simplest to run, hardest to scale selectively."],
  ["Modular monolith", "One deployable, clean internal boundaries", "Usually the right answer. Most of the benefit, none of the distributed-systems cost."],
  ["Microservices", "Independently deployable services", "Different scaling or release cadence per component, and a team per service"],
  ["Event-driven", "Services react to published events", "Loose coupling and spiky load; harder to trace end to end"],
  ["Pipeline", "Stages with clear contracts between them", "The running example's shape. Document in, structured output out, every stage observable."],
];

const COMPUTE: string[][] = [
  ["Serverless functions", "Lambda, Azure Functions, Cloud Functions", "Short, spiky, event-driven. Pay nothing when idle. Cold starts and time limits."],
  ["Managed containers", "ECS Fargate, Cloud Run, App Service", "Long-running services, no cluster to operate. A sensible default for APIs."],
  ["Orchestrated containers", "EKS, Kubernetes", "Many services, complex networking, portability. Real operational cost."],
  ["Virtual machines", "EC2", "Legacy, GPU, or anything needing OS control"],
  ["Batch compute", "AWS Batch, EMR, Spark", "Large scheduled processing jobs"],
  ["Workflow orchestration", "Step Functions, Airflow, Temporal", "Multi-stage pipelines where each stage must be retryable and visible"],
  ["Queues and events", "SQS, Kafka, EventBridge, SNS", "Decoupling producers from consumers, absorbing spikes"],
];

const STAGE_COMPUTE: string[][] = [
  ["Upload API", "Managed containers behind an API gateway", "Always on, predictable latency, no cold starts"],
  ["React to a new file", "Serverless function", "Seconds of work, triggered by an event, free when idle"],
  ["OCR", "Managed asynchronous service", "Commodity; we do not run it"],
  ["Extraction", "Container tasks", "Can run many minutes, which rules out short function limits"],
  ["Coordination", "Workflow engine", "Each step retries independently and shows where a job is"],
  ["Nightly warehouse load", "Scheduled batch job", "Runs once, cheaply, outside business hours"],
];

const CACHING: string[][] = [
  ["Browser", "Repeat downloads of static assets"],
  ["CDN", "Origin load and latency for geographically spread users"],
  ["Application / Redis", "Repeated computation and database round trips"],
  ["Database", "Query plan and buffer reuse"],
  ["Prompt / semantic", "Re-interpreting the same passage. The big AI cost lever."],
];

const STEP5_CONCEPTS: Concept[] = [
  {
    term: "Modular monolith as the default",
    what: "One deployable with clean internal boundaries. Split a component out only when it has a different scaling or failure profile.",
    why: "Premature microservices cost you observability, which is the thing you most need in an AI pipeline. Note: older Executive material recommends microservices by default; this section takes the opposite position deliberately.",
    answer: "Split a component out when it scales or fails differently, not because the diagram looks better.",
  },
  {
    term: "Serverless vs managed containers vs Kubernetes",
    what: "Serverless for short event-driven work (Lambda has a 15-minute ceiling and cold starts). Managed containers for long-running or memory-heavy work. Kubernetes when there are many services and a team to run the cluster.",
    why: "One compute model for everything is the trap: serverless for long jobs times out; containers for tiny event handlers pay for idle.",
    ask: "Who operates the cluster, and does our workload actually need one?",
  },
  {
    term: "Workflow engines",
    what: "Step Functions, Temporal, Airflow and similar own a multi-stage job: each stage retries on its own and you can see where every job is.",
    why: "Without one, a failure in stage five means rerunning stages one to four, and nobody can answer 'where is my contract?'",
  },
  {
    term: "Queue vs pub/sub vs stream",
    what: "A queue delivers each message to one consumer. Pub/sub fans the same message out to many. A stream keeps an ordered, replayable log so a new consumer can read history.",
    why: "The queue is what absorbs a 40,000-document backlog and makes resilience cheap. Choosing a stream when you need a queue adds cost and complexity.",
  },
  {
    term: "Prompt and semantic caching",
    what: "Reuse the model's work on repeated input: provider prompt caching for repeated context, semantic caching for near-identical questions.",
    why: "It is the main AI cost lever in compute. The hard part of caching is never the cache, it is invalidation.",
    ask: "What does stale mean for each cache layer, and who decided?",
  },
];

/* ------------------------------------------------------------------ */
/* Step 6                                                              */
/* ------------------------------------------------------------------ */

const ADAPT: string[][] = [
  ["Prompting", "Instructions and examples in the request", "Always the first try. Cheapest to change.", "Field definitions and two example extractions"],
  ["RAG", "Retrieve relevant passages, give them to the model", "Knowledge is large, changes, or must be cited", "Answering questions across 40,000 contracts"],
  ["Fine-tuning", "Further train a model on your examples", "Stable format or style prompting cannot reach, plenty of labeled data", "Rarely needed here; maybe a small classifier"],
  ["Tools / agents", "Model calls functions and decides next steps", "Task needs lookups or actions across systems", "Chat assistant that searches, then queries rates"],
];

const MODEL_PER_STEP: string[][] = [
  ["Frontier model", "Hard reasoning, long context", "Interpreting a reimbursement methodology clause"],
  ["Small model", "Cheap, quick, good at narrow tasks", "Classifying document type, routing"],
  ["Embedding model", "Turns text into vectors for similarity", "Indexing clauses for search"],
  ["OCR / vision", "Reads scanned pages and layout", "Getting text and tables out of scans"],
  ["Open-weight, self-hosted", "Full control, runs in the client environment", "Client that will not allow any external inference"],
];

const WORKFLOW_AGENT: string[][] = [
  ["Deterministic workflow", "Code, in a fixed order", "Extraction. Repeatable and auditable, which is what a regulated buyer needs."],
  ["Single agent with tools", "The model, within the tools you give it", "Open questions from analysts in a chat assistant"],
  ["Multi-agent", "Several specialized agents coordinated", "Large tasks with distinct roles; adds cost and harder debugging"],
];

const CHUNKING: string[][] = [
  ["Fixed window", "Every N tokens with overlap", "Simple; splits tables and clauses mid-sentence"],
  ["Structure-aware", "Split on headings, sections, exhibits", "Best for contracts. What we should have started with."],
  ["Semantic", "Split where the topic changes", "Good for prose; inconsistent on structured documents"],
  ["Parent and child", "Search small chunks, return the larger section", "Precise retrieval with enough context to answer"],
];

const QUALITY: string[][] = [
  ["Grounding with citations", "Every answer points to its source", "Rate shows page 14, exhibit B"],
  ["Confidence threshold", "Low confidence goes to a person", "Below 0.85 goes to the review queue"],
  ["Deterministic validation", "Code checks what code can check", "Percent between 0 and 300; dates parse"],
  ["Human in the loop", "Reviewer approves or corrects", "Corrections feed the evaluation set"],
  ["Guardrails", "Filter inputs and outputs for PII, injection, off-topic", "Chat assistant refuses to reveal another client's data"],
];

const EVAL: string[][] = [
  ["Golden set", "Real documents with known correct answers", "Before every prompt or model change"],
  ["Precision", "Of what we extracted, how much was right", "Matters when wrong values cause wrong payments"],
  ["Recall", "Of what was there, how much we found", "Matters when a missed clause is the risk"],
  ["LLM as judge", "A model grades outputs at scale", "Useful, but calibrate it against human grading first"],
  ["Online sampling", "Check a sample of live output", "Weekly, to catch drift"],
  ["Agent task success", "Did the agent complete the task correctly, within allowed tools and cost", "Per task type, alongside steps taken and cost per completed task"],
];

const FATE: string[][] = [
  ["Fair", "Check outputs do not systematically differ by group where that matters", "Provider ranking does not penalize small practices because their contracts are scanned worse"],
  ["Accurate", "Measured on a golden set, with thresholds agreed with the business", "95% on critical rate fields, reported per client"],
  ["Transparent", "Every output explainable back to its source", "Each rate shows page and passage; model and prompt version logged"],
  ["Ethical", "Humans accountable for decisions, clear use boundaries", "A person approves before anything affects a payment"],
  ["Model inventory", "Know every model, version and use in production", "A register reviewed when a provider deprecates a version"],
];

const STEP6_CONCEPTS: Concept[] = [
  {
    term: "Models interpret, code computes",
    what: "The model turns language into structure; plain code does arithmetic, date logic and anything a regulator might check.",
    why: "Models do arithmetic unreliably. If the model multiplied the rate, you could not prove the number to an auditor.",
    answer: "The model reads \"110% of the prevailing Medicare fee schedule\" and returns 110, percent, Medicare, fee schedule. Code does the arithmetic.",
  },
  {
    term: "Does this step need a model at all?",
    what: "If a rule or a lookup can do it, use code. Models go where language must be interpreted.",
    why: "Every model call adds cost, latency and a quality risk to measure. The cheapest model call is the one you removed.",
  },
  {
    term: "Model per step",
    what: "Choose the model class for each step: small model for classification and routing, frontier model for hard interpretation, embedding model for search.",
    why: "Routing easy work to small models is one of the largest inference cost levers and usually improves latency too.",
    ask: "Which steps use the frontier model, and what would break if a small model did them?",
  },
  {
    term: "Workflow vs agent",
    what: "In a workflow, code decides the next step in a fixed order. In an agent, the model decides within the tools you give it.",
    why: "Most production value is still workflow with models inside it. Agents earn their place when the path depends on the question.",
    answer: "Workflow when the steps are known and must be auditable. An agent when the path depends on the question.",
  },
  {
    term: "MCP and A2A, in plain language",
    what: "MCP (Model Context Protocol) is a standard way to expose tools and data to models; the current spec is 2026-07-28, which made the protocol stateless. A2A (Agent2Agent) is a protocol for agents to talk to other agents; version 1.0 shipped in March 2026 with signed Agent Cards. Both sit in the Agentic AI Foundation (AAIF) under the Linux Foundation.",
    why: "Standards replace one bespoke connector per model with one connector per system. They also widen what an agent can reach, so tool scoping matters more. MCP tool annotations are hints, not enforcement.",
    ask: "Which tools does each agent see through MCP, and which of them can write?",
    fresh: "updated",
  },
  {
    term: "Structure-aware chunking",
    what: "Split documents on their own structure (sections, exhibits) instead of fixed token windows.",
    why: "Retrieval quality caps answer quality. Fixed windows split rate tables mid-row and clauses mid-sentence.",
  },
  {
    term: "Citations and confidence thresholds",
    what: "Every extracted value points to page and passage, and carries a confidence score. Below the threshold, a person reviews.",
    why: "Citations make outputs checkable in seconds. The threshold is the dial between review cost and error risk.",
    ask: "What is the threshold, who set it, and what does the override rate say about it?",
  },
  {
    term: "Golden set before every change",
    what: "Real documents with known correct answers, frozen as a baseline, run before every prompt or model change.",
    why: "It is the same artifact that gates releases (step 10) and powers quality monitoring (step 9). Without it, nobody can say whether a change helped.",
    answer: "Precision vs recall is chosen by business risk: precision when a wrong value causes a wrong payment, recall when a missed clause is the risk.",
  },
  {
    term: "LLM-as-judge calibration",
    what: "Using a model to grade outputs at scale.",
    why: "An uncalibrated judge is an opinion, not a measurement. It must agree with human graders on a labeled sample before anyone reports its scores.",
    ask: "How well does the judge agree with human graders, and when was that last checked?",
  },
  {
    term: "Version pinning and deprecation",
    what: "Each step names a specific model version. Changing it is a release. Providers publish retirement dates for versions.",
    why: "A silent provider update can shift accuracy. A pinned version that reaches end of life forces a change on the provider's schedule, not yours.",
    answer: "We pin the version. A new version is a release: rerun the golden set, compare to the frozen baseline, ship only if it matches or beats it. We keep a deprecation calendar per model.",
  },
  {
    term: "Model inventory",
    what: "A register of every model, version, use and owner in production.",
    why: "You cannot respond to a deprecation notice, a regulator or a client audit without knowing what runs where.",
  },
];

const GENAI_PATTERNS: Concept[] = [
  {
    term: "RAG pipeline",
    what: "Ingest, chunk, embed, retrieve by meaning (often hybrid with keyword search), then generate an answer that cites the retrieved passages.",
    why: "The standard pattern for answering from private knowledge with citations. Quality depends more on ingestion and retrieval than on the model.",
    ask: "How do we measure retrieval quality separately from answer quality?",
  },
  {
    term: "Document extraction pipeline",
    what: "The running example: OCR, classify, chunk, extract with citations and confidence, validate in code, human review, store.",
    why: "Turning unstructured documents into structured, cited data is one of the most common enterprise GenAI use cases. Extraction accuracy is the product.",
  },
  {
    term: "Model gateway and routing",
    what: "One internal entry point for all model calls: authentication, routing by task difficulty, fallbacks, quotas, logging and cost attribution.",
    why: "It is where model choice, cost control and governance get enforced once instead of in every application.",
    ask: "Can we switch the model for one step without a code change in every app?",
  },
  {
    term: "Agent runtime",
    what: "The managed environment that runs agents: tool access, identity, memory, session isolation and tracing.",
    why: "Agents are long-running, tool-using identities. The runtime is where you scope their tools and see what they did.",
  },
  {
    term: "Evaluation harness",
    what: "Automated runner for the golden set and judge, wired into the delivery pipeline and into weekly sampling.",
    why: "It turns 'it seems better' into a number that can block a release.",
  },
];

const updatedCell = (text: string, kind: "new" | "updated" = "updated") => (
  <span>
    {text} <NewBadge kind={kind} className="ml-1 text-[10px] px-1.5 py-0" />
  </span>
);

const CLOUD_PLATFORMS: ReactNode[][] = [
  ["Amazon Bedrock", "Managed access to many model families inside your AWS account, plus guardrails, knowledge bases, batch inference and provisioned throughput", "Client runs on AWS and wants models behind its own network and IAM"],
  [updatedCell("Amazon Bedrock AgentCore"), "Managed runtime, memory, tool gateway (MCP targets), identity, Policy and Evaluations (both GA 2026-03) and observability, for agents built with any framework", "Agents moving from prototype to production on AWS"],
  ["Microsoft Foundry", "Microsoft's model catalog and agent service in Azure (renamed from Azure AI Foundry)", "Client is Azure-only, with Entra ID and Microsoft 365 data"],
  [updatedCell("Gemini Enterprise Agent Platform (formerly Vertex AI)"), "Google Cloud's model and agent platform: Gemini, Model Garden, ADK, Agent Engine for deployment (some sources now call it Agent Runtime; naming to confirm), evaluation", "Client runs on Google Cloud or BigQuery"],
  ["Databricks", "Lakehouse with model serving, vector search, agent tooling and evaluation next to the data", "The client's data and governance already live in Databricks"],
];

const AGENTIC_EXEC: Concept[] = [
  {
    term: "Agent reliability compounds",
    what: "If an agent needs many steps and each can fail, the chance of finishing correctly is the product of the step success rates.",
    why: "Long autonomous chains degrade fast. Shorter chains, checkpoints and human approval at write steps are design choices, not caution.",
    ask: "How many steps does a typical task take, and what is the measured task success rate end to end?",
  },
  {
    term: "Agent cost",
    what: "Agents loop: each step re-sends context and tool results, so cost per task varies widely by path.",
    why: "Price and budget per completed task, with a cap on steps and spend per task.",
  },
  {
    term: "Computer-use agents",
    what: "Agents that operate a screen, mouse and keyboard to use applications without an API.",
    why: "Useful where nothing else exists, but brittle on every UI change and hard to audit. Treat like screen automation: last resort, tightly scoped.",
  },
  {
    term: "Coding agents and delivery margin",
    what: "Agents that write, test and change code inside a repository with a developer reviewing.",
    why: "They change how fast engineering work is delivered, which changes how fixed-fee work should be estimated and staffed. Review and testing discipline become the constraint.",
    ask: "How are we measuring the effect on delivery time and defect rate, against a baseline?",
  },
];

/* ------------------------------------------------------------------ */
/* Step 7                                                              */
/* ------------------------------------------------------------------ */

const SYNC_ASYNC: string[][] = [
  ["How", "Client sends and waits for the answer", "Client sends, gets a 202 and a job id, result arrives later"],
  ["Use when", "Under a few seconds: login, validation, a UI lookup", "Long or heavy: document processing, bulk jobs, ingestion"],
  ["Built on", "REST, gRPC, request and response", "Queues, webhooks, WebSockets, events"],
  ["Good", "Simple to build, test and trace", "Scales, absorbs spikes, decouples services"],
  ["Bad", "Timeouts, blocked threads, cascading failure", "Retry logic, dead-letter queues, status polling, more to operate"],
];

const API_STYLES: string[][] = [
  ["REST", "Resources over HTTP, stateless", "Default for external and partner APIs. Everyone can consume it."],
  ["GraphQL", "One endpoint, client specifies the fields", "Many clients with different data needs; avoids over-fetching"],
  ["gRPC", "Binary, contract-first, HTTP/2", "Internal service to service where latency and throughput matter"],
  ["Webhook", "We call the client when something happens", "Async completion; the client has an endpoint to receive it"],
  ["WebSocket", "Persistent two-way connection", "Streaming and live updates, such as token-by-token model output"],
  ["File transfer", "SFTP or bucket drop", "Enterprise clients with no API maturity. Still the most common start."],
];

const INTEGRATION_PATTERNS: string[][] = [
  ["Point to point", "System A calls system B directly", "Two systems, few changes. Becomes a tangle past a handful."],
  ["Hub / ESB", "Central bus routes and transforms", "Large enterprise with many legacy systems"],
  ["iPaaS", "Managed integration platform (MuleSoft, Boomi)", "Client already owns one; use theirs"],
  ["Event bus", "Publish events, subscribers react", "Many consumers of the same event"],
  ["File-based batch", "Scheduled files over SFTP or a bucket", "Legacy systems with no API"],
  ["Change data capture", "Stream changes from the source's log", "Keep a copy current without loading the source"],
];

const API_ESSENTIALS: string[][] = [
  ["Versioning", "Version in the path or header from day one", "/v1/contracts stays stable when /v2 ships"],
  ["Idempotency keys", "Client sends a key; retries do not duplicate", "Same upload sent twice creates one job"],
  ["Pagination", "Cursor-based for large or changing sets", "Return 100 results and a cursor for the next page"],
  ["Rate limiting", "Per tenant quotas, return 429", "One client's bulk load cannot starve another"],
  ["Error contract", "Consistent error body with a code", "422 with the field that failed and why"],
  ["Specification", "OpenAPI document as the contract", "Client builds against the spec before we finish"],
  ["Webhook safety", "Sign payloads, retry with backoff", "Client verifies the signature before trusting it"],
];

const STATUS_CODES: string[][] = [
  ["202 Accepted", "Received, work continues in the background. The async signal."],
  ["400 Bad Request", "Malformed syntax or data"],
  ["401 Unauthorized", "Not authenticated. You have not proved who you are."],
  ["403 Forbidden", "Authenticated but not permitted"],
  ["404 Not Found", "Resource does not exist"],
  ["422 Unprocessable", "Valid format, fails business rules"],
  ["429 Too Many Requests", "Rate limited. The one that matters for AI cost control."],
  ["500 Internal Error", "Our bug"],
  ["502 Bad Gateway", "Upstream returned something invalid"],
  ["503 Unavailable", "Overloaded or in maintenance"],
  ["504 Gateway Timeout", "Upstream too slow. Common with long model calls."],
];

const HEALTHCARE: string[][] = [
  ["X12 837", "Claim submission from provider to payer"],
  ["X12 835", "Payment and remittance advice back to the provider"],
  ["X12 834", "Member enrollment"],
  ["X12 270 / 271", "Eligibility inquiry and response"],
  ["X12 276 / 277", "Claim status inquiry and response"],
  ["HL7 v2", "Older clinical messaging between hospital systems"],
  ["FHIR", "Modern REST API standard for health data, resource based"],
];

/* ------------------------------------------------------------------ */
/* Step 13                                                             */
/* ------------------------------------------------------------------ */

const PACKAGE: string[][] = [
  ["Context diagram", "The system, its users and the systems around it", "Executives, client sponsor"],
  ["C4 model", "Four zoom levels: context, containers, components, code", "Engineers, architects"],
  ["Data flow diagram", "Where data moves, with trust boundaries drawn", "Security reviewers"],
  ["Sequence diagrams", "Order of calls for key journeys", "Engineers, integrators"],
  ["Decision records (ADRs)", "Context, options, decision, consequences", "Everyone, in 18 months"],
  ["Rejected options", "What we did not do, and why", "Stops the same debate reopening in month four"],
  ["NFR matrix", "Each number, how it is met, how it is tested", "Client, QA"],
  ["Threat model", "STRIDE per boundary with controls", "Client security, TPRM"],
  ["Runbooks and support model", "How to operate, severities, who is on call", "Operations"],
  ["Cost model", "Cost per outcome and scaling assumptions", "Finance, commercial lead"],
];

const WELL_ARCHITECTED: ReactNode[][] = [
  ["Operational excellence", "Can we run, monitor and improve it?"],
  ["Security", "Is data and access protected at every layer?"],
  ["Reliability", "Does it recover from failure and meet demand?"],
  ["Performance efficiency", "Are resources the right type and size as needs change?"],
  ["Cost optimization", "Are we paying only for what delivers value?"],
  ["Sustainability", "Are we minimizing resource use and its impact?"],
  [updatedCell("Generative AI Lens", "new"), "Are model choice, grounding, evaluation and responsible-AI controls reviewed per workload?"],
];

const USER_LAYER: string[][] = [
  ["Single-page app on a CDN", "Static front end, calls the API", "Interactive tools like ours; cheap and fast to serve"],
  ["Server-rendered", "Pages built on the server per request", "Content-heavy or SEO-sensitive sites"],
  ["Embedded in the client's tool", "Our UI inside their portal or CRM", "When users will not adopt another screen"],
  ["Accessibility", "WCAG 2.1 AA as a requirement, tested", "Often a contract clause for health plans"],
];

export default function ExecutiveTechArchitecture() {
  useHashScroll();
  return (
    <PageLayout>
      <ContentPage
        badge="Executive Tech"
        title="Architecture: From Decision to Artifact"
        description="Steps 1, 2, 4, 5, 6, 7 and 13. Decision first, numbers before boxes, the right store for each question, models that interpret while code computes, integrations that fail loudly, and a design package someone else can use."
        breadcrumbs={[{ label: "Executive", href: "/executive" }, { label: "Tech", href: TECH_ROUTES.hub }, { label: "Architecture" }]}
        gradientColors="from-purple-500 to-indigo-500"
      >
        <div className="not-prose space-y-10">
          <TechPageIntro
            backHref={TECH_ROUTES.hub}
            backLabel="Back to Tech hub"
            steps="Steps 1, 1.6, 2, 4, 5, 6, 7, 13"
            jumpLinks={[
              { id: "walkthrough", label: "Walk-through" },
              { id: "step-1", label: "1 Decision" },
              { id: "step-2", label: "2 NFRs" },
              { id: "step-4", label: "4 Data" },
              { id: "step-5", label: "5 Compute" },
              { id: "step-6", label: "6 AI layer" },
              { id: "step-7", label: "7 Integration" },
              { id: "step-13", label: "13 Artifact" },
            ]}
          />

          <TLDRBox
            points={[
              "Name the decision and measure the baseline before any technology. Without the baseline, value is always disputed later.",
              "Turn every adjective into a number. Quote p95, never the average. Thirty seconds of capacity math finds the bottleneck: usually the model rate limit.",
              "If the answer is a number, use SQL. If the answer is a passage, use retrieval.",
              "Modular monolith or pipeline by default; a workflow engine makes every stage retryable and visible.",
              "Models interpret, code computes. Golden set before every change; pin model versions.",
              "Anything slow returns 202 and a job id. Never write into a system of record without a reconciliation step.",
            ]}
          />

          {/* ============ Walk-through ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="walkthrough"
              icon={Route}
              title="The running example, walked through"
              description={RUNNING_EXAMPLE_SCENARIO}
            />
            <FlowDiagram
              title="One contract, end to end"
              steps={RUNNING_EXAMPLE_FLOW.map((s) => ({ label: s.stage }))}
            />
            <RefTable
              title="Each stage, and the step that decided it"
              headers={["Stage", "What happens", "Decided in"]}
              rows={RUNNING_EXAMPLE_FLOW.map((s) => [s.stage, s.what, WALKTHROUGH_STEP[s.stage]])}
            />
            <Callout kind="fails">
              <p>{WHERE_IT_FAILS_FIRST}</p>
              <p>
                When the backlog arrives on day one, the queue holds all of it; container workers scale out to the provider's rate limit
                and no further. Adding compute past that limit only adds cost and 429 errors.
              </p>
            </Callout>
          </section>

          {/* ============ Step 1 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-1"
              stepLabel="Step 1"
              icon={Target}
              title="The decision, not the requirement"
              description="What decision does this feed, and is it worth building? If you cannot name the decision, you are building a report nobody acts on."
              core="Everything after this step is sized to the decision: accuracy targets come from what a wrong answer costs, scope from which decisions matter first, and the business case from the baseline."
            />
            <SubSteps
              items={[
                { n: "1.1", title: "Find the owner of the pain", text: "Who does the work today, how often, and what it costs them." },
                { n: "1.2", title: "Name the decision and measure the baseline", text: "What action changes because of the output, and how long and how wrong it is today." },
                { n: "1.3", title: "Set the success metric in business terms", text: "Cycle time, leakage, cost per contract. Not accuracy or latency; those come in step 2." },
                { n: "1.4", title: "Map stakeholders and cut scope", text: "Who uses, signs, operates and reviews it. Phase scope so the first release proves value fastest." },
                { n: "1.5", title: "Write down constraints and assumptions", text: "Client cloud, budget, dates, skills. Assumptions are risks you have not tested yet." },
                { n: "1.6", title: "Decide build, buy or partner per component", text: "Build only where the domain knowledge or differentiation is." },
              ]}
            />
            <Connects>
              The baseline (1.2) becomes the value case in step 12, the stakeholders (1.4) become the access roles in step 8, and the
              constraints (1.5) rule out options in steps 4 to 6 before you even look at them.
            </Connects>
            <RefTable title="What to pin down" headers={["Category", "What you are finding out", "Running example"]} rows={STEP1_PIN} />
            <Callout kind="example" title="Worked example: cut scope with one question">
              <p>
                The RFP says "extract 200 fields." Asking which fields drive a payment decision cuts it to about 40 that matter for phase
                one. That single question halves scope and doubles the accuracy you can promise.
              </p>
            </Callout>

            <SubHeading>1.6 Build, buy or partner, per component</SubHeading>
            <RefTable
              headers={["Choice", "Pick it when", "Running example"]}
              rows={BUILD_BUY}
              note="The rule: buy commodity, build where the domain knowledge is, integrate with the system of record. Decide per component, not per project."
            />
            <ConceptGrid items={STEP1_CONCEPTS} cols={3} />
            <QAList
              items={[
                { q: "How do you know you are solving the right problem?", a: "I ask what decision changes and who makes it. Then I get the baseline before anything is built, because without it nobody can prove the value later." },
                { q: "How do you handle a client who arrives with the solution already decided?", a: "Take the decision as an input, then test it against the baseline and the non-functional numbers. If it holds, good. If not, I show where it breaks with their own data." },
              ]}
            />
            <Callout kind="trap">
              <p>Designing to the requirements list instead of the decision. Requirements lists are written by the people who will not use the system.</p>
            </Callout>
          </section>

          {/* ============ Step 2 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-2"
              stepLabel="Step 2"
              icon={Gauge}
              title="Non-functional requirements, as numbers"
              description="Functional requirements decide what to build. Non-functional requirements decide how to build it, and they are what makes two systems with the same features cost very different amounts."
              core="Turn every soft word into a number by asking what the user is doing while they wait, then agree which number wins when they conflict. Here: accuracy beats speed, and cost per contract beats latency."
            />
            <Connects>
              Every number here becomes something later: latency and volume size step 5, accuracy becomes the evaluation gate in steps 6
              and 10, RTO and RPO choose the strategy in step 11, and the cost ceiling drives step 12.
            </Connects>
            <RefTable title="Functional vs non-functional" headers={["", "Functional", "Non-functional"]} rows={FUNC_VS_NFR} note="Where projects go wrong: functional requirements get written down and non-functional ones get assumed. That is what fixed-price risk is made of." />
            <RefTable title="The non-functional categories" headers={["Category", "Measured as", "Running example"]} rows={NFR_CATEGORIES} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="What the nines actually mean" headers={["Availability", "Downtime per month", "Fits"]} rows={NINES} note="Clients ask for four nines until they see what it costs." />
              <RefTable title="Performance vocabulary" headers={["Term", "Means"]} rows={PERF_VOCAB} />
            </div>
            <ConceptGrid
              items={[
                {
                  term: "p95 vs average",
                  what: "p95 is the time within which 95% of requests finish. The average blends fast and slow into one number nobody experiences.",
                  why: "An 800ms average can hide a 9-second p99, and the tail is what generates the complaint.",
                  answer: "I write a p95 per interaction. Search and batch extraction get different numbers.",
                },
                {
                  term: "\"It must be real time\"",
                  what: "Ask what the user does while they wait.",
                  why: "Search: under 2 seconds, because a person is staring at the screen. Extraction: the analyst uploads and moves on, so 10 minutes per contract is fine and the pipeline can be asynchronous and cheap.",
                  answer: "One question turned one expensive requirement into one cheap and one moderate one.",
                },
                {
                  term: "Peak, not average",
                  what: "Size for the spike, not the monthly mean.",
                  why: "Contract renewals and open enrollment create month-end spikes. Renewal season can send a year of amendments in six weeks.",
                  ask: "What is the peak week, not the average month?",
                },
                {
                  term: "The rate limit is the bottleneck",
                  what: "Model providers cap requests and tokens per minute. With model APIs, concurrency is usually the real constraint.",
                  why: "More servers do not help once you hit the provider's limit. Options are quota, batch inference, provisioned throughput, or a longer timeline.",
                  ask: "Is our required concurrency within our model quota, and who owns getting more?",
                },
              ]}
            />
            <RefTable
              title="Back-of-envelope capacity estimate"
              headers={["Step", "Math", "Result"]}
              rows={CAPACITY}
              note="This is the whole reason the design is queue-driven. Thirty seconds of arithmetic shows the constraint is the model provider's rate limit, not servers."
            />
            <Callout kind="trap">
              <p>Non-functional requirements get assumed rather than written. That is exactly where fixed-price work loses money.</p>
            </Callout>
          </section>

          {/* ============ Step 4 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-4"
              stepLabel="Step 4"
              icon={Database}
              title="Data architecture"
              description="Which stores, which shapes, how data moves."
              core="Pick each store by the shape of the question you will ask it, not by preference. Start from the questions, not the databases."
            />
            <Connects>
              The questions choose the stores, the stores constrain the modeling and consistency, data movement connects them, and lineage
              ties every value back to the source page, the same citation idea as step 6. The data classes from step 3 decide which stores
              need the strongest controls.
            </Connects>
            <RefTable title="Where each piece of the running example lives" headers={["Data", "Store", "Why"]} rows={STORE_BY_QUESTION} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Relational databases" headers={["Type", "Examples", "Use for"]} rows={RELATIONAL_TYPES} fresh="new" />
              <RefTable title="Storage types (the naming trap)" headers={["Type", "Holds", "You ask it", "Examples"]} rows={STORAGE_TYPES} fresh="new" />
            </div>
            <RefTable
              title="Non-relational databases"
              headers={["Type", "Stores", "Use for", "Examples"]}
              rows={NON_RELATIONAL}
              fresh="new"
              note="Graph is the payer case people miss: provider networks, referral patterns and fraud rings are relationships first. A vector store finds by meaning and is approximate; SQL is exact."
            />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Data platform shapes" headers={["Shape", "What it is", "Trade-off"]} rows={PLATFORM_SHAPES} fresh="new" />
              <RefTable title="Consistency and correctness" headers={["Concept", "Means", "Where it bites"]} rows={CONSISTENCY} fresh="new" />
            </div>
            <ConceptGrid items={STEP4_CONCEPTS} />
            <RefTable title="Three kinds of data" headers={["Type", "Means", "Ours"]} rows={DATA_TYPES} fresh="new" />
            <Callout kind="line">
              <p>
                The business in one sentence: we turn unstructured into structured, with a citation back to the source. That is why
                extraction accuracy is the product.
              </p>
            </Callout>
            <Callout kind="trap">
              <p>Running analytics on the transactional database. It works in the demo and slows production the first month the client uses the dashboard.</p>
            </Callout>
          </section>

          {/* ============ Step 5 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-5"
              stepLabel="Step 5"
              icon={Cpu}
              title="Compute and orchestration"
              description="What runs the work, and what coordinates it."
              core="Match compute to the workload, not to habit. Short and spiky goes serverless, long and heavy goes to containers, and a workflow engine sits over the top so every stage is retryable and visible."
            />
            <Connects>
              The volume and latency numbers from step 2 decide the compute per workload; the queue between stages is also what makes step
              11 resilience cheap; and caching is one of the main cost levers in step 12.
            </Connects>
            <RefTable title="Application architecture styles" headers={["Style", "Shape", "Pick it when"]} rows={APP_STYLES} />
            <ConceptGrid items={STEP5_CONCEPTS} />
            <RefTable title="Compute and orchestration options" headers={["Category", "Options", "Fits"]} rows={COMPUTE} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Matching compute to each stage" headers={["Stage", "Compute", "Why"]} rows={STAGE_COMPUTE} />
              <RefTable title="Caching layers" headers={["Layer", "What it saves"]} rows={CACHING} />
            </div>
            <RefTable
              title="Do not forget the user-facing layer"
              headers={["Choice", "Means", "Fits"]}
              rows={USER_LAYER}
              fresh="new"
              note="The front end has its own architecture choices, and it is where accessibility lives."
            />
            <QAList
              items={[
                { q: "Would you use Kubernetes?", a: "Only when there are many services and a team to operate the cluster. For a pipeline like this, managed containers give the benefit without the operational cost." },
                { q: "Lambda or containers?", a: "Lambda for short, event-driven work; it has a 15-minute ceiling and cold starts. Containers for long-running or memory-heavy work. Most real systems use both." },
              ]}
            />
          </section>

          {/* ============ Step 6 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-6"
              stepLabel="Step 6"
              icon={Brain}
              title="The AI layer"
              description="Which models, which pattern, how quality is controlled."
              core="Managed inference inside your own cloud account so the data boundary and governance match the rest of the stack. Choose the model per step. Keep the split absolute: models interpret, code computes, and anything that must be provable is deterministic."
            />
            <SubSteps
              items={[
                { n: "6.1", title: "Decide where AI is needed at all", text: "If a rule or a lookup can do it, use code." },
                { n: "6.2", title: "Choose the adaptation approach", text: "Prompt first, add retrieval when knowledge is large or must be cited, fine-tune rarely." },
                { n: "6.3", title: "Choose a model per step", text: "Small and cheap for classification, frontier for hard interpretation." },
                { n: "6.4", title: "Choose who controls the flow", text: "Fixed steps when it must be auditable, an agent when the path depends on the question." },
                { n: "6.5", title: "Design what the model sees", text: "Retrieval quality caps answer quality; structure-aware chunking for contracts." },
                { n: "6.6", title: "Wrap it in quality controls", text: "Citations, confidence thresholds, validation in code, human review." },
                { n: "6.7", title: "Measure it", text: "A golden set before every change, sampling after release." },
                { n: "6.8", title: "Govern it", text: "Fair, accurate, transparent, ethical, plus a model inventory." },
              ]}
            />
            <Connects>
              6.1 to 6.4 decide the design, 6.5 decides what the model knows, 6.6 and 6.7 decide whether you can trust it, and 6.8
              decides whether a client can. The evaluation set from 6.7 is the same artifact that gates releases in step 10 and powers
              quality monitoring in step 9.
            </Connects>
            <ConceptGrid items={STEP6_CONCEPTS} />
            <RefTable title="Ways to adapt a model to the task" headers={["Approach", "What it is", "Pick it when", "Running example"]} rows={ADAPT} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Choosing the model, per step" headers={["Model class", "Strength", "Running example"]} rows={MODEL_PER_STEP} />
              <RefTable title="Workflow or agent" headers={["Pattern", "Who decides the next step", "Use for"]} rows={WORKFLOW_AGENT} />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="Chunking strategies" headers={["Strategy", "How", "Trade-off"]} rows={CHUNKING} />
              <RefTable title="Quality controls" headers={["Control", "What it does", "Running example"]} rows={QUALITY} />
            </div>
            <RefTable title="Evaluation" headers={["Kind", "Means", "When"]} rows={EVAL} />
            <RefTable title="AI governance in FATE terms" headers={["Principle", "In practice", "Example"]} rows={FATE} />

            <SubHeading>GenAI architecture patterns</SubHeading>
            <ConceptGrid items={GENAI_PATTERNS} cols={3} />

            <SubHeading>Cloud AI platforms: what each offers and how to choose</SubHeading>
            <RefTable
              headers={["Platform", "What it offers", "Usually chosen when"]}
              rows={CLOUD_PLATFORMS}
              note={
                <>
                  How to choose: go where the client's data, identity provider and security approvals already are. Then check per platform
                  that the models you need are offered in the regions the client allows, including backups and inference. Cross-region
                  inference features can route requests to other regions within a geography, so confirm that against residency terms. A BAA
                  covers only named services; keep PHI off preview features. See the{" "}
                  <Link href={TECH_ROUTES.cloud} className="text-purple-300 underline">
                    Cloud Services Guide
                  </Link>
                  .
                </>
              }
            />

            <SubHeading>Agentic AI for executives</SubHeading>
            <ConceptGrid items={AGENTIC_EXEC} />

            <SubHeading>LLMOps in one list</SubHeading>
            <Callout kind="line" title="What a mature LLMOps practice has">
              <ul className="list-disc pl-5 space-y-1">
                <li>Prompts versioned in the repository and reviewed like code.</li>
                <li>Model versions pinned per step, with a deprecation calendar per provider.</li>
                <li>An evaluation gate in the pipeline that blocks a change below the frozen baseline.</li>
                <li>Canary release for prompt and model changes: one tenant first, then widen.</li>
                <li>Tracing of every model call: prompt version, model, tokens, latency, cost, retrieved sources.</li>
                <li>Weekly sampled accuracy and the reviewer override rate as live quality signals.</li>
              </ul>
              <p>
                Release and monitoring details are on the{" "}
                <Link href={`${TECH_ROUTES.operations}#step-10`} className="text-purple-300 underline">
                  Operations page
                </Link>
                .
              </p>
            </Callout>
            <QAList
              items={[
                { q: "How do you stop hallucination?", a: "Retrieval with citations so the model answers from the document, validation in code, a confidence threshold that routes doubt to a person, and an evaluation set that measures it." },
                { q: "RAG or fine-tune?", a: "RAG when the knowledge changes or must be cited, which is almost always the case in document work. Fine-tune only for a stable behavior prompting cannot reach, with enough labeled data." },
              ]}
            />
            <Callout kind="trap">
              <p>Letting the model compute. Models interpret language well and do arithmetic unreliably; anything a regulator might check is code.</p>
            </Callout>
          </section>

          {/* ============ Step 7 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-7"
              stepLabel="Step 7"
              icon={Cable}
              title="Integration"
              description="How it talks to clients and their systems. Integration is where most enterprise projects fail, because you do not control the other side."
              core="Versioned API from the first release, asynchronous for anything slow, a staging layer between the client's schema and your pipeline, and contract tests that fail loudly. Never write into a system of record without a reconciliation path."
            />
            <Connects>
              The sync or async choice follows directly from the latency numbers in step 2, the API contract is what contract tests check
              in step 10, rate limits protect tenants as in step 8, and reconciliation is what keeps an integration failure from becoming
              the client's incident.
            </Connects>
            <ConceptGrid
              items={[
                {
                  term: "Sync vs async (202 plus job id)",
                  what: "Under a few seconds the caller can wait. Anything longer returns 202 Accepted and a job id; the result arrives by webhook or polling.",
                  why: "Extraction takes minutes. Holding a connection open that long causes timeouts and ties up resources.",
                  answer: "Submit, return a job id, notify on completion. That is the honest contract.",
                },
                {
                  term: "Idempotency keys",
                  what: "The client sends a unique key with each request; a retry with the same key does not create a duplicate.",
                  why: "Networks fail and clients retry. Without the key, the same upload sent twice creates two jobs, and in payments, two payments.",
                  ask: "What happens if the client sends the same request twice?",
                },
                {
                  term: "401 vs 403 vs 429",
                  what: "401: I do not know who you are. 403: I know exactly who you are and the answer is no. 429: you are sending too much, slow down.",
                  why: "Getting 401 and 403 right signals you understand identity. 429 is the code that matters for AI cost control and tenant fairness. 4xx is the caller's fault, 5xx is ours.",
                },
                {
                  term: "Reconcile before writing to a system of record",
                  what: "Stage the output, let the system owner check it against current state, then they load it.",
                  why: "One bad batch written directly into a client's claims system and you own their incident.",
                  answer: "We produce a configuration file in their format into a staging location; their team reconciles, approves and loads. Every row carries the contract citation.",
                },
              ]}
            />
            <RefTable title="Synchronous vs asynchronous" headers={["", "Synchronous", "Asynchronous"]} rows={SYNC_ASYNC} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="API styles" headers={["Style", "Shape", "Pick it when"]} rows={API_STYLES} />
              <RefTable title="Integration patterns (incl. iPaaS)" headers={["Pattern", "Shape", "Pick it when"]} rows={INTEGRATION_PATTERNS} />
            </div>
            <RefTable title="API design essentials" headers={["Concern", "Practice", "Example"]} rows={API_ESSENTIALS} />
            <div className="grid gap-4 lg:grid-cols-2">
              <RefTable title="HTTP status codes that come up" headers={["Code", "Means"]} rows={STATUS_CODES} />
              <RefTable
                title="Healthcare standards to know"
                headers={["Standard", "What it carries"]}
                rows={HEALTHCARE}
                note="If the data is a claim or an eligibility check, there is already an X12 or FHIR format for it. Speak the domain standard."
              />
            </div>
            <QAList
              items={[
                { q: "How do you integrate with a legacy system that has no API?", a: "Files into a staging area with a reconciliation step, or CDC to read from it. I avoid screen automation unless there is truly nothing else, because it breaks on every UI change." },
                { q: "What happens when the client changes a field without telling you?", a: "Contract tests on the inbound data fail the job loudly and alert us. Silent wrong output is the outcome to design against." },
              ]}
            />
            <Callout kind="trap">
              <p>Writing directly into a client system of record. One bad batch and you own their incident.</p>
            </Callout>
          </section>

          {/* ============ Step 13 ============ */}
          <section className="space-y-4">
            <SectionHeading
              id="step-13"
              stepLabel="Step 13"
              icon={FileText}
              title="The artifact itself"
              description="What gets written down, and for whom."
              core="The architecture is finished when someone else can build, review, operate and reuse it without you. Write for three audiences: engineers build from it, the client's security team reviews against it, and the next engagement reuses it."
            />
            <SubSteps
              items={[
                { n: "13.1", title: "Decide the audiences", text: "Executives, engineers, security reviewers, operations, finance. Each needs a different view." },
                { n: "13.2", title: "Produce the views", text: "Context diagram for executives, C4 for engineers, data flow with boundaries for security." },
                { n: "13.3", title: "Record decisions and rejections", text: "Decision records, including what you did not choose and why." },
                { n: "13.4", title: "Attach the evidence", text: "NFR matrix (step 2), threat model (step 3), runbooks (step 9), cost model (step 12)." },
                { n: "13.5", title: "Check against Well-Architected", text: "A neutral checklist that finds gaps you are too close to see." },
                { n: "13.6", title: "Pass the gates and keep it alive", text: "Architecture review, security review, client TPRM. Then version it; it changes every time a decision does." },
              ]}
            />
            <Connects>
              Step 13 is where the other twelve become evidence: each earlier step contributes one part of the package, which is why
              skipping any step shows up as a hole in the document a client security team reads.
            </Connects>
            <RefTable title="What the package contains" headers={["Artifact", "Shows", "Main reader"]} rows={PACKAGE} />
            <Callout kind="example" title="Worked example: a decision record">
              <p>
                <span className="font-semibold text-foreground">ADR-007: Workflow engine for the extraction pipeline.</span> Context: six
                stages, each must retry independently and show status. Options: managed state machine, Airflow, custom queue code.
                Decision: managed state machine. Consequences: less to operate, tied to one cloud, so the pipeline logic stays in portable
                containers. Rejected: Airflow, which is strongest at scheduled batch and is more to operate for a six-stage event-driven
                job; custom code, because we would rebuild retries and visibility ourselves.
              </p>
            </Callout>
            <RefTable title="Checking it against the AWS Well-Architected pillars and the Generative AI Lens" headers={["Pillar", "The question it asks"]} rows={WELL_ARCHITECTED} fresh="updated" />
            <ConceptGrid
              items={[
                {
                  term: "Review gates",
                  what: "Internal architecture review, internal security review, then the client's third-party risk management (TPRM) review.",
                  why: "TPRM is the gate that actually decides whether a deal proceeds. Plan the evidence pack for it from day one.",
                  answer: "Lead with the data flow diagram and trust boundaries, then the threat model, then certifications. Security teams review boundaries and controls, not service names.",
                },
                {
                  term: "Decision rationale",
                  what: "The reasoning behind each choice, with the options rejected.",
                  why: "The diagram says what you did; only the decision record says whether it still applies. Writing down why pgvector saves a re-debate at scale.",
                  ask: "Who else on the team could defend this design without the architect in the room?",
                },
              ]}
            />
            <Callout kind="trap">
              <p>A diagram with no reasoning. The diagram says what you did; only the decision record says whether it still applies.</p>
            </Callout>
          </section>

          <Callout kind="line" title="Related">
            <p>
              Which managed service does each job on AWS, Azure, Google Cloud and Databricks is in the{" "}
              <Link href={TECH_ROUTES.cloud} className="text-purple-300 underline">
                Cloud Services Guide
              </Link>
              . Steps 3 and 8 are on{" "}
              <Link href={TECH_ROUTES.security} className="text-purple-300 underline">
                Security and identity
              </Link>
              . Steps 9 to 12, the operating model and the angles drill are on{" "}
              <Link href={TECH_ROUTES.operations} className="text-purple-300 underline">
                Operations
              </Link>
              .
            </p>
          </Callout>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Boxes className="w-4 h-4" />
            Numbers on this page are illustrative and come from the running example, chosen to show the reasoning.
          </div>

          <TechSectionNav current={TECH_ROUTES.architecture} />
        </div>
      </ContentPage>
    </PageLayout>
  );
}
