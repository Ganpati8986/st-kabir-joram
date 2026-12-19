import type { MetadataRoute } from "next";
import { menu } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const hrefs = Array.from(new Set(menu.flatMap((m) => [m.href, ...(m.children?.map((c) => c.href) ?? [])])));
  return hrefs.map((h) => ({ url: `${site}${h}`, lastModified: new Date() }));
}
