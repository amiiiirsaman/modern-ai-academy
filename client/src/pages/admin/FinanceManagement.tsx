import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, Users, CreditCard, ArrowUp, ArrowDown, BarChart3 } from "lucide-react";

interface FinanceData {
  overview: {
    totalUsers: number;
    paidUsers: number;
    freeUsers: number;
    conversionRate: string;
    estimatedMRR: string;
    estimatedARR: string;
    activeSubscriptions: number;
  };
  subscriptionBreakdown: Array<{ status: string; count: number; percentage: string }>;
  recentSubscriptions: Array<{
    id: string;
    userId: string;
    status: string;
    currentPeriodStart: string | null;
    currentPeriodEnd: string | null;
    createdAt: string;
  }>;
}

interface ChartData {
  signups: Array<{ month: string; count: number }>;
  paidSignups: Array<{ month: string; count: number }>;
}

export default function FinanceManagement() {
  const { token } = useAuth();
  const [data, setData] = useState<FinanceData | null>(null);
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        
        const [overviewRes, chartRes] = await Promise.all([
          fetch("/api/admin/finance/overview", { headers }),
          fetch("/api/admin/finance/revenue-chart", { headers }),
        ]);

        if (overviewRes.ok) setData(await overviewRes.json());
        if (chartRes.ok) setChartData(await chartRes.json());
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [token]);

  if (loading) {
    return (
      <AdminLayout title="Finance Management" description="Revenue, subscriptions, and financial metrics">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </AdminLayout>
    );
  }

  const overview = data?.overview;

  return (
    <AdminLayout title="Finance Management" description="Revenue, subscriptions, and financial metrics">
      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Revenue KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-green-500/20 to-green-500/5 border-green-500/20">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Monthly Recurring Revenue</p>
                <p className="text-3xl font-bold mt-1 text-green-400">${overview?.estimatedMRR ?? "0.00"}</p>
                <p className="text-xs text-muted-foreground mt-1">Estimated based on active subscriptions</p>
              </div>
              <div className="p-2 rounded-lg bg-green-500/10">
                <DollarSign className="w-5 h-5 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Annual Recurring Revenue</p>
                <p className="text-3xl font-bold mt-1 text-blue-400">${overview?.estimatedARR ?? "0.00"}</p>
                <p className="text-xs text-muted-foreground mt-1">Projected annual revenue</p>
              </div>
              <div className="p-2 rounded-lg bg-blue-500/10">
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border-purple-500/20">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Conversion Rate</p>
                <p className="text-3xl font-bold mt-1 text-purple-400">{overview?.conversionRate ?? "0"}%</p>
                <p className="text-xs text-muted-foreground mt-1">Free to paid conversion</p>
              </div>
              <div className="p-2 rounded-lg bg-purple-500/10">
                <BarChart3 className="w-5 h-5 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User & Subscription Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Users" value={overview?.totalUsers ?? 0} icon={<Users className="w-4 h-4" />} />
        <StatCard label="Paid Users" value={overview?.paidUsers ?? 0} icon={<CreditCard className="w-4 h-4" />} color="green" />
        <StatCard label="Free Users" value={overview?.freeUsers ?? 0} icon={<Users className="w-4 h-4" />} color="gray" />
        <StatCard label="Active Subscriptions" value={overview?.activeSubscriptions ?? 0} icon={<CreditCard className="w-4 h-4" />} color="blue" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Subscription Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-400" />
              Subscription Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data?.subscriptionBreakdown.map((sub) => (
                <div key={sub.status}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm capitalize">{sub.status.replace("_", " ")}</span>
                    <span className="text-sm font-medium">{sub.count} ({sub.percentage}%)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getSubBarColor(sub.status)}`}
                      style={{ width: `${Math.max(2, parseFloat(sub.percentage))}%` }}
                    />
                  </div>
                </div>
              ))}
              {(!data?.subscriptionBreakdown || data.subscriptionBreakdown.length === 0) && (
                <p className="text-sm text-muted-foreground">No subscription data available</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Signups Chart (text-based) */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-green-400" />
              Monthly Signups (Last 12 months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {chartData?.signups && chartData.signups.length > 0 ? (
                chartData.signups.map((m) => {
                  const maxCount = Math.max(...chartData.signups.map((s) => s.count), 1);
                  const width = (m.count / maxCount) * 100;
                  return (
                    <div key={m.month} className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-16">{m.month}</span>
                      <div className="flex-1 bg-muted rounded-full h-4">
                        <div
                          className="h-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-end px-2"
                          style={{ width: `${Math.max(8, width)}%` }}
                        >
                          <span className="text-[10px] font-medium text-white">{m.count}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-muted-foreground">No signup data available yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Subscriptions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Subscriptions</CardTitle>
        </CardHeader>
        <CardContent>
          {data?.recentSubscriptions && data.recentSubscriptions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground uppercase">ID</th>
                    <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground uppercase">Status</th>
                    <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground uppercase">Period Start</th>
                    <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground uppercase">Period End</th>
                    <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground uppercase">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentSubscriptions.map((sub) => (
                    <tr key={sub.id} className="border-b border-border">
                      <td className="px-4 py-2 text-sm font-mono">{sub.id.substring(0, 8)}...</td>
                      <td className="px-4 py-2">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getSubStyle(sub.status)}`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-sm text-muted-foreground">
                        {sub.currentPeriodStart ? new Date(sub.currentPeriodStart).toLocaleDateString() : "—"}
                      </td>
                      <td className="px-4 py-2 text-sm text-muted-foreground">
                        {sub.currentPeriodEnd ? new Date(sub.currentPeriodEnd).toLocaleDateString() : "—"}
                      </td>
                      <td className="px-4 py-2 text-sm text-muted-foreground">
                        {new Date(sub.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground py-8 text-center">
              No subscriptions yet. Subscription data will appear here once Stripe is integrated.
            </p>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
}

function StatCard({ label, value, icon, color = "primary" }: { label: string; value: number; icon: React.ReactNode; color?: string }) {
  const colorMap: Record<string, string> = {
    primary: "text-primary",
    green: "text-green-400",
    blue: "text-blue-400",
    gray: "text-gray-400",
  };

  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-muted ${colorMap[color]}`}>
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function getSubBarColor(status: string): string {
  const colors: Record<string, string> = {
    active: "bg-green-500",
    free: "bg-gray-500",
    canceled: "bg-red-500",
    past_due: "bg-amber-500",
  };
  return colors[status] || "bg-gray-500";
}

function getSubStyle(status: string): string {
  const styles: Record<string, string> = {
    active: "bg-green-500/20 text-green-400 border-green-500/30",
    canceled: "bg-red-500/20 text-red-400 border-red-500/30",
    past_due: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  };
  return styles[status] || "bg-gray-500/20 text-gray-400 border-gray-500/30";
}
