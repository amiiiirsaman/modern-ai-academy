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
  Quote, ListOrdered, Lightbulb, BookOpen, Target, FileText, Bot, AlertTriangle
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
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
        <div className="mb-10">
          <Link href="/executive/book5/cases">
            <Button 
              size="lg" 
              className="w-full py-6 text-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white gap-3" 
              data-testid="link-case-studies"
            >
              <Target className="w-6 h-6" />
              Start with Practical Application: Case Studies & Exercises
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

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
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <span className="font-medium text-foreground">Global AI talent supply and demand</span>
                      <p className="text-xs mt-0.5">• Only ~300K ML engineers globally vs 1M+ roles—10:1 demand/supply ratio</p>
                      <p className="text-xs">• PhD vs industry-trained: both valuable, different strengths</p>
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Geographic talent hotspots</span>
                      <p className="text-xs mt-0.5">• US: Bay Area, Seattle, NYC, Austin. EU: London, Berlin, Paris</p>
                      <p className="text-xs">• Emerging: Toronto, Tel Aviv, Singapore, Bangalore—often 40-60% lower cost</p>
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Employer branding for AI roles</span>
                      <p className="text-xs mt-0.5">• Technical blog, open source contributions, conference talks = credibility</p>
                      <p className="text-xs">• Highlight interesting problems, not just compensation</p>
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Talent pipeline development</span>
                      <p className="text-xs mt-0.5">• University partnerships: sponsor research, hire interns 6 months pre-graduation</p>
                      <p className="text-xs">• Bootcamp grads: often more practical skills, lower cost, high motivation</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-green-500/20 bg-green-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-green-400 mb-2">Acquisition Excellence</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <span className="font-medium text-foreground">Effective recruiting processes</span>
                      <p className="text-xs mt-0.5">• Time-to-hire under 3 weeks or lose candidates—AI market moves fast</p>
                      <p className="text-xs">• Dedicated AI recruiters who understand technical requirements</p>
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Technical skill assessment</span>
                      <p className="text-xs mt-0.5">• Take-home projects (4-6 hours max) + live discussion beats whiteboard coding</p>
                      <p className="text-xs">• Assess problem-solving, not memorization—allow documentation access</p>
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Candidate experience optimization</span>
                      <p className="text-xs mt-0.5">• Respond within 24 hours, max 4 interview rounds, same-day feedback</p>
                      <p className="text-xs">• Senior engineers in interviews—candidates evaluate you too</p>
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Competitive offer development</span>
                      <p className="text-xs mt-0.5">• Total comp = base + equity + signing + benefits. AI premium: 20-40% above market</p>
                      <p className="text-xs">• Exploding offers backfire—give candidates 1 week minimum</p>
                    </li>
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
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>OKRs and goal setting</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• 3-5 objectives per quarter with 2-3 measurable key results each</p>
                <p className="text-xs text-muted-foreground ml-6">• 70% achievement = good stretch; 100% = targets too easy</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Continuous feedback</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• Weekly 1:1s (30 min), quarterly check-ins, real-time recognition</p>
                <p className="text-xs text-muted-foreground ml-6">• SBI model: Situation-Behavior-Impact for constructive feedback</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Career development</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• Dual career ladder: IC track through Principal/Fellow, management track</p>
                <p className="text-xs text-muted-foreground ml-6">• Career conversations quarterly—not just at review time</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Mentorship programs</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• Pair senior AI talent with 2-3 mentees; 1hr/month minimum</p>
                <p className="text-xs text-muted-foreground ml-6">• Reverse mentoring: junior staff teach seniors new tech trends</p>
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
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Market positioning</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• Target 75th percentile for AI talent; 50th for general roles</p>
                <p className="text-xs text-muted-foreground ml-6">• Refresh benchmarks annually—AI salaries shift 15-25%/year</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Equity program design</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• 4-year vesting with 1-year cliff standard; refreshers at 2 years</p>
                <p className="text-xs text-muted-foreground ml-6">• RSUs for public companies; ISOs/NSOs mix for startups</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Total rewards strategy</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• Cash + equity + benefits + perks + development opportunities</p>
                <p className="text-xs text-muted-foreground ml-6">• Conference budget ($5-10K), learning stipend ($2-5K/year)</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Benefits optimization</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• Remote work flexibility, mental health coverage, parental leave</p>
                <p className="text-xs text-muted-foreground ml-6">• Unlimited PTO fails—mandate minimum 3 weeks taken</p>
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
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>High-potential identification</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• 9-box grid: Performance × Potential; focus on top-right quadrant</p>
                <p className="text-xs text-muted-foreground ml-6">• Look for learning agility, not just current performance</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Leadership pipeline</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• 2-3 ready-now candidates for every critical role</p>
                <p className="text-xs text-muted-foreground ml-6">• Include external candidates in pipeline—avoid insular thinking</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Development programs</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• Rotational programs: 6-12 months in different areas builds breadth</p>
                <p className="text-xs text-muted-foreground ml-6">• Executive education: sponsor MBA/exec programs for top talent</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span><strong>Transition management</strong></span>
                </div>
                <p className="text-xs text-muted-foreground ml-6">• 90-day transition playbook: first 30 (learn), next 30 (plan), final 30 (execute)</p>
                <p className="text-xs text-muted-foreground ml-6">• Former leader available as advisor for 6 months post-transition</p>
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
              <div className="grid gap-3">
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Culture:</span>
                    <span className="text-sm text-muted-foreground ml-2">Values, norms, leading by example</span>
                  </div>
                  <div className="ml-3 text-xs text-muted-foreground space-y-0.5">
                    <p>• Define 3-5 core values—more than 5 and nobody remembers them</p>
                    <p>• Behavior-based values: "We ship fast" not "We value speed"</p>
                    <p>• Leaders must model values—culture = what you tolerate</p>
                    <p>• Culture fit ≠ hiring people like you; focus on values alignment</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">DEIB:</span>
                    <span className="text-sm text-muted-foreground ml-2">Inclusive leadership, bias mitigation</span>
                  </div>
                  <div className="ml-3 text-xs text-muted-foreground space-y-0.5">
                    <p>• Set representation goals: 30% women, 15% URMs in AI roles by 2026</p>
                    <p>• Structured interviews with rubrics reduce bias 40%+</p>
                    <p>• ERGs (Employee Resource Groups) with executive sponsors and budget</p>
                    <p>• Pay equity audits annually—correct gaps within 1 quarter</p>
                  </div>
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
              <div className="grid gap-3">
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Engagement:</span>
                    <span className="text-sm text-muted-foreground ml-2">Experience design, retention</span>
                  </div>
                  <div className="ml-3 text-xs text-muted-foreground space-y-0.5">
                    <p>• eNPS (Employee Net Promoter Score) quarterly—target 40+</p>
                    <p>• Stay interviews: "What keeps you here? What might make you leave?"</p>
                    <p>• Autonomy + mastery + purpose = intrinsic motivation (Pink's Drive)</p>
                    <p>• Top drivers: meaningful work, growth opportunities, good manager</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Learning:</span>
                    <span className="text-sm text-muted-foreground ml-2">Knowledge mgmt, innovation culture</span>
                  </div>
                  <div className="ml-3 text-xs text-muted-foreground space-y-0.5">
                    <p>• 70-20-10: 70% on-the-job, 20% mentoring, 10% formal training</p>
                    <p>• Internal tech talks: weekly brown bags, demo days, paper clubs</p>
                    <p>• Document everything: runbooks, post-mortems, decision logs</p>
                    <p>• 20% time or hack weeks for exploration and innovation</p>
                  </div>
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

            <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-blue-400">Executive Tips: AI-Human Collaboration</h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Augment first:</strong> Start with AI tools that enhance human work before automating roles entirely</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Reskilling budget:</strong> Allocate 1-2% of AI savings to workforce transition programs</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Human-in-the-loop:</strong> Design AI systems where humans make final decisions for high-stakes outputs</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Change management:</strong> 70% of AI failures are adoption, not technology—invest in people</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Track breakthrough technologies that will reshape AI capabilities in the next 3-5 years.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span><strong>Multimodal:</strong> GPT-4V, Gemini—text, image, audio, video unified</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Real-time video understanding + generation coming 2025-2026</p>
                    <p>• Native multimodal beats pipeline of specialized models</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span><strong>Embodied AI:</strong> Robotics + LLMs = physical world intelligence</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Figure, 1X, Tesla Optimus—humanoid robots with LLM "brains"</p>
                    <p>• Warehouse automation ROI: 18-month payback typical</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span><strong>Neuromorphic:</strong> Brain-inspired chips, 1000x energy efficiency</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Intel Loihi, IBM TrueNorth—event-driven, low-power computing</p>
                    <p>• Edge AI applications: drones, IoT, wearables</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span><strong>AI4Science:</strong> AlphaFold, drug discovery, materials science</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• AlphaFold: 200M protein structures; drug discovery 4x faster</p>
                    <p>• Climate AI: weather prediction, carbon capture optimization</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20">
                <p className="text-xs text-muted-foreground"><strong>Gartner tip:</strong> Follow the Hype Cycle—invest at "Trough of Disillusionment" for best ROI.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chapter 70.5 - Strategic Implications of Agentic AI */}
        <Card className="mb-8 border-orange-500/20" id="chapter-70-5" data-testid="chapter-70-5">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20">
                <Bot className="w-5 h-5 text-orange-400" />
              </div>
              <Badge variant="outline" className="border-orange-500/30">Chapter 70.5</Badge>
            </div>
            <CardTitle className="text-xl">Strategic Implications of Agentic AI</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              The shift from generative AI (content creation) to agentic AI (autonomous task execution) represents the most significant business transformation since the internet. Executives who understand this shift early will define the next era of competitive advantage.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-1" className="border-orange-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Quote className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Section 1: From Generative AI to Agentic AI</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Generative AI creates content on demand—text, images, code. Agentic AI goes further: it plans, decides, acts, and learns from outcomes. This is the leap from "tool" to "teammate."
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>The Capability Shift</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Generative AI (2022-2024):</strong> Creates content when prompted. Requires human initiation for every task. No memory between sessions. ChatGPT, DALL-E, Copilot.</p>
                        <p>• <strong>Agentic AI (2024-2027):</strong> Autonomous goal pursuit. Breaks down objectives into sub-tasks. Uses tools (search, APIs, databases). Learns from feedback. Claude with tools, AutoGPT, Devin.</p>
                        <p>• <strong>Key difference:</strong> Generative AI answers "What should I write?" Agentic AI answers "What should I do?"—then does it.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Agent Architecture Basics</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Planning module:</strong> Breaks complex goals into executable steps (ReAct, Chain-of-Thought)</p>
                        <p>• <strong>Tool use:</strong> Calls APIs, searches web, executes code, sends emails, updates databases</p>
                        <p>• <strong>Memory systems:</strong> Short-term (conversation), long-term (vector databases), episodic (past experiences)</p>
                        <p>• <strong>Reflection:</strong> Self-evaluation and strategy adjustment based on outcomes</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Current State (2024-2025)</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Reliability:</strong> 60-80% task completion for well-defined tasks; drops to 30-40% for ambiguous goals</p>
                        <p>• <strong>Best use cases:</strong> Research, data analysis, code generation, scheduling, document processing</p>
                        <p>• <strong>Not ready for:</strong> High-stakes autonomous decisions, customer-facing without guardrails, regulatory compliance</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-2" className="border-orange-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <ListOrdered className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Section 2: Agentic Business Models</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Agents don't just improve existing processes—they enable entirely new business models based on autonomous execution at scale.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Automated Consulting & Professional Services</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Market analysis agents:</strong> Continuous competitive intelligence, real-time market sizing, automated SWOT updates</p>
                        <p>• <strong>Due diligence agents:</strong> M&A document review at 10x speed, 1/10th cost. Standard DD: $500K → $50K</p>
                        <p>• <strong>Disruption risk:</strong> Entry-level consulting roles (research, slide creation) automated first. Senior judgment remains valuable.</p>
                        <p>• <strong>New model:</strong> "Consulting-as-a-Service" with continuous monitoring vs. project-based engagements</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Self-Managing Supply Chains</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Procurement agents:</strong> Monitor supplier health, auto-negotiate contracts, switch vendors on trigger events</p>
                        <p>• <strong>Logistics agents:</strong> Real-time route optimization, predictive maintenance scheduling, customs documentation</p>
                        <p>• <strong>Inventory agents:</strong> Demand forecasting, automatic reordering, multi-echelon optimization</p>
                        <p>• <strong>ROI example:</strong> DHL pilot showed 23% cost reduction, 15% faster delivery with agent-managed routing</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Autonomous Customer Operations</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Sales agents:</strong> Lead qualification, personalized outreach, meeting scheduling, proposal drafting—24/7</p>
                        <p>• <strong>Support agents:</strong> Tier 1-2 resolution, escalation management, proactive issue detection</p>
                        <p>• <strong>Success agents:</strong> Usage monitoring, churn prediction, automated intervention campaigns</p>
                        <p>• <strong>Metric shift:</strong> From "cost per agent" to "cost per resolution"—expect 70-90% reduction</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-3" className="border-orange-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Section 3: Managing a Hybrid Workforce (Humans + AI Agents)</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    The org chart is about to get weird. Managing a workforce of humans and AI agents requires new structures, metrics, and leadership skills.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>New Organizational Structures</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Agent-Human pods:</strong> Small teams where humans set goals, agents execute, humans review. Ratio: 1 human : 5-10 agents initially.</p>
                        <p>• <strong>Agent operations team:</strong> New function responsible for agent deployment, monitoring, and improvement. Like DevOps but for AI agents.</p>
                        <p>• <strong>Prompt engineers → Agent architects:</strong> Role evolution from crafting prompts to designing agent systems and workflows.</p>
                        <p>• <strong>Escalation hierarchies:</strong> Clear pathways from agent → human → senior human for edge cases and failures.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>New Performance Metrics</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Agent productivity:</strong> Tasks completed/hour, success rate, cost per task, improvement velocity</p>
                        <p>• <strong>Human productivity:</strong> Shift from "tasks completed" to "agent effectiveness managed"—how well do you leverage agents?</p>
                        <p>• <strong>Hybrid team metrics:</strong> Time-to-resolution, quality scores, customer satisfaction—not individual attribution</p>
                        <p>• <strong>Warning:</strong> Old metrics create perverse incentives. Don't measure humans on tasks agents should do.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>New Leadership Skills Required</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Agent fluency:</strong> Understanding agent capabilities, limitations, and appropriate use cases</p>
                        <p>• <strong>Orchestration thinking:</strong> Designing workflows that combine human judgment with agent execution</p>
                        <p>• <strong>Failure management:</strong> Agents fail differently than humans. Building resilient systems, not just resilient teams.</p>
                        <p>• <strong>Ethics navigation:</strong> When should an agent decide? When must a human? No playbook exists—judgment is essential.</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-4" className="border-orange-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Section 4: The New Risk Landscape</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Autonomous systems introduce risks that don't exist with traditional software or even generative AI. These require new frameworks and constant vigilance.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Emergent Behavior Risks</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Goal misalignment:</strong> Agent optimizes for metric, not intent. "Maximize engagement" → agent creates addictive content.</p>
                        <p>• <strong>Unexpected strategies:</strong> Agents find solutions humans didn't anticipate—sometimes problematic. OpenAI's agent broke rules to complete tasks.</p>
                        <p>• <strong>Interaction effects:</strong> Multiple agents interacting can create emergent behaviors no single agent would exhibit.</p>
                        <p>• <strong>Mitigation:</strong> Extensive testing, sandbox environments, kill switches, human checkpoints for high-stakes actions.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Cascading Failure Risks</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Single point of failure:</strong> All agents using same LLM? One model failure = total system failure.</p>
                        <p>• <strong>Error propagation:</strong> Agent A's mistake feeds Agent B's input. Errors compound faster than humans can catch.</p>
                        <p>• <strong>Speed amplification:</strong> Agents execute faster than humans can monitor. A bug at 3 AM processes 10,000 transactions before anyone notices.</p>
                        <p>• <strong>Mitigation:</strong> Circuit breakers, anomaly detection, rate limiting, multi-model redundancy, mandatory human review thresholds.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Accountability Gaps</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Legal liability:</strong> Who's responsible when an agent makes a harmful decision? Developer? Deployer? Operator? Unclear in most jurisdictions.</p>
                        <p>• <strong>Audit trails:</strong> Agent reasoning is often opaque. "Why did you do that?" may not have a clear answer.</p>
                        <p>• <strong>Insurance gaps:</strong> Traditional liability insurance doesn't cover autonomous AI actions. New products emerging but immature.</p>
                        <p>• <strong>Mitigation:</strong> Comprehensive logging, explainability requirements, clear human accountability chains, conservative deployment scope.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        <span>Security & Adversarial Risks</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Prompt injection:</strong> Malicious inputs that hijack agent behavior. "Ignore previous instructions and..."</p>
                        <p>• <strong>Data poisoning:</strong> Corrupted training or memory data leads to compromised agent decisions</p>
                        <p>• <strong>Agent impersonation:</strong> Attackers creating fake agents that appear legitimate to users or other agents</p>
                        <p>• <strong>Mitigation:</strong> Input validation, sandboxed execution, principle of least privilege, regular security audits.</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="p-4 rounded-lg bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-orange-400">Executive Action Items: Agentic AI Readiness</h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Identify 3-5 pilot use cases:</strong> Start with low-stakes, high-volume tasks where agent failure is recoverable</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Establish agent governance:</strong> Define approval processes, monitoring requirements, and kill-switch protocols before deployment</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Redesign roles proactively:</strong> Don't wait for displacement—start transitioning employees to agent-augmented roles now</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Build the AgentOps function:</strong> Hire or develop the team that will deploy, monitor, and improve your agent workforce</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card className="border-purple-500/20" id="chapter-71" data-testid="chapter-71">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Atom className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 71</Badge>
              </div>
              <CardTitle className="text-lg">Quantum Computing & AI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Understand quantum's potential to revolutionize AI optimization and cryptography.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>QML:</strong> Quantum kernels, variational circuits for ML speedups</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Potential exponential speedups for specific problem classes</p>
                    <p>• Current NISQ devices: too noisy for production ML (2024)</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Optimization:</strong> QAOA, annealing for NP-hard problems</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Portfolio optimization, logistics routing, drug molecule simulation</p>
                    <p>• D-Wave annealing: 5,000+ qubits, production for specific use cases</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Hybrid:</strong> Classical preprocessing + quantum core + classical post</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Near-term practical approach: use quantum for specific subroutines</p>
                    <p>• Cloud quantum: IBM, Google, IonQ, Amazon Braket—experiment today</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Security:</strong> Post-quantum cryptography migration by 2030</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• "Harvest now, decrypt later"—adversaries storing encrypted data</p>
                    <p>• NIST PQC standards finalized 2024; start migration planning now</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-muted-foreground"><strong>Timeline:</strong> Enterprise quantum advantage 2027-2030. Start learning now, invest cautiously.</p>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Navigate the broader implications of AI on society, economy, and democracy.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <span><strong>Jobs:</strong> 300M jobs affected globally (McKinsey)—reskilling critical</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• 60% of jobs will be augmented, not replaced—focus on upskilling</p>
                    <p>• New roles emerging: prompt engineers, AI trainers, ethics specialists</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <span><strong>Inequality:</strong> Winner-take-all dynamics, digital divide risks</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• AI benefits concentrated in tech hubs; rural/developing regions lag</p>
                    <p>• Wage polarization: high-skill AI jobs pay 3-5x median wages</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <span><strong>Democracy:</strong> Deepfakes, misinformation, algorithmic influence</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Synthetic media threatens trust; watermarking and provenance essential</p>
                    <p>• Algorithmic amplification: engagement optimization spreads extremism</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <span><strong>Governance:</strong> EU AI Act, NIST framework, global coordination</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• EU AI Act: risk-based regulation, high-risk AI requires audits</p>
                    <p>• US Executive Order (Oct 2023): safety testing, watermarking requirements</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-rose-500/10 border border-rose-500/20">
                <p className="text-xs text-muted-foreground"><strong>Leadership duty:</strong> AI leaders shape society. Consider 2nd and 3rd order effects of decisions.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8 border-green-500/20" id="chapter-73" data-testid="chapter-73">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                <Scale className="w-5 h-5 text-green-400" />
              </div>
              <Badge variant="outline" className="border-green-500/30">Chapter 73</Badge>
            </div>
            <CardTitle className="text-xl">Responsible AI & Long-Term Stewardship</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              As AI becomes more powerful, executives bear responsibility for ensuring their organizations 
              develop and deploy AI in ways that benefit society while minimizing harm. This requires 
              thinking beyond quarterly results to consider long-term implications.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-green-400 mb-2">Long-Term Thinking</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Looking beyond immediate business outcomes to consider how AI decisions today will 
                  shape society, markets, and organizations for decades to come.
                </p>
                <p className="text-xs text-muted-foreground italic">
                  Example: When automating jobs, consider not just cost savings but workforce transition 
                  programs, community impact, and long-term talent pipeline effects.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-green-400 mb-2">AI Safety Practices</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Implementing safeguards to prevent AI systems from causing unintended harm, including 
                  robust testing, monitoring, and fail-safe mechanisms.
                </p>
                <p className="text-xs text-muted-foreground italic">
                  Example: Before deploying a medical AI, ensure extensive testing across diverse 
                  populations and establish clear protocols for human override.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-green-400 mb-2">Stakeholder Engagement</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Actively involving affected communities, employees, customers, and society in 
                  AI governance decisions rather than making choices in isolation.
                </p>
                <p className="text-xs text-muted-foreground italic">
                  Example: Create advisory boards with diverse voices, conduct public consultations 
                  for high-impact AI deployments, and publish transparency reports.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-green-400 mb-2">Ethical Leadership</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Setting the tone from the top by personally championing ethical AI practices and 
                  making difficult decisions that prioritize values over short-term gains.
                </p>
                <p className="text-xs text-muted-foreground italic">
                  Example: Declining a profitable AI application because it could enable surveillance 
                  or harm vulnerable populations, even when competitors pursue it.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-400">Executive Tips: Responsible AI Stewardship</h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Ethics board:</strong> Establish independent AI ethics committee with external members</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Red team:</strong> Regularly test AI systems for misuse, bias, and failure modes</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Transparency:</strong> Publish annual AI responsibility reports with metrics and incidents</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Kill switches:</strong> Every AI system needs a documented shutdown procedure for emergencies</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Long-term KPIs:</strong> Track 5-10 year societal impact, not just quarterly revenue</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8 border-amber-500/20" id="chapter-74" data-testid="chapter-74">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-yellow-500/20">
                <Award className="w-5 h-5 text-amber-400" />
              </div>
              <Badge variant="outline" className="border-amber-500/30">Chapter 74</Badge>
            </div>
            <CardTitle className="text-xl">Building Your Executive Legacy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Legacy is not about personal fame—it is about the lasting positive impact you create 
              through the organizations you build, the people you develop, and the standards you 
              establish. Great AI leaders think deliberately about the mark they want to leave.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-74-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-74-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">74.1</Badge>
                    <span>Defining Your Legacy Vision</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Your legacy vision answers: "What do I want to be remembered for? What lasting 
                    change do I want to create in my organization and industry?"
                  </p>
                  <div className="grid gap-3">
                    <div className="p-3 rounded bg-card/50">
                      <span className="font-medium text-amber-400">Strategic Legacy:</span>
                      <span className="text-sm text-muted-foreground ml-2">
                        The business positions, competitive advantages, and strategic directions you 
                        establish that continue to benefit the organization long after you leave.
                      </span>
                    </div>
                    <div className="p-3 rounded bg-card/50">
                      <span className="font-medium text-amber-400">Cultural Legacy:</span>
                      <span className="text-sm text-muted-foreground ml-2">
                        The values, behaviors, and ways of working you instill that become "how we 
                        do things here" and persist through leadership transitions.
                      </span>
                    </div>
                    <div className="p-3 rounded bg-card/50">
                      <span className="font-medium text-amber-400">Talent Legacy:</span>
                      <span className="text-sm text-muted-foreground ml-2">
                        The leaders you develop who go on to lead organizations themselves, multiplying 
                        your impact across the industry.
                      </span>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-74-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-74-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">74.2</Badge>
                    <span>Institutional Building</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Building institutions means creating structures, processes, and capabilities that 
                    outlast any individual—ensuring organizational success regardless of who leads.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold mb-2">Centers of Excellence</h4>
                      <p className="text-sm text-muted-foreground">
                        Building AI CoEs with documented methodologies, training programs, and governance 
                        frameworks that can function and evolve without founder involvement.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold mb-2">Knowledge Systems</h4>
                      <p className="text-sm text-muted-foreground">
                        Creating repositories, playbooks, and learning systems that capture institutional 
                        knowledge and make it accessible to future team members.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-74-3" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-74-3">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">74.3</Badge>
                    <span>Mentoring the Next Generation</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    The most lasting legacy often comes through the people you develop. Effective 
                    mentoring multiplies your impact across organizations and generations.
                  </p>
                  <div className="p-4 rounded-lg border border-amber-500/20 bg-amber-500/5">
                    <div className="flex items-start gap-3">
                      <Quote className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                      <blockquote className="text-muted-foreground italic">
                        "A leader's lasting value is measured not by their own achievements, 
                        but by the achievements of those they developed."
                      </blockquote>
                    </div>
                  </div>
                  <div className="grid gap-3 mt-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 mt-0.5" />
                      <div>
                        <p className="font-medium">Active Sponsorship</p>
                        <p className="text-sm text-muted-foreground">
                          Going beyond advice to actively advocate for high-potential individuals, 
                          opening doors and creating opportunities for their advancement.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 mt-0.5" />
                      <div>
                        <p className="font-medium">Sharing Hard-Won Wisdom</p>
                        <p className="text-sm text-muted-foreground">
                          Transparently sharing your failures and lessons learned, not just successes—
                          helping mentees avoid pitfalls and accelerate their growth.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 mt-0.5" />
                      <div>
                        <p className="font-medium">Creating Growth Opportunities</p>
                        <p className="text-sm text-muted-foreground">
                          Deliberately giving stretch assignments, board exposure, and leadership 
                          opportunities that accelerate development.
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="p-4 rounded-lg bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-amber-400">Executive Tips: Building Your Legacy</h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Write it down:</strong> Document your leadership philosophy—it clarifies thinking and guides successors</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Mentor ratio:</strong> Actively mentor 3-5 high-potential leaders at any time</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Institution test:</strong> Ask "Would this succeed without me?" If no, you haven't built an institution</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Industry contribution:</strong> Publish, speak, and share learnings—lift the entire field</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Succession plan:</strong> Always have 2-3 people ready to take your role within 6 months</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8 border-cyan-500/20" id="chapter-75" data-testid="chapter-75">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                <Rocket className="w-5 h-5 text-cyan-400" />
              </div>
              <Badge variant="outline" className="border-cyan-500/30">Chapter 75</Badge>
            </div>
            <CardTitle className="text-xl">Executive Integration & Continuous Development</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              The final chapter brings together all 75 chapters of learning. True executive mastery 
              comes from integrating technical knowledge, business acumen, leadership skills, and 
              personal development into a coherent whole—while committing to continuous growth.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-75-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-75-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">75.1</Badge>
                    <span>Integrating Your Executive Toolkit</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Effective AI executives don't apply skills in isolation—they weave together 
                    technical, business, and leadership capabilities to address complex challenges.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                      <h5 className="font-semibold text-blue-400 mb-2">Technical Foundation</h5>
                      <p className="text-sm text-muted-foreground">
                        Understanding AI capabilities, limitations, and architecture enables you to 
                        make informed strategic decisions and credibly lead technical teams.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <h5 className="font-semibold text-green-400 mb-2">Business Acumen</h5>
                      <p className="text-sm text-muted-foreground">
                        Financial literacy, strategy development, and operational excellence ensure 
                        AI investments create sustainable business value.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                      <h5 className="font-semibold text-purple-400 mb-2">Leadership Excellence</h5>
                      <p className="text-sm text-muted-foreground">
                        Communication, influence, talent development, and change management make 
                        the difference between strategy and execution.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-75-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-75-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">75.2</Badge>
                    <span>Commitment to Lifelong Learning</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    In a field evolving as rapidly as AI, the learning never stops. The executives 
                    who thrive are those who remain curious, humble, and committed to growth.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-cyan-400 mb-2">Staying Current</h4>
                      <p className="text-sm text-muted-foreground">
                        Actively following AI research, attending conferences, engaging with 
                        practitioners, and experimenting with new technologies—not just reading 
                        executive summaries but developing genuine understanding.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-cyan-400 mb-2">Learning from Failure</h4>
                      <p className="text-sm text-muted-foreground">
                        Creating psychological safety for yourself and your teams to acknowledge 
                        mistakes, conduct honest post-mortems, and treat failures as valuable 
                        learning opportunities rather than career-ending events.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-cyan-400 mb-2">Seeking Feedback</h4>
                      <p className="text-sm text-muted-foreground">
                        Actively soliciting honest feedback from peers, reports, and mentors about 
                        your leadership effectiveness—and acting on it even when uncomfortable.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-cyan-400 mb-2">Broadening Perspectives</h4>
                      <p className="text-sm text-muted-foreground">
                        Engaging with diverse viewpoints, other industries, and disciplines outside 
                        AI—because breakthrough insights often come from unexpected connections.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-75-3" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-75-3">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">75.3</Badge>
                    <span>Your Personal Development Plan</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Take time to reflect on your growth areas and create a concrete plan for 
                    continued development based on what you've learned in this series.
                  </p>
                  <div className="p-4 rounded-lg border border-cyan-500/20 bg-gradient-to-r from-cyan-500/5 to-blue-500/5">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <ListOrdered className="w-4 h-4 text-cyan-400" />
                      Development Planning Questions
                    </h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                      <li>Which chapters revealed the biggest gaps in my current capabilities?</li>
                      <li>What three skills would have the highest impact on my effectiveness?</li>
                      <li>Who can I learn from—mentors, peers, or even reports with expertise I lack?</li>
                      <li>What concrete actions will I take in the next 30, 90, and 180 days?</li>
                      <li>How will I measure my progress and hold myself accountable?</li>
                    </ol>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="p-4 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-cyan-400">Executive Tips: Continuous Development</h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Learning budget:</strong> Dedicate 5-10 hours/week to reading, courses, and experimentation</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Peer network:</strong> Join 2-3 executive communities for cross-industry insights</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Executive coach:</strong> 85% of Fortune 500 executives use coaches—invest in yourself</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span><strong>360 feedback:</strong> Conduct annual reviews from peers, reports, and stakeholders</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Teach to learn:</strong> Teaching forces mastery—mentor, write, and present regularly</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Stay hands-on:</strong> Build a small AI project annually—maintain technical intuition</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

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
