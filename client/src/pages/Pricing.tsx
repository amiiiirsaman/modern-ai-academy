import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Check, Zap, Crown, Users, Loader2, Sparkles, ArrowRight } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  price: number;
  priceId: string | null;
  features: string[];
}

const PLAN_ICONS: Record<string, React.ElementType> = {
  free: Sparkles,
  pro: Zap,
  team: Crown,
};

const PLAN_COLORS: Record<string, { gradient: string; border: string; badge: string }> = {
  free: {
    gradient: "from-gray-500 to-gray-600",
    border: "border-gray-500/30",
    badge: "bg-gray-500/10 text-gray-400",
  },
  pro: {
    gradient: "from-purple-500 to-blue-500",
    border: "border-purple-500/30",
    badge: "bg-purple-500/10 text-purple-400",
  },
  team: {
    gradient: "from-amber-500 to-orange-500",
    border: "border-amber-500/30",
    badge: "bg-amber-500/10 text-amber-400",
  },
};

export default function Pricing() {
  const { user, token, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const [currentSubscription, setCurrentSubscription] = useState<{
    plan: string;
    status: string;
    currentPeriodEnd?: string;
    cancelAtPeriodEnd?: boolean;
  } | null>(null);

  // Check for URL params (success/canceled)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subscription = params.get("subscription");
    
    if (subscription === "success") {
      toast({
        title: "Subscription Activated!",
        description: "Welcome to AI Academy Pro. Your learning journey begins now.",
      });
      // Clean URL
      window.history.replaceState({}, "", "/pricing");
    } else if (subscription === "canceled") {
      toast({
        title: "Checkout Canceled",
        description: "Your subscription was not activated.",
        variant: "destructive",
      });
      window.history.replaceState({}, "", "/pricing");
    }
  }, [toast]);

  // Fetch plans
  useEffect(() => {
    async function fetchPlans() {
      try {
        const res = await fetch("/api/stripe/plans");
        if (res.ok) {
          const data = await res.json();
          setPlans(data.plans);
        }
      } catch (error) {
        console.error("Failed to fetch plans:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPlans();
  }, []);

  // Fetch current subscription
  useEffect(() => {
    async function fetchSubscription() {
      if (!isAuthenticated || !token) return;
      
      try {
        const res = await fetch("/api/stripe/subscription", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setCurrentSubscription(data);
        }
      } catch (error) {
        console.error("Failed to fetch subscription:", error);
      }
    }
    fetchSubscription();
  }, [isAuthenticated, token]);

  const handleCheckout = async (planId: string) => {
    if (!isAuthenticated) {
      toast({
        title: "Sign in Required",
        description: "Please sign in to subscribe to a plan.",
        variant: "destructive",
      });
      setLocation("/login?redirect=/pricing");
      return;
    }

    if (planId === "free") {
      return; // Can't checkout for free plan
    }

    setCheckoutLoading(planId);

    try {
      const res = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ planId }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to create checkout session");
      }

      const { url } = await res.json();
      
      // Redirect to Stripe Checkout
      if (url) {
        window.location.href = url;
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast({
        title: "Checkout Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setCheckoutLoading(null);
    }
  };

  const handleManageSubscription = async () => {
    try {
      const res = await fetch("/api/stripe/create-portal-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to create portal session");
      }

      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to open subscription portal.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-500/30">
              Pricing Plans
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
                Invest in Your AI Future
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your learning goals. Start free and upgrade as you grow.
            </p>
          </div>

          {/* Current Subscription Banner */}
          {currentSubscription && currentSubscription.plan !== "free" && (
            <Card className="mb-8 border-purple-500/30 bg-purple-500/5">
              <CardContent className="py-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                      <Crown className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">
                        You're on the {currentSubscription.plan.charAt(0).toUpperCase() + currentSubscription.plan.slice(1)} plan
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {currentSubscription.cancelAtPeriodEnd
                          ? `Cancels on ${new Date(currentSubscription.currentPeriodEnd!).toLocaleDateString()}`
                          : `Renews on ${new Date(currentSubscription.currentPeriodEnd!).toLocaleDateString()}`}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={handleManageSubscription}>
                    Manage Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => {
              const Icon = PLAN_ICONS[plan.id] || Sparkles;
              const colors = PLAN_COLORS[plan.id] || PLAN_COLORS.free;
              const isCurrentPlan = currentSubscription?.plan === plan.id;
              const isPopular = plan.id === "pro";

              return (
                <Card
                  key={plan.id}
                  className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${
                    isPopular ? "ring-2 ring-purple-500 shadow-xl shadow-purple-500/20" : ""
                  } ${colors.border}`}
                >
                  {isPopular && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                      MOST POPULAR
                    </div>
                  )}

                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colors.gradient} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{plan.name}</CardTitle>
                        {isCurrentPlan && (
                          <Badge variant="outline" className="text-xs mt-1">Current Plan</Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <span className="text-4xl font-bold">${plan.price}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  </CardHeader>

                  <CardContent className="pb-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter>
                    {plan.id === "free" ? (
                      <Button
                        variant="outline"
                        className="w-full"
                        disabled={isCurrentPlan || !currentSubscription || currentSubscription.plan === "free"}
                      >
                        {currentSubscription?.plan === "free" ? "Current Plan" : "Downgrade"}
                      </Button>
                    ) : (
                      <Button
                        className={`w-full ${
                          isPopular
                            ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                            : ""
                        }`}
                        variant={isPopular ? "default" : "outline"}
                        onClick={() => handleCheckout(plan.id)}
                        disabled={isCurrentPlan || checkoutLoading !== null}
                      >
                        {checkoutLoading === plan.id ? (
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : isCurrentPlan ? (
                          "Current Plan"
                        ) : (
                          <>
                            Get Started <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          {/* FAQ Section */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Can I cancel anytime?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Yes! You can cancel your subscription at any time. You'll continue to have access until the end of your billing period.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What payment methods do you accept?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    We accept all major credit cards (Visa, Mastercard, American Express) through our secure payment partner Stripe.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Is there a free trial?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Start with our Free plan to explore the platform. Upgrade to Pro when you're ready for the full curriculum.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Do you offer team discounts?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Yes! Our Team plan includes volume discounts for organizations. Contact us for enterprise pricing.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/30">
              <CardContent className="py-12">
                <h3 className="text-2xl font-bold mb-4">Ready to accelerate your AI journey?</h3>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  Join thousands of learners mastering AI with our comprehensive curriculum.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    onClick={() => handleCheckout("pro")}
                    disabled={checkoutLoading !== null}
                  >
                    {checkoutLoading === "pro" ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <Zap className="w-4 h-4 mr-2" />
                    )}
                    Get Pro Access
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => setLocation("/home")}>
                    Explore Free Content
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
