"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { updateUser, deleteUser } from "@/actions/admin.actions";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  company?: string;
  isVerified: boolean;
  isSuspended: boolean;
  createdAt: string;
}

export function UsersTable({ users }: { users: User[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleSuspend(id: string, suspend: boolean) {
    setLoading(id);
    await updateUser(id, { isSuspended: suspend });
    setLoading(null);
    toast.success(suspend ? "User suspended" : "User activated");
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this user?")) return;
    setLoading(id);
    await deleteUser(id);
    setLoading(null);
    toast.success("User deleted");
    router.refresh();
  }

  return (
    <div className="space-y-3">
      {users.map((user) => (
        <Card key={user._id}>
          <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium text-white">{user.name}</p>
                <Badge variant={user.role === "admin" ? "default" : "secondary"}>{user.role}</Badge>
                {user.isSuspended && <Badge variant="destructive">Suspended</Badge>}
                {!user.isVerified && <Badge variant="warning">Unverified</Badge>}
              </div>
              <p className="text-sm text-slate-400">{user.email}</p>
              <p className="text-xs text-slate-500">Joined {formatDate(user.createdAt)}</p>
            </div>
            {user.role !== "admin" && (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={loading === user._id}
                  onClick={() => handleSuspend(user._id, !user.isSuspended)}
                >
                  {user.isSuspended ? "Activate" : "Suspend"}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={loading === user._id}
                  onClick={() => handleDelete(user._id)}
                >
                  Delete
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
