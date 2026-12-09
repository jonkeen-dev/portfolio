import Link from "next/link";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ArrowRight, ArrowUpRight, ExternalLink, Lock } from "lucide-react";

import type { Project } from "@/lib/projects";

import StatusBadge from "./status-badge";

type ProjectCardProps = {
  project: Project;
  headingLevel?: "h2" | "h3";
};

export default function ProjectCard({ project, headingLevel = "h2" }: ProjectCardProps) {
  const Heading = headingLevel;
  const visibleStack = project.stack.slice(0, 4);
  const extraCount = project.stack.length - visibleStack.length;

  return (
    <article className="surface-card group focus-within:ring-accent-bright/60 relative flex h-full flex-col rounded-xl p-6 focus-within:ring-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-foreground-muted font-mono text-xs">{project.context}</span>
        <StatusBadge status={project.status} />
      </div>

      <Heading className="card-title group-hover:text-accent-bright mt-3 flex items-start justify-between gap-2 transition-colors">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 focus:outline-none"
        >
          {project.title}
        </Link>
        <ArrowUpRight
          aria-hidden="true"
          className="text-foreground-muted group-hover:text-accent-bright mt-0.5 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Heading>

      <p className="text-foreground-secondary mt-2 text-sm leading-relaxed">{project.tagline}</p>

      <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
        {visibleStack.map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
        {extraCount > 0 && (
          <span
            className="tag text-foreground-muted"
            aria-label={`${extraCount} more technologies`}
          >
            +{extraCount}
          </span>
        )}
      </div>

      <div className="border-border-subtle/70 mt-auto flex items-center justify-between gap-3 border-t pt-4">
        <div className="relative z-10 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-secondary hover:text-accent-bright focus-visible:ring-accent-bright/60 inline-flex items-center gap-1 rounded text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              Live
              <ExternalLink aria-hidden="true" className="h-3 w-3" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}

          {project.repoVisibility === "public" && project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-secondary hover:text-accent-bright focus-visible:ring-accent-bright/60 inline-flex items-center gap-1.5 rounded text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <SiGithub aria-hidden="true" size={12} />
              GitHub
            </a>
          ) : (
            <span className="text-foreground-muted inline-flex items-center gap-1.5 text-xs">
              <Lock aria-hidden="true" className="h-3 w-3" />
              Private repo
            </span>
          )}
        </div>

        <span className="text-accent-bright inline-flex items-center gap-1 text-xs font-medium">
          Quick brief
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  );
}
