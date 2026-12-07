import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import {
  Database, CheckCircle2, ArrowLeft, Lightbulb, AlertTriangle,
  Shield, Users, ArrowRight, Layers, GitBranch, Lock,
  Server, Workflow, Brain, Target, BarChart3, FileText, HelpCircle
} from "lucide-react";

const dataQualityDimensions = [
  { dimension: "Accuracy", description: "Does the data correctly represent reality?", example: "Member eligibility spans match the enrollment system of record (no claims paid outside an active span)", metric: "Error rate below an agreed threshold", owner: "Data Steward" },
  { dimension: "Completeness", description: "Are all required fields populated?", example: "Every claim line carries a diagnosis code, procedure code and rendering provider", metric: "Null rate per required field", owner: "Data Engineer" },
  { dimension: "Consistency", description: "Is data uniform across systems?", example: "Provider NPI and taxonomy match between the claims system, the contract system and NPPES", metric: "Cross-system match rate", owner: "Data Architect" },
  { dimension: "Timeliness", description: "Is data available when needed?", example: "Eligibility and authorization feeds land before the claims adjudication cycle that uses them", metric: "Latency against the agreed SLA", owner: "Data Engineer" },
  { dimension: "Validity", description: "Does data conform to defined formats?", example: "ICD-10-CM, CPT/HCPCS and revenue codes are valid for the date of service", metric: "Code validity rate", owner: "Data Steward" },
  { dimension: "Uniqueness", description: "Are duplicates eliminated?", example: "One member ID per person across plans and lines of business (no duplicate members after a merger or migration)", metric: "Duplicate member rate", owner: "Data Engineer" }
];

const dataStackComponents = [
  {
    layer: "Data Sources",
    description: "Structured and unstructured payer data",
    tools: "Claims and eligibility systems, provider and contract systems, care management, EDI 837/835/278, document stores",
    examples: "Claims, members, providers, authorizations; medical policies, provider contracts, claim attachments, appeal letters",
    icon: Server
  },
  {
    layer: "Ingestion and Transformation",
    description: "Moving and transforming data",
    tools: "Fivetran, Airbyte, dbt, Apache Airflow; Textract or Bedrock Data Automation for documents",
    examples: "ELT into the warehouse; OCR and schema-driven extraction for faxes and PDFs",
    icon: GitBranch
  },
  {
    layer: "Warehouse and Open Tables (lakehouse)",
    description: "System of record plus open table formats shared across engines",
    tools: "Snowflake, Databricks, BigQuery, Redshift; Apache Iceberg tables, Amazon S3 Tables",
    examples: "One copy of governed data read by several engines without re-copying",
    icon: Database
  },
  {
    layer: "Unified Catalog and Access Policy",
    description: "One view of what data exists, who owns it and who may read it",
    tools: "AWS Glue Data Catalog and Lake Formation, Snowflake Horizon, Databricks Unity Catalog",
    examples: "Glue Data Catalog can federate Snowflake Horizon for one catalog view; column and row policies follow the data",
    icon: Lock
  },
  {
    layer: "Vector and Retrieval Layer",
    description: "Embeddings and managed retrieval for RAG and agents",
    tools: "Amazon S3 Vectors (GA 2025-12-02), Bedrock Knowledge Bases, Bedrock Managed Knowledge Base (GA 2026-06-17), OpenSearch, pgvector, Pinecone",
    examples: "S3 Vectors for large, low-cost stores; OpenSearch when you need high query rates or hybrid search",
    icon: Layers
  },
  {
    layer: "Model Inference and Agents",
    description: "Where models and agents run",
    tools: "Amazon Bedrock and Bedrock AgentCore, Amazon SageMaker AI, Gemini Enterprise Agent Platform (formerly Vertex AI), Microsoft Foundry, Databricks Model Serving",
    examples: "Managed inference under the provider BAA, evaluation gates, agent runtime with identity and policy",
    icon: Brain
  }
];

const raciChart = [
  { activity: "Define AI use case, value and adoption plan", biz: "A", cdo: "C", caio: "R", dataEng: "I", mlEng: "C", legal: "C" },
  { activity: "Identify and source required data", biz: "C", cdo: "A", caio: "C", dataEng: "R", mlEng: "C", legal: "I" },
  { activity: "Run the data-readiness assessment", biz: "C", cdo: "A", caio: "C", dataEng: "R", mlEng: "C", legal: "I" },
  { activity: "Build data pipelines and retrieval index", biz: "I", cdo: "C", caio: "I", dataEng: "A/R", mlEng: "C", legal: "I" },
  { activity: "Confirm BAA, minimum necessary and de-identification", biz: "C", cdo: "A", caio: "C", dataEng: "R", mlEng: "I", legal: "R" },
  { activity: "Build evaluation set and pass evaluation gate", biz: "C", cdo: "C", caio: "A", dataEng: "C", mlEng: "R", legal: "I" },
  { activity: "Deploy to production", biz: "C", cdo: "I", caio: "A", dataEng: "C", mlEng: "R", legal: "C" },
  { activity: "Monitor quality, cost and drift", biz: "I", cdo: "C", caio: "A", dataEng: "C", mlEng: "R", legal: "I" },
  { activity: "Drive adoption and realize value", biz: "A", cdo: "I", caio: "C", dataEng: "I", mlEng: "I", legal: "I" },
  { activity: "Govern data access and security", biz: "I", cdo: "A", caio: "C", dataEng: "R", mlEng: "I", legal: "R" }
];

const raciColumns: { key: "biz" | "cdo" | "caio" | "dataEng" | "mlEng" | "legal"; label: string }[] = [
  { key: "biz", label: "Business Owner" },
  { key: "cdo", label: "CDO" },
  { key: "caio", label: "CAIO" },
  { key: "dataEng", label: "Data Eng" },
  { key: "mlEng", label: "ML Eng" },
  { key: "legal", label: "Legal / Privacy" },
];

function raciClass(value: string) {
  if (value.includes("A")) return "bg-amber-500/20 text-amber-300";
  if (value === "R") return "bg-green-500/20 text-green-300";
  if (value === "C") return "bg-blue-500/20 text-blue-300";
  return "bg-muted text-muted-foreground";
}

const cdoVsCaio = [
  { aspect: "Primary Focus", cdo: "Data as a strategic asset", caio: "AI value creation" },
  { aspect: "Key Responsibility", cdo: "Data quality, governance, compliance", caio: "AI strategy, evaluation, AI risk" },
  { aspect: "Success Metrics", cdo: "Data quality scores, compliance rates, data availability", caio: "Cost per outcome, evaluation pass rates, adoption" },
  { aspect: "Team Composition", cdo: "Data engineers, data stewards, governance analysts", caio: "AI engineers, evaluation leads, AI product managers" },
  { aspect: "Budget Focus", cdo: "Data infrastructure, catalog, data quality", caio: "Model and agent platforms, inference, evaluation" },
  { aspect: "Reports To", cdo: "CEO, COO, or CIO", caio: "CEO or CTO" },
  { aspect: "Key Challenge", cdo: "Breaking down data silos, ensuring compliance", caio: "Proving value, scaling past pilots" }
];

const pipelineStages = [
  { stage: "Ingestion", description: "Collecting data from source systems", considerations: "Batch vs. real-time, change data capture, API rate limits", tools: "Fivetran, Airbyte, Kafka, Debezium" },
  { stage: "Validation", description: "Checking data quality at entry", considerations: "Schema validation, null checks, code validity for date of service", tools: "Great Expectations, dbt tests, custom validators" },
  { stage: "Transformation", description: "Converting data to usable format", considerations: "ELT preferred over ETL for flexibility, version control", tools: "dbt, Spark, SQL transformations" },
  { stage: "Enrichment", description: "Adding context and derived fields", considerations: "Reference data, features, document chunking and embeddings", tools: "Custom logic, feature stores, embedding models" },
  { stage: "Storage", description: "Persisting in appropriate systems", considerations: "Open table formats, partitioning, retention by data class", tools: "Snowflake, Iceberg on S3 Tables, Delta Lake" },
  { stage: "Serving", description: "Making data available for consumption", considerations: "Latency, access patterns, permission-aware retrieval", tools: "APIs, vector stores, managed knowledge bases" }
];

const governanceFramework = [
  { pillar: "Data Ownership", description: "Clear accountability for data assets", practices: ["Assign data owners for each domain", "Define stewardship responsibilities", "Record ownership in the catalog", "Give the golden evaluation set a named owner"] },
  { pillar: "Access Control", description: "Right data to right people and agents", practices: ["Role-based and attribute-based access", "Document ACLs carried into retrieval indexes", "Per-agent identities, least privilege", "Regular access reviews"] },
  { pillar: "Data Security", description: "Protecting data from threats", practices: ["Encryption at rest and in transit", "Masking or tokenization outside production and before prompts", "Audit logging, including model invocation logs", "Incident response procedures"] },
  { pillar: "AI Risk and Compliance", description: "Meeting regulatory and AI governance requirements", practices: ["Data classification by sensitivity (PHI, SUD, confidential)", "Model and use-case inventory", "Map controls to NIST AI RMF and ISO/IEC 42001", "Retention rules for prompts and outputs"] }
];

const payerDataRules = [
  { rule: "PHI classes and minimum necessary", detail: "Classify PHI before design. HIPAA minimum necessary applies to prompts and retrieval: send the fields the task needs, not the whole record." },
  { rule: "BAA before PHI reaches a prompt", detail: "A business associate agreement with every cloud and model provider in the path, and the specific services confirmed HIPAA eligible. Check new services (for example S3 Vectors and S3 Tables are not listed separately on the AWS HIPAA eligible list)." },
  { rule: "De-identification", detail: "Use HIPAA Safe Harbor (remove the 18 identifiers) or Expert Determination when data leaves the PHI boundary, for example for model evaluation or vendor testing." },
  { rule: "42 CFR Part 2", detail: "Substance-use-disorder treatment records carry stricter consent and redisclosure rules than ordinary PHI. Tag them and keep them out of general indexes unless consent supports the use." },
  { rule: "Redact or tokenize before prompts", detail: "Replace identifiers with tokens before text reaches the model, and re-identify only inside the trusted boundary when the output needs it." },
];

const regulatoryDates = [
  { item: "CMS-0057-F FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs (MA, Medicaid, CHIP, QHP payers)", date: "Due 2027-01-01", status: "Final rule" },
  { item: "HIPAA Security Rule update (NPRM, January 2025); would bring AI tools into the risk analysis", date: "Final action targeted July 2027", status: "Proposed, to confirm" },
];

const unstructuredRules = [
  { topic: "Permission-aware retrieval", detail: "Carry each document's access list into the index and filter at query time. An agent or assistant must never retrieve a contract or appeal the user could not open directly." },
  { topic: "Lineage from chunk to source", detail: "Store document ID, version and location with every chunk so each answer cites its source and a reviewer can check it." },
  { topic: "Golden evaluation set as a governed asset", detail: "Labeled questions and expected answers with a named owner, version control, a refresh schedule and the same PHI controls as production data." },
  { topic: "Retention for prompts and outputs", detail: "Decide how long prompts, retrieved context, outputs and model invocation logs are kept, where, and who can read them. They often contain PHI." },
  { topic: "Freshness", detail: "Medical policies and contracts change. Re-index on change and retire superseded versions so answers do not cite last year's policy." },
];

export default function ExecutiveDataStrategy() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 2 - Chapter 20.5"
        title="Data Strategy & Governance for AI Leaders"
        description="The data foundation that decides whether payer AI works: quality, PHI rules, unstructured data for RAG and agents, the 2026 data stack and who owns what."
        gradientColors="from-emerald-500 to-teal-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book2">
              <Button variant="outline" size="sm" data-testid="button-back-book2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 2
              </Button>
            </Link>
          </div>

          <Card className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-400" />
                Section 1: Why Data is the Foundation of AI
              </CardTitle>
              <CardDescription>Understanding why AI success starts with data quality</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-emerald-500/20" data-testid="card-gigo">
            <CardContent className="pt-6 space-y-6">
              <div className="p-6 rounded-lg bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-8 h-8 text-amber-400 shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Garbage In, Garbage Out</h3>
                    <p className="text-muted-foreground">
                      A strong model gives poor answers on poor data. With GenAI the risk moves from training data to the
                      documents and records you retrieve at run time: a stale medical policy or a wrong eligibility span
                      produces a confident, wrong answer.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <h4 className="font-medium text-red-400 mb-3">Poor Data = Poor AI</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" /> Biased data: biased decisions (a Section 1557 and fairness exposure)</li>
                    <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" /> Incomplete data: gaps the model fills by guessing</li>
                    <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" /> Outdated documents: answers that cite superseded policy</li>
                    <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" /> Inconsistent data: results that change by source system</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-medium text-green-400 mb-3">Quality Data = Quality AI</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Representative data: fair, accurate results</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Complete data: fewer unsupported answers</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Fresh, versioned documents: answers that cite the current source</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Consistent data: reliable, repeatable behavior</li>
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-background/50 border border-border">
                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-400" />
                  How Much to Budget for Data <NewBadge kind="updated" />
                </h4>
                <p className="text-sm text-muted-foreground">
                  Budget data readiness from a data-readiness assessment of the specific use case. There is no fixed ratio.
                  The assessment answers: which sources the use case needs, whether you have access under a BAA, quality
                  against the dimensions below, and what labeling the evaluation set needs.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-rose-500/20" data-testid="card-payer-data-rules">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-rose-400" />
                Payer Data Rules <NewBadge />
              </CardTitle>
              <CardDescription>
                What must be true before health plan data touches a model. Detail on data classes and trust boundaries is in{" "}
                <Link href="/executive/tech/security#step-3" className="text-rose-400 underline">Executive Tech step 3</Link>.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 md:grid-cols-2">
                {payerDataRules.map((r) => (
                  <div key={r.rule} className="p-3 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-foreground text-sm mb-1">{r.rule}</h4>
                    <p className="text-sm text-muted-foreground">{r.detail}</p>
                  </div>
                ))}
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Regulatory date</TableHead>
                    <TableHead>When</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {regulatoryDates.map((d) => (
                    <TableRow key={d.item}>
                      <TableCell className="text-sm">{d.item}</TableCell>
                      <TableCell className="text-sm font-medium">{d.date}</TableCell>
                      <TableCell><Badge variant="outline">{d.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Section 2: Core Components of an AI Data Strategy
              </CardTitle>
              <CardDescription>Data quality, pipelines, unstructured data and governance</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-blue-500/20" data-testid="table-data-quality">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-400" />
                Data Quality Dimensions <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Six dimensions, with payer examples. Target metrics are illustrative: set thresholds per use case.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Dimension</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Payer Example</TableHead>
                    <TableHead>Metric (illustrative)</TableHead>
                    <TableHead>Owner</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dataQualityDimensions.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.dimension}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.description}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.example}</TableCell>
                      <TableCell><Badge variant="outline">{row.metric}</Badge></TableCell>
                      <TableCell className="text-sm">{row.owner}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/20" data-testid="card-unstructured-data">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                Unstructured Data for RAG and Agents <NewBadge />
              </CardTitle>
              <CardDescription>
                Most payer GenAI value sits in documents: medical policies, provider contracts, claim attachments and appeal letters.
                They need the same governance as tables.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {unstructuredRules.map((r) => (
                  <div key={r.topic} className="p-3 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-cyan-400 text-sm mb-1">{r.topic}</h4>
                    <p className="text-sm text-muted-foreground">{r.detail}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="card-pipelines">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Workflow className="w-5 h-5 text-blue-400" />
                Building Robust Data Pipelines
              </CardTitle>
              <CardDescription>The six stages of a production-grade data pipeline</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {pipelineStages.map((stage, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-background/50 border border-border">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-foreground">{stage.stage}</h4>
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{stage.description}</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <div className="text-xs"><span className="text-blue-400">Considerations:</span> <span className="text-muted-foreground">{stage.considerations}</span></div>
                        <div className="text-xs"><span className="text-green-400">Tools:</span> <span className="text-muted-foreground">{stage.tools}</span></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="card-governance">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-400" />
                Data and AI Governance Framework <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Four pillars, including the model inventory and NIST AI RMF and ISO/IEC 42001 hooks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {governanceFramework.map((pillar, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-blue-400 mb-2 flex items-center gap-2">
                      {idx === 0 && <Users className="w-4 h-4" />}
                      {idx === 1 && <Lock className="w-4 h-4" />}
                      {idx === 2 && <Shield className="w-4 h-4" />}
                      {idx === 3 && <FileText className="w-4 h-4" />}
                      {pillar.pillar}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3">{pillar.description}</p>
                    <ul className="space-y-1">
                      {pillar.practices.map((practice, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                          {practice}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-indigo-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                Section 3: The 2026 Data Stack for AI <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>From payer source systems to governed retrieval and inference</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-purple-500/20" data-testid="card-data-stack">
            <CardContent className="pt-6">
              <div className="space-y-4">
                {dataStackComponents.map((component, idx) => {
                  const Icon = component.icon;
                  return (
                    <div key={idx} className="relative">
                      <div className="flex items-start gap-4 p-4 rounded-lg bg-background/50 border border-border">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-foreground">{component.layer}</h4>
                            <Badge variant="outline" className="text-xs">Layer {idx + 1}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{component.description}</p>
                          <div className="grid gap-2 sm:grid-cols-2">
                            <div className="text-xs"><span className="text-purple-400">Tools:</span> <span className="text-muted-foreground">{component.tools}</span></div>
                            <div className="text-xs"><span className="text-green-400">Examples:</span> <span className="text-muted-foreground">{component.examples}</span></div>
                          </div>
                        </div>
                      </div>
                      {idx < dataStackComponents.length - 1 && (
                        <div className="flex justify-center py-2">
                          <ArrowRight className="w-5 h-5 text-purple-400 rotate-90" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                  Reference pattern: regulated payer on AWS with Snowflake <NewBadge />
                </h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Snowflake stays the system of record (confirm the Snowflake BAA).</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Inference runs on Amazon Bedrock, and agents on Bedrock AgentCore, inside the AWS account under the AWS BAA.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Shared tables land as Apache Iceberg in S3; Glue Data Catalog federates Snowflake Horizon for one catalog view.</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                Section 4: CDO vs. CAIO: Roles and Collaboration
              </CardTitle>
              <CardDescription>Understanding distinct responsibilities and effective collaboration</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-amber-500/20" data-testid="table-cdo-caio">
            <CardHeader>
              <CardTitle className="text-lg">Chief Data Officer vs. Chief AI Officer</CardTitle>
              <CardDescription>Distinct but complementary leadership roles</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Aspect</TableHead>
                    <TableHead>CDO (Chief Data Officer)</TableHead>
                    <TableHead>CAIO (Chief AI Officer)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cdoVsCaio.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.aspect}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.cdo}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.caio}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20" data-testid="table-raci">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-amber-400" />
                RACI Chart: AI Project Responsibilities <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>R = Responsible, A = Accountable, C = Consulted, I = Informed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Activity</TableHead>
                      {raciColumns.map((c) => (
                        <TableHead key={c.key} className="text-center">{c.label}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {raciChart.map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium text-sm">{row.activity}</TableCell>
                        {raciColumns.map((c) => (
                          <TableCell key={c.key} className="text-center">
                            <Badge className={raciClass(row[c.key])}>{row[c.key]}</Badge>
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="flex flex-wrap gap-4 mt-4 text-xs">
                <div className="flex items-center gap-2"><Badge className="bg-amber-500/20 text-amber-300">A</Badge> <span className="text-muted-foreground">Accountable (final decision authority)</span></div>
                <div className="flex items-center gap-2"><Badge className="bg-green-500/20 text-green-300">R</Badge> <span className="text-muted-foreground">Responsible (does the work)</span></div>
                <div className="flex items-center gap-2"><Badge className="bg-blue-500/20 text-blue-300">C</Badge> <span className="text-muted-foreground">Consulted (provides input)</span></div>
                <div className="flex items-center gap-2"><Badge className="bg-muted text-muted-foreground">I</Badge> <span className="text-muted-foreground">Informed (kept in loop)</span></div>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-sm text-muted-foreground">
                <strong className="text-foreground">In a consulting engagement:</strong> the client owns the data and holds the
                Business Owner, CDO and Legal roles. AArete acts as a business associate under the client's BAA, usually
                Responsible for pipelines, the evaluation set and the build, never Accountable for the client's data. Agree the
                data classes and trust boundaries before kickoff (
                <Link href="/executive/tech/security#step-3" className="text-amber-400 underline">Executive Tech step 3</Link>).
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20" data-testid="card-questions-to-ask">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-400" />
                Questions to Ask Before Approving a Use Case <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Has a data-readiness assessment been done for this use case, and what did it cost to close the gaps?</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Is every provider in the path under a BAA, and is the minimum necessary data defined?</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Does retrieval enforce the document's access list, and does every answer cite its source?</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Who owns the golden evaluation set, and when was it last refreshed?</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> How long are prompts and outputs kept, and who can read them?</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">Executive Takeaway <NewBadge kind="updated" /></h4>
                  <p className="text-sm text-muted-foreground">
                    In payer AI the data questions come first and they are mostly about documents and PHI. Size data work from
                    a readiness assessment, not a ratio. Put a BAA and minimum necessary in place before any PHI reaches a
                    prompt. Govern unstructured sources like tables: permission-aware retrieval, lineage to source, an owned
                    evaluation set and retention rules. Build on open tables and one catalog so data is not copied for every
                    new model. Keep the business owner accountable for value and adoption.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
