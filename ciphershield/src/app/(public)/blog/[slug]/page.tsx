import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { getBlogBySlug } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await initApp();
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: "Post Not Found" };
  return {
    title: blog.metaTitle || blog.title,
    description: blog.metaDescription || blog.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  await initApp();
  const blog = await getBlogBySlug(slug);
  if (!blog) notFound();

  return (
    <article className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <Link href="/blog" className="text-sm text-cyan-400 hover:underline">← Back to Blog</Link>
          <div className="mt-6 flex flex-wrap gap-2">
            {blog.tags?.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">{blog.title}</h1>
          <p className="mt-4 text-slate-500">
            {formatDate(blog.publishedAt || blog.createdAt)} · {(blog.author as unknown as { name: string })?.name}
          </p>
          <div
            className="prose-cipher mt-12 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blog.content.replace(/\n/g, "<br />") }}
          />
        </div>
      </div>
    </article>
  );
}
