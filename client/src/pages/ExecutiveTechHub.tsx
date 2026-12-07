import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import TLDRBox from "@/components/TLDRBox";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import { ArrowRight, Compass, Layers, Route, Sparkles, Target, Network, MessageSquareQuote } from "lucide-react";
import {
  Callout,
  GROUP_STYLE,
  GROUP_TEXT,
  QAList,
  RUNNING_EXAMPLE_FLOW,
  RUNNING_EXAMPLE_SCENARIO,
  RefTable,
  SectionHeading,
  TECH_ROUTES,
  TECH_STEPS,
  THREE_READY_ANSWERS,
  TechPageIntro,
  TechSectionNav,
  WHERE_IT_FAILS_FIRST,
  type TechGroup,
} from "@/components/exec-tech/TechKit";

const GROUPS: { group: TechGroup; blurb: string }[] = [
  { group: "Frame", blurb: "Frame the problem before you build anything." },
  { group: "Build", blurb: "Build in layers." },
  { group: "Run", blurb: "Design how it runs." },
  { group: "Hand off", blurb: "Hand it off in a form other people can use." },
];

const PRODUCE_CONSTRAIN: string[][] = [
  ["1 Decision", "Value case, scope, stakeholders, constraints", "What matters in 2; roles in 8; value check in 12"],
  ["2 NFRs", "Numbers for speed, scale, accuracy, uptime, cost", "Sizing in 5, eval gate in 6 and 10, SLOs in 9, tier in 11, budget in 12"],
  ["3 Boundaries", "Data classes, trust lines, threats", "Which stores in 4, where models run in 6, exports in 7, isolation in 8"],
  ["4 to 8 Build", "The components and how they connect", "What must be watched in 9, released in 10, recovered in 11, paid for in 12"],
  ["9 to 12 Run", "How it operates, changes, survives and pays", "The evidence package in 13"],
  ["13 Artifact", "The design others can use", "Reuse on the next engagement, which restarts at 1 with a head start"],
];

const STAGE_PAGE: Record<string, string> = {
  Upload: TECH_ROUTES.architecture + "#step-7",
  Land: TECH_ROUTES.security + "#step-3",
  Queue: TECH_ROUTES.architecture + "#step-5",
  Read: TECH_ROUTES.architecture + "#step-6",
  Classify: TECH_ROUTES.architecture + "#step-6",
  Chunk: TECH_ROUTES.architecture + "#step-6",
  Extract: TECH_ROUTES.architecture + "#step-6",
  Validate: TECH_ROUTES.architecture + "#step-6",
  Review: TECH_ROUTES.architecture + "#step-6",
  Store: TECH_ROUTES.architecture + "#step-4",
  Deliver: TECH_ROUTES.architecture + "#step-7",
  Watch: TECH_ROUTES.operations + "#step-9",
  Report: TECH_ROUTES.architecture + "#step-4",
};

export default function ExecutiveTechHub() {
  return (
    <PageLayout>
      <ContentPage
        badge="Executive Tech"
        title="Executive Tech: Solution Architecture"
        description="The 13-step design sequence, one running example, and the answers a CIO, a security lead or a partner will test you on."
        breadcrumbs={[{ label: "Executive", href: "/executive" }, { label: "Tech" }]}
        gradientColors="from-purple-500 to-indigo-500"
      >
        <div className="not-prose space-y-10">
          <TechPageIntro
            backHref="/executive"
            backLabel="Back to Executive"
            jumpLinks={[
              { id: "opening", label: "Opening line" },
              { id: "steps", label: "The 13 steps" },
              { id: "system", label: "Why a system" },
              { id: "example", label: "Running example" },
              { id: "ready", label: "Three ready answers" },
            ]}
          />

          <TLDRBox
            points={[
              "Work from the business decision outward. Write the constraints down before drawing anything; they eliminate most of the design space.",
              "Thirteen steps in four groups: Frame (1 to 3), Build (4 to 8), Run (9 to 12), Hand off (13). Each step narrows the next.",
              "Models interpret, code computes. Anything that must be provable to an auditor is deterministic.",
              "In a document pipeline, the first thing to break is the model provider's rate limit, not your servers. Design queue-first.",
              "The architecture is finished when someone else can build, review, operate and reuse it without you.",
            ]}
          />

          {/* Opening line */}
          <section className="space-y-4">
            <SectionHeading
              id="opening"
              icon={MessageSquareQuote}
              title="The opening line"
              description="The sequence matters more than the services."
            />
            <Callout kind="line" title="Opening line that lands with a CIO">
              <p>
                The architecture question is never which services. It is where the trust boundaries sit, which stage fails first under
                load, and who operates it at two in the morning.
              </p>
            </Callout>
          </section>

          {/* 13 steps */}
          <section className="space-y-4">
            <SectionHeading
              id="steps"
              icon={Layers}
              title="The 13 steps on one page"
              description="Each card opens the page and section that teaches the step. Four groups: frame, build, run, hand off."
            />
            {GROUPS.map(({ group, blurb }) => (
              <div key={group} className="space-y-2">
                <p className={`text-sm font-semibold uppercase tracking-wide ${GROUP_TEXT[group]}`}>
                  {group} <span className="normal-case font-normal text-muted-foreground">: {blurb}</span>
                </p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {TECH_STEPS.filter((s) => s.group === group).map((s) => (
                    <Link key={s.num} href={`${s.href}#${s.anchor}`}>
                      <Card
                        className={`group h-full cursor-pointer transition-colors hover:border-purple-500/60 ${GROUP_STYLE[group]}`}
                        data-testid={`step-card-${s.num}`}
                      >
                        <CardContent className="pt-5 space-y-2">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shrink-0">
                              <span className="text-white font-bold">{s.num}</span>
                            </div>
                            <h4 className="font-semibold text-foreground leading-tight">{s.title}</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">{s.question}</p>
                          <p className="text-xs text-purple-300 flex items-center gap-1">
                            Open <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Why a system */}
          <section className="space-y-4">
            <SectionHeading
              id="system"
              icon={Network}
              title="Why think about it as a system"
              description="Each step's output is the next step's input. Start at technology and you discover constraints that invalidate your choices; go in this order and only a few sensible services are left when you get to them."
            />
            <RefTable title="What each step produces and what it constrains" headers={["Step", "Produces", "Constrains"]} rows={PRODUCE_CONSTRAIN} />
            <Callout kind="line">
              <p>
                Every step narrows the next one, so by the time I name a service, the decision has already been made by the constraints.
                That is how I can defend it to a security team and still reuse it on the next client.
              </p>
            </Callout>
          </section>

          {/* Running example */}
          <section className="space-y-4">
            <SectionHeading
              id="example"
              icon={Route}
              title="The running example: one contract, end to end"
              description={RUNNING_EXAMPLE_SCENARIO}
            />
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {RUNNING_EXAMPLE_FLOW.map((s, i) => (
                <Link key={s.stage} href={STAGE_PAGE[s.stage] ?? TECH_ROUTES.architecture}>
                  <div
                    className="h-full cursor-pointer rounded-lg border border-border bg-muted/20 p-3 hover:border-purple-500/50 transition-colors"
                    data-testid={`flow-stage-${s.stage.toLowerCase()}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="border-purple-500/40 text-purple-300">
                        {i + 1}
                      </Badge>
                      <span className="font-semibold text-foreground">{s.stage}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{s.what}</p>
                  </div>
                </Link>
              ))}
            </div>
            <Callout kind="fails">
              <p>{WHERE_IT_FAILS_FIRST}</p>
              <p>
                If someone says "walk me through it", give the flow in that order, then stop and name the failure point. The full
                walk-through, step by step, is on the{" "}
                <Link href={`${TECH_ROUTES.architecture}#walkthrough`} className="text-purple-300 underline">
                  Architecture page
                </Link>
                .
              </p>
            </Callout>
          </section>

          {/* Ready answers */}
          <section className="space-y-4">
            <SectionHeading
              id="ready"
              icon={Target}
              title="Three answers to have ready"
              description="Short, specific, and each one shows you have run a system rather than drawn one."
            />
            <QAList items={THREE_READY_ANSWERS} title="Three ready answers" />
          </section>

          {/* Where to go */}
          <section className="space-y-4">
            <SectionHeading id="pages" icon={Compass} title="How this section is organized" />
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {[
                { href: TECH_ROUTES.architecture, title: "Architecture", text: "Decision first, build or buy per component, NFRs as numbers, data, compute, the AI layer, integration, and the artifact." },
                { href: TECH_ROUTES.security, title: "Security and identity", text: "Data classes, trust boundaries, STRIDE, compliance names that are not alternatives, identity protocols, multi-tenancy, agents." },
                { href: TECH_ROUTES.operations, title: "Operations and operating model", text: "SLOs, quality signals, eval-gated release, resilience, cost per outcome, the operating model frame, and the angles drill." },
                { href: TECH_ROUTES.cloud, title: "AWS, Azure, GCP and Databricks", text: "Which managed service does each job on each cloud, what is GA or preview, and what a BAA covers.", fresh: true },
              ].map((p) => (
                <Link key={p.href} href={p.href}>
                  <Card className="group h-full cursor-pointer border-purple-500/20 hover:border-purple-500/60 transition-colors">
                    <CardContent className="pt-5 space-y-2">
                      <p className="font-semibold text-foreground flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        {p.title}
                        {"fresh" in p && <NewBadge className="text-[10px] px-1.5 py-0" />}
                      </p>
                      <p className="text-sm text-muted-foreground">{p.text}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          <TechSectionNav current={TECH_ROUTES.hub} />
        </div>
      </ContentPage>
    </PageLayout>
  );
}
