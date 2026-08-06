import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/cooperation", "/strength", "/about", "/apply"];

  return routes.map((route, index) => ({
    url: siteConfig.url + route,
    lastModified: new Date("2026-07-29"),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : route === "/apply" ? 0.9 : 0.8
  }));
}
