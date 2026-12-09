import type { Metadata } from "next";
import Link from "next/link";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";

import LinkedInIcon from "@/components/icons/linkedin-icon";
import MotionButtonLink from "@/components/motion/motion-button-link";
import ProjectCard from "@/components/projects/project-card";
import { getFeaturedProjects } from "@/lib/projects";
import {
  AUTHOR_NAME,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
  SITE_DESCRIPTION,
} from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${AUTHOR_NAME} | Software Engineer` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

const principles = [
  {
    title: "Understand the why first",
    detail:
      "Twenty years across retail operations, business analysis, and project delivery taught me to solve the real workflow, not just the surface request.",
  },
  {
    title: "Design with intention",
    detail:
      "Clean visual hierarchy, accessible contrast, and interfaces that make complex operational workflows easy to scan and act on.",
  },
  {
    title: "Own delivery end to end",
    detail:
      "Used to taking systems from requirements, integration testing, and cutover readiness through production launch, now in TypeScript and C#/.NET.",
  },
] as const;

export default function Home() {
  const featured = getFeaturedProjects();
  const featuredApps = featured.filter((project) => project.category === "app");
  const featuredCoursework = featured.filter((project) => project.category === "coursework");

  return (
    <>
      <section className="relative overflow-x-clip pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div aria-hidden="true" className="hero-grid absolute inset-0 -z-20" />

        <div className="mx-auto max-w-4xl px-6">
          <div className="border-border-subtle bg-surface/80 text-accent-bright inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs">
            <span
              aria-hidden="true"
              className="bg-accent-bright h-1.5 w-1.5 rounded-full shadow-[0_0_8px_var(--accent-bright)]"
            />
            Software Engineering · WGU &amp; IT PM / BA
          </div>

          <div className="relative mt-6">
            <div aria-hidden="true" className="hero-glow" />
            <h1 className="page-h1-hero">{AUTHOR_NAME}</h1>
            <p className="text-foreground mt-4 max-w-2xl text-xl leading-snug font-medium tracking-tight sm:text-2xl">
              20 years figuring out how operations actually work.{" "}
              <span className="text-accent-bright">Now I write the software.</span>
            </p>
            <p className="prose-body mt-5 max-w-2xl">
              I&apos;m a WGU Software Engineering student and IT Project Manager &amp; Business
              Analyst building practical web and C#/.NET apps, with a soft spot for clean interfaces
              that respect the person using them.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MotionButtonLink href="/projects" className="btn-primary">
              Explore projects
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </MotionButtonLink>
            <MotionButtonLink href="/about" className="btn-secondary">
              About me
            </MotionButtonLink>
            <a
              href={`mailto:${EMAIL}`}
              className="text-foreground-secondary hover:text-accent-bright focus-visible:ring-accent-bright/60 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              Email me
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-secondary hover:text-accent-bright focus-visible:ring-accent-bright/60 inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              Resume
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-16" aria-labelledby="selected-work-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="selected-work-heading" className="section-h2">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="text-accent-bright hover:text-accent-bright/80 focus-visible:ring-accent-bright/60 inline-flex items-center gap-1 rounded text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            All projects
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {featuredApps.length > 0 && (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {featuredApps.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} headingLevel="h3" />
              </li>
            ))}
          </ul>
        )}

        {featuredCoursework.length > 0 && (
          <ul
            className={
              featuredCoursework.length === 1 ? "mt-5 grid gap-5" : "mt-5 grid gap-5 sm:grid-cols-2"
            }
          >
            {featuredCoursework.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} headingLevel="h3" />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-16" aria-labelledby="how-i-work-heading">
        <h2 id="how-i-work-heading" className="section-h2">
          How I work
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {principles.map((item) => (
            <div key={item.title} className="surface-card rounded-xl p-5">
              <h3 className="text-foreground text-base font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-foreground-secondary mt-2 text-sm leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-8">
        <div className="border-border-subtle bg-surface/80 flex flex-col items-start justify-between gap-6 rounded-2xl border p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-accent-bright font-mono text-xs tracking-wider uppercase">
              Get in touch
            </p>
            <h2 className="text-foreground mt-2 text-xl font-semibold tracking-tight">
              Want to talk engineering, roles, or what I&apos;m building?
            </h2>
            <p className="text-foreground-secondary mt-1.5 text-sm">
              Email is the fastest way to reach me. Always happy to connect with teams and fellow
              builders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}`} className="btn-primary">
              <Mail aria-hidden="true" className="h-4 w-4" />
              {EMAIL}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-secondary px-3.5"
            >
              <SiGithub aria-hidden="true" size={16} />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-secondary px-3.5"
            >
              <LinkedInIcon size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
