import type { MetadataRoute } from "next";
import { siteConfig, services } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticPages = [
    "",
    "/services",
    "/portfolio",
    "/about",
    "/contact",
  ];

  const servicePages = services.map((s) => `/services/${s.slug}`);

  return [...staticPages, ...servicePages].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/contact" ? 0.9 : 0.7,
  }));
}
