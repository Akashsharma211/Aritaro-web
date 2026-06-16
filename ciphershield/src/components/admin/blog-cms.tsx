"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createBlogPost, deleteBlogPost } from "@/actions/admin.actions";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  isPublished: boolean;
  createdAt: string;
}

export function BlogCMS({ blogs }: { blogs: Blog[] }) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await createBlogPost({
      title: formData.get("title") as string,
      excerpt: formData.get("excerpt") as string,
      content: formData.get("content") as string,
      tags: (formData.get("tags") as string).split(",").map((t) => t.trim()).filter(Boolean),
      isPublished: formData.get("isPublished") === "on",
    });
    setLoading(false);
    if (!result.success) {
      toast.error("Failed to create post");
      return;
    }
    toast.success("Blog post created");
    setShowForm(false);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this post?")) return;
    await deleteBlogPost(id);
    toast.success("Post deleted");
    router.refresh();
  }

  return (
    <div>
      <Button onClick={() => setShowForm(!showForm)} className="mb-6">
        {showForm ? "Cancel" : "Create New Post"}
      </Button>

      {showForm && (
        <Card className="mb-8">
          <CardHeader><CardTitle>New Blog Post</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" required />
              </div>
              <div>
                <Label htmlFor="excerpt">Excerpt</Label>
                <Input id="excerpt" name="excerpt" required />
              </div>
              <div>
                <Label htmlFor="content">Content (HTML/Markdown supported)</Label>
                <Textarea id="content" name="content" rows={10} required />
              </div>
              <div>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input id="tags" name="tags" placeholder="security, api, owasp" />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-400">
                <input type="checkbox" name="isPublished" /> Publish immediately
              </label>
              <Button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Post"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {blogs.map((blog) => (
          <Card key={blog._id}>
            <CardContent className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-white">{blog.title}</p>
                <p className="text-sm text-slate-500">{formatDate(blog.createdAt)} · {blog.isPublished ? "Published" : "Draft"}</p>
              </div>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(blog._id)}>
                Delete
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
