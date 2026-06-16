import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { getCaseStudyBySlug } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await initApp();
  const study = await getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study Not Found" };
  return { title: study.title, description: study.challenge };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  await initApp();
  const study = await getCaseStudyBySlug(slug);
  if (!study) notFound();

  return (
    <article className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <Link href="/case-studies" className="text-sm text-cyan-400 hover:underline">← Back to Case Studies</Link>
          <Badge className="mt-6">{study.industry}</Badge>
          <h1 className="mt-4 text-4xl font-bold text-white">{study.title}</h1>
          <p className="mt-2 text-slate-500">{study.client}</p>

          {[
            { title: "Challenge", content: study.challenge },
            { title: "Solution", content: study.solution },
            { title: "Results", content: study.results },
          ].map((section) => (
            <div key={section.title} className="mt-12">
              <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
              <p className="mt-4 text-slate-400 leading-relaxed">{section.content}</p>
            </div>
          ))}

          <div
            className="prose-cipher mt-12 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: study.content.replace(/\n/g, "<br />") }}
          />
        </div>
      </div>
    </article>
  );
}
