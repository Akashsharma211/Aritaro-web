import { Users, Briefcase, DollarSign, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminStats } from "@/actions/admin.actions";
import { formatDateTime } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();

  const cards = [
    { label: "Total Users", value: stats.totalUsers, icon: Users, color: "text-cyan-400" },
    { label: "Enrollments", value: stats.totalEnrollments, icon: Briefcase, color: "text-blue-400" },
    { label: "Active Projects", value: stats.activeProjects, icon: Activity, color: "text-green-400" },
    { label: "Revenue", value: `$${stats.revenue.toLocaleString()}`, icon: DollarSign, color: "text-yellow-400" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white md:text-3xl">Admin Dashboard</h1>
      <p className="mt-1 text-slate-400">Platform overview and recent activity</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label}>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className={`rounded-lg bg-slate-800 p-3 ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{card.value}</p>
                  <p className="text-sm text-slate-500">{card.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {stats.recentActivities.length === 0 ? (
            <p className="text-slate-500">No recent activity.</p>
          ) : (
            <div className="space-y-4">
              {stats.recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between rounded-lg border border-slate-800 p-4"
                >
                  <div>
                    <p className="text-white">{activity.description}</p>
                    <p className="text-sm text-slate-500">{activity.user}</p>
                  </div>
                  <p className="text-xs text-slate-500">{formatDateTime(activity.createdAt)}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
