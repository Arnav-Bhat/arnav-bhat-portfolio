import type { MetadataRoute } from "next";
import { OWNER } from "@/content/owner";
import { PROJECTS } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = OWNER.siteUrl;
  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: base,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
