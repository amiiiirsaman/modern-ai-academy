import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Package, CheckCircle2, ArrowLeft, Lightbulb, 
  Database, Brain, Target, BarChart3, RefreshCw, 
  DollarSign, Users, TrendingUp, Zap, ArrowRight
} from "lucide-react";

const lifecyclePhases = [
  {
    phase: "1. Data Collection & Preparation",
    duration: "2-6 months",
    description: "Gathering, cleaning, and labeling data for model training",
    activities: ["Identify data sources and requirements", "Build data pipelines and ETL processes", "Data quality assessment and cleaning", "Data labeling (if supervised learning)", "Feature engineering and selection"],
    success: "High-quality, representative dataset ready for training",
    pitfalls: ["Underestimating labeling effort", "Ignoring data quality issues", "Insufficient data volume"]
  },
  {
    phase: "2. Model Training & Development",
    duration: "1-4 months",
    description: "Building and training the AI model on prepared data",
    activities: ["Model architecture selection", "Hyperparameter tuning", "Training runs and experimentation", "Cross-validation", "Bias and fairness testing"],
    success: "Model meets performance thresholds on validation data",
    pitfalls: ["Overfitting to training data", "Ignoring edge cases", "Insufficient experimentation"]
  },
  {
    phase: "3. Evaluation & Validation",
    duration: "2-8 weeks",
    description: "Rigorous testing before production deployment",
    activities: ["Holdout test set evaluation", "A/B testing against baselines", "User acceptance testing", "Security and compliance review", "Performance benchmarking"],
    success: "Model validated for production with documented performance",
    pitfalls: ["Testing only on ideal cases", "Skipping user testing", "Rushing to deployment"]
  },
  {
    phase: "4. Deployment & Integration",
    duration: "2-6 weeks",
    description: "Putting the model into production systems",
    activities: ["Infrastructure provisioning", "API development and documentation", "Integration with existing systems", "Rollout strategy (canary, blue-green)", "Monitoring setup"],
    success: "Model serving predictions reliably at scale",
    pitfalls: ["Insufficient capacity planning", "Poor error handling", "Missing monitoring"]
  },
  {
    phase: "5. Monitoring & Maintenance",
    duration: "Ongoing",
    description: "Continuous observation and improvement of model performance",
    activities: ["Performance metric tracking", "Data drift detection", "Model drift monitoring", "Incident response", "Feedback collection"],
    success: "Sustained model performance with early issue detection",
    pitfalls: ["Reactive instead of proactive", "Ignoring gradual degradation", "No retraining plan"]
  },
  {
    phase: "6. Retraining & Iteration",
    duration: "Quarterly+",
    description: "Updating models to maintain and improve performance",
    activities: ["New data incorporation", "Model retraining on updated data", "A/B testing new vs. old model", "Gradual rollout of new version", "Documentation and versioning"],
    success: "Continuous improvement cycle established",
    pitfalls: ["Infrequent updates", "Breaking changes", "No versioning strategy"]
  }
];

const technicalVsBusinessMetrics = [
  { category: "Model Performance", technical: "Accuracy: 92%", business: "Customer issues resolved correctly: 88%", insight: "Technical accuracy doesn't equal business accuracy due to edge cases" },
  { category: "Speed", technical: "Latency: 200ms p99", business: "User wait time acceptable: 94% say yes", insight: "Perceived speed matters more than raw latency" },
  { category: "Quality", technical: "F1-Score: 0.89", business: "User satisfaction: 4.2/5 stars", insight: "Users care about outcomes, not precision/recall tradeoffs" },
  { category: "Efficiency", technical: "Cost per inference: $0.002", business: "Cost per resolved ticket: $0.45", insight: "Infrastructure costs are a fraction of business value metrics" },
  { category: "Reliability", technical: "Uptime: 99.9%", business: "Tasks completed without human escalation: 78%", insight: "System availability ≠ task completion rate" }
];

const businessMetrics = [
  { metric: "Adoption Rate", definition: "% of eligible users actively using the AI product", target: ">70% within 6 months", measurement: "DAU/WAU/MAU tracking, feature usage analytics" },
  { metric: "Task Completion Rate", definition: "% of AI-initiated tasks completed successfully", target: ">85%", measurement: "End-to-end workflow tracking, completion logs" },
  { metric: "Time Savings", definition: "Hours saved per user per week", target: "Measurable, significant", measurement: "Before/after time studies, user surveys" },
  { metric: "User Satisfaction (NPS/CSAT)", definition: "User perception of AI product value", target: "NPS >40, CSAT >4.0", measurement: "In-app surveys, periodic feedback" },
  { metric: "Error Rate", definition: "% of AI outputs requiring human correction", target: "<15%", measurement: "Correction tracking, escalation logs" },
  { metric: "ROI", definition: "Return on AI investment", target: ">3x within 2 years", measurement: "Cost savings + revenue gains vs. total investment" }
];

const pricingModels = [
  {
    model: "Usage-Based (Per Token/API Call)",
    description: "Charge based on actual consumption of AI resources",
    examples: "OpenAI API ($0.002-$0.06 per 1K tokens), AWS Bedrock (per input/output token)",
    pros: ["Low barrier to entry", "Scales with customer value", "Fair for light users"],
    cons: ["Unpredictable revenue", "Customer cost anxiety", "Complex billing"],
    bestFor: "Developer platforms, API-first products, variable usage patterns"
  },
  {
    model: "Freemium with Premium Features",
    description: "Free tier with usage limits, paid tiers unlock capabilities",
    examples: "ChatGPT Free vs. Plus ($20/mo), Grammarly Free vs. Premium",
    pros: ["Low barrier to try", "Viral growth potential", "Clear upgrade path"],
    cons: ["High free tier costs", "Conversion rate challenges", "Feature gating complexity"],
    bestFor: "Consumer products, PLG motion, mass market applications"
  },
  {
    model: "Seat-Based Licensing",
    description: "Per-user pricing regardless of usage volume",
    examples: "GitHub Copilot ($10-19/user/mo), Notion AI ($10/member/mo)",
    pros: ["Predictable revenue", "Simple to understand", "Aligns with org size"],
    cons: ["May limit adoption", "Shelfware risk", "Doesn't scale with value"],
    bestFor: "Enterprise products, productivity tools, team collaboration"
  },
  {
    model: "Outcome-Based Pricing",
    description: "Charge based on business results achieved",
    examples: "Revenue share on AI-generated sales, per successful resolution",
    pros: ["Aligns with customer value", "Premium pricing possible", "Builds trust"],
    cons: ["Complex measurement", "Revenue timing mismatch", "Attribution challenges"],
    bestFor: "High-value B2B, clear measurable outcomes, trusted partnerships"
  },
  {
    model: "Tiered Subscription",
    description: "Fixed monthly/annual price with usage limits per tier",
    examples: "Jasper ($49-125/mo), Midjourney ($10-60/mo)",
    pros: ["Predictable for both parties", "Clear packaging", "Upsell opportunities"],
    cons: ["May not fit all use cases", "Overage handling", "Tier design complexity"],
    bestFor: "SaaS products, content generation, defined use cases"
  }
];

const pricingFactors = [
  { factor: "Compute Cost", description: "Underlying infrastructure and model inference costs", impact: "Sets pricing floor—must cover costs with margin", example: "GPT-4 costs ~$0.03/1K tokens to run" },
  { factor: "Value Delivered", description: "Business value customer receives from AI", impact: "Sets pricing ceiling—can't exceed value", example: "If AI saves $100/task, can charge up to ~$30/task" },
  { factor: "Competitive Landscape", description: "What alternatives cost and offer", impact: "Constrains pricing range", example: "If competitor is $10/seat, hard to charge $50" },
  { factor: "Customer Segment", description: "Enterprise vs. SMB vs. Consumer", impact: "Different willingness/ability to pay", example: "Enterprise: $50/seat, SMB: $20/seat, Consumer: $10/mo" },
  { factor: "Switching Costs", description: "How hard it is for customers to leave", impact: "Higher switching costs = more pricing power", example: "Embedded AI with proprietary data = higher retention" }
];

export default function ExecutiveAIProduct() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 2 - Chapter 25.5"
        title="AI Product Management & Commercialization"
        description="Navigate the unique lifecycle of AI products, measure success beyond accuracy, and design pricing strategies that capture value."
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
                <RefreshCw className="w-5 h-5 text-emerald-400" />
                Section 1: The AI Product Lifecycle
              </CardTitle>
              <CardDescription>Understanding the unique phases from data to continuous improvement</CardDescription>
            </CardHeader>
          </Card>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 to-teal-500 hidden md:block" />
            <div className="space-y-6">
              {lifecyclePhases.map((phase, idx) => (
                <Card key={idx} className="border-emerald-500/20 md:ml-12" data-testid={`lifecycle-phase-${idx}`}>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="hidden md:flex absolute -left-6 w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 items-center justify-center text-white font-bold">
                        {idx + 1}
                      </div>
                      <div className="md:hidden w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <CardTitle className="text-lg">{phase.phase}</CardTitle>
                          <Badge variant="outline">{phase.duration}</Badge>
                        </div>
                        <CardDescription>{phase.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="p-4 rounded-lg bg-background/50 border border-border">
                        <h4 className="font-medium text-foreground mb-2 text-sm">Key Activities</h4>
                        <ul className="space-y-1">
                          {phase.activities.map((activity, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                          <h4 className="font-medium text-green-400 mb-1 text-sm">Success Criteria</h4>
                          <p className="text-sm text-muted-foreground">{phase.success}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                          <h4 className="font-medium text-amber-400 mb-1 text-sm">Common Pitfalls</h4>
                          <ul className="space-y-1">
                            {phase.pitfalls.map((pitfall, pIdx) => (
                              <li key={pIdx} className="text-sm text-muted-foreground">• {pitfall}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Section 2: Measuring AI Product Success
              </CardTitle>
              <CardDescription>Going beyond technical metrics to business outcomes</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-blue-500/20" data-testid="card-metrics-gap">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                The Technical vs. Business Metrics Gap
              </CardTitle>
              <CardDescription>Why 92% accuracy doesn't mean 92% customer satisfaction</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Technical Metric</TableHead>
                    <TableHead>Business Metric</TableHead>
                    <TableHead>Insight</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {technicalVsBusinessMetrics.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.category}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.technical}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.business}</TableCell>
                      <TableCell className="text-sm italic">{row.insight}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="card-business-metrics">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Key Business Metrics for AI Products
              </CardTitle>
              <CardDescription>What to track to prove AI product value</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {businessMetrics.map((metric, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="font-medium text-foreground">{metric.metric}</h4>
                      <Badge variant="outline" className="text-xs">{metric.target}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{metric.definition}</p>
                    <p className="text-xs text-blue-400">Measurement: {metric.measurement}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-amber-400" />
                Section 3: Pricing & Monetization for AI Products
              </CardTitle>
              <CardDescription>AI-specific pricing models and strategies</CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4">
            {pricingModels.map((model, idx) => (
              <Card key={idx} className="border-amber-500/20" data-testid={`pricing-model-${idx}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{model.model}</CardTitle>
                      <CardDescription>{model.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 rounded-lg bg-background/50 border border-border">
                    <span className="text-sm"><span className="font-medium text-foreground">Examples:</span> <span className="text-muted-foreground">{model.examples}</span></span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                      <h4 className="font-medium text-green-400 mb-2 text-sm">Pros</h4>
                      <ul className="space-y-1">
                        {model.pros.map((pro, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                      <h4 className="font-medium text-red-400 mb-2 text-sm">Cons</h4>
                      <ul className="space-y-1">
                        {model.cons.map((con, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-red-400">•</span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <span className="text-sm"><span className="font-medium text-blue-400">Best For:</span> <span className="text-muted-foreground">{model.bestFor}</span></span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-amber-500/20" data-testid="table-pricing-factors">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                Key Pricing Factors
              </CardTitle>
              <CardDescription>What determines your pricing power</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Factor</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Impact on Pricing</TableHead>
                    <TableHead>Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pricingFactors.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.factor}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.description}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.impact}</TableCell>
                      <TableCell className="text-sm">{row.example}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="font-medium text-foreground mb-2">Executive Takeaway</h4>
                  <p className="text-sm text-muted-foreground">
                    AI products follow a unique lifecycle that doesn't end at deployment—monitoring and retraining are ongoing 
                    requirements, not afterthoughts. Measure success with business metrics (adoption, satisfaction, ROI), not 
                    just technical metrics (accuracy, latency). Price based on value delivered, not just compute costs. Usage-based 
                    pricing aligns incentives but creates revenue unpredictability; seat-based pricing is simpler but may limit 
                    adoption. The best pricing strategy depends on your customer segment, competitive landscape, and go-to-market motion.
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
