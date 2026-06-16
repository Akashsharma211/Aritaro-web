import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getNotifications } from "@/actions/message.actions";
import { formatDateTime } from "@/lib/utils";
import { MarkAllReadButton } from "@/components/dashboard/mark-all-read";

const typeColors: Record<string, "default" | "success" | "warning" | "destructive" | "secondary"> = {
  info: "default",
  success: "success",
  warning: "warning",
  error: "destructive",
  update: "secondary",
};

export default async function NotificationsPage() {
  const notifications = await getNotifications();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <p className="text-slate-400">{unreadCount} unread</p>
        </div>
        {unreadCount > 0 && <MarkAllReadButton />}
      </div>

      <div className="mt-8 space-y-3">
        {notifications.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-slate-500">
              No notifications yet.
            </CardContent>
          </Card>
        ) : (
          notifications.map((n) => (
            <Card key={n._id.toString()} className={!n.isRead ? "border-cyan-500/30" : ""}>
              <CardContent className="flex items-start justify-between py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-white">{n.title}</p>
                    <Badge variant={typeColors[n.type] || "default"}>{n.type}</Badge>
                    {!n.isRead && <span className="h-2 w-2 rounded-full bg-cyan-500" />}
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{n.message}</p>
                  <p className="mt-2 text-xs text-slate-500">{formatDateTime(n.createdAt)}</p>
                </div>
                {n.link && (
                  <Link href={n.link} className="text-sm text-cyan-400 hover:underline">
                    View
                  </Link>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
