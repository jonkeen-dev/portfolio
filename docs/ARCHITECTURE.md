# Architecture Reference

Living reference for `jonkeen.dev`. Historical planning docs from earlier iterations are preserved in `docs/history/`.

## Overview & Repo Layout

The repository root hosts the **Next.js 16 (App Router)** portfolio site deployed at `https://www.jonkeen.dev`.

A separate **Calisthenics Tracker** Next.js application lives under `tracker/` with its own `package.json`, lockfile, database setup, and Playwright suite. The root toolchain explicitly excludes `tracker/` in:

- `tsconfig.json` (`"exclude": ["node_modules", "tracker"]`)
- `eslint.config.mjs` (`globalIgnores([..., "tracker/**"])`)
- `.prettierignore` (`tracker`)
- `.gitignore` (`tracker/node_modules`, `tracker/.next`, `tracker/.data`, test artifacts)

## Routing, Metadata & SEO

- **Static routes:** `/` (`app/page.tsx`), `/projects` (`app/projects/page.tsx`), `/about` (`app/about/page.tsx`), and `/_not-found` (`app/not-found.tsx`).
- **Dynamic SSG project briefs:** `app/projects/[slug]/page.tsx` uses `generateStaticParams()` from `lib/projects.ts` with `dynamicParams = false` and `notFound()` in both `generateMetadata()` and the page component.
- **Open Graph images:** Generated on demand with `next/og` (`runtime = "nodejs"`, `1200x630`) at `app/opengraph-image.tsx` and `app/projects/[slug]/opengraph-image.tsx`.
- **Site config:** `lib/site.ts` is the single source of truth for `SITE_URL` (`https://www.jonkeen.dev`), `SITE_NAME`, `AUTHOR_NAME`, `TAGLINE`, `SITE_DESCRIPTION`, `EMAIL`, `GITHUB_URL`, `LINKEDIN_URL`, `RESUME_URL`, `SOCIAL_IMAGE`, and `canonical()`.
- **Crawlers & structured data:** `app/robots.ts`, `app/sitemap.ts`, `WebSite` + `Person` JSON-LD in `app/layout.tsx`, and `WebApplication` / `SoftwareSourceCode` JSON-LD per project in `app/projects/[slug]/page.tsx`.

## Project Catalog Schema (`lib/projects.ts`)

Projects are authored as typed objects in `lib/projects.ts`:

- `category`: `"app" | "coursework"` — splits `/projects` into **Applications & Builds** and **C# / .NET Coursework** (the coursework grid switches from 1 column to 2 columns automatically once more than one entry exists).
- `status`: `"live" | "completed" | "on-hold"` — drives `StatusBadge`.
- `repoVisibility`: `"public" | "private"` — controls whether a public GitHub link or a `"Private repo"` indicator renders.
- `featured`: `boolean` — controls selection on the homepage **Selected work** section.
- `highlights`: array of `{ label, detail }` cards rendered inside `ProjectBrief`.

### Catalog Invariants (`lib/projects.test.ts`)

`npm test` enforces that:

1. Every project has a unique kebab-case `slug`, non-empty narrative fields, at least 1 `stack` entry, and at least 2 `highlights`.
2. Projects with `repoVisibility: "private"` omit `repoUrl` (`undefined`); projects with `repoVisibility: "public"` provide an `https://` `repoUrl`.
3. Any `liveUrl` uses `https://`.

## Design Tokens & Theming (`app/globals.css`)

- **Default dark theme (`.dark`):** Deep Teal palette (`#050d10` background, `#08161b` surface, `#0c2028` elevated surface, `#e6f6fa` primary text, `#8bc3d4` secondary text, `#6aa0b2` muted text for WCAG AA/AAA contrast, `#22d3ee` bright cyan accent).
- **Light theme (`:root`):** Off-white Indigo palette (`#f8f7f5` background, `#ffffff` surface, `#14141f` text, `#4338ca` accent).
- **Tailwind v4 `@theme inline` rule:** CSS variables **must** stay mapped inside `@theme inline` (never plain `@theme`). Plain `@theme` freezes colors at build time and breaks live theme toggling via `next-themes`.
- **Theme provider (`components/providers.tsx`):** `<ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>` wrapped with `<MotionConfig reducedMotion="user">`.
- **Custom utilities:** `.surface-card`, `.hero-grid`, `.hero-glow`, `.btn-primary`, `.btn-secondary`, `.tag`, `.back-link`, `.page-h1-hero`, `.page-h1`, `.section-h2`, `.card-title`, and `.prose-body`.

## Accessibility & Motion Conventions

- **Skip link & focus target:** `app/layout.tsx` includes a keyboard-visible `"Skip to content"` link targeting `<main id="main-content" tabIndex={-1}>`.
- **Navigation (`components/layout/nav.tsx`):** Distinct `aria-label` values on desktop and mobile `<nav>` landmarks, `aria-current="page"` on active routes, passive scroll listener via `useSyncExternalStore`, and an accessible `role="switch"` theme toggle using React 19 SSR-safe hydration detection (`useSyncExternalStore`).
- **External links:** Links opening with `target="_blank"` include `<span className="sr-only"> (opens in a new tab)</span>`.
- **No nested anchors (`components/projects/project-card.tsx`):** Cards use a stretched `<Link className="after:absolute after:inset-0">` on the heading, while external Live/GitHub links sit above it with `relative z-10`.

## Security Headers (`next.config.ts`)

`next.config.ts` attaches strict response headers across all routes (`/(.*)`):

- `Content-Security-Policy` (static directives compatible with Next.js bootstrap scripts, Framer Motion inline styles, and Vercel Analytics/Speed Insights)
- `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

## Verification Commands

```bash
npm run format:check
npm run lint
npx tsc --noEmit
npm test
npm run build
npm audit
```
