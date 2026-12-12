import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, ...Object.values(projects).map((project) => ({ url: `${siteUrl}/work/${project.slug}` }))];
}
