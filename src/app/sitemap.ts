import type { MetadataRoute } from "next";
import { siteUrl, nav } from "@/config";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...nav.map((n) => n.href), "/mentions-legales/"];
  return paths.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
