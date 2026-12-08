import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/careers/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/apply/`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
