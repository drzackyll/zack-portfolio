import type { MetadataRoute } from "next";
import { ROUTES, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({ url: absoluteUrl(route) }));
}
