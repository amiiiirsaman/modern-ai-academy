import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { NewBadge } from "@/components/NewBadge";
import {
  Brain, Target, CheckCircle, AlertTriangle, BarChart3, Scale, Shield, Sparkles,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Sources (accessed 2026-12-06):
// AWS Bedrock user guide, reinforcement fine-tuning:
//   https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html
// AWS What's New, Bedrock RFT launch (2025-12-03):
//   https://aws.amazon.com/about-aws/whats-new/2025/12/bedrock-reinforcement-fine-tuning-66-base-models
// docs/investigations/industry-update-2026-12.md section 3.2 (order of operations).

const BEDROCK_RFT_GUIDE = "https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html";

export default function ReinforcementFineTuning() {
  // Illustrative grading logic only. The Lambda event and response format is defined in the AWS guide.
  const graderCode = `# Illustrative reward function for a payer coding task.
# Bedrock RFT calls a grader like this (as an AWS Lambda function or a
# model-as-judge) on each sampled response and trains toward higher scores.
# The exact Lambda event and response shape is in the Bedrock RFT user guide.

import json

def score_code_assignment(response_text: str, gold: dict) -> float:
    """Score a model's ICD-10 / CPT assignment against a labeled claim."""
    try:
        predicted = json.loads(response_text)      # model must return JSON
    except json.JSONDecodeError:
        return 0.0                                 # wrong format earns nothing
    if not isinstance(predicted, dict):
        return 0.0                                 # a bare list or string earns nothing

    gold_codes = set(gold["codes"])
    pred_codes = set(predicted.get("codes", []))
    if not pred_codes:
        return 0.0

    precision = len(pred_codes & gold_codes) / len(pred_codes)
    recall = len(pred_codes & gold_codes) / len(gold_codes)
    f1 = 0.0 if precision + recall == 0 else 2 * precision * recall / (precision + recall)

    # Require a cited source line for every predicted code, so the reviewer can
    # check it. Omitting citations must not pass (all() over [] is True).
    cites = {c.get("code"): c.get("evidence")
             for c in predicted.get("citations", []) if isinstance(c, dict)}
    cited = all(cites.get(code) for code in pred_codes)
    return f1 if cited else f1 * 0.5`;

  const methodChoice = [
    { method: "Prompting and context engineering", when: "Always first: instructions, examples, tools, structured outputs", signal: "Quality improves when you change the prompt or add examples" },
    { method: "Retrieval (RAG)", when: "Answers depend on the client's documents: policies, contracts, manuals", signal: "Errors are missing or outdated facts, not reasoning" },
    { method: "Supervised fine-tuning (SFT)", when: "A fixed format, style or narrow vocabulary that prompting cannot hold", signal: "You have hundreds of good input and output examples" },
    { method: "Distillation", when: "A large model already does the task well and volume makes it expensive", signal: "Cost or latency is the problem, not quality" },
    { method: "RFT with a grader", when: "A verifiable task where prompting plus retrieval has plateaued", signal: "You can write a reliable automatic grader and have labeled cases to grade against" },
  ];

  const payerExamples = [
    { task: "CPT, ICD-10 and HCPCS code assignment", grader: "Match against codes on labeled, adjudicated claims (precision and recall)", note: "Strong fit: answers are checkable" },
    { task: "Medical-policy criteria extraction", grader: "Score extracted criteria against a clinician-built gold set", note: "Good fit once the gold set exists" },
    { task: "Claim edit or denial-reason classification", grader: "Exact match to the labeled reason code", note: "Strong fit; watch for label noise" },
    { task: "Appeal letter drafting", grader: "Model-as-judge on required elements, validated against human ratings", note: "Weaker fit: the grader itself needs evaluation" },
  ];

  return (
    <PageLayout>
      <ContentPage
        title="Reinforcement Fine-Tuning (RFT)"
        subtitle="What enterprises mean by RFT in 2026: training a model against a grader on your own task. How it differs from RLHF and DPO, when it pays off, and where it fits for health plan work."
        badge="Advanced Training"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "GenAI", href: "/genai" },
          { label: "Reinforcement Fine-Tuning", href: "/genai/rft" },
        ]}
      >
        {/* Overview Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2 flex-wrap" data-testid="heading-overview">
            Two Different Things Called RL Fine-Tuning <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            <strong className="text-foreground">Preference alignment</strong> (RLHF, DPO) trains on human
            judgments of which response is better. Labs use it to make assistants helpful and safe.{" "}
            <strong className="text-foreground">Reinforcement fine-tuning</strong> (RFT, also called RL with
            verifiable rewards) trains on your prompts plus a grader that scores each answer: a rule-based
            check or a judge model. Enterprises use it to raise accuracy on one task they can score. When a
            cloud vendor sells "RFT", it means the second.
          </p>

          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="stat-improvement">
              <CardContent className="pt-6 text-center">
                <div className="text-xl font-bold text-purple-400">Grader, not pairs</div>
                <p className="text-sm text-muted-foreground">RFT data is prompts plus a reward function, not chosen and rejected answers</p>
              </CardContent>
            </Card>
            <Card className="border-green-500/30 bg-green-500/5" data-testid="stat-harmful">
              <CardContent className="pt-6 text-center">
                <div className="text-xl font-bold text-green-400">GRPO</div>
                <p className="text-sm text-muted-foreground">The common algorithm: sample several answers per prompt, reward the better ones relative to the group</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="stat-satisfaction">
              <CardContent className="pt-6 text-center">
                <div className="text-xl font-bold text-blue-400">Grader quality</div>
                <p className="text-sm text-muted-foreground">The model learns whatever the grader rewards, including its mistakes</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5" data-testid="stat-bedrock">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-cyan-400">Up to 66%</div>
                <p className="text-sm text-muted-foreground">Bedrock RFT accuracy gain over base models, on average (AWS-reported, AWS tests)</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="rft" className="mb-6">
            <TabsList data-testid="tabs-rlhf">
              <TabsTrigger value="rft">RFT with graders</TabsTrigger>
              <TabsTrigger value="pref">Preference alignment</TabsTrigger>
            </TabsList>
            <TabsContent value="rft">
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <FeatureList features={[
                    "Input: a set of task prompts (and reference answers the grader can use)",
                    "Grader: code (for example an AWS Lambda function) or a judge model that returns a score",
                    "Training: the model samples several responses per prompt; GRPO shifts it toward higher-scoring ones",
                    "Best for: tasks with objectively checkable answers such as codes, classifications, extractions, calculations",
                    "Main risk: reward hacking, where the model satisfies the grader without doing the task well",
                  ]} />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="pref">
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <FeatureList features={[
                    "RLHF: train a reward model on human comparisons, then optimize the assistant with RL (historically PPO)",
                    "DPO: optimize directly on chosen and rejected pairs, with no separate reward model or RL loop",
                    "Used by model labs to shape tone, helpfulness and safety of general assistants",
                    "Rarely the right tool for an enterprise accuracy problem: preferences are costly to collect and do not target a measurable task",
                  ]} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Decision frame */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2 flex-wrap">
            <Scale className="w-6 h-6 text-yellow-400" />
            When RFT Pays Off <NewBadge />
          </h2>
          <p className="text-muted-foreground mb-6">
            Work down this list in order. RFT is the last step, worth it only when a reliable automatic grader
            exists and prompting plus retrieval have stopped improving results.
          </p>
          <Card className="border-border/50 mb-6 overflow-hidden" data-testid="table-cost-comparison">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>Use when</TableHead>
                    <TableHead>Signal it is the right step</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {methodChoice.map((row) => (
                    <TableRow key={row.method}>
                      <TableCell className="font-medium">{row.method}</TableCell>
                      <TableCell className="text-sm">{row.when}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.signal}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* Payer examples */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2 flex-wrap">
            <Target className="w-6 h-6 text-cyan-400" />
            Health Plan Tasks Where a Grader Is Feasible <NewBadge />
          </h2>
          <Card className="border-border/50 mb-6 overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead>Grader</TableHead>
                    <TableHead>Fit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payerExamples.map((row) => (
                    <TableRow key={row.task}>
                      <TableCell className="font-medium">{row.task}</TableCell>
                      <TableCell className="text-sm">{row.grader}</TableCell>
                      <TableCell><Badge variant="outline">{row.note}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardContent className="pt-6 flex items-start gap-3">
              <Shield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                Training data drawn from claims or records is PHI. Run the job only on a service covered by the
                client's BAA (Amazon Bedrock is on the AWS HIPAA eligible list; confirm RFT feature scope with
                the account team), apply minimum necessary, and have a de-identification review before any data
                leaves the client environment. The resulting model is a client asset: agree ownership and
                retention in the contract.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Amazon Bedrock RFT */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-start gap-2">
            <Brain className="w-6 h-6 mt-1 shrink-0 text-purple-400" />
            <span>Amazon Bedrock Reinforcement Fine-Tuning <NewBadge kind="updated" className="align-middle" /></span>
          </h2>
          <p className="text-muted-foreground mb-6">
            Launched 2025-12-03. Bedrock samples several responses per training prompt, scores them with your
            reward function, and trains with GRPO. Text only. Graders are custom code in AWS Lambda or a
            model-as-judge, with built-in templates. Training data can come from uploaded datasets or existing
            Bedrock invocation logs.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                  <h4 className="font-semibold">Supported base models</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Per the AWS user guide (accessed 2026-12-06): Amazon Nova 2 Lite (us-east-1), OpenAI
                  {/* stale-ok: AWS lists Qwen3 32B as a current RFT base model */}
                  gpt-oss-20b and Qwen3 32B (us-west-2). Check the guide for the current list before scoping.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-purple-400" />
                  <h4 className="font-semibold">AWS guidance</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Start with 100 to 200 examples and validate the grader. Measure the base model first: if
                  rewards are near 0%, do SFT first; if above 95%, RFT may be unnecessary.
                </p>
              </CardContent>
            </Card>

            <Card className="border-green-500/30 bg-green-500/5">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-6 h-6 text-green-400" />
                  <h4 className="font-semibold">Other vendors</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Microsoft Foundry lists SFT and RL training on supported open-weight models (preview). OpenAI's
                  RFT status in Dec 2026: to confirm.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={graderCode} language="python" title="What a grader looks like (illustrative)" /></div>
          <p className="text-sm text-muted-foreground mt-3">
            Job setup, data format and the Lambda contract:{" "}
            <a className="underline" href={BEDROCK_RFT_GUIDE} target="_blank" rel="noreferrer">
              Amazon Bedrock RFT user guide
            </a>.
          </p>
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-start gap-2">
            <BarChart3 className="w-6 h-6 mt-1 shrink-0 text-yellow-400" />
            <span>What a Leader Should Ask Before Approving an RFT Project <NewBadge kind="updated" className="align-middle" /></span>
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Before the job</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "What is the baseline with the best prompt plus retrieval, on a held-out golden set?",
                  "Who built the grader, and how often does it agree with expert reviewers?",
                  "Is the labeled data PHI, and which BAA-covered service will train on it?",
                  "Which base model, and is it on the vendor's current, non-legacy list?",
                ]} />
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">After the job</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Gain on the held-out set, not on training rewards",
                  "Spot check for reward hacking: high scores with wrong reasoning or format gaming",
                  "Model and grader versions pinned and recorded for audit",
                  "Retraining plan when codes, policies or the base model change",
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
