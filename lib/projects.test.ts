import { describe, expect, it } from "vitest";

import {
  getAdjacentProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectsByCategory,
  projects,
} from "./projects";

describe("projects catalog", () => {
  it("has unique kebab-case slugs and complete required fields", () => {
    expect(projects.length).toBeGreaterThan(0);

    const slugs = new Set<string>();
    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(slugs.has(project.slug)).toBe(false);
      slugs.add(project.slug);

      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.tagline.trim().length).toBeGreaterThan(0);
      expect(project.overview.trim().length).toBeGreaterThan(0);
      expect(project.takeaway.trim().length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThanOrEqual(1);
      expect(project.highlights.length).toBeGreaterThanOrEqual(2);

      for (const highlight of project.highlights) {
        expect(highlight.label.trim().length).toBeGreaterThan(0);
        expect(highlight.detail.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("enforces repo visibility and valid https URLs", () => {
    for (const project of projects) {
      if (project.repoVisibility === "private") {
        expect(project.repoUrl).toBeUndefined();
      } else {
        expect(project.repoUrl).toMatch(/^https:\/\//);
      }

      if (project.liveUrl !== undefined) {
        expect(project.liveUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it("filters featured projects and categories accurately", () => {
    const featured = getFeaturedProjects();
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((project) => project.featured)).toBe(true);

    const apps = getProjectsByCategory("app");
    const coursework = getProjectsByCategory("coursework");
    expect(apps.length).toBeGreaterThan(0);
    expect(coursework.length).toBeGreaterThan(0);
    expect(apps.length + coursework.length).toBe(projects.length);
  });

  it("looks up projects by slug and returns adjacent neighbors", () => {
    const first = projects[0];
    const last = projects[projects.length - 1];

    expect(getProjectBySlug(first.slug)).toEqual(first);
    expect(getProjectBySlug("does-not-exist")).toBeUndefined();

    expect(getAdjacentProjects(first.slug).previous).toBeUndefined();
    expect(getAdjacentProjects(first.slug).next?.slug).toBe(projects[1]?.slug);
    expect(getAdjacentProjects(last.slug).next).toBeUndefined();
    expect(getAdjacentProjects("does-not-exist")).toEqual({});
  });
});
