import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";

const restrictedPaths = ["/admin/", "/api/", "/internal/", "/private/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: restrictedPaths,
    },
    ...(siteConfig.siteUrl
      ? {
          sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
          host: siteConfig.siteUrl,
        }
      : {}),
  };
}
