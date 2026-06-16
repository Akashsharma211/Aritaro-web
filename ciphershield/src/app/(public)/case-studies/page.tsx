import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPublishedCaseStudies } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Real-world cybersecurity success stories from CipherShield clients.",
};

export default async function CaseStudiesPage() {
  await initApp();
  const studies = await getPublishedCaseStudies();

  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">Case Studies</h1>
          <p className="mt-4 text-lg text-slate-400">
            How we&apos;ve helped organizations strengthen their security posture
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {studies.length === 0 ? (
            <p className="col-span-full text-center text-slate-500">Case studies coming soon!</p>
          ) : (
            studies.map((study) => (
              <Link key={study._id.toString()} href={`/case-studies/${study.slug}`}>
                <Card className="h-full transition-all hover:border-cyan-500/50">
                  <CardHeader>
                    <Badge variant="secondary">{study.industry}</Badge>
                    <CardTitle>{study.title}</CardTitle>
                    <CardDescription>{study.client}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="line-clamp-3 text-slate-400">{study.challenge}</p>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
