import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, ChevronDown, ChevronRight, Check } from "lucide-react";

interface RoleInfo {
  role: string;
  level: number;
  directPermissions: string[];
  effectivePermissions: string[];
  userCount: number;
}

export default function RoleManagement() {
  const { token } = useAuth();
  const [roles, setRoles] = useState<RoleInfo[]>([]);
  const [expandedRole, setExpandedRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRoles() {
      try {
        const res = await fetch("/api/admin/roles", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch roles");

        const data = await res.json();
        setRoles(data.roles);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchRoles();
  }, [token]);

  const toggleRole = (role: string) => {
    setExpandedRole(expandedRole === role ? null : role);
  };

  if (loading) {
    return (
      <AdminLayout title="Role Management" description="View role hierarchy and permissions">
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-12 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Role Management" description="View role hierarchy and permissions">
      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Role Hierarchy Visual */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="w-5 h-5 text-purple-400" />
            Role Hierarchy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 flex-wrap">
            {roles.map((r, i) => (
              <div key={r.role} className="flex items-center gap-2">
                <div className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${getRoleStyle(r.role)}`}>
                  {r.role.replace("_", " ")}
                  <span className="ml-2 text-xs opacity-60">L{r.level}</span>
                </div>
                {i < roles.length - 1 && (
                  <span className="text-muted-foreground text-xs">→</span>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Higher-level roles inherit all permissions from lower-level roles.
          </p>
        </CardContent>
      </Card>

      {/* Role Details */}
      <div className="space-y-3">
        {roles.map((role) => (
          <Card key={role.role} className={`transition-all ${expandedRole === role.role ? "ring-1 ring-primary/30" : ""}`}>
            <button
              className="w-full text-left px-6 py-4 flex items-center justify-between"
              onClick={() => toggleRole(role.role)}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getRoleBg(role.role)}`}>
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold capitalize">{role.role.replace("_", " ")}</h3>
                  <p className="text-xs text-muted-foreground">
                    Level {role.level} · {role.userCount} user{role.userCount !== 1 ? "s" : ""} · {role.effectivePermissions.length} permissions
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-xs">
                  <Users className="w-3 h-3 mr-1" />
                  {role.userCount}
                </Badge>
                {expandedRole === role.role ? (
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
            </button>

            {expandedRole === role.role && (
              <div className="px-6 pb-6 border-t border-border pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Direct Permissions */}
                  <div>
                    <h4 className="text-sm font-medium mb-3 text-primary">Direct Permissions</h4>
                    {role.directPermissions.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No direct permissions</p>
                    ) : (
                      <div className="space-y-1.5">
                        {role.directPermissions.map((perm) => (
                          <div key={perm} className="flex items-center gap-2 text-sm">
                            <Check className="w-3.5 h-3.5 text-green-400" />
                            <code className="text-xs bg-muted px-1.5 py-0.5 rounded">{perm}</code>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Inherited (Effective) Permissions */}
                  <div>
                    <h4 className="text-sm font-medium mb-3 text-blue-400">All Effective Permissions</h4>
                    <div className="space-y-1.5 max-h-60 overflow-y-auto">
                      {role.effectivePermissions.map((perm) => {
                        const isInherited = !role.directPermissions.includes(perm);
                        return (
                          <div key={perm} className="flex items-center gap-2 text-sm">
                            <Check className={`w-3.5 h-3.5 ${isInherited ? "text-blue-400/60" : "text-green-400"}`} />
                            <code className={`text-xs px-1.5 py-0.5 rounded ${isInherited ? "bg-blue-500/10 text-blue-400/60" : "bg-muted"}`}>
                              {perm}
                            </code>
                            {isInherited && (
                              <span className="text-xs text-muted-foreground">(inherited)</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}

function getRoleStyle(role: string): string {
  const styles: Record<string, string> = {
    super_admin: "bg-red-500/20 text-red-400 border-red-500/30",
    admin: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    content_manager: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    community_manager: "bg-green-500/20 text-green-400 border-green-500/30",
    user: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  };
  return styles[role] || styles.user;
}

function getRoleBg(role: string): string {
  const styles: Record<string, string> = {
    super_admin: "bg-red-500/20 text-red-400",
    admin: "bg-amber-500/20 text-amber-400",
    content_manager: "bg-blue-500/20 text-blue-400",
    community_manager: "bg-green-500/20 text-green-400",
    user: "bg-gray-500/20 text-gray-400",
  };
  return styles[role] || styles.user;
}
