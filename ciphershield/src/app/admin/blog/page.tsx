import Blog from "@/models/Blog";
import { initApp } from "@/lib/init";
import { BlogCMS } from "@/components/admin/blog-cms";

export default async function AdminBlogPage() {
  await initApp();
  const blogs = await Blog.find().sort({ createdAt: -1 }).lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Blog CMS</h1>
      <p className="text-slate-400">Create and manage blog posts</p>
      <div className="mt-8">
        <BlogCMS blogs={JSON.parse(JSON.stringify(blogs))} />
      </div>
    </div>
  );
}
