import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/Home";
import Vision from "@/pages/Vision";
import Portfolio from "@/pages/Portfolio";
import LearningPaths from "@/pages/LearningPaths";
import Bedrock from "@/pages/Bedrock";
import AgentCore from "@/pages/AgentCore";
import Memory from "@/pages/Memory";
import Gateways from "@/pages/Gateways";
import MultiAgent from "@/pages/MultiAgent";
import KnowledgeGraphs from "@/pages/KnowledgeGraphs";
import Nova from "@/pages/Nova";
import UseCases from "@/pages/UseCases";
import Observability from "@/pages/Observability";
import Applications from "@/pages/Applications";
import FoundationArchitecture from "@/pages/FoundationArchitecture";
import StrandsAgents from "@/pages/StrandsAgents";
import AgentPlayground from "@/pages/AgentPlayground";
import AgentBuilder from "@/pages/AgentBuilder";
import ServicesCatalog from "@/pages/ServicesCatalog";
import RAGTextToSQL from "@/pages/RAGTextToSQL";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/platform/vision" component={Vision} />
      <Route path="/platform/portfolio" component={Portfolio} />
      <Route path="/platform/paths" component={LearningPaths} />
      <Route path="/services/bedrock" component={Bedrock} />
      <Route path="/services/agentcore" component={AgentCore} />
      <Route path="/services/nova" component={Nova} />
      <Route path="/services/strands" component={StrandsAgents} />
      <Route path="/architecture/gateways" component={Gateways} />
      <Route path="/architecture/multi-agent" component={MultiAgent} />
      <Route path="/architecture/foundation" component={FoundationArchitecture} />
      <Route path="/operations/observability" component={Observability} />
      <Route path="/applications" component={Applications} />
      <Route path="/advanced/memory" component={Memory} />
      <Route path="/advanced/knowledge-graphs" component={KnowledgeGraphs} />
      <Route path="/implementation/use-cases" component={UseCases} />
      <Route path="/development/playground" component={AgentPlayground} />
      <Route path="/development/builder" component={AgentBuilder} />
      <Route path="/services/catalog" component={ServicesCatalog} />
      <Route path="/advanced/rag" component={RAGTextToSQL} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
