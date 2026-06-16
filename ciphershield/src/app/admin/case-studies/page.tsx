import CaseStudy from "@/models/CaseStudy";
import { initApp } from "@/lib/init";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function AdminCaseStudiesPage() {
  await initApp();
  const studies = await CaseStudy.find().sort({ createdAt: -1 }).lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Case Studies</h1>
      <p className="text-slate-400">Manage client success stories</p>
      <div className="mt-8 space-y-4">
        {studies.length === 0 ? (
          <p className="text-slate-500">No case studies yet. Create them via the admin API or seed data.</p>
        ) : (
          studies.map((s) => (
            <Card key={s._id.toString()}>
              <CardContent className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium text-white">{s.title}</p>
                  <p className="text-sm text-slate-400">{s.client} · {s.industry}</p>
                </div>
                <Badge variant={s.isPublished ? "success" : "secondary"}>
                  {s.isPublished ? "Published" : "Draft"}
                </Badge>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
