import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Database, CheckCircle2, ArrowLeft, Lightbulb, AlertTriangle, 
  Shield, Users, ArrowRight, Layers, GitBranch, Lock,
  Server, Workflow, Brain, Target, BarChart3, FileText
} from "lucide-react";

const dataQualityDimensions = [
  { dimension: "Accuracy", description: "Does the data correctly represent reality?", example: "Customer address matches actual location", metric: "Error rate < 1%", owner: "Data Steward" },
  { dimension: "Completeness", description: "Are all required fields populated?", example: "All customer records have email addresses", metric: "Null rate < 5%", owner: "Data Engineer" },
  { dimension: "Consistency", description: "Is data uniform across systems?", example: "Customer ID format matches across CRM and billing", metric: "Cross-system match rate > 99%", owner: "Data Architect" },
  { dimension: "Timeliness", description: "Is data available when needed?", example: "Sales data updated within 15 minutes", metric: "Latency < SLA threshold", owner: "Data Engineer" },
  { dimension: "Validity", description: "Does data conform to defined formats?", example: "Dates in ISO 8601, currencies with 2 decimals", metric: "Format compliance > 99%", owner: "Data Steward" },
  { dimension: "Uniqueness", description: "Are duplicates eliminated?", example: "One record per customer, no duplicates", metric: "Duplicate rate < 0.1%", owner: "Data Engineer" }
];

const dataStackComponents = [
  {
    layer: "Data Sources",
    description: "Where data originates",
    tools: "SaaS apps, databases, APIs, IoT sensors, files",
    examples: "Salesforce, SAP, PostgreSQL, Stripe",
    icon: Server
  },
  {
    layer: "Ingestion & ETL/ELT",
    description: "Moving and transforming data",
    tools: "Fivetran, Airbyte, dbt, Apache Airflow",
    examples: "Extract from 100+ sources, transform with SQL",
    icon: GitBranch
  },
  {
    layer: "Data Lake / Warehouse",
    description: "Centralized storage and analytics",
    tools: "Snowflake, Databricks, BigQuery, Redshift",
    examples: "Petabyte-scale storage, SQL analytics, governance",
    icon: Database
  },
  {
    layer: "Vector Database",
    description: "Embeddings for AI/semantic search",
    tools: "Pinecone, Weaviate, Chroma, pgvector",
    examples: "Store embeddings for RAG, similarity search",
    icon: Layers
  },
  {
    layer: "Model Training & Inference",
    description: "Where AI models are built and run",
    tools: "AWS SageMaker, Vertex AI, Azure ML, HuggingFace",
    examples: "Fine-tuning, inference endpoints, MLOps",
    icon: Brain
  }
];

const raciChart = [
  { activity: "Define AI Use Case & Requirements", cdo: "C", caio: "A", dataEng: "I", mlEng: "C", legal: "C" },
  { activity: "Identify & Source Required Data", cdo: "A", caio: "C", dataEng: "R", mlEng: "C", legal: "I" },
  { activity: "Assess Data Quality & Gaps", cdo: "A", caio: "I", dataEng: "R", mlEng: "C", legal: "I" },
  { activity: "Build Data Pipelines", cdo: "C", caio: "I", dataEng: "A/R", mlEng: "C", legal: "I" },
  { activity: "Ensure Data Privacy Compliance", cdo: "A", caio: "C", dataEng: "R", mlEng: "I", legal: "R" },
  { activity: "Train & Validate AI Model", cdo: "I", caio: "A", dataEng: "C", mlEng: "R", legal: "I" },
  { activity: "Deploy Model to Production", cdo: "I", caio: "A", dataEng: "C", mlEng: "R", legal: "C" },
  { activity: "Monitor Model Performance", cdo: "C", caio: "A", dataEng: "C", mlEng: "R", legal: "I" },
  { activity: "Govern Data Access & Security", cdo: "A", caio: "C", dataEng: "R", mlEng: "I", legal: "R" }
];

const cdoVsCaio = [
  { aspect: "Primary Focus", cdo: "Data as a strategic asset", caio: "AI/ML value creation" },
  { aspect: "Key Responsibility", cdo: "Data quality, governance, compliance", caio: "AI strategy, model performance, AI ethics" },
  { aspect: "Success Metrics", cdo: "Data quality scores, compliance rates, data availability", caio: "AI ROI, model accuracy, AI adoption rate" },
  { aspect: "Team Composition", cdo: "Data engineers, data stewards, governance analysts", caio: "ML engineers, data scientists, AI product managers" },
  { aspect: "Budget Focus", cdo: "Data infrastructure, governance tools, data quality", caio: "AI platforms, compute, model development" },
  { aspect: "Reports To", cdo: "CEO, COO, or CIO", caio: "CEO or CTO" },
  { aspect: "Key Challenge", cdo: "Breaking down data silos, ensuring compliance", caio: "Demonstrating AI ROI, scaling AI initiatives" }
];

const pipelineStages = [
  { stage: "Ingestion", description: "Collecting data from source systems", considerations: "Batch vs. real-time, change data capture, API rate limits", tools: "Fivetran, Airbyte, Kafka, Debezium" },
  { stage: "Validation", description: "Checking data quality at entry", considerations: "Schema validation, null checks, range validation", tools: "Great Expectations, dbt tests, custom validators" },
  { stage: "Transformation", description: "Converting data to usable format", considerations: "ELT preferred over ETL for flexibility, version control", tools: "dbt, Spark, SQL transformations" },
  { stage: "Enrichment", description: "Adding context and derived fields", considerations: "External data sources, feature engineering, embeddings", tools: "Custom logic, ML feature stores" },
  { stage: "Storage", description: "Persisting in appropriate systems", considerations: "Hot vs. cold storage, partitioning, indexing", tools: "Snowflake, Delta Lake, object storage" },
  { stage: "Serving", description: "Making data available for consumption", considerations: "Latency requirements, access patterns, caching", tools: "APIs, vector DBs, feature stores" }
];

const governanceFramework = [
  { pillar: "Data Ownership", description: "Clear accountability for data assets", practices: ["Assign data owners for each domain", "Define stewardship responsibilities", "Establish data councils", "Document ownership in data catalog"] },
  { pillar: "Access Control", description: "Right data to right people", practices: ["Role-based access control (RBAC)", "Attribute-based access for sensitive data", "Regular access reviews", "Automated provisioning/de-provisioning"] },
  { pillar: "Data Security", description: "Protecting data from threats", practices: ["Encryption at rest and in transit", "Data masking for non-production", "Audit logging", "Incident response procedures"] },
  { pillar: "Privacy Compliance", description: "Meeting regulatory requirements", practices: ["Data classification by sensitivity", "Consent management", "Right to deletion workflows", "Cross-border transfer controls"] }
];

export default function ExecutiveDataStrategy() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 2 - Chapter 20.5"
        title="Data Strategy & Governance for AI Leaders"
        description="Build the data foundation that makes AI success possible—quality, pipelines, governance, and the modern data stack."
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
                    <h3 className="text-lg font-semibold text-foreground mb-2">Garbage In, Garbage Out (GIGO)</h3>
                    <p className="text-muted-foreground">
                      The most sophisticated AI model in the world will produce garbage results if trained on garbage data. 
                      This isn't a minor factor—it's the primary determinant of AI success. Companies often invest millions in 
                      AI platforms while neglecting the data foundation, then wonder why their models underperform.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <h4 className="font-medium text-red-400 mb-3">Poor Data = Poor AI</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" /> Biased training data → Biased predictions</li>
                    <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" /> Incomplete data → Gaps in model understanding</li>
                    <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" /> Outdated data → Models that don't reflect reality</li>
                    <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" /> Inconsistent data → Confused model behavior</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-medium text-green-400 mb-3">Quality Data = Quality AI</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Representative data → Fair, accurate predictions</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Complete data → Comprehensive understanding</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Fresh data → Current, relevant insights</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> Consistent data → Reliable model behavior</li>
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-background/50 border border-border">
                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-400" />
                  The Data Quality Investment Rule
                </h4>
                <p className="text-sm text-muted-foreground">
                  <strong>Spend at least 60% of AI project time on data preparation.</strong> This includes data discovery, 
                  cleaning, labeling, and pipeline building. The remaining 40% goes to model development and deployment. 
                  Companies that invert this ratio (60% on models, 40% on data) consistently underperform.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Section 2: Core Components of an AI Data Strategy
              </CardTitle>
              <CardDescription>Data quality, pipelines, and governance frameworks</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-blue-500/20" data-testid="table-data-quality">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-400" />
                Data Quality Dimensions
              </CardTitle>
              <CardDescription>The six dimensions that define data quality for AI</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Dimension</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Example</TableHead>
                    <TableHead>Target Metric</TableHead>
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
                Data Governance Framework
              </CardTitle>
              <CardDescription>Four pillars of effective data governance</CardDescription>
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
                Section 3: The Modern Data Stack for AI
              </CardTitle>
              <CardDescription>End-to-end architecture from data sources to model inference</CardDescription>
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
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                Section 4: CDO vs. CAIO—Defining Roles & Collaboration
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
                RACI Chart: AI Project Responsibilities
              </CardTitle>
              <CardDescription>R = Responsible, A = Accountable, C = Consulted, I = Informed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Activity</TableHead>
                      <TableHead className="text-center">CDO</TableHead>
                      <TableHead className="text-center">CAIO</TableHead>
                      <TableHead className="text-center">Data Eng</TableHead>
                      <TableHead className="text-center">ML Eng</TableHead>
                      <TableHead className="text-center">Legal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {raciChart.map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium text-sm">{row.activity}</TableCell>
                        <TableCell className="text-center">
                          <Badge className={row.cdo === "A" ? "bg-amber-500/20 text-amber-300" : row.cdo === "R" ? "bg-green-500/20 text-green-300" : row.cdo === "C" ? "bg-blue-500/20 text-blue-300" : "bg-muted text-muted-foreground"}>
                            {row.cdo}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className={row.caio === "A" ? "bg-amber-500/20 text-amber-300" : row.caio === "R" ? "bg-green-500/20 text-green-300" : row.caio === "C" ? "bg-blue-500/20 text-blue-300" : "bg-muted text-muted-foreground"}>
                            {row.caio}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className={row.dataEng.includes("A") ? "bg-amber-500/20 text-amber-300" : row.dataEng === "R" ? "bg-green-500/20 text-green-300" : row.dataEng === "C" ? "bg-blue-500/20 text-blue-300" : "bg-muted text-muted-foreground"}>
                            {row.dataEng}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className={row.mlEng === "A" ? "bg-amber-500/20 text-amber-300" : row.mlEng === "R" ? "bg-green-500/20 text-green-300" : row.mlEng === "C" ? "bg-blue-500/20 text-blue-300" : "bg-muted text-muted-foreground"}>
                            {row.mlEng}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className={row.legal === "A" ? "bg-amber-500/20 text-amber-300" : row.legal === "R" ? "bg-green-500/20 text-green-300" : row.legal === "C" ? "bg-blue-500/20 text-blue-300" : "bg-muted text-muted-foreground"}>
                            {row.legal}
                          </Badge>
                        </TableCell>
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
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="font-medium text-foreground mb-2">Executive Takeaway</h4>
                  <p className="text-sm text-muted-foreground">
                    Data is the foundation of AI success—no amount of model sophistication can compensate for poor data quality. 
                    Invest 60% of AI project effort in data preparation. Build robust pipelines with validation at every stage. 
                    Establish clear governance with defined ownership, access controls, and compliance processes. Ensure your CDO 
                    and CAIO work as partners: the CDO ensures data is available, accurate, and compliant; the CAIO transforms 
                    that data into AI value. When these roles collaborate effectively, AI initiatives succeed.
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
