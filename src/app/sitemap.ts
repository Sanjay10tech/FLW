import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/labs`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/cookies`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
