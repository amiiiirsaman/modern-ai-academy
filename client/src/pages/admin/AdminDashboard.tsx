import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck, UserPlus, DollarSign, TrendingUp, Shield, Activity } from "lucide-react";

interface UserStats {
  total: number;
  newLast30Days: number;
  activeLast7Days: number;
  byRole: Array<{ role: string; count: number }>;
  bySubscription: Array<{ status: string; count: number }>;
}

interface FinanceOverview {
  overview: {
    totalUsers: number;
    paidUsers: number;
    freeUsers: number;
    conversionRate: string;
    estimatedMRR: string;
    estimatedARR: string;
    activeSubscriptions: number;
  };
}

export default function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [finance, setFinance] = useState<FinanceOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        
        const [statsRes, financeRes] = await Promise.all([
          fetch("/api/admin/users/stats", { headers }),
          fetch("/api/admin/finance/overview", { headers }),
        ]);

        if (statsRes.ok) setStats(await statsRes.json());
        if (financeRes.ok) setFinance(await financeRes.json());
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
      <AdminLayout title="Dashboard" description="Overview of your AI Academy platform">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Dashboard" description="Overview of your AI Academy platform">
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Users"
          value={stats?.total ?? 0}
          icon={<Users className="w-5 h-5" />}
          color="blue"
        />
        <MetricCard
          title="New (30 days)"
          value={stats?.newLast30Days ?? 0}
          icon={<UserPlus className="w-5 h-5" />}
          color="green"
        />
        <MetricCard
          title="Active (7 days)"
          value={stats?.activeLast7Days ?? 0}
          icon={<UserCheck className="w-5 h-5" />}
          color="purple"
        />
        <MetricCard
          title="Conversion Rate"
          value={`${finance?.overview.conversionRate ?? 0}%`}
          icon={<TrendingUp className="w-5 h-5" />}
          color="amber"
        />
      </div>

      {/* Revenue Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard
          title="Est. MRR"
          value={`$${finance?.overview.estimatedMRR ?? "0.00"}`}
          icon={<DollarSign className="w-5 h-5" />}
          color="green"
          large
        />
        <MetricCard
          title="Est. ARR"
          value={`$${finance?.overview.estimatedARR ?? "0.00"}`}
          icon={<DollarSign className="w-5 h-5" />}
          color="blue"
          large
        />
        <MetricCard
          title="Paid Users"
          value={finance?.overview.paidUsers ?? 0}
          subtitle={`of ${finance?.overview.totalUsers ?? 0} total`}
          icon={<Activity className="w-5 h-5" />}
          color="purple"
          large
        />
      </div>

      {/* Breakdown Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Role Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-400" />
              Users by Role
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats?.byRole.map((r) => (
                <div key={r.role} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getRoleColor(r.role)}`} />
                    <span className="text-sm capitalize">{r.role.replace("_", " ")}</span>
                  </div>
                  <span className="text-sm font-medium">{r.count}</span>
                </div>
              ))}
              {(!stats?.byRole || stats.byRole.length === 0) && (
                <p className="text-sm text-muted-foreground">No data available</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Subscription Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              Subscriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats?.bySubscription.map((s) => (
                <div key={s.status} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getSubColor(s.status)}`} />
                    <span className="text-sm capitalize">{s.status.replace("_", " ")}</span>
                  </div>
                  <span className="text-sm font-medium">{s.count}</span>
                </div>
              ))}
              {(!stats?.bySubscription || stats.bySubscription.length === 0) && (
                <p className="text-sm text-muted-foreground">No data available</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

function MetricCard({ title, value, subtitle, icon, color, large }: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color: string;
  large?: boolean;
}) {
  const colorMap: Record<string, string> = {
    blue: "from-blue-500/20 to-blue-500/5 border-blue-500/20 text-blue-400",
    green: "from-green-500/20 to-green-500/5 border-green-500/20 text-green-400",
    purple: "from-purple-500/20 to-purple-500/5 border-purple-500/20 text-purple-400",
    amber: "from-amber-500/20 to-amber-500/5 border-amber-500/20 text-amber-400",
  };

  return (
    <Card className={`bg-gradient-to-br ${colorMap[color]} border`}>
      <CardContent className={large ? "p-6" : "p-4"}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{title}</p>
            <p className={`font-bold mt-1 ${large ? "text-3xl" : "text-2xl"}`}>{value}</p>
            {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          <div className={`p-2 rounded-lg bg-background/50`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function getRoleColor(role: string): string {
  const colors: Record<string, string> = {
    super_admin: "bg-red-500",
    admin: "bg-amber-500",
    content_manager: "bg-blue-500",
    community_manager: "bg-green-500",
    user: "bg-gray-500",
  };
  return colors[role] || "bg-gray-500";
}

function getSubColor(status: string): string {
  const colors: Record<string, string> = {
    active: "bg-green-500",
    free: "bg-gray-500",
    canceled: "bg-red-500",
    past_due: "bg-amber-500",
  };
  return colors[status] || "bg-gray-500";
}
