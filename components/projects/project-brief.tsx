import Link from "next/link";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ArrowLeft, ArrowRight, ExternalLink, Lock } from "lucide-react";

import { getAdjacentProjects, type Project } from "@/lib/projects";

import StatusBadge from "./status-badge";

const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  completed: "Completed",
  "on-hold": "On Hold",
};

const categoryLabel: Record<Project["category"], string> = {
  app: "Application",
  coursework: "C# / .NET Coursework",
};

export default function ProjectBrief({ project }: { project: Project }) {
  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <article>
      <Link href="/projects" className="back-link">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        All projects
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-accent-bright font-mono text-xs tracking-wider uppercase">
            {project.context}
          </span>
          <StatusBadge status={project.status} />
        </div>

        <h1 className="page-h1 mt-3">{project.title}</h1>
        <p className="prose-body mt-3 max-w-2xl">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit live
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}

          {project.repoVisibility === "public" && project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <SiGithub aria-hidden="true" size={16} />
              View source
            </a>
          ) : (
            <span className="border-border-subtle bg-surface/80 text-foreground-muted inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm">
              <Lock aria-hidden="true" className="h-4 w-4" />
              Private repo · review pending
            </span>
          )}
        </div>
      </header>

      <dl className="border-border-subtle bg-surface/60 mt-8 grid grid-cols-2 gap-4 rounded-xl border p-4 sm:grid-cols-4">
        <div>
          <dt className="text-foreground-muted font-mono text-[11px] tracking-wider uppercase">
            Category
          </dt>
          <dd className="text-foreground mt-1 text-sm font-medium">
            {categoryLabel[project.category]}
          </dd>
        </div>
        <div>
          <dt className="text-foreground-muted font-mono text-[11px] tracking-wider uppercase">
            Status
          </dt>
          <dd className="text-foreground mt-1 text-sm font-medium">
            {statusLabel[project.status]}
          </dd>
        </div>
        <div>
          <dt className="text-foreground-muted font-mono text-[11px] tracking-wider uppercase">
            Year
          </dt>
          <dd className="text-foreground mt-1 text-sm font-medium">{project.year}</dd>
        </div>
        <div>
          <dt className="text-foreground-muted font-mono text-[11px] tracking-wider uppercase">
            Repository
          </dt>
          <dd className="text-foreground mt-1 text-sm font-medium">
            {project.repoVisibility === "public" ? "Public" : "Private"}
          </dd>
        </div>
      </dl>

      <section className="mt-10">
        <h2 className="section-h2">Overview</h2>
        <p className="prose-body mt-3">{project.overview}</p>
      </section>

      <section className="mt-10">
        <h2 className="section-h2">Key highlights</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <div key={highlight.label} className="surface-card rounded-xl p-5">
              <h3 className="text-accent-bright font-mono text-xs font-medium tracking-wide uppercase">
                {highlight.label}
              </h3>
              <p className="text-foreground-secondary mt-2 text-sm leading-relaxed">
                {highlight.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <aside className="border-accent-bright bg-surface/70 mt-10 rounded-r-xl border-l-2 px-5 py-4">
        <p className="text-accent-bright font-mono text-xs tracking-wider uppercase">Takeaway</p>
        <p className="prose-body mt-2">{project.takeaway}</p>
      </aside>

      <section className="mt-10">
        <h2 className="text-foreground-muted font-mono text-xs tracking-wider uppercase">
          Tech stack
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>
      </section>

      {(previous || next) && (
        <nav
          aria-label="Project navigation"
          className="border-border-subtle mt-14 flex items-center justify-between gap-4 border-t pt-8"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group focus-visible:ring-accent-bright/60 flex flex-col items-start rounded focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="text-foreground-muted inline-flex items-center gap-1 text-xs">
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                Previous
              </span>
              <span className="text-foreground group-hover:text-accent-bright mt-1 text-sm font-medium transition-colors">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group focus-visible:ring-accent-bright/60 flex flex-col items-end rounded text-right focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="text-foreground-muted inline-flex items-center gap-1 text-xs">
                Next
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span className="text-foreground group-hover:text-accent-bright mt-1 text-sm font-medium transition-colors">
                {next.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </article>
  );
}
