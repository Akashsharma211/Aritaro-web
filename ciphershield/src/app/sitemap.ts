import type { MetadataRoute } from "next";
import { initApp } from "@/lib/init";
import Service from "@/models/Service";
import Blog from "@/models/Blog";
import CaseStudy from "@/models/CaseStudy";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://ciphershield.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    "", "/about", "/services", "/pricing", "/case-studies",
    "/blog", "/resources", "/contact", "/free-audit",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  try {
    if (!(await initApp())) return staticPages;

    const [services, blogs, caseStudies] = await Promise.all([
      Service.find({ isPublished: true }).select("slug updatedAt").lean(),
      Blog.find({ isPublished: true }).select("slug updatedAt").lean(),
      CaseStudy.find({ isPublished: true }).select("slug updatedAt").lean(),
    ]);

    const servicePages = services.map((s) => ({
      url: `${BASE_URL}/services/${s.slug}`,
      lastModified: s.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

    const blogPages = blogs.map((b) => ({
      url: `${BASE_URL}/blog/${b.slug}`,
      lastModified: b.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    const caseStudyPages = caseStudies.map((c) => ({
      url: `${BASE_URL}/case-studies/${c.slug}`,
      lastModified: c.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    return [...staticPages, ...servicePages, ...blogPages, ...caseStudyPages];
  } catch {
    return staticPages;
  }
}
