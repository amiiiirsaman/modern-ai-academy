import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { CheckCircle, XCircle, Minus, Eye, Code, Layout, Bot, Cloud, Zap, BarChart3, Globe, Server } from "lucide-react";

const observabilityTools = [
  { 
    name: "LangFuse", 
    description: "Open-source observability platform specifically designed for LLM applications.",
    features: ["Trace visualization", "Prompt management", "Cost tracking", "Evaluations", "Dataset management"],
    pricing: "Open source + Cloud tier",
    bestFor: "Teams wanting open-source with optional managed hosting",
    awsIntegration: "Manual via API",
    considerations: "Requires self-hosting for full control"
  },
  { 
    name: "LangSmith", 
    description: "LangChain's native observability and debugging platform for LLM apps.",
    features: ["LangChain integration", "Trace debugging", "Prompt hub", "Testing", "Evaluations"],
    pricing: "Free tier + paid tiers",
    bestFor: "Teams already using LangChain",
    awsIntegration: "Via LangChain connector",
    considerations: "Tightly coupled with LangChain ecosystem"
  },
  { 
    name: "Arize Phoenix", 
    description: "Open-source ML observability with strong LLM tracing capabilities.",
    features: ["Trace visualization", "Span analysis", "Embeddings analysis", "Evals", "Export to S3"],
    pricing: "Open source",
    bestFor: "Teams with existing ML observability needs",
    awsIntegration: "S3 export, CloudWatch metrics",
    considerations: "Broader ML focus, not LLM-specific"
  },
  { 
    name: "AWS CloudWatch + X-Ray", 
    description: "Native AWS observability with built-in Bedrock AgentCore integration.",
    features: ["Distributed tracing", "Metrics", "Logs", "Alarms", "Dashboards"],
    pricing: "Pay per use",
    bestFor: "AWS-native workloads and AgentCore deployments",
    awsIntegration: "Native, zero-config with AgentCore",
    considerations: "Best choice for production AWS deployments"
  }
];

const agenticFrameworks = [
  {
    name: "Strands Agents",
    tagline: "AWS's lightweight production framework",
    pros: ["Minimal boilerplate", "Native AWS integration", "Production-ready", "Type-safe", "Built-in streaming"],
    cons: ["Newer ecosystem", "Fewer community examples"],
    codeLines: "5-10 lines for basic agent",
    learningCurve: "Low",
    productionReady: true,
    awsNative: true
  },
  {
    name: "LangChain",
    tagline: "Comprehensive but complex framework",
    pros: ["Large ecosystem", "Extensive documentation", "Many integrations", "Active community"],
    cons: ["High learning curve", "Verbose abstractions", "Breaking changes", "Over-engineered for simple tasks"],
    codeLines: "50-100+ lines for basic agent",
    learningCurve: "High",
    productionReady: true,
    awsNative: false
  },
  {
    name: "AutoGen",
    tagline: "Microsoft's multi-agent conversation framework",
    pros: ["Multi-agent focus", "Conversation patterns", "Human-in-the-loop"],
    cons: ["Limited production tooling", "Azure-focused", "Less AWS integration"],
    codeLines: "30-50 lines for basic agent",
    learningCurve: "Medium",
    productionReady: false,
    awsNative: false
  },
  {
    name: "CrewAI",
    tagline: "Role-based multi-agent orchestration",
    pros: ["Intuitive role-based design", "Good for team workflows", "Clean abstractions"],
    cons: ["Less flexible", "Limited tool ecosystem", "Smaller community"],
    codeLines: "20-40 lines for basic agent",
    learningCurve: "Medium",
    productionReady: true,
    awsNative: false
  }
];

const frontendTools = [
  {
    name: "Streamlit",
    description: "Python framework for building data apps quickly with minimal frontend code.",
    pros: ["Rapid prototyping", "Python-native", "Built-in widgets", "No JS required", "Hot reload"],
    cons: ["Limited customization", "Performance at scale", "State management quirks", "Not ideal for complex UIs"],
    bestFor: "Data scientists building internal tools and demos",
    deployment: "Streamlit Cloud, Heroku, AWS (EC2, ECS)",
    awsIntegration: "Manual deployment required"
  },
  {
    name: "Gradio",
    description: "Python library for building ML demos with automatic UI generation.",
    pros: ["ML-focused components", "Hugging Face integration", "Easy sharing", "API generation"],
    cons: ["Limited to ML use cases", "Less customizable than Streamlit", "Scaling challenges"],
    bestFor: "ML model demos and Hugging Face integrations",
    deployment: "Hugging Face Spaces, AWS",
    awsIntegration: "Manual deployment required"
  },
  {
    name: "Flask/FastAPI",
    description: "Python web frameworks for building custom APIs and UIs.",
    pros: ["Full control", "Production-ready", "Async support (FastAPI)", "OpenAPI docs"],
    cons: ["Requires frontend knowledge", "More code to write", "HTML/CSS/JS needed for UI"],
    bestFor: "Production APIs and custom web applications",
    deployment: "AWS Lambda, ECS, EC2, App Runner",
    awsIntegration: "Excellent with API Gateway, Lambda"
  },
  {
    name: "React + Vite",
    description: "Modern JavaScript stack for building production web applications.",
    pros: ["Full customization", "Massive ecosystem", "Best performance", "Component reuse"],
    cons: ["Requires JS expertise", "Separate frontend/backend", "More setup required"],
    bestFor: "Production applications with rich user experiences",
    deployment: "S3 + CloudFront, Amplify, Vercel",
    awsIntegration: "Excellent with Amplify, CloudFront, S3"
  }
];

const StatusIcon = ({ value }: { value: boolean | string }) => {
  if (typeof value === "boolean") {
    return value ? 
      <CheckCircle className="w-5 h-5 text-green-400" /> : 
      <XCircle className="w-5 h-5 text-red-400" />;
  }
  return <Minus className="w-5 h-5 text-muted-foreground" />;
};

export default function ToolsComparison() {
  return (
    <PageLayout>
      <ContentPage
        title="Tools Comparison Guide"
        subtitle="Compare observability platforms, agentic frameworks, and frontend tools for building AI applications."
        badge="Decision Guide"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/tools-comparison" },
          { label: "Tools Comparison", href: "/tools-comparison" },
        ]}
      >
        <TLDRBox points={[
          "For AWS production: Use Strands + AgentCore + CloudWatch/X-Ray for best integration",
          "For prototyping: Streamlit or Gradio get you moving fast, LangChain if you need flexibility",
          "For observability: AWS native tools for production, LangFuse for open-source flexibility",
          "Always choose based on your team's skills and production requirements"
        ]} />

        <Tabs defaultValue="observability" className="mb-8">
          <TabsList className="mb-6">
            <TabsTrigger value="observability" className="gap-2" data-testid="tab-observability">
              <Eye className="w-4 h-4" />
              Observability
            </TabsTrigger>
            <TabsTrigger value="agentic" className="gap-2" data-testid="tab-agentic">
              <Bot className="w-4 h-4" />
              Agentic Frameworks
            </TabsTrigger>
            <TabsTrigger value="frontend" className="gap-2" data-testid="tab-frontend">
              <Layout className="w-4 h-4" />
              Frontend Tools
            </TabsTrigger>
          </TabsList>

          <TabsContent value="observability">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Observability Platform Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Observability is critical for production AI agents. Compare platforms for tracing, debugging, and monitoring LLM applications.
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                {observabilityTools.map((tool) => (
                  <Card key={tool.name} className="border-border/50" data-testid={`card-tool-${tool.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Eye className="w-5 h-5 text-purple-400" />
                          {tool.name}
                        </CardTitle>
                        <Badge variant="outline">{tool.pricing}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-1">Key Features</h4>
                          <div className="flex flex-wrap gap-1">
                            {tool.features.map((feature) => (
                              <Badge key={feature} variant="secondary" className="text-xs">{feature}</Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-1">Best For</h4>
                          <p className="text-sm">{tool.bestFor}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-1">AWS Integration</h4>
                          <p className="text-sm">{tool.awsIntegration}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-green-500/30 bg-green-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Cloud className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-green-300 mb-1">AWS Recommendation</h4>
                      <p className="text-sm text-muted-foreground">
                        For production AWS deployments, CloudWatch + X-Ray provides zero-config observability with AgentCore. 
                        Use LangFuse for development and debugging if you need more detailed LLM-specific traces.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="agentic">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Agentic Framework Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Choose the right framework based on your team's expertise, production requirements, and AWS integration needs.
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                {agenticFrameworks.map((framework) => (
                  <Card key={framework.name} className="border-border/50" data-testid={`card-framework-${framework.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Bot className="w-5 h-5 text-blue-400" />
                          {framework.name}
                        </CardTitle>
                        <div className="flex gap-2">
                          {framework.awsNative && <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">AWS Native</Badge>}
                          {framework.productionReady && <Badge className="bg-green-500/20 text-green-300 border-green-500/30">Production Ready</Badge>}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{framework.tagline}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 mb-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Learning Curve:</span>
                            <span className={`ml-2 font-medium ${
                              framework.learningCurve === "Low" ? "text-green-400" :
                              framework.learningCurve === "Medium" ? "text-yellow-400" : "text-red-400"
                            }`}>{framework.learningCurve}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Basic Agent:</span>
                            <span className="ml-2 font-medium">{framework.codeLines}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-medium text-green-400 uppercase mb-2">Pros</h4>
                          <ul className="text-sm space-y-1">
                            {framework.pros.slice(0, 3).map((pro) => (
                              <li key={pro} className="flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                                <span className="text-muted-foreground">{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium text-red-400 uppercase mb-2">Cons</h4>
                          <ul className="text-sm space-y-1">
                            {framework.cons.slice(0, 3).map((con) => (
                              <li key={con} className="flex items-center gap-2">
                                <XCircle className="w-3 h-3 text-red-400 flex-shrink-0" />
                                <span className="text-muted-foreground">{con}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-purple-300 mb-1">When to Choose Strands</h4>
                      <p className="text-sm text-muted-foreground">
                        If you're building on AWS and want the fastest path to production, Strands + AgentCore is the recommended stack.
                        It provides native integration with Bedrock models, built-in observability, and enterprise-grade security out of the box.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="frontend">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Frontend & UI Tool Comparison</h2>
              <p className="text-muted-foreground mb-6">
                Choose the right frontend approach based on your team's skills, timeline, and production requirements.
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                {frontendTools.map((tool) => (
                  <Card key={tool.name} className="border-border/50" data-testid={`card-frontend-${tool.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Layout className="w-5 h-5 text-cyan-400" />
                        {tool.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="text-xs font-medium text-green-400 uppercase mb-2">Pros</h4>
                          <ul className="text-sm space-y-1">
                            {tool.pros.slice(0, 3).map((pro) => (
                              <li key={pro} className="flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                                <span className="text-muted-foreground">{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium text-red-400 uppercase mb-2">Cons</h4>
                          <ul className="text-sm space-y-1">
                            {tool.cons.slice(0, 3).map((con) => (
                              <li key={con} className="flex items-center gap-2">
                                <XCircle className="w-3 h-3 text-red-400 flex-shrink-0" />
                                <span className="text-muted-foreground">{con}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Best For:</span>
                          <span className="ml-2">{tool.bestFor}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">AWS:</span>
                          <span className="ml-2">{tool.awsIntegration}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5 mt-6">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-cyan-300 mb-1">Choosing the Right Tool</h4>
                      <p className="text-sm text-muted-foreground">
                        For rapid AI prototyping, start with Streamlit or Gradio. For production applications with rich UX,
                        React + Vite or Flask/FastAPI with a frontend gives you full control. Consider your team's JavaScript
                        vs Python expertise when making this decision.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Decision Matrix</h2>
          
          <Card className="border-border/50 overflow-x-auto">
            <CardContent className="pt-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 font-medium">Scenario</th>
                    <th className="text-left py-2 px-3 font-medium">Recommended Stack</th>
                    <th className="text-left py-2 px-3 font-medium">Why</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">AWS Production Deployment</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Strands</Badge>
                        <Badge variant="secondary">AgentCore</Badge>
                        <Badge variant="secondary">CloudWatch</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Native integration, zero-config observability, enterprise security</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">Rapid Prototyping</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Streamlit</Badge>
                        <Badge variant="secondary">LangChain</Badge>
                        <Badge variant="secondary">LangFuse</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Fast iteration, rich ecosystem, detailed debugging</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">Multi-Agent System</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Strands + MCP</Badge>
                        <Badge variant="secondary">AgentCore</Badge>
                        <Badge variant="secondary">X-Ray</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Orchestration patterns, distributed tracing, tool sharing</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-3">ML Team Demo</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Gradio</Badge>
                        <Badge variant="secondary">HuggingFace</Badge>
                        <Badge variant="secondary">Arize</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">ML-focused components, easy sharing, model monitoring</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3">Enterprise SaaS Product</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">React</Badge>
                        <Badge variant="secondary">FastAPI</Badge>
                        <Badge variant="secondary">Strands</Badge>
                        <Badge variant="secondary">CloudWatch</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted-foreground">Full customization, scalable architecture, production-grade</td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
