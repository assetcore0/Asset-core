import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const paths = ["/", "/about", "/services", "/services/societies", "/services/developers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
