import type { MetadataRoute } from "next";

import { projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

const staticPaths = ["/", "/projects", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = staticPaths.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: new Date("2026-12-08"),
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date("2026-12-08"),
  }));

  return [...staticRoutes, ...projectRoutes];
}
