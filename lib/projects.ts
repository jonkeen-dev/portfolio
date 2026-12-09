export type ProjectCategory = "app" | "coursework";
export type ProjectStatus = "live" | "completed" | "on-hold";
export type RepoVisibility = "public" | "private";

export type ProjectHighlight = {
  label: string;
  detail: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured?: boolean;
  year: string;
  context: string;
  stack: string[];
  overview: string;
  highlights: ProjectHighlight[];
  takeaway: string;
  liveUrl?: string;
  repoUrl?: string;
  repoVisibility: RepoVisibility;
};

export const projects: Project[] = [
  {
    slug: "jonkeen-dev",
    title: "jonkeen.dev",
    tagline:
      "My personal portfolio built from scratch—fast, accessible, and intentionally styled in deep teal.",
    category: "app",
    status: "live",
    featured: true,
    year: "2026",
    context: "Personal Build",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Vercel"],
    overview:
      "I built this site from scratch instead of wrapping a template because I wanted every layout, token, and component decision to reflect how I work. When a section stopped pulling its weight, I stripped it back so visitors can get straight to the code and the person behind it.",
    highlights: [
      {
        label: "Runtime Dual-Theme System",
        detail:
          "Uses Tailwind CSS v4 @theme inline and semantic CSS variables with next-themes so the deep-teal dark palette and indigo light palette switch cleanly without breaking WCAG AA contrast.",
      },
      {
        label: "Server-First App Router",
        detail:
          "Pages, metadata, and project briefs render as React Server Components with static route generation, keeping client JavaScript focused on navigation, theme toggling, and subtle motion.",
      },
      {
        label: "Intentional Visual Craft",
        detail:
          "Layered dark surfaces, restrained teal glow accents, consistent spacing, and proper keyboard focus and skip-navigation support keep the UI crisp without visual noise.",
      },
    ],
    takeaway:
      "Shipping something lean and genuinely mine taught me far more than chasing perfection—and cutting features that didn't earn their spot made the whole site sharper.",
    liveUrl: "https://www.jonkeen.dev",
    repoUrl: "https://github.com/jonkeen-dev/portfolio",
    repoVisibility: "public",
  },
  {
    slug: "health-tracker",
    title: "Health Tracker",
    tagline:
      "A full-stack Next.js app that started as a meal planner and grew into a personal health tracker.",
    category: "app",
    status: "on-hold",
    featured: true,
    year: "2026",
    context: "Personal Build",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Neon Postgres",
      "Resend",
    ],
    overview:
      "What began as a simple meal planner expanded into a broader personal health tracking app running on its own subdomain. It's currently paused while degree coursework takes priority, though the live deployment stays up to explore.",
    highlights: [
      {
        label: "Type-Safe Data Layer",
        detail:
          "Modeled relational data with Drizzle ORM backed by serverless Neon Postgres so schema updates and queries stay strongly typed end to end.",
      },
      {
        label: "Full-Stack Next.js + Resend",
        detail:
          "Built with React, TypeScript, and Tailwind CSS alongside Resend integration to support transactional email workflows.",
      },
      {
        label: "Live Subdomain Deployment",
        detail:
          "Shipped independently to health.jonkeen.dev early on so I could test real user flows in production rather than staying on localhost.",
      },
    ],
    takeaway:
      "Getting a typed Drizzle and Neon Postgres stack live early made iterating fast; picking it back up after current classes—and doing a security pass before opening the repo—is high on my list.",
    liveUrl: "https://health.jonkeen.dev/",
    repoVisibility: "private",
  },
  {
    slug: "inventory-management",
    title: "Inventory Management System",
    tagline:
      "Desktop parts-and-products inventory app built in C# and WinForms—my first project in the .NET ecosystem.",
    category: "coursework",
    status: "completed",
    featured: true,
    year: "2026",
    context: "WGU Coursework · C# / .NET",
    stack: ["C#", ".NET", "WinForms"],
    overview:
      "My first C# application, built to manage inventory parts, assembled products, and part-to-product associations in a WinForms desktop UI. After years as a Business Analyst handing requirements to developers, building strictly inside someone else's spec was a genuinely fun role reversal.",
    highlights: [
      {
        label: "Buffered Form State",
        detail:
          "Isolated in-progress form edits from live inventory records so backing out or cancelling a screen never leaves behind partial or accidental mutations.",
      },
      {
        label: "Explicit Save Discipline",
        detail:
          "Validated inputs and committed changes only when the user intentionally confirmed a save, preventing unintended WinForms data-binding side effects.",
      },
      {
        label: "Requirements Role Reversal",
        detail:
          "Translated fixed course requirements directly into C# models and validation rules—giving me fresh perspective on why clear acceptance criteria matter.",
      },
    ],
    takeaway:
      "The core CRUD logic clicked quickly, and keeping edit/cancel state cleanly separated in WinForms was the most satisfying puzzle. This section will grow as more C#/.NET coursework wraps up.",
    repoVisibility: "private",
  },
  {
    slug: "paletteforge",
    title: "PaletteForge",
    tagline:
      "A Warhammer 40k painting planner evolving out of my earlier Node/SQLite miniature tracker.",
    category: "app",
    status: "on-hold",
    featured: false,
    year: "2026",
    context: "Personal Build · Up Next",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    overview:
      "PaletteForge grew out of an earlier JavaScript, Node.js, and SQLite Warhammer 40K miniature collection tracker into a broader color-scheme planning tool for tabletop painters. It's intentionally on hold right now and queued up as the next personal project to pick back up.",
    highlights: [
      {
        label: "Evolved from Working Roots",
        detail:
          "Built on lessons from a practical SQLite tracker that cataloged models, unit compositions, and painting progress.",
      },
      {
        label: "Color Harmony Focus",
        detail:
          "Designed around interactive color-scheme exploration and practical paint layering guidance without cluttering the workspace.",
      },
      {
        label: "Next in the Queue",
        detail:
          "Paused honestly rather than rushed out half-finished—slated to resume once current coursework wraps up, with a security review planned before opening the repository.",
      },
    ],
    takeaway:
      "Honest scoping matters: keeping PaletteForge clearly marked on hold lets me focus on finished, verifiable work while keeping a clean runway for what I'm building next.",
    repoVisibility: "private",
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((project) => project.category === category);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): { previous?: Project; next?: Project } {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return {};

  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}
