import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const PATHS = ["", "/about", "/contact", "/help", "/careers", "/press", "/legal", "/terms", "/privacy", "/community-rules", "/child-safety", "/delete-account", "/cookies"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: `${site.url}${p}` }));
}
