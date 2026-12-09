import type { Metadata } from "next";

import ProjectCard from "@/components/projects/project-card";
import { getProjectsByCategory } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web applications, experiments, and C#/.NET coursework by Jon Keen, structured to scan in thirty seconds.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const apps = getProjectsByCategory("app");
  const coursework = getProjectsByCategory("coursework");

  return (
    <div className="mx-auto max-w-4xl px-6 pt-28 pb-20 sm:pt-32">
      <header>
        <p className="text-accent-bright font-mono text-xs tracking-wider uppercase">Projects</p>
        <h1 className="page-h1 mt-3">Builds &amp; Coursework</h1>
        <p className="prose-body mt-4 max-w-2xl">
          Live apps, in-progress builds, and C#/.NET coursework, structured as quick engineering
          briefs so you can get the picture in thirty seconds.
        </p>
      </header>

      <section className="mt-14" aria-labelledby="apps-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="apps-heading" className="section-h2">
            Applications &amp; Builds
          </h2>
          <span className="text-foreground-muted font-mono text-xs">{apps.length} projects</span>
        </div>

        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {apps.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="coursework-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="coursework-heading" className="section-h2">
            C# / .NET Coursework
          </h2>
          <span className="text-foreground-muted font-mono text-xs">
            {coursework.length} {coursework.length === 1 ? "project" : "projects"}
          </span>
        </div>
        <p className="text-foreground-secondary mt-2 text-sm">
          Projects from my Software Engineering degree at WGU, growing as new C# and .NET classes
          wrap up.
        </p>

        <ul
          className={coursework.length === 1 ? "mt-6 grid gap-5" : "mt-6 grid gap-5 sm:grid-cols-2"}
        >
          {coursework.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
