import type { MetadataRoute } from "next";
import { absoluta, esPreview } from "@/lib/url";

export default function robots(): MetadataRoute.Robots {
  if (esPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluta("/sitemap.xml") };
}
