import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Users, ClipboardList, TrendingUp, AlertTriangle, Award, BarChart3, Clock, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

function CompanyAdminDashboard() {
  const { user } = useAuth();
  const [company, setCompany] = useState<any>(null);
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [companyData, employeesData] = await Promise.all([
          apiFetch("/company/my"),
          apiFetch("/employees")
        ]);
        setCompany(companyData);
        setEmployees(employeesData);
      } catch (error) {
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Loading company analytics...</p>
      </div>
    );
  }

  const completed = employees.filter(e => e.testStatus === "completed");
  const pending = employees.filter(e => e.testStatus === "pending");
  const inProgress = employees.filter(e => e.testStatus === "in_progress");
  const avgScore = completed.length > 0 
    ? Math.round(completed.reduce((s, e) => s + (e.overallScore || 0), 0) / completed.length) 
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold mb-1">{user?.companyName} Dashboard</h1>
        <p className="text-muted-foreground text-sm">Monitor your team's assessment progress</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Employees" value={company?.employeeCount || 0} icon={Users} color="bg-sky" />
        <StatCard title="Tests Completed" value={completed.length} icon={ClipboardList} subtitle={`${pending.length} pending`} color="bg-emerald" />
        <StatCard title="In Progress" value={inProgress.length} icon={Clock} color="bg-violet" />
        <StatCard title="Avg Score" value={`${avgScore}%`} icon={BarChart3} color="bg-sky" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base">Completion Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Completed", count: completed.length, total: employees.length, color: "bg-success" },
              { label: "In Progress", count: inProgress.length, total: employees.length, color: "bg-primary" },
              { label: "Pending", count: pending.length, total: employees.length, color: "bg-warning" },
            ].map(item => (
              <div key={item.label} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium">{item.count} / {item.total}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.color} transition-all duration-700`}
                    style={{ width: `${item.total > 0 ? (item.count / item.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base">Employee Classification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "High Potential (HiPo)", count: completed.filter(e => e.classification === "High Potential (HiPo)").length, badge: "default" as const, icon: Award },
              { label: "Average Performer", count: completed.filter(e => e.classification === "Average Performer").length, badge: "secondary" as const, icon: TrendingUp },
              { label: "Risk Candidate", count: completed.filter(e => e.classification === "Risk Candidate").length, badge: "destructive" as const, icon: AlertTriangle },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2">
                  <item.icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{item.label}</span>
                </div>
                <Badge variant={item.badge} className="text-xs">{item.count}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-base">Your Employees</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {employees.map(emp => (
              <div key={emp.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald flex items-center justify-center text-white text-xs font-bold shadow-sm">
                    {emp.name.split(" ").map((n: any) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{emp.name}</p>
                    <p className="text-xs text-muted-foreground">{emp.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={emp.testStatus === "completed" ? "default" : emp.testStatus === "in_progress" ? "secondary" : "outline"} className="text-xs capitalize">
                    {emp.testStatus.replace("_", " ")}
                  </Badge>
                  {emp.overallScore && (
                    <span className="text-sm font-bold">{emp.overallScore}%</span>
                  )}
                </div>
              </div>
            ))}
            {employees.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">No employees found for your company.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <CompanyAdminDashboard />
    </DashboardLayout>
  );
}
