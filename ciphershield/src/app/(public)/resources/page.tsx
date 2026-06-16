import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { FileText, Download, Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPublishedResources } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";

export const metadata: Metadata = {
  title: "Resources",
  description: "Download whitepapers, security checklists, and sample reports from CipherShield.",
};

export default async function ResourcesPage() {
  await initApp();
  const session = await auth();
  const resources = await getPublishedResources(false);
  const authResources = session
    ? await getPublishedResources(true)
    : [];

  const allResources = session
    ? [...resources, ...authResources.filter((r) => r.requiresAuth)]
    : resources;

  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">Resources</h1>
          <p className="mt-4 text-lg text-slate-400">
            Whitepapers, checklists, and security guides from our experts
          </p>
        </div>

        {!session && (
          <div className="mx-auto mt-8 max-w-xl rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-4 text-center text-sm text-cyan-300">
            <Lock className="mx-auto mb-2 h-5 w-5" />
            <Link href="/login" className="font-medium underline">Sign in</Link> to access premium resources
          </div>
        )}

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allResources.length === 0 ? (
            <p className="col-span-full text-center text-slate-500">Resources coming soon!</p>
          ) : (
            allResources.map((resource) => (
              <Card key={resource._id.toString()}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <FileText className="h-8 w-8 text-cyan-500" />
                    <Badge variant="secondary">{resource.type.replace("_", " ")}</Badge>
                  </div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {resource.requiresAuth && !session ? (
                    <Link href="/login">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Lock className="h-4 w-4" /> Sign in to Download
                      </Button>
                    </Link>
                  ) : (
                    <a href={resource.fileUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" /> Download
                      </Button>
                    </a>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
