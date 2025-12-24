import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { 
  BarChart3, MessageSquare, Zap, Database, Brain, 
  Search, FileText, Users, PieChart, TrendingUp,
  Layers, Shield, CheckCircle, Lightbulb, ArrowRight,
  Globe, Code, Clock, DollarSign, Building2, Scale,
  Settings, Puzzle, AlertCircle
} from "lucide-react";
import { SiAmazon } from "react-icons/si";

interface FeatureListProps {
  items: string[];
  icon?: typeof CheckCircle;
  color?: string;
}

function FeatureList({ items, icon: Icon = CheckCircle, color = "green" }: FeatureListProps) {
  const colorClasses: Record<string, string> = {
    green: "text-green-400",
    blue: "text-blue-400",
    purple: "text-purple-400",
    cyan: "text-cyan-400",
    orange: "text-orange-400",
    yellow: "text-yellow-400",
    emerald: "text-emerald-400",
    teal: "text-teal-400"
  };
  return (
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${colorClasses[color]}`} />
          <span className="text-sm text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  );
}

const quickSightFeatures = [
  {
    name: "Q (Natural Language BI)",
    icon: MessageSquare,
    description: "Ask questions in plain English and get instant visualizations. 'Show me sales by region' becomes an interactive chart.",
    capabilities: [
      "Natural language questions with context awareness",
      "Auto-generated visualizations based on query intent", 
      "Supports follow-up questions and drill-downs",
      "Custom vocabulary for domain-specific terms"
    ]
  },
  {
    name: "Executive Summaries",
    icon: FileText,
    description: "AI-generated narrative insights that explain what's happening in your data with key trends and anomalies.",
    capabilities: [
      "Automatic narrative generation from dashboards",
      "Trend identification and anomaly detection",
      "Customizable summary templates",
      "Export to PDF/PowerPoint for stakeholders"
    ]
  },
  {
    name: "Data Stories",
    icon: TrendingUp,
    description: "Automated presentation-ready stories that walk through your data with context and recommendations.",
    capabilities: [
      "Auto-generated story flows from data",
      "Custom branding and templates",
      "Interactive walkthrough mode",
      "Share with non-technical stakeholders"
    ]
  },
  {
    name: "Scenario Analysis",
    icon: Lightbulb,
    description: "What-if analysis with AI predictions. Ask 'What if we increase marketing spend by 20%?' and see projected outcomes.",
    capabilities: [
      "What-if parameter adjustments",
      "AI-powered forecasting",
      "Multiple scenario comparison",
      "Integration with ML models"
    ]
  }
];

const spiceCapabilities = [
  {
    title: "10x Faster Queries",
    description: "In-memory engine delivers sub-second response times compared to direct database queries",
    icon: Zap
  },
  {
    title: "Reduced Database Load",
    description: "Offload analytics workloads from production databases to dedicated SPICE capacity",
    icon: Database
  },
  {
    title: "Auto-refresh",
    description: "Schedule automatic data refreshes from hours to minutes based on business needs",
    icon: Clock
  },
  {
    title: "Cost Optimization",
    description: "Pay only for SPICE capacity used, not per-query charges against data sources",
    icon: DollarSign
  }
];

const pricingTiers = [
  {
    tier: "Reader",
    price: "$3/user/month",
    description: "View-only access for dashboard consumers",
    features: [
      "View published dashboards",
      "Use Q for natural language queries",
      "Email report subscriptions",
      "Mobile app access"
    ],
    bestFor: "Executives and report consumers"
  },
  {
    tier: "Author",
    price: "$24/user/month",
    description: "Create dashboards and analyses",
    features: [
      "Everything in Reader",
      "Create and publish dashboards",
      "Connect to data sources",
      "Build custom calculations"
    ],
    bestFor: "Analysts and dashboard creators"
  },
  {
    tier: "Author + Amazon Q",
    price: "$50/user/month",
    description: "Full AI-powered authoring capabilities",
    features: [
      "Everything in Author",
      "Amazon Q in QuickSight topic creation",
      "Generative BI features",
      "Advanced AI summaries"
    ],
    bestFor: "Power users and data teams"
  }
];

const integrationPatterns = [
  {
    title: "Bedrock + QuickSight",
    description: "Use Bedrock LLMs to generate QuickSight dashboard configurations from natural language requests",
    stack: ["Amazon Bedrock", "Lambda", "QuickSight API"],
    useCase: "Self-service dashboard creation"
  },
  {
    title: "SageMaker + QuickSight",
    description: "Embed ML predictions and forecasts directly into QuickSight visualizations",
    stack: ["SageMaker", "Athena", "QuickSight"],
    useCase: "Predictive analytics dashboards"
  },
  {
    title: "Knowledge Base + Amazon Q Business",
    description: "Combine Q natural language with Bedrock Knowledge Bases for document-aware analytics",
    stack: ["Bedrock KB", "OpenSearch", "Amazon Q Business"],
    useCase: "Context-aware business intelligence"
  },
  {
    title: "Agent + QuickSight",
    description: "Build AI agents that can query QuickSight, generate insights, and take actions",
    stack: ["Strands Agents", "QuickSight API", "Action Groups"],
    useCase: "Autonomous reporting agents"
  }
];

const comparisonData = [
  { feature: "Natural Language Q&A", quicksight: "Amazon Q in QuickSight", powerbi: "Copilot (+$30/mo)", tableau: "Tableau Pulse" },
  { feature: "Executive Summaries", quicksight: "Built-in", powerbi: "Copilot", tableau: "Ask Data" },
  { feature: "Embedded Analytics", quicksight: "Native SDK", powerbi: "Embedded", tableau: "Embedded" },
  { feature: "AWS Integration", quicksight: "Native", powerbi: "Connectors", tableau: "Connectors" },
  { feature: "Pay-per-Session", quicksight: "Yes ($0.30)", powerbi: "No", tableau: "No" },
  { feature: "SPICE In-Memory", quicksight: "Yes", powerbi: "Import mode", tableau: "Extracts" },
  { feature: "ML Integration", quicksight: "SageMaker", powerbi: "Azure ML", tableau: "Einstein" },
  { feature: "Real-time Data", quicksight: "Yes", powerbi: "Yes", tableau: "Yes" }
];

export default function BITools() {
  return (
    <PageLayout>
      <ContentPage
        title="Business Intelligence & AI Analytics"
        subtitle="Master Amazon QuickSight and AI-powered business intelligence for data-driven decision making with natural language interfaces."
        badge="BI & Analytics"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/catalog" },
          { label: "BI Tools", href: "/services/bi-tools" }
        ]}
      >
        <TLDRBox
          points={[
            "QuickSight enables natural language queries - ask questions in plain English, get instant visualizations",
            "SPICE in-memory engine delivers 10x faster queries than direct database access at lower cost",
            "Generative BI features include executive summaries, data stories, and AI-powered forecasting",
            "Reader pricing at $3/month makes enterprise-wide BI accessible; pay-per-session at $0.30 for occasional users",
            "Integrate with Bedrock for LLM-enhanced analytics and SageMaker for predictive dashboards"
          ]}
        />

        <Tabs defaultValue="quicksight" className="mt-8">
          <TabsList className="mb-6 flex flex-wrap gap-1">
            <TabsTrigger value="quicksight" className="gap-2" data-testid="tab-quicksight">
              <BarChart3 className="w-4 h-4" />
              QuickSight
            </TabsTrigger>
            <TabsTrigger value="q-features" className="gap-2" data-testid="tab-q-features">
              <MessageSquare className="w-4 h-4" />
              Amazon Q in QuickSight
            </TabsTrigger>
            <TabsTrigger value="spice" className="gap-2" data-testid="tab-spice">
              <Zap className="w-4 h-4" />
              SPICE Engine
            </TabsTrigger>
            <TabsTrigger value="integration" className="gap-2" data-testid="tab-integration">
              <Brain className="w-4 h-4" />
              LLM Integration
            </TabsTrigger>
            <TabsTrigger value="comparison" className="gap-2" data-testid="tab-comparison">
              <Layers className="w-4 h-4" />
              Comparison
            </TabsTrigger>
            <TabsTrigger value="pricing" className="gap-2" data-testid="tab-pricing">
              <DollarSign className="w-4 h-4" />
              Pricing
            </TabsTrigger>
            <TabsTrigger value="quick-suite" className="gap-2" data-testid="tab-quick-suite">
              <Building2 className="w-4 h-4" />
              Quick Suite
            </TabsTrigger>
          </TabsList>

          {/* QuickSight Overview Tab */}
          <TabsContent value="quicksight">
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center">
                  <SiAmazon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground" data-testid="text-quicksight-title">Amazon QuickSight</h2>
                  <p className="text-muted-foreground">AWS-Native AI-Powered Business Intelligence</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card className="border-orange-500/30 bg-orange-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-orange-400" />
                      What is QuickSight?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Amazon QuickSight is a cloud-native, serverless BI service that delivers fast, easy-to-understand analytics 
                      to everyone in your organization. It's powered by ML and designed for the cloud, with seamless AWS integration.
                    </p>
                    <FeatureList 
                      items={[
                        "Serverless - no infrastructure to manage",
                        "Scales to tens of thousands of users",
                        "Native AWS data source integration",
                        "Embedded analytics for applications"
                      ]}
                      color="orange"
                    />
                  </CardContent>
                </Card>

                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-400" />
                      AI-Powered Capabilities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      QuickSight integrates generative AI throughout the analytics workflow, from natural language queries 
                      to automated insights and executive summaries.
                    </p>
                    <FeatureList 
                      items={[
                        "Q: Natural language to visualization",
                        "Generative BI for automated insights",
                        "ML-powered anomaly detection",
                        "Forecasting and what-if analysis"
                      ]}
                      color="purple"
                    />
                  </CardContent>
                </Card>
              </div>

              <Card className="border-blue-500/30 bg-blue-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Database className="w-5 h-5 text-blue-400" />
                    Supported Data Sources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <h4 className="font-medium text-blue-300 mb-2">AWS Native</h4>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary" data-testid="badge-source-redshift">Redshift</Badge>
                        <Badge variant="secondary" data-testid="badge-source-athena">Athena</Badge>
                        <Badge variant="secondary" data-testid="badge-source-s3">S3</Badge>
                        <Badge variant="secondary" data-testid="badge-source-rds">RDS</Badge>
                        <Badge variant="secondary" data-testid="badge-source-aurora">Aurora</Badge>
                        <Badge variant="secondary" data-testid="badge-source-opensearch">OpenSearch</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-300 mb-2">SaaS Connectors</h4>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary" data-testid="badge-source-salesforce">Salesforce</Badge>
                        <Badge variant="secondary" data-testid="badge-source-jira">Jira</Badge>
                        <Badge variant="secondary" data-testid="badge-source-servicenow">ServiceNow</Badge>
                        <Badge variant="secondary" data-testid="badge-source-github">GitHub</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-300 mb-2">Third-Party DBs</h4>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary" data-testid="badge-source-snowflake">Snowflake</Badge>
                        <Badge variant="secondary" data-testid="badge-source-databricks">Databricks</Badge>
                        <Badge variant="secondary" data-testid="badge-source-mysql">MySQL</Badge>
                        <Badge variant="secondary" data-testid="badge-source-postgres">PostgreSQL</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/30 bg-green-500/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="w-5 h-5 text-green-400" />
                    Embedded Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Embed QuickSight dashboards directly into your applications with the Embedding SDK.
                  </p>
                  <div className="bg-background/50 rounded-lg p-4 font-mono text-xs overflow-x-auto">
                    <pre className="text-green-300">{`// QuickSight Embedding SDK
import { createEmbeddingContext } from 'amazon-quicksight-embedding-sdk';

const embeddingContext = await createEmbeddingContext({
  onChange: (changeEvent) => console.log('State changed:', changeEvent)
});

const embeddedDashboard = await embeddingContext.embedDashboard({
  url: embedUrl,
  container: document.getElementById('dashboard-container'),
  height: '700px',
  width: '100%'
});`}</pre>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* Q & Generative BI Tab */}
          <TabsContent value="q-features">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="text-q-title">QuickSight & Generative BI</h2>
              <p className="text-muted-foreground mb-6">
                Natural language interfaces and AI-generated insights that make analytics accessible to everyone.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {quickSightFeatures.map((feature, idx) => (
                  <Card key={idx} className="border-cyan-500/30 bg-cyan-500/5" data-testid={`card-feature-${idx}`}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <feature.icon className="w-5 h-5 text-cyan-400" />
                        {feature.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                      <FeatureList items={feature.capabilities} color="cyan" />
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-purple-500/30 bg-purple-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-purple-400" />
                    Amazon Q in QuickSight Best Practices
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-purple-300 mb-3">Topic Setup</h4>
                      <FeatureList 
                        items={[
                          "Create Q topics for each business domain",
                          "Add synonyms for business terms (e.g., 'revenue' = 'sales')",
                          "Define calculated fields for common metrics",
                          "Set up date hierarchies (year > quarter > month)"
                        ]}
                        color="purple"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-purple-300 mb-3">Query Optimization</h4>
                      <FeatureList 
                        items={[
                          "Train Q with sample questions and answers",
                          "Use descriptive column names in data prep",
                          "Configure default aggregations per field",
                          "Enable suggested questions for users"
                        ]}
                        color="purple"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-orange-500/30 bg-orange-500/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-orange-400" />
                    Example Q Queries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { query: "Show me sales by region for last quarter", result: "Bar chart with regional breakdown" },
                      { query: "What are the top 10 products by revenue?", result: "Ranked table with product details" },
                      { query: "Compare this month vs last month", result: "Comparison visualization with delta" },
                      { query: "Why did sales drop in March?", result: "AI-generated insight with contributing factors" },
                      { query: "Forecast next quarter revenue", result: "Trend line with ML prediction band" }
                    ].map((example, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-background/50" data-testid={`example-query-${idx}`}>
                        <Search className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-foreground">"{example.query}"</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            <ArrowRight className="w-3 h-3 inline mr-1" />
                            {example.result}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* SPICE Engine Tab */}
          <TabsContent value="spice">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="text-spice-title">SPICE In-Memory Engine</h2>
              <p className="text-muted-foreground mb-6">
                Super-fast, Parallel, In-memory Calculation Engine for lightning-fast analytics at scale.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {spiceCapabilities.map((cap, idx) => (
                  <Card key={idx} className="border-yellow-500/30 bg-yellow-500/5" data-testid={`card-spice-${idx}`}>
                    <CardContent className="pt-6">
                      <cap.icon className="w-8 h-8 text-yellow-400 mb-3" />
                      <h4 className="font-semibold text-foreground mb-2">{cap.title}</h4>
                      <p className="text-sm text-muted-foreground">{cap.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Database className="w-5 h-5 text-blue-400" />
                      SPICE Architecture
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 rounded-lg bg-background/50">
                        <h5 className="font-medium text-blue-300 mb-2">Data Import</h5>
                        <p className="text-sm text-muted-foreground">
                          Data is imported from sources into SPICE capacity, compressed and optimized for 
                          columnar analytics queries.
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-background/50">
                        <h5 className="font-medium text-blue-300 mb-2">In-Memory Processing</h5>
                        <p className="text-sm text-muted-foreground">
                          Queries run against in-memory data with parallel processing for sub-second 
                          response times.
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-background/50">
                        <h5 className="font-medium text-blue-300 mb-2">Automatic Refresh</h5>
                        <p className="text-sm text-muted-foreground">
                          Schedule incremental or full refreshes from hourly to daily based on data freshness needs.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="w-5 h-5 text-green-400" />
                      When to Use SPICE
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Large Datasets</p>
                          <p className="text-xs text-muted-foreground">10M+ rows that would be slow with direct query</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">High Concurrency</p>
                          <p className="text-xs text-muted-foreground">Many users accessing the same dashboard</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Complex Calculations</p>
                          <p className="text-xs text-muted-foreground">Heavy aggregations and window functions</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Database Protection</p>
                          <p className="text-xs text-muted-foreground">Offload analytics from production systems</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    SPICE Capacity Planning
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm" data-testid="table-spice-capacity">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-3 font-medium">Data Size</th>
                          <th className="text-left py-2 px-3 font-medium">Recommended SPICE</th>
                          <th className="text-left py-2 px-3 font-medium">Est. Cost/Month</th>
                          <th className="text-left py-2 px-3 font-medium">Use Case</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-border/50">
                          <td className="py-2 px-3">Up to 1GB</td>
                          <td className="py-2 px-3">Included (10GB free)</td>
                          <td className="py-2 px-3">$0</td>
                          <td className="py-2 px-3">Small teams, POCs</td>
                        </tr>
                        <tr className="border-b border-border/50">
                          <td className="py-2 px-3">1-50GB</td>
                          <td className="py-2 px-3">Standard SPICE</td>
                          <td className="py-2 px-3">$0.38/GB</td>
                          <td className="py-2 px-3">Departmental analytics</td>
                        </tr>
                        <tr className="border-b border-border/50">
                          <td className="py-2 px-3">50-500GB</td>
                          <td className="py-2 px-3">Enterprise SPICE</td>
                          <td className="py-2 px-3">$0.38/GB + refresh</td>
                          <td className="py-2 px-3">Enterprise dashboards</td>
                        </tr>
                        <tr className="border-b border-border/50">
                          <td className="py-2 px-3">500GB+</td>
                          <td className="py-2 px-3">Direct Query + SPICE</td>
                          <td className="py-2 px-3">Hybrid approach</td>
                          <td className="py-2 px-3">Large-scale analytics</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* LLM Integration Tab */}
          <TabsContent value="integration">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="text-integration-title">LLM & AI Integration Patterns</h2>
              <p className="text-muted-foreground mb-6">
                Combine QuickSight with Amazon Bedrock and SageMaker for advanced AI-powered analytics.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {integrationPatterns.map((pattern, idx) => (
                  <Card key={idx} className="border-purple-500/30 bg-purple-500/5" data-testid={`card-pattern-${idx}`}>
                    <CardHeader>
                      <CardTitle className="text-lg">{pattern.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{pattern.description}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {pattern.stack.map((tech, tidx) => (
                          <Badge key={tidx} variant="secondary" data-testid={`badge-stack-${idx}-${tidx}`}>{tech}</Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-purple-300">
                        <Building2 className="w-3 h-3" />
                        <span>{pattern.useCase}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-blue-500/30 bg-blue-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="w-5 h-5 text-blue-400" />
                    Bedrock Integration Architecture
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between gap-4 overflow-x-auto py-4">
                    {[
                      { label: "User Query", icon: MessageSquare },
                      { label: "Bedrock LLM", icon: Brain },
                      { label: "QuickSight API", icon: Code },
                      { label: "Dashboard", icon: BarChart3 }
                    ].map((step, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="flex flex-col items-center gap-2 min-w-[80px]">
                          <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                            <step.icon className="w-6 h-6 text-blue-400" />
                          </div>
                          <span className="text-xs text-center text-muted-foreground">{step.label}</span>
                        </div>
                        {idx < 3 && <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />}
                      </div>
                    ))}
                  </div>
                  <div className="bg-background/50 rounded-lg p-4 mt-4 font-mono text-xs overflow-x-auto">
                    <pre className="text-blue-300">{`// Use Bedrock to generate QuickSight insights
import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";
import { QuickSightClient, DescribeDashboardCommand } from "@aws-sdk/client-quicksight";

async function generateInsight(dashboardId: string, question: string) {
  // Get dashboard metadata
  const dashboard = await quicksight.send(new DescribeDashboardCommand({
    AwsAccountId: accountId,
    DashboardId: dashboardId
  }));
  
  // Use Bedrock to analyze and generate insight
  const response = await bedrock.send(new InvokeModelCommand({
    modelId: "anthropic.claude-3-sonnet-20240229-v1:0",
    body: JSON.stringify({
      messages: [{
        role: "user",
        content: \`Analyze this dashboard: \${JSON.stringify(dashboard)}
                  Answer this question: \${question}\`
      }]
    })
  }));
  
  return JSON.parse(response.body).content[0].text;
}`}</pre>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/30 bg-green-500/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-green-400" />
                    Integration Best Practices
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-green-300 mb-3">Do</h4>
                      <FeatureList 
                        items={[
                          "Cache LLM responses for common queries",
                          "Use streaming for long-running analyses",
                          "Implement guardrails for data access",
                          "Log all AI interactions for audit"
                        ]}
                        color="green"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-orange-300 mb-3">Avoid</h4>
                      <FeatureList 
                        items={[
                          "Sending raw PII to LLMs",
                          "Over-engineering simple queries",
                          "Ignoring token limits for large datasets",
                          "Bypassing QuickSight's built-in Q"
                        ]}
                        color="orange"
                        icon={Shield}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* Comparison Tab */}
          <TabsContent value="comparison">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="text-comparison-title">BI Platform Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Compare Amazon QuickSight with other leading BI platforms for enterprise analytics.
              </p>

              <Card className="border-border mb-8">
                <CardContent className="pt-6 overflow-x-auto">
                  <table className="w-full text-sm" data-testid="table-comparison">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 font-medium">Feature</th>
                        <th className="text-center py-2 px-3 font-medium">QuickSight</th>
                        <th className="text-center py-2 px-3 font-medium">Power BI</th>
                        <th className="text-center py-2 px-3 font-medium">Tableau</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonData.map((row, idx) => (
                        <tr key={idx} className="border-b border-border/50">
                          <td className="py-2 px-3 font-medium">{row.feature}</td>
                          <td className="py-2 px-3 text-center">
                            <Badge variant="secondary" className="text-xs" data-testid={`badge-qs-${idx}`}>{row.quicksight}</Badge>
                          </td>
                          <td className="py-2 px-3 text-center">
                            <Badge variant="outline" className="text-xs" data-testid={`badge-pbi-${idx}`}>{row.powerbi}</Badge>
                          </td>
                          <td className="py-2 px-3 text-center">
                            <Badge variant="outline" className="text-xs" data-testid={`badge-tableau-${idx}`}>{row.tableau}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-orange-500/30 bg-orange-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <SiAmazon className="w-5 h-5 text-orange-400" />
                      Choose QuickSight
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList 
                      items={[
                        "AWS-native organization",
                        "Serverless, no infrastructure",
                        "Pay-per-session pricing model",
                        "Embedded analytics in apps",
                        "Need SageMaker/Bedrock integration"
                      ]}
                      color="orange"
                    />
                  </CardContent>
                </Card>

                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Globe className="w-5 h-5 text-blue-400" />
                      Choose Power BI
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList 
                      items={[
                        "Microsoft 365 ecosystem",
                        "Excel/SharePoint integration",
                        "Strong data modeling (DAX)",
                        "On-premises gateway support",
                        "Azure ML integration"
                      ]}
                      color="blue"
                    />
                  </CardContent>
                </Card>

                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <PieChart className="w-5 h-5 text-purple-400" />
                      Choose Tableau
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList 
                      items={[
                        "Best-in-class visualizations",
                        "Advanced data exploration",
                        "Strong community & resources",
                        "Cross-platform deployment",
                        "Data prep with Prep Builder"
                      ]}
                      color="purple"
                    />
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          {/* Pricing Tab */}
          <TabsContent value="pricing">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="text-pricing-title">QuickSight Pricing</h2>
              <p className="text-muted-foreground mb-6">
                Flexible pricing options from pay-per-session to enterprise capacity-based plans.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {pricingTiers.map((tier, idx) => (
                  <Card key={idx} className="border-cyan-500/30 bg-cyan-500/5" data-testid={`card-pricing-${idx}`}>
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-lg">{tier.tier}</CardTitle>
                        <Badge variant="secondary" className="text-lg font-bold">{tier.price}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{tier.description}</p>
                    </CardHeader>
                    <CardContent>
                      <FeatureList items={tier.features} color="cyan" />
                      <div className="mt-4 pt-4 border-t border-border">
                        <p className="text-xs text-muted-foreground">
                          <Users className="w-3 h-3 inline mr-1" />
                          Best for: {tier.bestFor}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-yellow-500/30 bg-yellow-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-yellow-400" />
                    Pay-Per-Session Pricing
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    For occasional users, pay only $0.30 per 30-minute session instead of monthly subscriptions.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-3 rounded-lg bg-background/50">
                      <h5 className="font-medium text-yellow-300 mb-1">Session Cost</h5>
                      <p className="text-2xl font-bold text-foreground">$0.30</p>
                      <p className="text-xs text-muted-foreground">per 30-minute session</p>
                    </div>
                    <div className="p-3 rounded-lg bg-background/50">
                      <h5 className="font-medium text-yellow-300 mb-1">Max Sessions/User/Month</h5>
                      <p className="text-2xl font-bold text-foreground">10</p>
                      <p className="text-xs text-muted-foreground">$3 max per occasional user</p>
                    </div>
                    <div className="p-3 rounded-lg bg-background/50">
                      <h5 className="font-medium text-yellow-300 mb-1">Break-Even</h5>
                      <p className="text-2xl font-bold text-foreground">10 sessions</p>
                      <p className="text-xs text-muted-foreground">vs Reader subscription</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/30 bg-green-500/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    Cost Optimization Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FeatureList 
                      items={[
                        "Use Reader licenses for dashboard consumers",
                        "Leverage pay-per-session for occasional users",
                        "Optimize SPICE refresh schedules",
                        "Share analyses instead of duplicating"
                      ]}
                      color="green"
                    />
                    <FeatureList 
                      items={[
                        "Use row-level security instead of separate datasets",
                        "Archive unused dashboards to reduce SPICE",
                        "Monitor author license utilization",
                        "Consider capacity pricing for large deployments"
                      ]}
                      color="green"
                    />
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* Quick Suite Tab */}
          <TabsContent value="quick-suite">
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground" data-testid="text-quick-suite-title">Amazon Quick Suite</h2>
                  <p className="text-muted-foreground">All-in-One AI Workspace for Enterprise Productivity</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card className="border-emerald-500/30 bg-emerald-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="w-5 h-5 text-emerald-400" />
                      What is Quick Suite?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Amazon Quick Suite is an all-in-one AI-powered workspace that combines chat, research, 
                      business intelligence, and automation capabilities for rapid enterprise deployment.
                    </p>
                    <FeatureList 
                      items={[
                        "Unified workspace for chat and research",
                        "Built-in BI dashboards and analytics",
                        "Low-code automation workflows",
                        "Pre-built templates for common use cases"
                      ]}
                      color="emerald"
                    />
                  </CardContent>
                </Card>

                <Card className="border-teal-500/30 bg-teal-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Search className="w-5 h-5 text-teal-400" />
                      Key Capabilities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Quick Suite combines chat, analytics, and automation in one unified workspace for 
                      rapid enterprise AI deployment.
                    </p>
                    <FeatureList 
                      items={[
                        "AI-powered chat interface",
                        "Real-time BI dashboards",
                        "Low-code workflow automation",
                        "Integrated research tools"
                      ]}
                      color="teal"
                    />
                  </CardContent>
                </Card>
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Database className="w-5 h-5 text-cyan-400" />
                    Data Source Connectors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <h4 className="font-medium text-cyan-300 mb-2">Storage & Files</h4>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Amazon S3</Badge>
                        <Badge variant="secondary">SharePoint</Badge>
                        <Badge variant="secondary">Google Drive</Badge>
                        <Badge variant="secondary">OneDrive</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-cyan-300 mb-2">Productivity</h4>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Confluence</Badge>
                        <Badge variant="secondary">Notion</Badge>
                        <Badge variant="secondary">Slack</Badge>
                        <Badge variant="secondary">Teams</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-cyan-300 mb-2">Knowledge</h4>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">ServiceNow</Badge>
                        <Badge variant="secondary">Zendesk</Badge>
                        <Badge variant="secondary">Salesforce</Badge>
                        <Badge variant="secondary">Jira</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-cyan-300 mb-2">Databases</h4>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">RDS</Badge>
                        <Badge variant="secondary">Aurora</Badge>
                        <Badge variant="secondary">Redshift</Badge>
                        <Badge variant="secondary">OpenSearch</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-400" />
                      Enterprise Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList 
                      items={[
                        "Document-level access control (ACL)",
                        "Identity-aware responses based on user permissions",
                        "Admin controls for sensitive topics",
                        "Audit logging and compliance reporting",
                        "Data encryption at rest and in transit",
                        "VPC support for network isolation"
                      ]}
                      color="green"
                    />
                  </CardContent>
                </Card>

                <Card className="border-orange-500/30 bg-orange-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Code className="w-5 h-5 text-orange-400" />
                      Automation Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Extend Quick Suite with automation workflows and integrate with your existing tools.
                    </p>
                    <FeatureList 
                      items={[
                        "Visual workflow builder",
                        "Pre-built automation templates",
                        "API integrations",
                        "Scheduled tasks and triggers",
                        "Custom agent actions",
                        "Enterprise connectors"
                      ]}
                      color="orange"
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Buy vs Make Decision Framework */}
              <Card className="border-purple-500/30 bg-purple-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Scale className="w-5 h-5 text-purple-400" />
                    Buy vs Make: Pre-Built Agents Decision Framework
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    When evaluating pre-built agent platforms versus custom development, consider these key factors 
                    and how LLM changes impact your organization.
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden">
                      <thead className="bg-purple-500/10">
                        <tr>
                          <th className="text-left py-2 px-3 font-medium">Factor</th>
                          <th className="text-center py-2 px-3 font-medium">Buy (Pre-Built)</th>
                          <th className="text-center py-2 px-3 font-medium">Make (Custom)</th>
                          <th className="text-left py-2 px-3 font-medium">Decision Tip</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/30">
                        <tr>
                          <td className="py-2 px-3 text-muted-foreground">Time to Value</td>
                          <td className="text-center py-2 px-3 text-green-400">2-4 weeks</td>
                          <td className="text-center py-2 px-3 text-yellow-400">3-6 months</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Buy if POC needed in under 30 days</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 text-muted-foreground">LLM Swap Complexity</td>
                          <td className="text-center py-2 px-3 text-green-400">Vendor handles</td>
                          <td className="text-center py-2 px-3 text-red-400">Full regression testing</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Buy if you expect model upgrades quarterly</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 text-muted-foreground">Total Cost (Year 1)</td>
                          <td className="text-center py-2 px-3 text-yellow-400">$50K-200K</td>
                          <td className="text-center py-2 px-3 text-red-400">$300K-1M+</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Make only if unique IP is strategic</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 text-muted-foreground">Customization Depth</td>
                          <td className="text-center py-2 px-3 text-yellow-400">70-85%</td>
                          <td className="text-center py-2 px-3 text-green-400">100%</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Make if core workflow is truly unique</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 text-muted-foreground">Maintenance Burden</td>
                          <td className="text-center py-2 px-3 text-green-400">0.5 FTE</td>
                          <td className="text-center py-2 px-3 text-red-400">2-4 FTEs</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Buy if AI/ML team is under 5 people</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 text-muted-foreground">Prompt Engineering</td>
                          <td className="text-center py-2 px-3 text-green-400">Pre-optimized</td>
                          <td className="text-center py-2 px-3 text-yellow-400">Requires expertise</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Buy if no dedicated prompt engineers</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Agent Maturity & Performance Metrics */}
              <Card className="border-blue-500/30 bg-blue-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-400" />
                    Agent Maturity & Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Key metrics to evaluate when assessing pre-built agent reliability and accuracy in production deployments.
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden">
                      <thead className="bg-blue-500/10">
                        <tr>
                          <th className="text-left py-2 px-3 font-medium">Metric Category</th>
                          <th className="text-left py-2 px-3 font-medium">Key Metrics</th>
                          <th className="text-center py-2 px-3 font-medium">Target Range</th>
                          <th className="text-left py-2 px-3 font-medium">Evaluation Tip</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/30">
                        <tr>
                          <td className="py-2 px-3 font-medium text-blue-300">Task Completion</td>
                          <td className="py-2 px-3 text-muted-foreground">Success rate, partial completion, failure rate</td>
                          <td className="text-center py-2 px-3 text-green-400">85-95%</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Ask for live deployment stats, not just benchmarks</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-blue-300">Response Accuracy</td>
                          <td className="py-2 px-3 text-muted-foreground">Factual correctness, hallucination rate, citation accuracy</td>
                          <td className="text-center py-2 px-3 text-green-400">90-98%</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Request customer case studies with verified metrics</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-blue-300">Latency</td>
                          <td className="py-2 px-3 text-muted-foreground">p50, p95, p99 response times</td>
                          <td className="text-center py-2 px-3 text-yellow-400">p95 under 3s</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Test with your data volume during evaluation</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-blue-300">Tool Execution</td>
                          <td className="py-2 px-3 text-muted-foreground">Correct tool selection, parameter accuracy</td>
                          <td className="text-center py-2 px-3 text-green-400">92-99%</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Verify with your specific API integrations</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-blue-300">User Satisfaction</td>
                          <td className="py-2 px-3 text-muted-foreground">CSAT, NPS, thumbs up/down ratio</td>
                          <td className="text-center py-2 px-3 text-green-400">4.2+ / 5.0</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Ask for aggregated feedback from similar industries</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-blue-300">Error Recovery</td>
                          <td className="py-2 px-3 text-muted-foreground">Self-correction rate, graceful degradation</td>
                          <td className="text-center py-2 px-3 text-yellow-400">70-85%</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Test edge cases and malformed inputs</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Agent Configurability: Out-of-the-Box vs Customization */}
              <Card className="border-orange-500/30 bg-orange-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Settings className="w-5 h-5 text-orange-400" />
                    Agent Configurability: Out-of-the-Box vs Customization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Understanding the real effort required to deploy and maintain agents. Know where no-code ends and custom development begins.
                  </p>
                  <div className="overflow-x-auto mb-6">
                    <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden">
                      <thead className="bg-orange-500/10">
                        <tr>
                          <th className="text-left py-2 px-3 font-medium">Configuration Type</th>
                          <th className="text-left py-2 px-3 font-medium">Typical Capabilities</th>
                          <th className="text-center py-2 px-3 font-medium">Effort Level</th>
                          <th className="text-left py-2 px-3 font-medium">When You Hit the Limit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/30">
                        <tr>
                          <td className="py-2 px-3 font-medium text-green-400">No-Code Config</td>
                          <td className="py-2 px-3 text-muted-foreground">Prompt templates, persona settings, knowledge base upload, pre-built connectors</td>
                          <td className="text-center py-2 px-3">
                            <Badge variant="secondary" className="bg-green-500/20 text-green-300">Hours</Badge>
                          </td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Need custom data transformations or complex logic</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-yellow-400">Low-Code Config</td>
                          <td className="py-2 px-3 text-muted-foreground">Visual workflow builder, conditional logic, API mapping, custom fields</td>
                          <td className="text-center py-2 px-3">
                            <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300">Days</Badge>
                          </td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Need custom UI, complex orchestration, or new models</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-orange-400">Pro Services</td>
                          <td className="py-2 px-3 text-muted-foreground">Custom agents, bespoke integrations, model fine-tuning, UI customization</td>
                          <td className="text-center py-2 px-3">
                            <Badge variant="secondary" className="bg-orange-500/20 text-orange-300">Weeks</Badge>
                          </td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Need on-premise deployment or regulatory compliance</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-red-400">Custom Dev</td>
                          <td className="py-2 px-3 text-muted-foreground">Full source access, custom models, unique architectures, white-label</td>
                          <td className="text-center py-2 px-3">
                            <Badge variant="secondary" className="bg-red-500/20 text-red-300">Months</Badge>
                          </td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Platform fundamentally cannot support your use case</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <Card className="border-yellow-500/20 bg-yellow-500/5">
                    <CardContent className="pt-4">
                      <h4 className="font-medium text-yellow-300 text-sm mb-2 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Questions to Ask Vendors
                      </h4>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>What percentage of customers require professional services engagement?</li>
                        <li>What is the average time from contract to first production agent?</li>
                        <li>Can you provide examples of requests that exceeded platform capabilities?</li>
                        <li>What is the typical ratio of no-code vs pro-services implementations?</li>
                      </ul>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>

              {/* LLM Change Impact & System Architecture */}
              <Card className="border-cyan-500/30 bg-cyan-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Layers className="w-5 h-5 text-cyan-400" />
                    System Architecture & LLM Change Impact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Understanding how platform layers interact and the downstream impact when LLMs are updated or swapped.
                  </p>
                  <div className="overflow-x-auto mb-6">
                    <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden">
                      <thead className="bg-cyan-500/10">
                        <tr>
                          <th className="text-left py-2 px-3 font-medium">Layer</th>
                          <th className="text-left py-2 px-3 font-medium">Communication Method</th>
                          <th className="text-center py-2 px-3 font-medium">LLM Change Impact</th>
                          <th className="text-left py-2 px-3 font-medium">Integration Tip</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/30">
                        <tr>
                          <td className="py-2 px-3 font-medium text-cyan-300">UI Agent Layer</td>
                          <td className="py-2 px-3 text-muted-foreground">REST API, WebSocket for streaming</td>
                          <td className="text-center py-2 px-3 text-yellow-400">Medium</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Verify API versioning and backward compatibility guarantees</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-cyan-300">Orchestration Layer</td>
                          <td className="py-2 px-3 text-muted-foreground">Internal event bus, async queues</td>
                          <td className="text-center py-2 px-3 text-red-400">High</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Ask about prompt regression testing when models change</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-cyan-300">Tool Execution Layer</td>
                          <td className="py-2 px-3 text-muted-foreground">Function calling API, JSON schemas</td>
                          <td className="text-center py-2 px-3 text-yellow-400">Medium</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Confirm tool schemas are model-agnostic</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-cyan-300">Knowledge/RAG Layer</td>
                          <td className="py-2 px-3 text-muted-foreground">Vector DB queries, embedding APIs</td>
                          <td className="text-center py-2 px-3 text-red-400">High</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Embedding model changes require full re-indexing</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-cyan-300">Workflow Engine</td>
                          <td className="py-2 px-3 text-muted-foreground">Webhook triggers, state machines</td>
                          <td className="text-center py-2 px-3 text-green-400">Low</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Ensure workflows are LLM-independent</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-cyan-300">Data/Database Layer</td>
                          <td className="py-2 px-3 text-muted-foreground">SQL/NoSQL queries, data pipelines</td>
                          <td className="text-center py-2 px-3 text-green-400">Low</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Verify schema stability across model versions</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Custom Component Integration */}
              <Card className="border-indigo-500/30 bg-indigo-500/5 mb-8">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Puzzle className="w-5 h-5 text-indigo-400" />
                    Custom Component Integration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Understand what components customers can bring and integrate with pre-built agent platforms.
                  </p>
                  <div className="overflow-x-auto mb-6">
                    <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden">
                      <thead className="bg-indigo-500/10">
                        <tr>
                          <th className="text-left py-2 px-3 font-medium">Component Type</th>
                          <th className="text-center py-2 px-3 font-medium">BYOC Support</th>
                          <th className="text-left py-2 px-3 font-medium">Integration Method</th>
                          <th className="text-left py-2 px-3 font-medium">Consideration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/30">
                        <tr>
                          <td className="py-2 px-3 font-medium text-indigo-300">Custom LLMs</td>
                          <td className="text-center py-2 px-3 text-yellow-400">Varies</td>
                          <td className="py-2 px-3 text-muted-foreground">OpenAI-compatible API, custom endpoints</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Check if fine-tuned models are supported</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-indigo-300">Vector Databases</td>
                          <td className="text-center py-2 px-3 text-green-400">Common</td>
                          <td className="py-2 px-3 text-muted-foreground">Pinecone, Weaviate, Qdrant, pgvector</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Verify embedding dimension compatibility</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-indigo-300">Custom Tools/APIs</td>
                          <td className="text-center py-2 px-3 text-green-400">Standard</td>
                          <td className="py-2 px-3 text-muted-foreground">OpenAPI spec, custom function definitions</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Check authentication method support (OAuth, API keys)</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-indigo-300">Identity Providers</td>
                          <td className="text-center py-2 px-3 text-green-400">Common</td>
                          <td className="py-2 px-3 text-muted-foreground">SAML, OIDC, SCIM</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Verify attribute mapping for RBAC</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-indigo-300">Observability Stack</td>
                          <td className="text-center py-2 px-3 text-yellow-400">Varies</td>
                          <td className="py-2 px-3 text-muted-foreground">OpenTelemetry, Datadog, Splunk</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Check trace context propagation support</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-medium text-indigo-300">Custom UI Components</td>
                          <td className="text-center py-2 px-3 text-red-400">Limited</td>
                          <td className="py-2 px-3 text-muted-foreground">Embed SDK, iFrame, white-label</td>
                          <td className="py-2 px-3 text-xs text-muted-foreground">Ask about CSS customization depth</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <Card className="border-indigo-500/20 bg-indigo-500/5">
                    <CardContent className="pt-4">
                      <h4 className="font-medium text-indigo-300 text-sm mb-2">API Documentation Access</h4>
                      <p className="text-xs text-muted-foreground mb-2">
                        Critical questions about inter-layer APIs:
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>Are internal APIs documented and accessible for custom integrations?</li>
                        <li>What is the API versioning strategy and deprecation policy?</li>
                        <li>Can customers subscribe to webhooks for real-time event streaming?</li>
                        <li>Is there a sandbox environment for integration testing?</li>
                      </ul>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>

              <Card className="border-emerald-500/30 bg-emerald-500/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-emerald-400" />
                    Quick Suite Pricing
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-lg bg-background/50">
                      <h4 className="font-semibold text-emerald-300 mb-2">Quick Suite Starter</h4>
                      <p className="text-2xl font-bold text-foreground mb-2">$5 <span className="text-sm font-normal text-muted-foreground">per user/month</span></p>
                      <FeatureList 
                        items={[
                          "AI chat interface",
                          "Basic dashboards",
                          "5 workflow automations",
                          "Standard support"
                        ]}
                        color="emerald"
                      />
                    </div>
                    <div className="p-4 rounded-lg bg-background/50">
                      <h4 className="font-semibold text-emerald-300 mb-2">Quick Suite Enterprise</h4>
                      <p className="text-2xl font-bold text-foreground mb-2">$25 <span className="text-sm font-normal text-muted-foreground">per user/month</span></p>
                      <FeatureList 
                        items={[
                          "Everything in Starter",
                          "Unlimited automations",
                          "Advanced analytics",
                          "Priority support"
                        ]}
                        color="emerald"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
