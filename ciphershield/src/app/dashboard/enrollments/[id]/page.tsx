import { notFound } from "next/navigation";
import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getEnrollmentById } from "@/actions/enrollment.actions";
import { formatDate, formatDateTime } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EnrollmentDetailPage({ params }: Props) {
  const { id } = await params;
  const enrollment = await getEnrollmentById(id);
  if (!enrollment) notFound();

  const service = enrollment.service as unknown as {
    name: string;
    slug: string;
    price: number;
    duration: string;
  };

  return (
    <div>
      <Link href="/dashboard/enrollments" className="text-sm text-cyan-400 hover:underline">
        ← Back to Enrollments
      </Link>
      <div className="mt-4 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{service.name}</h1>
          <p className="text-slate-400">Enrolled {formatDate(enrollment.createdAt)}</p>
        </div>
        <Badge>{enrollment.status.replace(/_/g, " ")}</Badge>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Requirements</CardTitle></CardHeader>
          <CardContent>
            <p className="text-slate-400 whitespace-pre-wrap">{enrollment.requirements || "No requirements submitted."}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Assigned Analyst</CardTitle></CardHeader>
          <CardContent>
            {enrollment.assignedAnalyst ? (
              <div>
                <p className="font-medium text-white">
                  {(enrollment.assignedAnalyst as unknown as { name: string }).name}
                </p>
                <p className="text-sm text-slate-500">
                  {(enrollment.assignedAnalyst as unknown as { email: string }).email}
                </p>
              </div>
            ) : (
              <p className="text-slate-500">Analyst will be assigned soon.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Documents</CardTitle></CardHeader>
          <CardContent>
            {enrollment.documents?.length === 0 ? (
              <p className="text-slate-500">No documents uploaded.</p>
            ) : (
              <ul className="space-y-2">
                {enrollment.documents?.map((doc, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                    <FileText className="h-4 w-4" />
                    {doc.filename}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Deliverables & Reports</CardTitle></CardHeader>
          <CardContent>
            {enrollment.deliverables?.length === 0 && !enrollment.reportUrl ? (
              <p className="text-slate-500">Reports will be available upon completion.</p>
            ) : (
              <ul className="space-y-3">
                {enrollment.deliverables?.map((d, i) => (
                  <li key={i}>
                    <a href={d.url} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" /> {d.name}
                      </Button>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {enrollment.notes?.length > 0 && (
        <Card className="mt-6">
          <CardHeader><CardTitle>Notes & Updates</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {enrollment.notes.map((note, i) => (
              <div key={i} className="rounded-lg border border-slate-800 p-4">
                <p className="text-slate-300">{note.content}</p>
                <p className="mt-2 text-xs text-slate-500">
                  {(note.author as unknown as { name: string })?.name} · {formatDateTime(note.createdAt)}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
