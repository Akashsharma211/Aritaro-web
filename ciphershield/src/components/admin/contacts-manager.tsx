"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { updateContactStatus, updateAuditStatus } from "@/actions/admin.actions";
import { formatDateTime } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface Contact {
  _id: string;
  type: string;
  name: string;
  email: string;
  message: string;
  status: string;
  createdAt: string;
}

interface Audit {
  _id: string;
  name: string;
  email: string;
  company: string;
  website: string;
  status: string;
  createdAt: string;
}

export function ContactsManager({
  contacts,
  audits,
}: {
  contacts: Contact[];
  audits: Audit[];
}) {
  const router = useRouter();

  async function handleContactStatus(id: string, status: string) {
    await updateContactStatus(id, status);
    toast.success("Status updated");
    router.refresh();
  }

  async function handleAuditStatus(id: string, status: string) {
    await updateAuditStatus(id, status);
    toast.success("Status updated");
    router.refresh();
  }

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-lg font-semibold text-white">Contact & Quote Requests</h2>
        <div className="mt-4 space-y-4">
          {contacts.length === 0 ? (
            <p className="text-slate-500">No contact requests.</p>
          ) : (
            contacts.map((c) => (
              <Card key={c._id}>
                <CardContent className="py-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-white">{c.name}</p>
                        <Badge variant="secondary">{c.type}</Badge>
                        <Badge>{c.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-400">{c.email}</p>
                      <p className="mt-2 text-sm text-slate-300">{c.message}</p>
                      <p className="mt-1 text-xs text-slate-500">{formatDateTime(c.createdAt)}</p>
                    </div>
                    <div className="flex gap-2">
                      {["new", "in_progress", "resolved"].map((s) => (
                        <Button key={s} variant="outline" size="sm" onClick={() => handleContactStatus(c._id, s)}>
                          {s.replace("_", " ")}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white">Free Audit Requests</h2>
        <div className="mt-4 space-y-4">
          {audits.length === 0 ? (
            <p className="text-slate-500">No audit requests.</p>
          ) : (
            audits.map((a) => (
              <Card key={a._id}>
                <CardContent className="py-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-white">{a.name} — {a.company}</p>
                        <Badge>{a.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-400">{a.email} · {a.website}</p>
                      <p className="mt-1 text-xs text-slate-500">{formatDateTime(a.createdAt)}</p>
                    </div>
                    <div className="flex gap-2">
                      {["new", "in_progress", "resolved"].map((s) => (
                        <Button key={s} variant="outline" size="sm" onClick={() => handleAuditStatus(a._id, s)}>
                          {s.replace("_", " ")}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
