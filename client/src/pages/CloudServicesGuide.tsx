import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { NewBadge } from "@/components/NewBadge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cloud, Grid3X3, Sparkles, Compass, HelpCircle, ShieldCheck, CheckCircle2, Info } from "lucide-react";
import {
  CLOUD_NAMES,
  CLOUD_ORDER,
  SOURCE_AS_OF,
  cloudProfiles,
  decisionRules,
  reInventGroups,
  rosettaRows,
  vpQuestions,
  type ServiceItem,
} from "@/data/cloudServices";

function UnverifiedLabel() {
  return (
    <Badge variant="outline" className="ml-1 border-amber-500/40 px-1.5 py-0 text-[10px] font-normal text-amber-400">
      unverified
    </Badge>
  );
}

function StatusLabel({ status }: { status: string }) {
  return (
    <Badge variant="secondary" className="ml-1 px-1.5 py-0 text-[10px] font-normal">
      {status}
    </Badge>
  );
}

function ServiceLine({ item, compact = false }: { item: ServiceItem; compact?: boolean }) {
  return (
    <div className={compact ? "leading-snug" : "leading-relaxed"}>
      <span className="font-medium text-foreground">{item.name}</span>
      {item.status && <StatusLabel status={item.status} />}
      {item.unverified && <UnverifiedLabel />}
      {item.isNew && <NewBadge className="ml-1 px-1.5 py-0 text-[10px]" />}
      {item.detail && !compact && <span className="text-muted-foreground">: {item.detail}</span>}
      {item.detail && compact && <div className="text-muted-foreground">{item.detail}</div>}
    </div>
  );
}

export default function CloudServicesGuide() {
  return (
    <PageLayout>
      <ContentPage
        badge="Executive Tech Briefing"
        title="Cloud Services Guide"
        description="AWS, Azure, GCP and Databricks side by side, with a healthcare payer lens."
        breadcrumbs={[{ label: "Executive", href: "/executive" }, { label: "Cloud Services Guide" }]}
      >
        <div className="not-prose space-y-10" data-testid="cloud-services-guide">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <NewBadge />
            <span>Current as of {SOURCE_AS_OF}. Includes AWS re:Invent 2026.</span>
          </div>

          {/* Rosetta table */}
          <section id="rosetta" data-testid="section-rosetta">
            <Card className="border-sky-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Grid3X3 className="h-5 w-5 text-sky-400" />
                  Rosetta table: same job, four names
                </CardTitle>
                <CardDescription>Find a capability, read across to see what each platform calls it.</CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table className="text-xs">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-40">Capability</TableHead>
                      {CLOUD_ORDER.map((key) => (
                        <TableHead key={key}>{CLOUD_NAMES[key]}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rosettaRows.map((row) => (
                      <TableRow key={row.capability} data-testid={`rosetta-row-${row.capability}`}>
                        <TableCell className="py-2 align-top font-semibold text-foreground">
                          {row.capability}
                          {row.updated && <NewBadge kind="updated" className="ml-1 px-1.5 py-0 text-[10px]" />}
                        </TableCell>
                        {CLOUD_ORDER.map((key) => (
                          <TableCell key={key} className="space-y-1 py-2 align-top">
                            {row.cells[key].length === 0 ? (
                              <span className="italic text-muted-foreground">Not covered in source</span>
                            ) : (
                              row.cells[key].map((item) => <ServiceLine key={item.name} item={item} compact />)
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <p className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
                  <Info className="mt-0.5 h-3 w-3 shrink-0" />
                  "Not covered in source" means our December 2026 research did not cover it. Confirm with the client's cloud team.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Per-cloud tabs */}
          <section id="clouds" data-testid="section-clouds">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold">
              <Cloud className="h-6 w-6 text-sky-400" />
              Each platform in brief
            </h2>
            <Tabs defaultValue="aws">
              <TabsList className="mb-4">
                {cloudProfiles.map((p) => (
                  <TabsTrigger key={p.key} value={p.key} data-testid={`tab-${p.key}`}>
                    {p.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              {cloudProfiles.map((p) => (
                <TabsContent key={p.key} value={p.key} className="space-y-4">
                  <p className="text-muted-foreground">{p.summary}</p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {p.sections.map((s) => (
                      <Card key={s.title}>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">{s.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-1 text-sm">
                          {s.items.map((item) => (
                            <ServiceLine key={item.name} item={item} />
                          ))}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Card className="border-emerald-500/20">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <ShieldCheck className="h-4 w-4 text-emerald-400" />
                        HIPAA and BAA
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        {p.hipaa.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-1 h-3 w-3 shrink-0 text-emerald-400" />
                            {line}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="border-sky-500/20">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">What's new: {p.whatsNewTitle}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1 text-sm">
                      {p.whatsNew.map((item) => (
                        <ServiceLine key={item.name} item={item} />
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </section>

          {/* re:Invent 2026 */}
          <section id="reinvent" data-testid="section-reinvent">
            <h2 className="mb-1 flex flex-wrap items-center gap-2 text-2xl font-bold">
              <Sparkles className="h-6 w-6 text-emerald-400" />
              What changed at re:Invent 2026
              <NewBadge />
            </h2>
            <p className="mb-4 text-sm text-muted-foreground">
              Las Vegas, Nov 30 to Dec 4, 2026. Includes launches posted in November in the run-up.
            </p>
            <div className="space-y-6">
              {reInventGroups.map((g) => (
                <Card key={g.group}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{g.group}</CardTitle>
                  </CardHeader>
                  <CardContent className="overflow-x-auto">
                    <Table className="text-sm">
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-56">Announcement</TableHead>
                          <TableHead>What it is</TableHead>
                          <TableHead>Why it matters to a payer practice</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {g.items.map((item) => (
                          <TableRow key={item.name}>
                            <TableCell className="align-top">
                              <div className="font-medium text-foreground">{item.name}</div>
                              <div className="mt-1 flex flex-wrap gap-1">
                                <StatusLabel status={item.status} />
                                <NewBadge className="px-1.5 py-0 text-[10px]" />
                              </div>
                            </TableCell>
                            <TableCell className="align-top text-muted-foreground">{item.what}</TableCell>
                            <TableCell className="align-top text-muted-foreground">{item.whyPayer}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* How to choose */}
          <section id="choose" data-testid="section-choose">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold">
              <Compass className="h-6 w-6 text-purple-400" />
              How to choose
            </h2>
            <div className="grid gap-3">
              {decisionRules.map((r, idx) => (
                <Card key={r.rule} className="border-purple-500/20">
                  <CardContent className="flex items-start gap-4 pt-5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-500/20 font-bold text-purple-300">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{r.rule}</p>
                      <p className="text-sm text-muted-foreground">{r.detail}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Questions */}
          <section id="questions" data-testid="section-questions">
            <Card className="border-amber-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-amber-400" />
                  Questions a leader should ask
                </CardTitle>
                <CardDescription>Use these in any cloud AI design review.</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                  {vpQuestions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </section>

          <p className="text-xs text-muted-foreground">
            Source: internal cloud services dossier, December 2026. Items marked "unverified" could not be confirmed
            against a primary vendor source.
          </p>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
