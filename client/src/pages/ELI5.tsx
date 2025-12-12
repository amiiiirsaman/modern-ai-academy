import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { 
  Calculator, Brain, Bot, ArrowRight, Target, Zap, 
  MessageSquare, Wrench, Building, TrendingUp, Users,
  CheckCircle, XCircle, Clock, DollarSign, Shield
} from "lucide-react";

const evolutionData = [
  {
    era: "Traditional ML",
    years: "2000-2020",
    icon: Calculator,
    color: "blue",
    analogy: "A very smart calculator",
    whatItDoes: "Analyzes data and finds patterns to make predictions",
    examples: [
      "Predict if a customer will leave (churn prediction)",
      "Detect fraudulent credit card transactions",
      "Recommend products you might like",
      "Sort emails as spam or not spam"
    ],
    strengths: [
      "Very accurate for specific tasks",
      "Fast and efficient",
      "Explainable decisions",
      "Works with structured data"
    ],
    limitations: [
      "Each task needs a separate model",
      "Requires lots of labeled data",
      "Can't handle new situations",
      "Can't understand language"
    ],
    businessValue: "Automates repetitive analytical tasks with high accuracy"
  },
  {
    era: "Generative AI",
    years: "2020-2024",
    icon: Brain,
    color: "purple",
    analogy: "A brilliant intern who has read everything",
    whatItDoes: "Understands and generates human language, images, and code",
    examples: [
      "Write emails and reports",
      "Summarize long documents",
      "Answer questions about any topic",
      "Generate images from descriptions"
    ],
    strengths: [
      "Understands natural language",
      "One model, many tasks",
      "No labeled data needed",
      "Creative and flexible"
    ],
    limitations: [
      "Only responds when asked",
      "Can make things up (hallucinations)",
      "No memory between conversations",
      "Can't take actions in the real world"
    ],
    businessValue: "Transforms how we interact with information and content creation"
  },
  {
    era: "Agentic AI",
    years: "2024+",
    icon: Bot,
    color: "green",
    analogy: "An autonomous employee who can think and act",
    whatItDoes: "Plans, reasons, and takes actions to complete complex tasks independently",
    examples: [
      "Research a topic and create a full report",
      "Handle customer support tickets end-to-end",
      "Monitor systems and fix problems automatically",
      "Coordinate multiple tasks to achieve a goal"
    ],
    strengths: [
      "Works autonomously on complex tasks",
      "Remembers context and learns",
      "Uses tools and takes actions",
      "Handles multi-step workflows"
    ],
    limitations: [
      "Needs careful guardrails",
      "More complex to deploy",
      "Requires monitoring",
      "Higher compute costs"
    ],
    businessValue: "Automates knowledge work and complex decision-making at scale"
  }
];

const comparisonMatrix = [
  { dimension: "Task Complexity", ml: "Single prediction", genai: "Single interaction", agentic: "Multi-step workflows" },
  { dimension: "Human Involvement", ml: "Train once, run forever", genai: "Prompt for each query", agentic: "Set goals, agent executes" },
  { dimension: "Flexibility", ml: "Fixed to trained task", genai: "Any language task", agentic: "Any knowledge task" },
  { dimension: "Memory", ml: "None", genai: "Within conversation", agentic: "Persistent long-term" },
  { dimension: "Actions", ml: "Returns predictions", genai: "Returns text/content", agentic: "Interacts with systems" },
  { dimension: "Learning", ml: "Needs retraining", genai: "Prompt engineering", agentic: "Continuous adaptation" },
];

const businessCases = [
  {
    scenario: "Predict which leads will convert",
    solution: "Traditional ML",
    reason: "Clear prediction task with historical data",
    icon: Target
  },
  {
    scenario: "Generate personalized marketing emails",
    solution: "Generative AI",
    reason: "Creative content generation from prompts",
    icon: MessageSquare
  },
  {
    scenario: "Handle customer returns end-to-end",
    solution: "Agentic AI",
    reason: "Multi-step process requiring decisions and actions",
    icon: Bot
  },
  {
    scenario: "Detect anomalies in sensor data",
    solution: "Traditional ML",
    reason: "Pattern recognition in numerical data",
    icon: Calculator
  },
  {
    scenario: "Summarize quarterly earnings calls",
    solution: "Generative AI",
    reason: "Text understanding and summarization",
    icon: Brain
  },
  {
    scenario: "Research competitors and create strategy report",
    solution: "Agentic AI",
    reason: "Complex research requiring multiple steps and synthesis",
    icon: Building
  }
];

export default function ELI5() {
  return (
    <PageLayout>
      <ContentPage
        title="Agentic AI for Executives"
        subtitle="Understand the evolution of AI technologies and when to use each approach for maximum business impact."
        badge="Executive Summary"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/eli5" },
          { label: "Agentic AI for Executives", href: "/platform/eli5" },
        ]}
      >
        <TLDRBox points={[
          "Traditional ML = Smart calculators for specific predictions (fraud, churn, recommendations)",
          "Generative AI = Brilliant interns who can read, write, and answer questions",
          "Agentic AI = Autonomous employees who plan, reason, and take actions independently",
          "Most enterprises need all three - the key is knowing which to use when"
        ]} />

        <Tabs defaultValue="evolution" className="mb-8">
          <TabsList className="mb-6">
            <TabsTrigger value="evolution" className="gap-2" data-testid="tab-evolution">
              <TrendingUp className="w-4 h-4" />
              Evolution
            </TabsTrigger>
            <TabsTrigger value="comparison" className="gap-2" data-testid="tab-comparison">
              <Target className="w-4 h-4" />
              Comparison
            </TabsTrigger>
            <TabsTrigger value="when-to-use" className="gap-2" data-testid="tab-when-to-use">
              <Zap className="w-4 h-4" />
              When to Use
            </TabsTrigger>
          </TabsList>

          <TabsContent value="evolution">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground">The Three Eras of AI</h2>
              
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 hidden md:block" />
                
                <div className="space-y-8">
                  {evolutionData.map((era, index) => {
                    const Icon = era.icon;
                    const colorClasses = {
                      blue: "border-blue-500/30 bg-blue-500/5",
                      purple: "border-purple-500/30 bg-purple-500/5",
                      green: "border-green-500/30 bg-green-500/5"
                    };
                    const iconColors = {
                      blue: "text-blue-400 bg-blue-500/20",
                      purple: "text-purple-400 bg-purple-500/20",
                      green: "text-green-400 bg-green-500/20"
                    };
                    
                    return (
                      <div key={era.era} className="relative md:pl-20" data-testid={`card-era-${era.era.toLowerCase().replace(/\s+/g, '-')}`}>
                        <div className={`absolute left-5 w-6 h-6 rounded-full ${iconColors[era.color as keyof typeof iconColors]} flex items-center justify-center hidden md:flex`}>
                          <Icon className="w-3 h-3" />
                        </div>
                        
                        <Card className={colorClasses[era.color as keyof typeof colorClasses]}>
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <CardTitle className="text-xl flex items-center gap-3">
                                <Icon className={`w-6 h-6 ${iconColors[era.color as keyof typeof iconColors].split(' ')[0]} md:hidden`} />
                                {era.era}
                              </CardTitle>
                              <Badge variant="outline">{era.years}</Badge>
                            </div>
                            <p className="text-lg font-medium mt-2">Think of it as: "{era.analogy}"</p>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground mb-4">{era.whatItDoes}</p>
                            
                            <div className="grid gap-4 md:grid-cols-2 mb-4">
                              <div>
                                <h4 className="text-sm font-medium text-foreground mb-2">Real Examples</h4>
                                <ul className="text-sm space-y-1">
                                  {era.examples.map((example) => (
                                    <li key={example} className="flex items-start gap-2 text-muted-foreground">
                                      <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0 text-muted-foreground" />
                                      {example}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="text-sm font-medium text-green-400 mb-2">Strengths</h4>
                                  <ul className="text-sm space-y-1">
                                    {era.strengths.slice(0, 3).map((s) => (
                                      <li key={s} className="flex items-start gap-2 text-muted-foreground">
                                        <CheckCircle className="w-3 h-3 mt-1 flex-shrink-0 text-green-400" />
                                        {s}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="text-sm font-medium text-red-400 mb-2">Limitations</h4>
                                  <ul className="text-sm space-y-1">
                                    {era.limitations.slice(0, 3).map((l) => (
                                      <li key={l} className="flex items-start gap-2 text-muted-foreground">
                                        <XCircle className="w-3 h-3 mt-1 flex-shrink-0 text-red-400" />
                                        {l}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                            
                            <div className="border-t border-border pt-3 mt-3">
                              <div className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-yellow-400" />
                                <span className="text-sm font-medium">Business Value:</span>
                                <span className="text-sm text-muted-foreground">{era.businessValue}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="comparison">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Side-by-Side Comparison</h2>
              
              <Card className="border-border/50 overflow-x-auto">
                <CardContent className="pt-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-3 font-medium">Dimension</th>
                        <th className="text-left py-3 px-3 font-medium">
                          <div className="flex items-center gap-2">
                            <Calculator className="w-4 h-4 text-blue-400" />
                            Traditional ML
                          </div>
                        </th>
                        <th className="text-left py-3 px-3 font-medium">
                          <div className="flex items-center gap-2">
                            <Brain className="w-4 h-4 text-purple-400" />
                            Generative AI
                          </div>
                        </th>
                        <th className="text-left py-3 px-3 font-medium">
                          <div className="flex items-center gap-2">
                            <Bot className="w-4 h-4 text-green-400" />
                            Agentic AI
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonMatrix.map((row, index) => (
                        <tr key={row.dimension} className={index < comparisonMatrix.length - 1 ? "border-b border-border/50" : ""}>
                          <td className="py-3 px-3 font-medium">{row.dimension}</td>
                          <td className="py-3 px-3 text-muted-foreground">{row.ml}</td>
                          <td className="py-3 px-3 text-muted-foreground">{row.genai}</td>
                          <td className="py-3 px-3 text-muted-foreground">{row.agentic}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-3 mt-6">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-blue-400" />
                      Traditional ML
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Best for: High-volume, repetitive predictions where accuracy is critical
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span>Millisecond response times</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm mt-1">
                      <DollarSign className="w-4 h-4 text-blue-400" />
                      <span>Lowest cost per prediction</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-400" />
                      Generative AI
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Best for: Content creation, summarization, Q&A, and flexible language tasks
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-purple-400" />
                      <span>1-10 second responses</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm mt-1">
                      <DollarSign className="w-4 h-4 text-purple-400" />
                      <span>Moderate cost per query</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Bot className="w-5 h-5 text-green-400" />
                      Agentic AI
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Best for: Complex workflows, research, and tasks requiring judgment and action
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-green-400" />
                      <span>Minutes to hours for complex tasks</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm mt-1">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      <span>Higher cost, highest value</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="when-to-use">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Choosing the Right Approach</h2>
              <p className="text-muted-foreground mb-6">
                Match your business scenario to the right AI technology for maximum impact and ROI.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {businessCases.map((bCase) => {
                  const Icon = bCase.icon;
                  const solutionColors = {
                    "Traditional ML": "border-blue-500/30 bg-blue-500/5",
                    "Generative AI": "border-purple-500/30 bg-purple-500/5",
                    "Agentic AI": "border-green-500/30 bg-green-500/5"
                  };
                  const badgeColors = {
                    "Traditional ML": "bg-blue-500/20 text-blue-300 border-blue-500/30",
                    "Generative AI": "bg-purple-500/20 text-purple-300 border-purple-500/30",
                    "Agentic AI": "bg-green-500/20 text-green-300 border-green-500/30"
                  };
                  
                  return (
                    <Card 
                      key={bCase.scenario} 
                      className={solutionColors[bCase.solution as keyof typeof solutionColors]}
                      data-testid={`card-case-${bCase.scenario.toLowerCase().replace(/\s+/g, '-').slice(0, 30)}`}
                    >
                      <CardHeader className="pb-2">
                        <Badge className={`w-fit ${badgeColors[bCase.solution as keyof typeof badgeColors]}`}>
                          {bCase.solution}
                        </Badge>
                        <CardTitle className="text-base flex items-center gap-2 mt-2">
                          <Icon className="w-5 h-5 text-muted-foreground" />
                          {bCase.scenario}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{bCase.reason}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5 mt-6">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-cyan-400" />
                    The Decision Framework
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-blue-400 font-bold">1</span>
                      </div>
                      <div>
                        <h4 className="font-medium leading-8">Is it a prediction task with historical data?</h4>
                        <p className="text-sm text-muted-foreground">
                          If yes, consider Traditional ML. It's faster, cheaper, and more accurate for specific predictions.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-purple-400 font-bold">2</span>
                      </div>
                      <div>
                        <h4 className="font-medium leading-8">Does it require understanding or generating language/content?</h4>
                        <p className="text-sm text-muted-foreground">
                          If yes and it's a single-step task, Generative AI is the right choice.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-400 font-bold">3</span>
                      </div>
                      <div>
                        <h4 className="font-medium leading-8">Does it require multiple steps, decisions, or actions?</h4>
                        <p className="text-sm text-muted-foreground">
                          If the task needs planning, tool usage, or autonomous execution, Agentic AI is the answer.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways for Executives</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-400" />
                  Investment Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Don't replace working ML systems - they're still the best for specific predictions
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Layer GenAI for new use cases involving language and content
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Pilot Agentic AI for high-value, complex workflows
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  The Path Forward
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    82% of enterprises plan to deploy agents in the next 1-3 years
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    Start with well-defined use cases and clear success metrics
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-3 h-3 mt-1.5 flex-shrink-0" />
                    AWS provides the complete platform from POC to production
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
