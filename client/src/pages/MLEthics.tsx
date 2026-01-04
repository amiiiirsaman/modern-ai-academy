import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, Scale, Shield, Users, Lock, Activity } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLEthics() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 32: Ethical, Fair, and Responsible AI"
        subtitle="Ensure models are safe, non-discriminatory, transparent, and aligned with legal and societal expectations."
        badge="Deployment and Practices"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Ethics", href: "/ml/ethics" },
        ]}
      >
        <TLDRBox points={[
          "Bias sources: data collection, labeling, proxy features, feedback loops",
          "Fairness metrics: demographic parity, equal opportunity, individual fairness",
          "Mitigation: pre-processing, fairness-aware training, post-processing thresholds",
          "Governance: model cards, human-in-the-loop, incident response playbooks"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">32.1 Sources of Bias in AI Systems</h2>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Where Bias Enters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Data collection:</span> historical data can encode past discrimination or under-represent certain groups</li>
                <li><span className="font-medium text-foreground">Labeling:</span> human annotators bring their own perspectives, leading to inconsistent labels</li>
                <li><span className="font-medium text-foreground">Feature design:</span> proxy variables (e.g., ZIP code as proxy for race) reintroduce sensitive attributes</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-red-500/30 bg-red-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">System-Level Factors</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Feedback loops:</span> models in production influence future data (e.g., who receives loans or ads), reinforcing existing patterns and potentially amplifying bias.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">32.2 Fairness Definitions and Metrics</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-5 h-5 text-purple-400" />
                  Group-Based Fairness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Demographic parity:</span> decision rates similar across protected groups</li>
                  <li><span className="font-medium text-foreground">Equal opportunity:</span> error rates/TPR similar across groups</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  Individual Fairness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Similar individuals (in relevant attributes) should receive <span className="font-medium text-foreground">similar outcomes</span>, emphasizing consistency at the person level.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Trade-offs</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Different fairness definitions can <span className="font-medium text-foreground">conflict and cannot always be satisfied simultaneously</span>; metric choice must be tied to context, regulation, and stakeholder input.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">32.3 Bias Mitigation Techniques</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Pre-Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Data balancing and reweighting</li>
                  <li>Feature review and removal of proxies</li>
                  <li>Impact analysis for disadvantaged groups</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">In-Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Fairness-aware training objectives</li>
                  <li>Constraints/regularizers for fairness metrics</li>
                  <li>Adversarial debiasing</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Post-Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Group-specific thresholds</li>
                  <li>Calibration methods on scores</li>
                  <li>Reduce disparities without retraining</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">32.4 Governance, Accountability, and Privacy</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="w-5 h-5 text-cyan-400" />
                  Governance Structures
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Clear ownership:</span> model owners responsible for performance, risks, lifecycle</li>
                  <li><span className="font-medium text-foreground">Review checkpoints:</span> risk, fairness, security, privacy reviews before production</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Documentation and Transparency</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Model cards:</span> data sources, intended use, limitations, subgroup performance</li>
                  <li>User-facing disclosures for automated decisions</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-400" />
                Privacy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Data minimization:</span> collect and retain only what is necessary</li>
                <li>De-identification, aggregation, differential privacy</li>
                <li>Clear retention policies and secure computation</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">32.5 Operationalizing Responsible AI</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Activity className="w-5 h-5 text-orange-400" />
                  Monitoring and Incident Response
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Ongoing monitoring of fairness metrics across subgroups</li>
                  <li>Alerts when thresholds are breached</li>
                  <li>Incident response playbooks for pausing/rolling back</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Human-in-the-Loop and Fallback</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Human review in high-stakes decisions (healthcare, lending)</li>
                  <li>Tools to inspect inputs, outputs, and explanations</li>
                  <li>Safe fallback behaviors when models are uncertain</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Culture and Training</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Regular training for teams on bias, fairness, and privacy, combined with <span className="font-medium text-foreground">cross-functional collaboration</span> among data scientists, domain experts, legal, compliance, and ethics teams.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Bias sources: data collection, labeling, proxy features, feedback loops",
              "Group fairness: demographic parity, equal opportunity/equalized odds",
              "Individual fairness: similar people get similar outcomes",
              "Pre-processing: data balancing, proxy removal; In-processing: fairness constraints",
              "Post-processing: group-specific thresholds without retraining",
              "Model cards document intended use, limitations, and subgroup performance",
              "Human-in-the-loop and fallback behaviors for high-stakes decisions"
            ].map((takeaway, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-md bg-emerald-500/5 border border-emerald-500/20">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{takeaway}</p>
              </div>
            ))}
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
