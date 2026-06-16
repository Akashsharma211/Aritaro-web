"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { updateEnrollmentStatus } from "@/actions/enrollment.actions";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const statuses = [
  "submitted", "in_review", "testing_started", "report_preparation", "completed", "cancelled",
];

interface Enrollment {
  _id: string;
  status: string;
  createdAt: string;
  user: { name: string; email: string; company?: string };
  service: { name: string; price: number };
  assignedAnalyst?: { name: string };
}

export function EnrollmentsTable({ enrollments }: { enrollments: Enrollment[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleStatusChange(id: string, status: string) {
    setLoading(id);
    const result = await updateEnrollmentStatus(id, status);
    setLoading(null);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success("Status updated");
    router.refresh();
  }

  return (
    <div className="space-y-4">
      {enrollments.map((e) => (
        <Card key={e._id}>
          <CardContent className="py-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-medium text-white">{e.service.name}</p>
                <p className="text-sm text-slate-400">
                  {e.user.name} · {e.user.email}
                </p>
                <p className="text-xs text-slate-500">{formatDate(e.createdAt)}</p>
              </div>
              <Badge>{e.status.replace(/_/g, " ")}</Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {statuses.map((s) => (
                <Button
                  key={s}
                  variant={e.status === s ? "default" : "outline"}
                  size="sm"
                  disabled={loading === e._id}
                  onClick={() => handleStatusChange(e._id, s)}
                >
                  {s.replace(/_/g, " ")}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function ExportButtons() {
  function exportCSV() {
    window.open("/api/export/enrollments?format=csv", "_blank");
  }

  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={exportCSV}>Export CSV</Button>
    </div>
  );
}
