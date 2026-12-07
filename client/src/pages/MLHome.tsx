import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Brain, BarChart3, Target, Layers, Cpu, Zap, Settings, Users, BookOpen, ArrowRight, Search } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

const learningPaths = [
  {
    role: "Data Scientist",
    chapters: "Fundamentals, all Supervised & Unsupervised, Deep Learning, Time Series, NLP",
    outcomes: "End-to-end modeling skills and experimentation",
    color: "emerald"
  },
  {
    role: "ML Engineer",
    chapters: "Fundamentals (1,3,4), Ensembles, all Deep Learning, Deployment & MLOps",
    outcomes: "Production-ready models, pipelines, and MLOps",
    color: "blue"
  },
  {
    role: "Research Scientist",
    chapters: "All Fundamentals, all Deep Learning, all RL, advanced topics/papers",
    outcomes: "Research-oriented understanding, ability to explore new methods",
    color: "purple"
  },
  {
    role: "Business Analyst",
    chapters: "Fundamentals (1-2), Linear & Logistic Regression, Clustering, model interpretation",
    outcomes: "Ability to frame ML problems and interpret models",
    color: "amber"
  }
];

const curriculumParts = [
  {
    part: "I",
    title: "Fundamentals",
    chapters: "Ch. 1-4",
    summary: "Intro to ML, data prep & feature engineering, cross-validation & evaluation, imbalanced data.",
    skills: ["ML workflow understanding", "Data preparation", "Model evaluation"],
    href: "/ml/intro"
  },
  {
    part: "II",
    title: "Supervised Learning",
    chapters: "Ch. 5-13",
    summary: "Regression (linear, regularized, advanced) and classification (SVMs, trees, ensembles, probabilistic, KNN).",
    skills: ["Regression modeling", "Classification techniques", "Ensemble methods"],
    href: "/ml/regression"
  },
  {
    part: "III",
    title: "Unsupervised Learning",
    chapters: "Ch. 14-17",
    summary: "Clustering, dimensionality reduction, anomaly detection, association rules.",
    skills: ["Clustering algorithms", "PCA & t-SNE", "Anomaly detection"],
    href: "/ml/clustering"
  },
  {
    part: "IV",
    title: "Deep Learning",
    chapters: "Ch. 18-21",
    summary: "NN fundamentals, CNNs, RNNs, advanced DL topics.",
    skills: ["Neural network design", "Image processing", "Sequence modeling"],
    href: "/ml/neural-networks"
  },
  {
    part: "V",
    title: "RL & Special Topics",
    chapters: "Ch. 22-28",
    summary: "RL intro, value-based & policy-based methods, RL applications, plus time series, recommenders, NLP.",
    skills: ["Reinforcement learning", "Time series forecasting", "Recommendation systems"],
    href: "/ml/reinforcement"
  }
];

export default function MLHome() {
  return (
    <PageLayout>
      <ContentPage
        title="Machine Learning Academy"
        subtitle="Master supervised, unsupervised, deep learning, and reinforcement learning to build intelligent systems."
        badge="ML Academy"
        actions={
          <Link href="/ml/intro">
            <Button size="lg" className="w-full sm:w-auto" data-testid="button-start-ml">
              <BookOpen className="w-4 h-4 mr-2" />
              Begin at Chapter 1
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
        ]}
      >
        <TLDRBox points={[
          "Learn core machine learning from regression and clustering to deep learning and reinforcement learning",
          "For data scientists, ML engineers, analysts, and technical leaders",
          "32 chapters across 5 parts covering the complete ML lifecycle",
          "Hands-on with practical examples and production-ready patterns"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">What You'll Learn</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-emerald-400" />
                  Fundamentals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  ML types, workflow, data prep, feature engineering, cross-validation, imbalanced data.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Supervised Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Regression and classification with linear models, SVMs, trees, ensembles, probabilistic and instance-based methods.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Search className="w-5 h-5 text-purple-400" />
                  Unsupervised Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Clustering, dimensionality reduction, anomaly detection, association rules.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-orange-400" />
                  Deep Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Neural networks, CNNs, RNNs, autoencoders, attention, basic generative models.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  Reinforcement Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Core concepts, value-based, policy-based methods, RL applications.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-pink-500/30 bg-pink-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-pink-400" />
                  MLOps & Deployment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Hyperparameter optimization, deployment, MLOps, ethical AI & best practices.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">ML Types Comparison</h2>
          
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Supervised Learning</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Unsupervised Learning</th>
                  <th className="text-left py-3 px-4 font-semibold text-cyan-400">Reinforcement Learning</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Data</td>
                  <td className="py-3 px-4 text-muted-foreground">Labeled examples</td>
                  <td className="py-3 px-4 text-muted-foreground">Unlabeled data</td>
                  <td className="py-3 px-4 text-muted-foreground">Interactions with environment and rewards</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Goal</td>
                  <td className="py-3 px-4 text-muted-foreground">Predict outputs</td>
                  <td className="py-3 px-4 text-muted-foreground">Discover patterns and structure</td>
                  <td className="py-3 px-4 text-muted-foreground">Maximize long-term reward</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Feedback</td>
                  <td className="py-3 px-4 text-muted-foreground">Immediate, explicit labels</td>
                  <td className="py-3 px-4 text-muted-foreground">None during training</td>
                  <td className="py-3 px-4 text-muted-foreground">Delayed reward signals</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Learning Paths by Role</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            {learningPaths.map((path) => (
              <Card key={path.role} className={`border-${path.color}-500/30 bg-${path.color}-500/5`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className={`w-5 h-5 text-${path.color}-400`} />
                    {path.role}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    <span className="font-medium text-foreground">Focus:</span> {path.chapters}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Outcomes:</span> {path.outcomes}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Curriculum Overview</h2>
          
          <div className="space-y-4">
            {curriculumParts.map((part) => (
              <Card key={part.part} className="border-emerald-500/20 hover-elevate">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="text-emerald-400 border-emerald-500/50">
                          Part {part.part}
                        </Badge>
                        <h3 className="font-semibold text-foreground">{part.title}</h3>
                        <span className="text-xs text-muted-foreground">({part.chapters})</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{part.summary}</p>
                      <div className="flex flex-wrap gap-2">
                        {part.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Link href={part.href}>
                      <Button variant="outline" size="sm" data-testid={`button-start-part-${part.part}`}>
                        Start
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Regression vs Classification</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Aspect</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Regression</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-400">Classification</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Output</td>
                  <td className="py-3 px-4 text-muted-foreground">Continuous numerical values</td>
                  <td className="py-3 px-4 text-muted-foreground">Discrete class labels</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground font-medium">Metrics</td>
                  <td className="py-3 px-4 text-muted-foreground">MSE, RMSE, MAE, R²</td>
                  <td className="py-3 px-4 text-muted-foreground">Accuracy, precision, recall, F1</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground font-medium">Examples</td>
                  <td className="py-3 px-4 text-muted-foreground">Price forecasting, demand prediction</td>
                  <td className="py-3 px-4 text-muted-foreground">Spam detection, fraud detection</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <Card className="border-emerald-500/30 bg-gradient-to-r from-emerald-900/20 to-teal-900/20 p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Brain className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Ready to Start?</h3>
                <p className="text-muted-foreground">Begin your machine learning journey with Chapter 1</p>
              </div>
            </div>
            <Link href="/ml/intro">
              <Button className="bg-emerald-600 text-white" data-testid="button-start-ml-intro">
                <BookOpen className="w-4 h-4 mr-2" />
                Start Introduction to ML
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
