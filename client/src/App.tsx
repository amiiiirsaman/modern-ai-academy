import { Switch, Route, Redirect, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/contexts/SidebarContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Vision from "@/pages/Vision";
import CapabilityOverview from "@/pages/CapabilityOverview";
import Portfolio from "@/pages/Portfolio";
import LearningPaths from "@/pages/LearningPaths";
import LearningTracks from "@/pages/LearningTracks";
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
import Customization from "@/pages/Customization";
import GettingStarted from "@/pages/GettingStarted";
import BestPractices from "@/pages/BestPractices";
import ToolsComparison from "@/pages/ToolsComparison";
import ELI5 from "@/pages/ELI5";
import SingleAgentPatterns from "@/pages/SingleAgentPatterns";
import FrameworksDeepDive from "@/pages/FrameworksDeepDive";
import SpecializedAgents from "@/pages/SpecializedAgents";
import Evaluation from "@/pages/Evaluation";
import PlanningReasoning from "@/pages/PlanningReasoning";
import SecuritySafety from "@/pages/SecuritySafety";
import EnterprisePlatforms from "@/pages/EnterprisePlatforms";
import EmergingTrends from "@/pages/EmergingTrends";
import GenAIHome from "@/pages/GenAIHome";
import GenAIContent from "@/pages/GenAIContent";
import GenAIFundamentals from "@/pages/GenAIFundamentals";
import GenAIModels from "@/pages/GenAIModels";
import GenAIWorkingWithLLMs from "@/pages/GenAIWorkingWithLLMs";
import GenAIFineTuning from "@/pages/GenAIFineTuning";
import GenAIRAG from "@/pages/GenAIRAG";
import GenAIChatbots from "@/pages/GenAIChatbots";
import GenAIEvaluation from "@/pages/GenAIEvaluation";
import GenAIAdvanced from "@/pages/GenAIAdvanced";
import GenAISafety from "@/pages/GenAISafety";
import GenAIProduction from "@/pages/GenAIProduction";
import GenAIImplementation from "@/pages/GenAIImplementation";
import GenAIEnterprise from "@/pages/GenAIEnterprise";
import GenAINextGen from "@/pages/GenAINextGen";
import GenAIEconomics from "@/pages/GenAIEconomics";
import GenAIEmerging from "@/pages/GenAIEmerging";
import GenAIApplications from "@/pages/GenAIApplications";
import GenAIHealthcare from "@/pages/GenAIHealthcare";
import HITLWorkflows from "@/pages/HITLWorkflows";
import LegalCompliance from "@/pages/LegalCompliance";
import ExecutiveBook1CaseStudies from "@/pages/ExecutiveBook1CaseStudies";
import ExecutiveBook2CaseStudies from "@/pages/ExecutiveBook2CaseStudies";
import ExecutiveBook3CaseStudies from "@/pages/ExecutiveBook3CaseStudies";
import ExecutiveBook4CaseStudies from "@/pages/ExecutiveBook4CaseStudies";
import ExecutiveBook5CaseStudies from "@/pages/ExecutiveBook5CaseStudies";
import GenAIPlayground from "@/pages/GenAIPlayground";
import GenAIExecutives from "@/pages/GenAIExecutives";
import CommunicationProtocols from "@/pages/CommunicationProtocols";
import ReinforcementFineTuning from "@/pages/ReinforcementFineTuning";
import BITools from "@/pages/BITools";
import Dashboard from "@/pages/DashboardNew";
import Profile from "@/pages/Profile";
import Settings from "@/pages/Settings";
import Certificates from "@/pages/Certificates";
import Pricing from "@/pages/Pricing";
import Kiro from "@/pages/Kiro";
import ExecutiveHome from "@/pages/ExecutiveHome";
import ExecutiveBook1 from "@/pages/ExecutiveBook1";
import ExecutiveTechnicalLiteracy from "@/pages/ExecutiveTechnicalLiteracy";
import ExecutiveTechHub from "@/pages/ExecutiveTechHub";
import ExecutiveTechArchitecture from "@/pages/ExecutiveTechArchitecture";
import ExecutiveTechSecurity from "@/pages/ExecutiveTechSecurity";
import ExecutiveTechOperations from "@/pages/ExecutiveTechOperations";
import ExecutiveHealthPlanPlaybook from "@/pages/ExecutiveHealthPlanPlaybook";
import CloudServicesGuide from "@/pages/CloudServicesGuide";
import GenAIWhatsNew from "@/pages/GenAIWhatsNew";
import AgenticWhatsNew from "@/pages/AgenticWhatsNew";
import ExecutiveAgenticAI from "@/pages/ExecutiveAgenticAI";
import ExecutiveDataStrategy from "@/pages/ExecutiveDataStrategy";
import ExecutiveAIProduct from "@/pages/ExecutiveAIProduct";
import ExecutiveNetwork from "@/pages/ExecutiveNetwork";
import ExecutiveBook2 from "@/pages/ExecutiveBook2";
import ExecutiveBook3 from "@/pages/ExecutiveBook3";
import ExecutiveBook4 from "@/pages/ExecutiveBook4";
import ExecutiveBook5 from "@/pages/ExecutiveBook5";
import ExecutiveFrameworks from "@/pages/ExecutiveFrameworks";
import AgentTools from "@/pages/AgentTools";
import BuyVsMake from "@/pages/BuyVsMake";
import MLHome from "@/pages/MLHome";
import MLIntro from "@/pages/MLIntro";
import MLDataPrep from "@/pages/MLDataPrep";
import MLEvaluation from "@/pages/MLEvaluation";
import MLImbalanced from "@/pages/MLImbalanced";
import MLLinearRegression from "@/pages/MLLinearRegression";
import MLRegularizedRegression from "@/pages/MLRegularizedRegression";
import MLAdvancedRegression from "@/pages/MLAdvancedRegression";
import MLLogisticRegression from "@/pages/MLLogisticRegression";
import MLSVM from "@/pages/MLSVM";
import MLTreeClassifiers from "@/pages/MLTreeClassifiers";
import MLEnsembleMethods from "@/pages/MLEnsembleMethods";
import MLProbabilisticClassifiers from "@/pages/MLProbabilisticClassifiers";
import MLInstanceBased from "@/pages/MLInstanceBased";
import MLClustering from "@/pages/MLClustering";
import MLDimensionality from "@/pages/MLDimensionality";
import MLAnomaly from "@/pages/MLAnomaly";
import MLAssociation from "@/pages/MLAssociation";
import MLNeuralNetworks from "@/pages/MLNeuralNetworks";
import MLConvNets from "@/pages/MLConvNets";
import MLRecurrentNets from "@/pages/MLRecurrentNets";
import MLReinforcementLearning from "@/pages/MLReinforcementLearning";
import MLValueBased from "@/pages/MLValueBased";
import MLPolicyBased from "@/pages/MLPolicyBased";
import MLRLApplications from "@/pages/MLRLApplications";
import MLTimeSeries from "@/pages/MLTimeSeries";
import MLRecommenders from "@/pages/MLRecommenders";
import MLNLP from "@/pages/MLNLP";
import MLHyperparameter from "@/pages/MLHyperparameter";
import MLDeployment from "@/pages/MLDeployment";
import MLMLOps from "@/pages/MLMLOps";
import MLEthics from "@/pages/MLEthics";
import MLExplainability from "@/pages/MLExplainability";
import MLMonitoring from "@/pages/MLMonitoring";
import NotFound from "@/pages/not-found";
import AIAssistant from "@/pages/AIAssistant";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import UserManagement from "@/pages/admin/UserManagement";
import RoleManagement from "@/pages/admin/RoleManagement";
import FinanceManagement from "@/pages/admin/FinanceManagement";
import ContentManagement from "@/pages/admin/ContentManagement";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageReviewBar from "@/components/PageReviewBar";
import PageReviewDashboard from "@/pages/PageReviewDashboard";
import MyFlags from "@/pages/MyFlags";
import AIFloatingButton from "@/components/AIFloatingButton";
import AIChatSidebar from "@/components/AIChatSidebar";
import { useState } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/home" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/profile">
        {() => <ProtectedRoute><Profile /></ProtectedRoute>}
      </Route>
      <Route path="/settings">
        {() => <ProtectedRoute><Settings /></ProtectedRoute>}
      </Route>
      <Route path="/certificates">
        {() => <ProtectedRoute><Certificates /></ProtectedRoute>}
      </Route>
      <Route path="/pricing" component={Pricing} />
      
      {/* Admin Routes - super_admin only */}
      <Route path="/admin/users">
        {() => <ProtectedRoute allowedRoles={["super_admin"]}><UserManagement /></ProtectedRoute>}
      </Route>
      <Route path="/admin/roles">
        {() => <ProtectedRoute allowedRoles={["super_admin"]}><RoleManagement /></ProtectedRoute>}
      </Route>
      <Route path="/admin/finance">
        {() => <ProtectedRoute allowedRoles={["super_admin"]}><FinanceManagement /></ProtectedRoute>}
      </Route>
      <Route path="/admin/content">
        {() => <ProtectedRoute allowedRoles={["super_admin", "content_manager"]}><ContentManagement /></ProtectedRoute>}
      </Route>
      <Route path="/admin/page-review">
        {() => <ProtectedRoute allowedRoles={["super_admin", "admin"]}><PageReviewDashboard /></ProtectedRoute>}
      </Route>
      <Route path="/admin">
        {() => <ProtectedRoute allowedRoles={["super_admin"]}><AdminDashboard /></ProtectedRoute>}
      </Route>

      <Route path="/platform/vision" component={Vision} />
      <Route path="/platform/capabilities" component={CapabilityOverview} />
      <Route path="/platform/portfolio" component={Portfolio} />
      <Route path="/platform/paths" component={LearningPaths} />
      <Route path="/platform/learning-tracks" component={LearningTracks} />
      <Route path="/services/bedrock" component={Bedrock} />
      <Route path="/services/agentcore" component={AgentCore} />
      <Route path="/services/nova" component={Nova} />
      <Route path="/services/strands" component={StrandsAgents} />
      <Route path="/services/tools" component={AgentTools} />
      <Route path="/services/buy-vs-make" component={BuyVsMake} />
      <Route path="/architecture/gateways" component={Gateways} />
      <Route path="/architecture/multi-agent" component={MultiAgent} />
      <Route path="/architecture/foundation" component={FoundationArchitecture} />
      <Route path="/operations/observability" component={Observability} />
      <Route path="/applications" component={Applications} />
      <Route path="/advanced/memory" component={Memory} />
      <Route path="/advanced/knowledge-graphs" component={KnowledgeGraphs} />
      <Route path="/advanced/rag" component={RAGTextToSQL} />
      <Route path="/advanced/customization" component={Customization} />
      <Route path="/implementation/use-cases" component={UseCases} />
      <Route path="/implementation/getting-started" component={GettingStarted} />
      <Route path="/implementation/best-practices" component={BestPractices} />
      <Route path="/development/playground" component={AgentPlayground} />
      <Route path="/development/builder" component={AgentBuilder} />
      <Route path="/development/kiro" component={Kiro} />
      <Route path="/services/catalog" component={ServicesCatalog} />
      <Route path="/services/bi-tools" component={BITools} />
      <Route path="/tools-comparison" component={ToolsComparison} />
      <Route path="/platform/eli5" component={ELI5} />
      <Route path="/architecture/single-agent" component={SingleAgentPatterns} />
      <Route path="/services/frameworks" component={FrameworksDeepDive} />
      <Route path="/advanced/specialized-agents" component={SpecializedAgents} />
      <Route path="/advanced/planning" component={PlanningReasoning} />
      <Route path="/implementation/evaluation" component={Evaluation} />
      <Route path="/implementation/security" component={SecuritySafety} />
      <Route path="/implementation/platforms" component={EnterprisePlatforms} />
      <Route path="/advanced/trends" component={EmergingTrends} />
      <Route path="/genai" component={GenAIHome} />
      <Route path="/genai/whats-new" component={GenAIWhatsNew} />
      <Route path="/agentic/whats-new" component={AgenticWhatsNew} />
      <Route path="/genai/content" component={GenAIContent} />
      <Route path="/genai/fundamentals" component={GenAIFundamentals} />
      <Route path="/genai/models" component={GenAIModels} />
      <Route path="/genai/working-with-llms" component={GenAIWorkingWithLLMs} />
      <Route path="/genai/fine-tuning" component={GenAIFineTuning} />
      <Route path="/genai/rag" component={GenAIRAG} />
      <Route path="/genai/chatbots" component={GenAIChatbots} />
      <Route path="/genai/evaluation" component={GenAIEvaluation} />
      <Route path="/genai/advanced" component={GenAIAdvanced} />
      <Route path="/genai/safety" component={GenAISafety} />
      <Route path="/genai/production" component={GenAIProduction} />
      <Route path="/genai/implementation" component={GenAIImplementation} />
      <Route path="/genai/enterprise" component={GenAIEnterprise} />
      <Route path="/genai/nextgen" component={GenAINextGen} />
      <Route path="/genai/economics" component={GenAIEconomics} />
      <Route path="/genai/emerging" component={GenAIEmerging} />
      <Route path="/genai/applications" component={GenAIApplications} />
      <Route path="/genai/playground" component={GenAIPlayground} />
      <Route path="/genai/executives" component={GenAIExecutives} />
      <Route path="/genai/protocols" component={CommunicationProtocols} />
      <Route path="/genai/rft" component={ReinforcementFineTuning} />
      <Route path="/genai/healthcare" component={GenAIHealthcare} />
      <Route path="/operations/hitl" component={HITLWorkflows} />
      <Route path="/advanced/protocols" component={CommunicationProtocols} />
      <Route path="/executive" component={ExecutiveHome} />
      <Route path="/executive/frameworks" component={ExecutiveFrameworks} />
      <Route path="/executive/tech" component={ExecutiveTechHub} />
      <Route path="/executive/tech/architecture" component={ExecutiveTechArchitecture} />
      <Route path="/executive/tech/security" component={ExecutiveTechSecurity} />
      <Route path="/executive/tech/operations" component={ExecutiveTechOperations} />
      <Route path="/executive/tech/cloud" component={CloudServicesGuide} />
      <Route path="/executive/ai-playbook-health-plans" component={ExecutiveHealthPlanPlaybook} />
      <Route path="/executive/vp-ai-health-plans">{() => <Redirect to="/executive/ai-playbook-health-plans" />}</Route>
      <Route path="/my-flags">
        {() => <ProtectedRoute><MyFlags /></ProtectedRoute>}
      </Route>
      <Route path="/executive/book1" component={ExecutiveBook1} />
      <Route path="/executive/book2" component={ExecutiveBook2} />
      <Route path="/executive/book3" component={ExecutiveBook3} />
      <Route path="/executive/book4" component={ExecutiveBook4} />
      <Route path="/executive/book5" component={ExecutiveBook5} />
      <Route path="/executive/book1/cases" component={ExecutiveBook1CaseStudies} />
      <Route path="/executive/book1/technical-literacy" component={ExecutiveTechnicalLiteracy} />
      <Route path="/executive/book2/cases" component={ExecutiveBook2CaseStudies} />
      <Route path="/executive/book2/data-strategy" component={ExecutiveDataStrategy} />
      <Route path="/executive/book2/ai-product" component={ExecutiveAIProduct} />
      <Route path="/executive/book3/cases" component={ExecutiveBook3CaseStudies} />
      <Route path="/executive/book4/cases" component={ExecutiveBook4CaseStudies} />
      <Route path="/executive/book4/network" component={ExecutiveNetwork} />
      <Route path="/executive/book5/cases" component={ExecutiveBook5CaseStudies} />
      <Route path="/executive/book5/agentic-ai" component={ExecutiveAgenticAI} />
      <Route path="/operations/legal" component={LegalCompliance} />
      <Route path="/assistant" component={AIAssistant} />
      <Route path="/ml" component={MLHome} />
      <Route path="/ml/intro" component={MLIntro} />
      <Route path="/ml/data-prep" component={MLDataPrep} />
      <Route path="/ml/evaluation" component={MLEvaluation} />
      <Route path="/ml/imbalanced" component={MLImbalanced} />
      <Route path="/ml/linear-regression" component={MLLinearRegression} />
      <Route path="/ml/regularized-regression" component={MLRegularizedRegression} />
      <Route path="/ml/advanced-regression" component={MLAdvancedRegression} />
      <Route path="/ml/logistic-regression" component={MLLogisticRegression} />
      <Route path="/ml/svm" component={MLSVM} />
      <Route path="/ml/tree-classifiers" component={MLTreeClassifiers} />
      <Route path="/ml/ensemble-methods" component={MLEnsembleMethods} />
      <Route path="/ml/probabilistic-classifiers" component={MLProbabilisticClassifiers} />
      <Route path="/ml/instance-based" component={MLInstanceBased} />
      <Route path="/ml/clustering" component={MLClustering} />
      <Route path="/ml/dimensionality" component={MLDimensionality} />
      <Route path="/ml/anomaly" component={MLAnomaly} />
      <Route path="/ml/association" component={MLAssociation} />
      <Route path="/ml/neural-networks" component={MLNeuralNetworks} />
      <Route path="/ml/conv-nets" component={MLConvNets} />
      <Route path="/ml/recurrent-nets" component={MLRecurrentNets} />
      <Route path="/ml/reinforcement-learning" component={MLReinforcementLearning} />
      <Route path="/ml/value-based" component={MLValueBased} />
      <Route path="/ml/policy-based" component={MLPolicyBased} />
      <Route path="/ml/rl-applications" component={MLRLApplications} />
      <Route path="/ml/time-series" component={MLTimeSeries} />
      <Route path="/ml/recommenders" component={MLRecommenders} />
      <Route path="/ml/nlp" component={MLNLP} />
      <Route path="/ml/hyperparameter" component={MLHyperparameter} />
      <Route path="/ml/deployment" component={MLDeployment} />
      <Route path="/ml/mlops" component={MLMLOps} />
      <Route path="/ml/ethics" component={MLEthics} />
      <Route path="/ml/explainability" component={MLExplainability} />
      <Route path="/ml/monitoring" component={MLMonitoring} />
      <Route component={NotFound} />
    </Switch>
  );
}

/** New pages open at the top; links with a #anchor are left to the page's own anchor scroll. */
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);
  return null;
}

function App() {
  const [isChatSidebarOpen, setIsChatSidebarOpen] = useState(false);
  
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider>
          <TooltipProvider>
            <SidebarProvider>
              <Toaster />
              <ScrollToTop />
              <Router />
              <PageReviewBar />
              <AIFloatingButton onOpenSidebar={() => setIsChatSidebarOpen(true)} />
              <AIChatSidebar 
                isOpen={isChatSidebarOpen} 
                onClose={() => setIsChatSidebarOpen(false)} 
              />
            </SidebarProvider>
          </TooltipProvider>
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
