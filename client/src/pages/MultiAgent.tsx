import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FeatureList from "@/components/FeatureList";
import { Bot, Brain, Wrench, Database, FileText, Users, ArrowRight, Network, Code, Zap, MessageSquare, Info, Target } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import RelatedContent from "@/components/RelatedContent";

export default function MultiAgent() {
  return (
    <PageLayout>
      <ContentPage
        title="Multi-Agent Systems"
        subtitle="Building collaborative agent architectures where specialized agents work together to solve complex problems."
        badge="Session 3: Multi-Agent Systems in Practice"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/multi-agent" },
          { label: "Multi-Agent Systems", href: "/architecture/multi-agent" },
        ]}
      >
        <TLDRBox points={[
          "Multi-agent systems use specialized agents that collaborate on complex problems",
          "Start with 2-3 agents with clear, single responsibilities before adding complexity",
          "The orchestrator's system prompt is critical - invest time crafting coordination instructions",
          "Use parallel workflows for independent tasks, sequential for dependent tasks"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">What are AI Agents?</h2>
          <p className="text-muted-foreground mb-6">
            Autonomous software systems that leverage AI to reason, plan, and complete tasks on behalf of humans or systems.
          </p>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-8">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-4">Core Components of an AI Agent</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex gap-3">
                  <Brain className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-medium">Agent "Brain" (LLM)</h5>
                    <p className="text-sm text-muted-foreground">The core reasoning engine for understanding requests, formulating plans, and making decisions</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Network className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-medium">Agent Orchestrator</h5>
                    <p className="text-sm text-muted-foreground">The central processing unit that receives prompts, coordinates tasks, and manages lifecycle</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <h3 className="text-xl font-semibold mb-4 text-foreground">Three Fundamental Capabilities</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-400" />
                  Plan & Reason
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Break down complex goals into manageable steps, handle dependencies, and adapt based on new information.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-blue-400" />
                  Interact with Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Connect to external systems, APIs, and data sources to go beyond internal knowledge and affect the real world.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-green-400" />
                  Store Memory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Remember previous conversations and learned information to inform future interactions and personalize over time.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">AWS Partner Ecosystem</h2>
          <p className="text-muted-foreground mb-6">
            A rapidly expanding ecosystem of partners providing agent-related solutions on the AWS Marketplace.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Pre-built Agents", desc: "Ready-to-deploy agents for specific business functions", examples: "Anthropic, Automation Anywhere, Karini" },
              { title: "Agent Tools", desc: "Specialized tools for new capabilities like web search", examples: "Brave, Confluent, Saviynt" },
              { title: "Agent Dev Solutions", desc: "Platforms simplifying agent building and deployment", examples: "Accenture, Agentforce, Lyzr" },
              { title: "Professional Services", desc: "Consulting for complex agent system design", examples: "Deloitte, Genpact, IBM" },
              { title: "Software Solutions", desc: "Enterprise software with embedded agentic capabilities", examples: "ServiceNow, Snowflake" },
            ].map((category) => (
              <Card key={category.title} className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{category.desc}</p>
                  <Badge variant="outline" className="text-xs">{category.examples}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Use Case: Investment Research Agent</h2>
          <p className="text-muted-foreground mb-6">
            A detailed walkthrough of a multi-agent system designed for investment research at a fictional "ABC Bank."
          </p>
          
          <Card className="border-border/50 mb-8">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-4">Multi-Agent Architecture Components</h4>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <Users className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Front-End Application</h5>
                    <p className="text-xs text-muted-foreground">User interface for analyst queries</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <Network className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Gateway</h5>
                    <p className="text-xs text-muted-foreground">Routes requests to appropriate agents</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <Bot className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Orchestrator Agent</h5>
                    <p className="text-xs text-muted-foreground">Coordinates all specialized agents</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <FileText className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium">News Agent</h5>
                    <p className="text-xs text-muted-foreground">Gathers real-time news and sentiment</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <Database className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Financial KB</h5>
                    <p className="text-xs text-muted-foreground">RAG with SEC filings and reports</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <Brain className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Quant Analysis Agent</h5>
                    <p className="text-xs text-muted-foreground">Financial calculations and modeling</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <h3 className="text-xl font-semibold mb-4 text-foreground">The Workflow: A Collaborative Process</h3>
          <div className="space-y-4">
            {[
              { step: 1, title: "Query", desc: "Analyst asks: 'Generate a report on the financial health and market outlook for Company X.'" },
              { step: 2, title: "Orchestration", desc: "Orchestrator Agent creates a plan: Get news (News Agent), analyze earnings (Quant Agent), synthesize report (Report Writer)." },
              { step: 3, title: "Parallel Execution", desc: "News Agent searches for articles; Quant Agent retrieves financials and calculates P/E ratio, debt-to-equity, revenue growth." },
              { step: 4, title: "Synthesis", desc: "Orchestrator collects structured outputs from both specialized agents." },
              { step: 5, title: "Generation", desc: "Report Writer Agent generates a coherent, human-readable research report." },
              { step: 6, title: "Delivery", desc: "Final report delivered to analyst through the front-end application." },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-bold text-purple-400">{item.step}</span>
                </div>
                <div>
                  <h4 className="font-medium leading-8">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Code className="w-6 h-6 text-purple-400" />
            Python Implementation
          </h2>
          <p className="text-muted-foreground mb-6">
            Complete code examples for building the Investment Research multi-agent system using Strands Agents framework.
          </p>

          <Tabs defaultValue="agents" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="agents" data-testid="tab-agents">
                <Bot className="w-4 h-4 mr-2" />
                Specialist Agents
              </TabsTrigger>
              <TabsTrigger value="orchestrator" data-testid="tab-orchestrator">
                <Network className="w-4 h-4 mr-2" />
                Orchestrator
              </TabsTrigger>
              <TabsTrigger value="messaging" data-testid="tab-messaging">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message Passing
              </TabsTrigger>
              <TabsTrigger value="execution" data-testid="tab-execution">
                <Zap className="w-4 h-4 mr-2" />
                Full Execution
              </TabsTrigger>
            </TabsList>

            <TabsContent value="agents">
              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Define Specialist Agents</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Create specialized agents with focused capabilities and custom tools.
                  </p>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
                    <code className="text-muted-foreground">{`from strands import Agent, tool
from strands.models import BedrockModel

# News Agent - Gathers market news and sentiment
@tool
def search_news(company: str, days: int = 7) -> dict:
    """Search recent news articles for a company."""
    # Integration with news API
    return {
        "articles": [...],
        "sentiment_score": 0.72,
        "key_events": ["earnings_beat", "new_product_launch"]
    }

news_agent = Agent(
    model=BedrockModel("anthropic.claude-sonnet-4-20250514"),
    system_prompt="""You are a financial news analyst.
    Gather and summarize relevant news for investment research.
    Focus on market-moving events and sentiment analysis.""",
    tools=[search_news]
)

# Quant Analysis Agent - Financial calculations
@tool
def get_financials(ticker: str) -> dict:
    """Retrieve financial data from SEC filings."""
    return {
        "pe_ratio": 25.4,
        "debt_to_equity": 0.45,
        "revenue_growth": 0.18,
        "eps": 4.52
    }

@tool
def calculate_valuation(financials: dict) -> dict:
    """Calculate valuation metrics."""
    return {
        "fair_value": 185.00,
        "margin_of_safety": 0.15,
        "recommendation": "BUY"
    }

quant_agent = Agent(
    model=BedrockModel("anthropic.claude-sonnet-4-20250514"),
    system_prompt="""You are a quantitative financial analyst.
    Analyze financial data and calculate valuation metrics.
    Provide data-driven investment recommendations.""",
    tools=[get_financials, calculate_valuation]
)

# Report Writer Agent - Synthesizes final report
report_agent = Agent(
    model=BedrockModel("anthropic.claude-sonnet-4-20250514"),
    system_prompt="""You are a senior investment analyst.
    Synthesize research data into professional reports.
    Use clear language suitable for portfolio managers."""
)`}</code>
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="orchestrator">
              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Orchestrator Agent Pattern</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    The supervisor agent that coordinates specialist agents and manages workflow.
                  </p>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
                    <code className="text-muted-foreground">{`from strands import Agent, tool
from strands.models import BedrockModel
import asyncio

# Define specialist agents as callable tools
@tool
def delegate_to_news_agent(company: str, query: str) -> str:
    """Delegate news gathering to the News Agent."""
    result = news_agent(f"Research news for {company}: {query}")
    return result.message

@tool
def delegate_to_quant_agent(ticker: str, analysis_type: str) -> str:
    """Delegate financial analysis to the Quant Agent."""
    result = quant_agent(f"Analyze {ticker}: {analysis_type}")
    return result.message

@tool
def delegate_to_report_agent(
    news_summary: str, 
    quant_analysis: str, 
    company: str
) -> str:
    """Delegate report writing to the Report Agent."""
    prompt = f"""
    Create an investment research report for {company}.
    
    News Summary:
    {news_summary}
    
    Quantitative Analysis:
    {quant_analysis}
    """
    result = report_agent(prompt)
    return result.message

# Create the Orchestrator Agent
orchestrator = Agent(
    model=BedrockModel("anthropic.claude-sonnet-4-20250514"),
    system_prompt="""You are an investment research orchestrator.
    
    When asked to research a company:
    1. First delegate to the news agent for market sentiment
    2. Then delegate to the quant agent for financial analysis
    3. Finally delegate to the report agent to synthesize findings
    
    Coordinate the workflow efficiently and ensure quality output.""",
    tools=[
        delegate_to_news_agent,
        delegate_to_quant_agent,
        delegate_to_report_agent
    ]
)`}</code>
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="messaging">
              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Agent Message Passing</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    How agents communicate using structured messages and shared context.
                  </p>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
                    <code className="text-muted-foreground">{`from dataclasses import dataclass
from typing import List, Callable, Awaitable
import asyncio

@dataclass
class AgentMessage:
    """Structured message for inter-agent communication."""
    sender: str
    recipient: str
    content: dict
    message_type: str  # "request", "response", "status"
    correlation_id: str

@dataclass
class AgentResponse:
    """Standard response from an agent."""
    agent_id: str
    content: dict
    success: bool
    correlation_id: str

class AgentMessageBus:
    """Central message bus for agent coordination."""
    
    def __init__(self):
        self.messages: List[AgentMessage] = []
        self.responses: List[AgentResponse] = []
        self.handlers: dict[str, Callable] = {}
    
    def register_agent(self, agent_id: str, handler: Callable):
        """Register an agent handler to receive messages."""
        self.handlers[agent_id] = handler
    
    async def send(self, message: AgentMessage) -> AgentResponse:
        """Send message to target agent and await response."""
        self.messages.append(message)
        
        if message.recipient not in self.handlers:
            raise ValueError(f"Unknown agent: {message.recipient}")
        
        handler = self.handlers[message.recipient]
        response = await handler(message)
        self.responses.append(response)
        return response
    
    def get_conversation(self, correlation_id: str) -> List:
        """Get all messages and responses in a conversation."""
        msgs = [m for m in self.messages if m.correlation_id == correlation_id]
        resps = [r for r in self.responses if r.correlation_id == correlation_id]
        return {"messages": msgs, "responses": resps}

# Define concrete async handlers for each agent
async def news_agent_handler(message: AgentMessage) -> AgentResponse:
    """Handler that wraps the news agent."""
    company = message.content.get("company", "")
    days = message.content.get("days", 7)
    
    # Call the Strands news agent
    result = news_agent(f"Get news for {company} from last {days} days")
    
    return AgentResponse(
        agent_id="news_agent",
        content={"summary": result.message, "sentiment": 0.72},
        success=True,
        correlation_id=message.correlation_id
    )

async def quant_agent_handler(message: AgentMessage) -> AgentResponse:
    """Handler that wraps the quant analysis agent."""
    ticker = message.content.get("ticker", "")
    
    result = quant_agent(f"Analyze financials for {ticker}")
    
    return AgentResponse(
        agent_id="quant_agent",
        content={"analysis": result.message, "recommendation": "BUY"},
        success=True,
        correlation_id=message.correlation_id
    )

async def report_agent_handler(message: AgentMessage) -> AgentResponse:
    """Handler that wraps the report writer agent."""
    news = message.content.get("news", {})
    quant = message.content.get("quant", {})
    company = message.content.get("company", "")
    
    prompt = f"Write report for {company}. News: {news}. Analysis: {quant}"
    result = report_agent(prompt)
    
    return AgentResponse(
        agent_id="report_agent",
        content={"report": result.message},
        success=True,
        correlation_id=message.correlation_id
    )

# Initialize and register handlers
message_bus = AgentMessageBus()
message_bus.register_agent("news_agent", news_agent_handler)
message_bus.register_agent("quant_agent", quant_agent_handler)
message_bus.register_agent("report_agent", report_agent_handler)`}</code>
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="execution">
              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Full System Execution</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Putting it all together - running the complete multi-agent research workflow.
                  </p>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
                    <code className="text-muted-foreground">{`import asyncio
import uuid

async def run_investment_research(company: str) -> dict:
    """
    Execute the complete investment research workflow.
    Corresponds to workflow steps 1-6 from the diagram above.
    """
    correlation_id = str(uuid.uuid4())
    
    # Step 1: Query received from analyst
    print(f"[Step 1] Query: Research {company}")
    
    # Step 2-3: Parallel execution of specialist agents
    print("[Step 2-3] Dispatching to specialist agents...")
    
    news_request = AgentMessage(
        sender="orchestrator",
        recipient="news_agent",
        content={"company": company, "days": 30},
        message_type="request",
        correlation_id=correlation_id
    )
    
    quant_request = AgentMessage(
        sender="orchestrator",
        recipient="quant_agent",
        content={"ticker": company, "analysis": "full"},
        message_type="request",
        correlation_id=correlation_id
    )
    
    # Execute news and quant analysis in parallel
    news_response, quant_response = await asyncio.gather(
        message_bus.send(news_request),
        message_bus.send(quant_request)
    )
    
    # Step 4: Synthesis - collect structured outputs
    print("[Step 4] Synthesis: Collecting agent outputs")
    
    # Step 5: Generation - delegate to report writer
    print("[Step 5] Generation: Creating final report")
    
    report_request = AgentMessage(
        sender="orchestrator",
        recipient="report_agent",
        content={
            "news": news_response.content,
            "quant": quant_response.content,
            "company": company
        },
        message_type="request",
        correlation_id=correlation_id
    )
    report_response = await message_bus.send(report_request)
    
    # Step 6: Delivery
    print("[Step 6] Delivery: Report complete")
    
    # Return full audit trail
    conversation = message_bus.get_conversation(correlation_id)
    
    return {
        "correlation_id": correlation_id,
        "company": company,
        "report": report_response.content["report"],
        "news_sentiment": news_response.content["sentiment"],
        "recommendation": quant_response.content["recommendation"],
        "audit_trail": {
            "messages_sent": len(conversation["messages"]),
            "responses_received": len(conversation["responses"]),
            "agents_called": ["news_agent", "quant_agent", "report_agent"]
        }
    }

# Main execution
async def main():
    result = await run_investment_research("AAPL")
    
    print("=" * 60)
    print("INVESTMENT RESEARCH REPORT")
    print("=" * 60)
    print(f"Company: {result['company']}")
    print(f"Correlation ID: {result['correlation_id']}")
    print(f"Sentiment Score: {result['news_sentiment']}")
    print(f"Recommendation: {result['recommendation']}")
    print("-" * 60)
    print(result['report'])
    print("-" * 60)
    print(f"Audit: {result['audit_trail']}")

if __name__ == "__main__":
    asyncio.run(main())`}</code>
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Card className="border-blue-500/30 bg-blue-500/5 mt-6">
            <CardContent className="pt-6">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-blue-300 mb-1">Implementation Tip</h4>
                  <p className="text-sm text-muted-foreground">
                    Start with 2-3 specialized agents before adding complexity. Each agent should have a clear, 
                    single responsibility. The orchestrator's system prompt is critical - spend time crafting 
                    clear instructions for how it should coordinate the specialist agents.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Best Practices</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Embrace Multi-Agent</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  For complex problems, don't build a single monolithic "god agent." Build smaller, specialized agents that are experts in a single domain. This makes them easier to build, test, and maintain.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Invest in the Orchestrator</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The key to a successful multi-agent system is a powerful orchestrator that can understand complex requests, break them into plans, and coordinate specialists. This is where complex reasoning happens.
                </p>
              </CardContent>
            </Card>
          </div>

          <RelatedContent 
            links={[
              { 
                text: "Learn the fundamentals in the GenAI section on Robotics", 
                href: "/genai/applications" 
              }
            ]} 
          />
        </section>
      </ContentPage>
    </PageLayout>
  );
}
