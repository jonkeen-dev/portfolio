export const SITE_URL = "https://www.jonkeen.dev";

export const SITE_NAME = "jonkeen.dev";

export const AUTHOR_NAME = "Jon Keen";

export const TAGLINE =
  "20 years figuring out how operations actually work. Now I write the software.";

export const SITE_DESCRIPTION =
  "Jon Keen is a Software Engineering student at WGU and IT Project Manager & Business Analyst building clean, practical web and C#/.NET applications.";

export const EMAIL = "jon@jonkeen.dev";

export const GITHUB_URL = "https://github.com/jonkeen-dev";

export const LINKEDIN_URL = "https://www.linkedin.com/in/jonkeen85/";

export const RESUME_URL = "/resume.pdf";

export const SOCIAL_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "jonkeen.dev | Jon Keen, Software Engineer",
} as const;

export function canonical(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
