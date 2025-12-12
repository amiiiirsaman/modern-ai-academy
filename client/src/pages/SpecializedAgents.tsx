import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Code, Mic, Bot, Zap, Shield, Clock, DollarSign, CheckCircle, AlertTriangle } from "lucide-react";

const codeAgentPatterns = [
  {
    name: "Direct Execution",
    description: "Simple calculations, data loading, basic transformations - single-step problems",
    useCase: "Clear solutions that don't need iteration"
  },
  {
    name: "Iterative Refinement",
    description: "Run code, observe results, fix errors, iterate until complete",
    useCase: "Complex tasks requiring 3-5 attempts (10 max)"
  },
  {
    name: "Code Review",
    description: "Agent reviews and suggests improvements: idioms, performance, readability",
    useCase: "Code quality improvement and optimization"
  },
  {
    name: "Test-Driven Development",
    description: "Write tests first, then code to pass tests, validate continuously",
    useCase: "Critical functionality, safety-critical code, public APIs"
  },
  {
    name: "Multi-File Generation",
    description: "Generate multiple related files: modules, tests, configs",
    useCase: "Full project scaffolding and complex systems"
  }
];

const sandboxOptions = [
  {
    name: "Docker",
    pros: ["Industry standard", "Production-ready", "High security", "Scalable"],
    cons: ["Setup overhead", "Resource usage"],
    useCase: "Production systems, untrusted code"
  },
  {
    name: "VMs",
    pros: ["Strongest isolation", "Complete separation"],
    cons: ["Higher overhead", "Slower startup", "Higher cost"],
    useCase: "Maximum security requirements"
  },
  {
    name: "Cloud Sandboxes",
    pros: ["No infrastructure", "Easy setup", "Scalable"],
    cons: ["Vendor lock-in", "Cold start latency", "Potential higher cost at scale"],
    useCase: "Rapid prototyping, variable workloads"
  },
  {
    name: "Language-Level",
    pros: ["Fastest", "Lowest overhead", "Simple"],
    cons: ["Weaker isolation", "Language-specific"],
    useCase: "Trusted code, development environments"
  }
];

const voiceOptimizations = [
  { technique: "Streaming STT", improvement: "200-400ms reduction", description: "Process audio as it arrives" },
  { technique: "Streaming TTS", improvement: "300-600ms reduction", description: "Play audio before complete response" },
  { technique: "Parallel Processing", improvement: "200-500ms reduction", description: "Overlap processing stages" },
  { technique: "Predictive Responses", improvement: "<100ms for common queries", description: "Pre-generate frequent responses" },
  { technique: "Model Selection", improvement: "3-6x faster", description: "GPT-4-mini or Claude Haiku for speed" }
];

export default function SpecializedAgents() {
  return (
    <PageLayout>
      <ContentPage
        title="Specialized Agent Types"
        subtitle="Deep dive into Code Agents and Voice Agents - powerful specialized patterns for automation."
        badge="Chapter 16"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced" },
          { label: "Specialized Agents", href: "/advanced/specialized-agents" },
        ]}
      >
        <TLDRBox points={[
          "Code agents: 60-80% time savings for data analysis, 40-60% for software dev, $0.05-2.00 per task",
          "Voice agents: <500ms latency target, $0.02-0.10/min vs $0.50-2.00/min for humans (5-100x savings)",
          "Code agent accuracy: 90%+ on well-defined tasks, 70-85% on complex tasks with iteration",
          "Voice agent market: 40% CAGR, $15B by 2027, 60% of enterprises exploring adoption",
          "Sandboxing is critical: Docker for production, VMs for max security, cloud for prototyping"
        ]} />

        <Tabs defaultValue="code" className="mb-12">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="code" data-testid="tab-code-agents">
              <Code className="w-4 h-4 mr-2" />
              Code Agents
            </TabsTrigger>
            <TabsTrigger value="voice" data-testid="tab-voice-agents">
              <Mic className="w-4 h-4 mr-2" />
              Voice Agents
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="code" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Code className="w-6 h-6 text-cyan-400" />
                Code Agents Overview
              </h2>
              <p className="text-muted-foreground mb-6">
                Code agents don't just suggest code - they write it, run it, observe results, debug errors, and iterate until complete. This powerful feedback loop enables complex automation.
              </p>
              
              <div className="grid gap-4 md:grid-cols-4 mb-8">
                {[
                  { label: "Time Savings", value: "60-80%", desc: "Data analysis tasks" },
                  { label: "Accuracy", value: "90%+", desc: "Well-defined tasks" },
                  { label: "Cost/Task", value: "$0.05-2.00", desc: "Simple to complex" },
                  { label: "Latency", value: "5-60s", desc: "Typical completion" }
                ].map((metric) => (
                  <Card key={metric.label} className="border-border/50 text-center" data-testid={`metric-${metric.label.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6">
                      <p className="text-2xl font-bold text-cyan-400">{metric.value}</p>
                      <p className="font-medium">{metric.label}</p>
                      <p className="text-xs text-muted-foreground">{metric.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4">Code Agent Patterns</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {codeAgentPatterns.map((pattern, idx) => (
                  <Card key={pattern.name} className="border-border/50" data-testid={`card-pattern-${idx}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Badge variant="outline">{idx + 1}</Badge>
                        {pattern.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">{pattern.description}</p>
                      <p className="text-xs text-cyan-400">{pattern.useCase}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-400" />
                Sandboxing Options
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {sandboxOptions.map((option) => (
                  <Card key={option.name} className="border-border/50" data-testid={`card-sandbox-${option.name.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{option.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {option.pros.map((pro) => (
                            <Badge key={pro} variant="outline" className="text-green-400 border-green-500/30">
                              <CheckCircle className="w-3 h-3 mr-1" />{pro}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {option.cons.map((con) => (
                            <Badge key={con} variant="outline" className="text-orange-400 border-orange-500/30">
                              <AlertTriangle className="w-3 h-3 mr-1" />{con}
                            </Badge>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">Best for: {option.useCase}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4">Use Cases & Productivity Gains</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: "Data Analysis", savings: "60-80%", accuracy: "90%+", desc: "Complex analyses at 10x scale" },
                  { name: "Software Development", savings: "40-60%", accuracy: "70-90%", desc: "Feature implementation, 50%+ fewer bugs with TDD" },
                  { name: "Boilerplate Generation", savings: "70-90%", accuracy: "95%+", desc: "Scaffolding, templates, configs" },
                  { name: "DevOps", savings: "40-60%", accuracy: "85%+", desc: "Scripts, deployment, monitoring" },
                  { name: "Scientific Computing", savings: "50-70%", accuracy: "90%+", desc: "Simulations, mathematical problems" },
                  { name: "Web Scraping", savings: "60-80%", accuracy: "80%+", desc: "Adaptive data extraction" }
                ].map((uc) => (
                  <Card key={uc.name} className="border-cyan-500/20 bg-cyan-500/5" data-testid={`card-usecase-${uc.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-2">{uc.name}</h4>
                      <div className="flex gap-2 mb-2">
                        <Badge variant="outline">{uc.savings} savings</Badge>
                        <Badge variant="outline">{uc.accuracy} accuracy</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{uc.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="voice" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Mic className="w-6 h-6 text-purple-400" />
                Voice Agents Overview
              </h2>
              <p className="text-muted-foreground mb-6">
                Voice agents enable natural conversational interfaces. The key challenge is latency - human conversation expects responses within 200-300ms for a natural feel.
              </p>
              
              <div className="grid gap-4 md:grid-cols-4 mb-8">
                {[
                  { label: "Target Latency", value: "<500ms", desc: "Excellent UX" },
                  { label: "Cost/Minute", value: "$0.02-0.10", desc: "STT + TTS + LLM" },
                  { label: "Human Cost", value: "$0.50-2.00", desc: "Per minute" },
                  { label: "Savings", value: "5-100x", desc: "vs human agents" }
                ].map((metric) => (
                  <Card key={metric.label} className="border-border/50 text-center" data-testid={`voice-metric-${metric.label.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6">
                      <p className="text-2xl font-bold text-purple-400">{metric.value}</p>
                      <p className="font-medium">{metric.label}</p>
                      <p className="text-xs text-muted-foreground">{metric.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-400" />
                Latency Breakdown
              </h3>
              <Card className="border-orange-500/20 bg-orange-500/5">
                <CardContent className="pt-6">
                  <div className="grid gap-4 md:grid-cols-4">
                    <div className="text-center">
                      <p className="text-lg font-bold">STT</p>
                      <p className="text-2xl font-bold text-orange-400">100-500ms</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold">Agent Processing</p>
                      <p className="text-2xl font-bold text-orange-400">500-2000ms</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold">TTS</p>
                      <p className="text-2xl font-bold text-orange-400">200-800ms</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold">Total</p>
                      <p className="text-2xl font-bold text-red-400">800-3300ms</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-sm text-muted-foreground">
                      Latency impact: <span className="text-green-400">&lt;500ms excellent</span> | 
                      <span className="text-cyan-400"> 500-1000ms good</span> | 
                      <span className="text-orange-400"> 1000-2000ms noticeable</span> | 
                      <span className="text-red-400"> &gt;2000ms poor</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                Latency Optimizations
              </h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {voiceOptimizations.map((opt) => (
                  <Card key={opt.technique} className="border-border/50" data-testid={`card-optimization-${opt.technique.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-1">{opt.technique}</h4>
                      <p className="text-lg font-bold text-green-400 mb-2">{opt.improvement}</p>
                      <p className="text-xs text-muted-foreground">{opt.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4">Voice Agent Use Cases</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: "Customer Service", metric: "60-80%", desc: "Cost reduction, 90%+ satisfaction for routine queries" },
                  { name: "Virtual Assistants", metric: "24/7", desc: "Always-on support, multi-language" },
                  { name: "Healthcare", metric: "40-60%", desc: "Appointment scheduling, symptom triage" },
                  { name: "Education", metric: "30-50%", desc: "Language learning, tutoring support" },
                  { name: "Accessibility", metric: "100%", desc: "Voice interface for visually impaired" },
                  { name: "Call Centers", metric: "10x", desc: "Handle 10x more volume" }
                ].map((uc) => (
                  <Card key={uc.name} className="border-purple-500/20 bg-purple-500/5" data-testid={`card-voice-usecase-${uc.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-2">{uc.name}</h4>
                      <Badge variant="outline" className="mb-2">{uc.metric}</Badge>
                      <p className="text-xs text-muted-foreground">{uc.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4">Market Trends</h3>
              <Card className="border-purple-500/30 bg-purple-500/5">
                <CardContent className="pt-6">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-400">40%</p>
                      <p className="text-sm text-muted-foreground">CAGR (rapid growth)</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-400">$15B</p>
                      <p className="text-sm text-muted-foreground">Market by 2027</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-400">60%</p>
                      <p className="text-sm text-muted-foreground">Enterprises exploring</p>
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
