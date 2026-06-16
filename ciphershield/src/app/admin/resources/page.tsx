import Resource from "@/models/Resource";
import { initApp } from "@/lib/init";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function AdminResourcesPage() {
  await initApp();
  const resources = await Resource.find().sort({ createdAt: -1 }).lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Resource Management</h1>
      <p className="text-slate-400">Manage downloadable whitepapers, reports, and checklists</p>
      <div className="mt-8 space-y-4">
        {resources.length === 0 ? (
          <p className="text-slate-500">No resources uploaded yet.</p>
        ) : (
          resources.map((r) => (
            <Card key={r._id.toString()}>
              <CardContent className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium text-white">{r.title}</p>
                  <p className="text-sm text-slate-400">{r.description}</p>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary">{r.type}</Badge>
                  <Badge variant={r.isPublished ? "success" : "secondary"}>
                    {r.isPublished ? "Live" : "Draft"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
