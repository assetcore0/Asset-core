import type { MetadataRoute } from "next";
import { abs, lastModified, pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: abs(p.path),
    lastModified,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
