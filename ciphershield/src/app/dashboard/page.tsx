import Link from "next/link";
import { FileText, Clock, CheckCircle, Bell, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getClientDashboardStats, getClientEnrollments } from "@/actions/enrollment.actions";
import { formatDate } from "@/lib/utils";

const statusColors: Record<string, "default" | "warning" | "success" | "secondary"> = {
  submitted: "warning",
  in_review: "default",
  testing_started: "default",
  report_preparation: "default",
  completed: "success",
  cancelled: "secondary",
};

export default async function DashboardPage() {
  const [stats, enrollments] = await Promise.all([
    getClientDashboardStats(),
    getClientEnrollments(),
  ]);

  const statCards = [
    { label: "Active Services", value: stats?.activeServices ?? 0, icon: FileText, color: "text-cyan-400" },
    { label: "Completed", value: stats?.completedServices ?? 0, icon: CheckCircle, color: "text-green-400" },
    { label: "Pending", value: stats?.pendingRequests ?? 0, icon: Clock, color: "text-yellow-400" },
    { label: "Notifications", value: stats?.unreadNotifications ?? 0, icon: Bell, color: "text-purple-400" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white md:text-3xl">Dashboard</h1>
      <p className="mt-1 text-slate-400">Welcome back! Here&apos;s your security overview.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className={`rounded-lg bg-slate-800 p-3 ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 flex gap-4">
        <Link href="/dashboard/enroll">
          <Button>Enroll in Service</Button>
        </Link>
        <Link href="/dashboard/messages">
          <Button variant="outline" className="gap-2">
            <MessageSquare className="h-4 w-4" />
            Messages {stats?.unreadMessages ? `(${stats.unreadMessages})` : ""}
          </Button>
        </Link>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Recent Enrollments</CardTitle>
        </CardHeader>
        <CardContent>
          {enrollments.length === 0 ? (
            <p className="text-slate-500">No enrollments yet. Enroll in a service to get started.</p>
          ) : (
            <div className="space-y-4">
              {enrollments.slice(0, 5).map((e) => (
                <div
                  key={e._id.toString()}
                  className="flex items-center justify-between rounded-lg border border-slate-800 p-4"
                >
                  <div>
                    <p className="font-medium text-white">
                      {(e.service as unknown as { name: string })?.name}
                    </p>
                    <p className="text-sm text-slate-500">{formatDate(e.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={statusColors[e.status] || "secondary"}>
                      {e.status.replace(/_/g, " ")}
                    </Badge>
                    <Link href={`/dashboard/enrollments/${e._id}`}>
                      <Button variant="ghost" size="sm">View</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
