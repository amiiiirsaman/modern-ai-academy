import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Globe, BarChart3, DollarSign, Users, Heart, Shield,
  UserPlus, Brain, Cpu, Atom, Building2, Scale,
  Award, Rocket, CheckCircle2, Sparkles, ArrowRight,
  Quote, ListOrdered, Lightbulb, BookOpen, Target
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

export default function ExecutiveBook5() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 5 of 5"
        title="Future Leadership & Integration"
        description="Chapters 61-75: Master the future of AI leadership, emerging technologies, societal impact, and executive integration across all competencies."
        gradientColors="from-cyan-500 to-blue-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Future Leadership Mastery"
            events={[
              { year: "Phase 1", title: "Talent (Ch 61-64)", description: "Acquisition, performance, compensation, succession" },
              { year: "Phase 2", title: "Culture (Ch 65-68)", description: "Values, DEIB, engagement, knowledge mgmt" },
              { year: "Phase 3", title: "Future Work (Ch 69-71)", description: "AI-human collaboration, emerging tech, quantum" },
              { year: "Phase 4", title: "Society (Ch 72-73)", description: "Societal impact, responsible AI" },
              { year: "Phase 5", title: "Integration (Ch 74-75)", description: "Legacy, continuous development" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 5"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-cyan-400", "text-blue-400"]}
            items={[
              { label: "Future of Work", values: ["AI-Human Collaboration", "Ch 69"] },
              { label: "Gartner Trends", values: ["Emerging Technologies", "Ch 70, 71"] },
              { label: "UNESCO AI Ethics", values: ["Societal Impact", "Ch 72, 73"] },
              { label: "SHRM/CIPD", values: ["Talent & Culture", "Ch 61-68"] },
              { label: "Executive Development", values: ["Legacy & Growth", "Ch 74, 75"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 5 Future Leadership Stack"
          layers={[
            { title: "Executive Integration", subtitle: "Chapters 74-75", color: "from-purple-500/20 to-purple-600/20", items: ["Legacy", "Continuous Development", "Integration"] },
            { title: "Societal Responsibility", subtitle: "Chapters 72-73", color: "from-red-500/20 to-red-600/20", items: ["AI Impact", "Responsible AI", "Long-Term Thinking"] },
            { title: "Future of AI", subtitle: "Chapters 69-71", color: "from-blue-500/20 to-blue-600/20", items: ["AI-Human Collab", "Emerging Tech", "Quantum AI"] },
            { title: "Organizational Culture", subtitle: "Chapters 65-68", color: "from-green-500/20 to-green-600/20", items: ["Values", "DEIB", "Engagement", "Learning"] },
            { title: "Talent Excellence", subtitle: "Chapters 61-64", color: "from-cyan-500/20 to-cyan-600/20", items: ["Acquisition", "Performance", "Compensation", "Succession"] },
          ]}
        />

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-cyan-500/50 text-cyan-400">
            Part VII: Chapters 61-68
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Global Leadership & Organizational Excellence</h2>
          <p className="text-muted-foreground">
            Build world-class AI teams and cultures that attract, develop, and retain top talent.
          </p>
        </div>

        <Card className="mb-8 border-cyan-500/20" id="chapter-61" data-testid="chapter-61">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                <Globe className="w-5 h-5 text-cyan-400" />
              </div>
              <Badge variant="outline" className="border-cyan-500/30">Chapter 61</Badge>
            </div>
            <CardTitle className="text-xl">Global Talent Strategy & Acquisition</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              The global AI talent landscape is highly competitive. Successful executives develop comprehensive 
              strategies for attracting, acquiring, and retaining top AI talent across geographies.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-blue-500/20 bg-blue-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-blue-400 mb-2">Talent Landscape</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Global AI talent supply and demand</li>
                    <li>Geographic talent hotspots</li>
                    <li>Employer branding for AI roles</li>
                    <li>Talent pipeline development</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-green-500/20 bg-green-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-green-400 mb-2">Acquisition Excellence</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Effective recruiting processes</li>
                    <li>Technical skill assessment</li>
                    <li>Candidate experience optimization</li>
                    <li>Competitive offer development</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-purple-500/20" id="chapter-62" data-testid="chapter-62">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 62</Badge>
              </div>
              <CardTitle className="text-lg">Performance Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>OKRs and goal setting</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Continuous feedback</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Career development</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Mentorship programs</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20" id="chapter-63" data-testid="chapter-63">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-5 h-5 text-amber-400" />
                <Badge variant="outline" className="border-amber-500/30">Ch 63</Badge>
              </div>
              <CardTitle className="text-lg">Compensation & Equity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Market positioning</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Equity program design</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Total rewards strategy</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Benefits optimization</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pink-500/20" id="chapter-64" data-testid="chapter-64">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-pink-400" />
                <Badge variant="outline" className="border-pink-500/30">Ch 64</Badge>
              </div>
              <CardTitle className="text-lg">Succession Planning</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>High-potential identification</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Leadership pipeline</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Development programs</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Transition management</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card className="border-green-500/20" id="chapter-65" data-testid="chapter-65">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Heart className="w-5 h-5 text-green-400" />
                <Badge variant="outline" className="border-green-500/30">Ch 65-66</Badge>
              </div>
              <CardTitle className="text-lg">Culture & DEIB</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Define and nurture organizational culture while advancing diversity, equity, inclusion, and belonging.
              </p>
              <div className="grid gap-2">
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Culture:</span>
                  <span className="text-sm text-muted-foreground ml-2">Values, norms, leading by example</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">DEIB:</span>
                  <span className="text-sm text-muted-foreground ml-2">Inclusive leadership, bias mitigation</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" id="chapter-67" data-testid="chapter-67">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <UserPlus className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Ch 67-68</Badge>
              </div>
              <CardTitle className="text-lg">Engagement & Learning</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Design employee experiences that drive engagement and build learning organizations.
              </p>
              <div className="grid gap-2">
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Engagement:</span>
                  <span className="text-sm text-muted-foreground ml-2">Experience design, retention</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Learning:</span>
                  <span className="text-sm text-muted-foreground ml-2">Knowledge mgmt, innovation culture</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-blue-500/50 text-blue-400">
            Part VIII: Chapters 69-75
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Future of AI Leadership</h2>
          <p className="text-muted-foreground">
            Prepare for emerging technologies, societal impact, and build lasting executive legacy.
          </p>
        </div>

        <Card className="mb-8 border-blue-500/20" id="chapter-69" data-testid="chapter-69">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-indigo-500/20">
                <Brain className="w-5 h-5 text-blue-400" />
              </div>
              <Badge variant="outline" className="border-blue-500/30">Chapter 69</Badge>
            </div>
            <CardTitle className="text-xl">Future of Work & AI-Human Collaboration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              AI is fundamentally reshaping how work is performed, what skills are valued, and how 
              humans and machines collaborate. Leaders must prepare organizations for this transformation.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-69-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-69-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">69.1</Badge>
                    <span>The Evolving Nature of Work</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Automation</h4>
                      <p className="text-sm text-muted-foreground">
                        Replacing human tasks entirely: robotic process automation, 
                        autonomous decision-making, self-service systems.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Augmentation</h4>
                      <p className="text-sm text-muted-foreground">
                        Enhancing human capabilities: intelligent tools, decision support, 
                        productivity amplification.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-blue-500/20 bg-blue-500/5">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <ListOrdered className="w-4 h-4 text-blue-400" />
                      Skills Evolution
                    </h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-sm font-medium text-red-400 mb-2">Declining Skills</p>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                          <li>Routine cognitive tasks</li>
                          <li>Data entry and processing</li>
                          <li>Basic pattern recognition</li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-400 mb-2">Rising Skills</p>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                          <li>Creative and strategic thinking</li>
                          <li>Emotional intelligence</li>
                          <li>AI collaboration and oversight</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-indigo-500/20" id="chapter-70" data-testid="chapter-70">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Cpu className="w-5 h-5 text-indigo-400" />
                <Badge variant="outline" className="border-indigo-500/30">Ch 70</Badge>
              </div>
              <CardTitle className="text-lg">Emerging AI Technologies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Multimodal AI systems</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Embodied AI and robotics</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Neuromorphic computing</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>AI for scientific discovery</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" id="chapter-71" data-testid="chapter-71">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Atom className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 71</Badge>
              </div>
              <CardTitle className="text-lg">Quantum Computing & AI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Quantum ML algorithms</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Quantum optimization</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Hybrid quantum-classical</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Quantum cryptography</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-rose-500/20" id="chapter-72" data-testid="chapter-72">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-5 h-5 text-rose-400" />
                <Badge variant="outline" className="border-rose-500/30">Ch 72</Badge>
              </div>
              <CardTitle className="text-lg">AI and Societal Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-rose-400" />
                <span>Labor market effects</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-rose-400" />
                <span>Economic inequality</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-rose-400" />
                <span>Democratic implications</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-rose-400" />
                <span>AI governance</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-green-500/20" id="chapter-73" data-testid="chapter-73">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Scale className="w-5 h-5 text-green-400" />
                <Badge variant="outline" className="border-green-500/30">Ch 73</Badge>
              </div>
              <CardTitle className="text-lg">Responsible AI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Long-term thinking</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>AI safety practices</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Stakeholder engagement</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20" id="chapter-74" data-testid="chapter-74">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-5 h-5 text-amber-400" />
                <Badge variant="outline" className="border-amber-500/30">Ch 74</Badge>
              </div>
              <CardTitle className="text-lg">Executive Legacy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Long-term strategy</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Institutional building</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Mentoring next generation</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/20" id="chapter-75" data-testid="chapter-75">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Rocket className="w-5 h-5 text-cyan-400" />
                <Badge variant="outline" className="border-cyan-500/30">Ch 75</Badge>
              </div>
              <CardTitle className="text-lg">Executive Integration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Continuous development</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Skills integration</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Lifelong learning</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-r from-cyan-500/5 to-blue-500/5">
          <div className="flex items-start gap-4">
            <Quote className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
            <div>
              <blockquote className="text-lg text-muted-foreground italic mb-3">
                "The journey to AI executive leadership mastery is continuous. The 75 chapters across 
                5 books provide a comprehensive foundation—but true mastery comes from application, 
                reflection, and ongoing development."
              </blockquote>
              <p className="text-sm text-cyan-400">Congratulations on completing the AI Executive Leadership Mastery series!</p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-6 rounded-lg border border-purple-500/20 bg-gradient-to-r from-purple-500/5 to-pink-500/5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-semibold text-lg">Explore More</h3>
              <p className="text-muted-foreground">
                Review framework comparisons and continue your learning journey
              </p>
            </div>
            <a href="/executive/frameworks" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors" data-testid="link-frameworks">
              View Executive Frameworks
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
