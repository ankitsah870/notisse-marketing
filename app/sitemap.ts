import type { MetadataRoute } from "next";
import { comparisons } from "@/content/compare";
import { guides, isFinished } from "@/content/guides";
import { siteUrl as base } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const live = guides.filter(isFinished);
  const guidePaths = live.length ? ["/guides", ...live.map((g) => `/guides/${g.slug}`)] : [];
  const paths = ["/", "/product", "/use-cases", "/pricing", "/subscribe", "/contact", "/privacy", "/terms", ...guidePaths, "/compare", ...comparisons.map((c) => `/compare/${c.slug}`)];
  return paths.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
