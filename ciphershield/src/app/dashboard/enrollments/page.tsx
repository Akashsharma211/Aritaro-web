import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClientEnrollments } from "@/actions/enrollment.actions";
import { formatDate } from "@/lib/utils";

const statusColors: Record<string, "default" | "warning" | "success" | "secondary"> = {
  submitted: "warning",
  in_review: "default",
  testing_started: "default",
  report_preparation: "default",
  completed: "success",
  cancelled: "secondary",
};

export default async function EnrollmentsPage() {
  const enrollments = await getClientEnrollments();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Services</h1>
          <p className="text-slate-400">Track your security assessment enrollments</p>
        </div>
        <Link href="/dashboard/enroll">
          <Button>Enroll in Service</Button>
        </Link>
      </div>

      <div className="mt-8 space-y-4">
        {enrollments.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-slate-500">No enrollments yet.</p>
              <Link href="/dashboard/enroll">
                <Button className="mt-4">Browse Services</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          enrollments.map((e) => (
            <Card key={e._id.toString()}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>{(e.service as unknown as { name: string })?.name}</CardTitle>
                  <p className="text-sm text-slate-500">Enrolled {formatDate(e.createdAt)}</p>
                </div>
                <Badge variant={statusColors[e.status] || "secondary"}>
                  {e.status.replace(/_/g, " ")}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                  {e.assignedAnalyst && (
                    <span>Analyst: {(e.assignedAnalyst as unknown as { name: string }).name}</span>
                  )}
                  {e.deliverables?.length > 0 && (
                    <span>{e.deliverables.length} deliverable(s)</span>
                  )}
                </div>
                <Link href={`/dashboard/enrollments/${e._id}`}>
                  <Button variant="outline" size="sm" className="mt-4">View Details</Button>
                </Link>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
