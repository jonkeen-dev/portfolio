import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";

import LinkedInIcon from "@/components/icons/linkedin-icon";
import MotionIconLink from "@/components/motion/motion-icon-link";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About Jon Keen. ${SITE_DESCRIPTION}`,
  alternates: { canonical: "/about" },
};

const milestones = [
  "18 years in retail operations, from stock and fresh produce to Produce Manager, Food Service Manager, and Lead Assistant Store Manager",
  "2+ years as an Enterprise IT Project Manager & Business Analyst leading multi-system ERP and warehouse integrations, QA and UAT validation, legacy retirements, cutover readiness, and user adoption",
  "Now building web and desktop software with TypeScript, Next.js, SQL, and C#/.NET while finishing my B.S. in Software Engineering at WGU",
] as const;

const toolbox = [
  {
    group: "Languages",
    items: ["TypeScript", "C#", "JavaScript", "SQL"],
  },
  {
    group: "Frameworks & UI",
    items: ["Next.js", "React", ".NET / WinForms", "Tailwind CSS"],
  },
  {
    group: "Data & Delivery",
    items: ["PostgreSQL / Neon", "Drizzle ORM", "SQLite", "Azure DevOps", "Git & GitHub"],
  },
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 pt-28 pb-20 sm:pt-32">
      <header>
        <p className="text-accent-bright font-mono text-xs tracking-wider uppercase">About</p>
        <h1 className="page-h1 mt-3">Who&apos;s behind jonkeen.dev</h1>
        <p className="prose-body mt-4 max-w-2xl">
          Twenty years in retail operations and enterprise IT taught me how systems behave under
          real pressure. Now I&apos;m building the software directly.
        </p>
      </header>

      <section className="mt-14" aria-labelledby="now-heading">
        <h2 id="now-heading" className="section-h2">
          Now
        </h2>
        <p className="prose-body mt-3">
          I&apos;m a husband and dad working full-time as an IT Project Manager and Business Analyst
          while studying Software Engineering full-time at Western Governors University. Outside of
          work, school, and family time, I build web apps and C#/.NET projects, sweating the UI
          details so the end result feels clean, intentional, and worth using.
        </p>
      </section>

      <section className="mt-14" aria-labelledby="background-heading">
        <h2 id="background-heading" className="section-h2">
          Background
        </h2>
        <p className="prose-body mt-3">
          I spent 18 years in retail operations, starting on the floor, stepping into fresh produce
          as a Produce Manager, completing a year-long Store Manager training rotation, leading a
          large food-service operation, and serving as Lead Assistant Store Manager. From there I
          moved into corporate IT as a Project Manager and Business Analyst, leading
          cross-functional initiatives from requirements and QA validation through cutover planning,
          training, and post-launch stabilization. That work spans multi-system ERP, warehouse
          ordering, and vendor-portal integrations, legacy application retirements, and internal
          tooling like an Azure DevOps test-plan importer built to eliminate repetitive manual
          setup.
        </p>
        <p className="prose-body mt-3">
          The through-line has always been curiosity: I want to understand how a system actually
          works before trying to improve it. Moving into software engineering was the natural next
          step: going from explaining what teams need to building those tools myself.
        </p>

        <ol className="border-border-subtle mt-8 space-y-6 border-l pl-6">
          {milestones.map((milestone) => (
            <li key={milestone} className="relative">
              <span
                aria-hidden="true"
                className="bg-accent-bright absolute top-1.5 -left-[1.72rem] h-2.5 w-2.5 rounded-full shadow-[0_0_8px_var(--accent-bright)]"
              />
              <p className="text-foreground-secondary text-sm leading-relaxed">{milestone}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14" aria-labelledby="toolbox-heading">
        <h2 id="toolbox-heading" className="section-h2">
          What I work with
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {toolbox.map(({ group, items }) => (
            <div key={group} className="surface-card rounded-xl p-5">
              <h3 className="text-accent-bright font-mono text-xs font-medium tracking-wider uppercase">
                {group}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="section-h2">
          Get in touch
        </h2>
        <p className="prose-body mt-3">
          Email is the best way to reach me. You can also connect with me on LinkedIn, check out my
          code on GitHub, or grab my{" "}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-bright underline-offset-4 hover:underline"
          >
            resume
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a href={`mailto:${EMAIL}`} className="btn-primary">
            <Mail aria-hidden="true" className="h-4 w-4" />
            {EMAIL}
          </a>

          <div className="flex items-center gap-4">
            <MotionIconLink
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-foreground-muted hover:text-accent-bright p-1 transition-colors"
            >
              <LinkedInIcon size={20} />
            </MotionIconLink>
            <MotionIconLink
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-foreground-muted hover:text-accent-bright p-1 transition-colors"
            >
              <SiGithub size={20} />
            </MotionIconLink>
          </div>
        </div>
      </section>
    </div>
  );
}
