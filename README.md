# jonkeen.dev

My personal portfolio site — a place to share shipped projects, C#/.NET coursework, and how I approach engineering.

## Design philosophy

Clean, intentional, and approachable — deep teal surfaces in dark mode, high-contrast indigo in light mode, and scannable project briefs you can read in thirty seconds.

## Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS v4 · `next-themes`
- **Motion:** Framer Motion
- **Tooling:** ESLint · Prettier · Vitest
- **Hosting:** Vercel · Cloudflare DNS

## Structure

```text
portfolio/
├── app/              # Pages, layout, metadata, and dynamic OG images
├── components/
│   ├── layout/       # Nav, footer
│   ├── projects/     # Project cards, status badges, and quick briefs
│   └── motion/       # Shared motion wrappers
├── docs/
│   ├── ARCHITECTURE.md  # Living architecture, tokens, and project schema reference
│   └── history/         # Archived 2026 planning notes
├── lib/              # Project catalog, site config, and unit tests
├── public/           # Static assets (resume, etc.)
└── tracker/          # Separate calisthenics tracker Next.js app
```

## Local development

```bash
npm run dev          # Start local dev server
npm test             # Run Vitest unit tests
npm run lint         # Run ESLint
npm run format:check # Verify Prettier formatting
npm run build        # Production build & static route generation
```

## Adding a project

Append a typed `Project` entry in `lib/projects.ts`. New entries automatically generate a static `/projects/[slug]` brief, a dynamic Open Graph card, and a `sitemap.xml` entry, and render under **Applications & Builds** (`category: "app"`) or **C# / .NET Coursework** (`category: "coursework"`).

## Status

Live at [https://www.jonkeen.dev](https://www.jonkeen.dev). Work lands on `dev` first, then `main` for production. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for system conventions.

## Credits

Built by Jon Keen.
