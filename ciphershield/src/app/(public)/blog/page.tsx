import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getPublishedBlogs } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";

export const metadata: Metadata = {
  title: "Security Blog",
  description: "Latest cybersecurity insights, threat intelligence, and security best practices.",
};

export default async function BlogPage() {
  await initApp();
  const blogs = await getPublishedBlogs();

  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">Security Blog</h1>
          <p className="mt-4 text-lg text-slate-400">
            Insights, threat intelligence, and best practices from our security experts
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.length === 0 ? (
            <p className="col-span-full text-center text-slate-500">No blog posts yet. Check back soon!</p>
          ) : (
            blogs.map((blog) => (
              <Link key={blog._id.toString()} href={`/blog/${blog.slug}`}>
                <Card className="h-full transition-all hover:border-cyan-500/50">
                  <CardHeader>
                    <div className="flex flex-wrap gap-2">
                      {blog.tags?.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                    <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
                    <CardDescription>{blog.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-500">
                      {formatDate(blog.publishedAt || blog.createdAt)} · {(blog.author as unknown as { name: string })?.name}
                    </p>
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
