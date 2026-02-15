import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { useCertificates, useCertificateEligibility, useGenerateCertificate } from "@/hooks/useProgress";
import { useToast } from "@/hooks/use-toast";
import { 
  Award, Download, ExternalLink, CheckCircle, Lock, 
  Loader2, Sparkles, Bot, Cpu, Briefcase, Trophy
} from "lucide-react";

const TRACK_CONFIG: Record<string, { title: string; icon: typeof Sparkles; gradient: string }> = {
  genai: { title: "Generative AI", icon: Sparkles, gradient: "from-purple-600 to-pink-600" },
  agentic: { title: "Agentic AI", icon: Bot, gradient: "from-blue-600 to-cyan-600" },
  ml: { title: "Machine Learning", icon: Cpu, gradient: "from-green-600 to-emerald-600" },
  executive: { title: "Executive AI Leadership", icon: Briefcase, gradient: "from-amber-600 to-orange-600" },
};

export default function Certificates() {
  const { isAuthenticated, user } = useAuth();
  const { data: certsData, isLoading: certsLoading } = useCertificates();
  const { data: eligibilityData, isLoading: eligLoading } = useCertificateEligibility();
  const generateCert = useGenerateCertificate();
  const { toast } = useToast();

  const isLoading = certsLoading || eligLoading;
  const certificates = certsData?.certificates || [];
  const eligibility = eligibilityData?.eligibility || [];

  const handleGenerate = async (track: string) => {
    try {
      await generateCert.mutateAsync({ track });
      toast({ title: "Certificate Generated!", description: `Your ${TRACK_CONFIG[track]?.title} certificate is ready!` });
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  if (!isAuthenticated) {
    return (
      <PageLayout>
        <ContentPage title="Certificates" subtitle="Please log in to view your certificates." badge="Credentials">
          <div className="text-center py-20 text-muted-foreground">
            <Award className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Sign in to track your certifications.</p>
          </div>
        </ContentPage>
      </PageLayout>
    );
  }

  return (
    <PageLayout hideSidebar>
      <ContentPage
        title="Certificates"
        subtitle="Earn certificates by completing all modules in a learning track."
        badge="Credentials"
        breadcrumbs={[
          { label: "Home", href: "/home" },
          { label: "Dashboard", href: "/dashboard" },
          { label: "Certificates" }
        ]}
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Earned Certificates */}
            {certificates.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  Earned Certificates ({certificates.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {certificates.map((cert: any) => {
                    const config = TRACK_CONFIG[cert.track];
                    const Icon = config?.icon || Award;
                    return (
                      <Card key={cert.id} className="overflow-hidden">
                        <div className={`h-2 bg-gradient-to-r ${config?.gradient || "from-gray-500 to-gray-600"}`} />
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${config?.gradient || "from-gray-500 to-gray-600"} flex items-center justify-center text-white`}>
                              <Icon className="w-7 h-7" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{cert.title}</h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                Issued: {new Date(cert.issuedAt).toLocaleDateString()}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Verified
                                </Badge>
                                <span className="text-xs text-muted-foreground font-mono">
                                  {cert.verificationCode}
                                </span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Certification Progress */}
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Certification Progress
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {eligibility.map((track: any) => {
                  const config = TRACK_CONFIG[track.track];
                  const Icon = config?.icon || Award;
                  const percent = track.totalModules > 0
                    ? Math.round((track.completedModules / track.totalModules) * 100)
                    : 0;

                  return (
                    <Card key={track.track}>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${config?.gradient || "from-gray-500 to-gray-600"} flex items-center justify-center text-white`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-base">{config?.title || track.track}</CardTitle>
                            <CardDescription>
                              {track.completedModules} / {track.totalModules} modules completed
                            </CardDescription>
                          </div>
                          {track.hasCertificate ? (
                            <Badge className="bg-green-100 text-green-700">
                              <CheckCircle className="w-3 h-3 mr-1" /> Earned
                            </Badge>
                          ) : track.isEligible ? (
                            <Badge className="bg-blue-100 text-blue-700">Ready!</Badge>
                          ) : (
                            <Badge variant="outline" className="text-muted-foreground">
                              <Lock className="w-3 h-3 mr-1" /> {percent}%
                            </Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Progress value={percent} className="mb-3" />
                        {track.hasCertificate ? (
                          <p className="text-sm text-green-600 flex items-center gap-1">
                            <CheckCircle className="w-4 h-4" />
                            Certificate earned! View above.
                          </p>
                        ) : track.isEligible ? (
                          <Button 
                            onClick={() => handleGenerate(track.track)}
                            disabled={generateCert.isPending}
                            className={`w-full bg-gradient-to-r ${config?.gradient || "from-gray-500 to-gray-600"} text-white`}
                          >
                            {generateCert.isPending ? (
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                              <Award className="w-4 h-4 mr-2" />
                            )}
                            Generate Certificate
                          </Button>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            Complete {track.totalModules - track.completedModules} more module{track.totalModules - track.completedModules !== 1 ? "s" : ""} to earn this certificate.
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </ContentPage>
    </PageLayout>
  );
}
