import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { siteConfig } from "@/site.config";

const publicRoutes = ["/", "/about", "/services", "/blog", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.siteUrl) return [];

  const urls = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const path of publicRoutes) {
    const url = `${siteConfig.siteUrl}${path}`;
    urls.set(url, {
      url,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.8,
    });
  }

  for (const post of posts) {
    if (!post.slug || !post.date) continue;
    const url = `${siteConfig.siteUrl}/blog/${post.slug}`;
    urls.set(url, {
      url,
      lastModified: new Date(`${post.date}T00:00:00`),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return [...urls.values()];
}
