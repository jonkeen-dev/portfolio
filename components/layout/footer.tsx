import { SiGithub } from "@icons-pack/react-simple-icons";
import { Mail } from "lucide-react";

import LinkedInIcon from "@/components/icons/linkedin-icon";
import MotionIconLink from "@/components/motion/motion-icon-link";
import { AUTHOR_NAME, EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

const links = [
  {
    href: GITHUB_URL,
    label: "GitHub",
    icon: SiGithub,
  },
  {
    href: LINKEDIN_URL,
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
  {
    href: `mailto:${EMAIL}`,
    label: "Email",
    icon: Mail,
  },
] as const;

export default function Footer() {
  return (
    <footer className="border-border-subtle mt-24 border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <a
            href={`mailto:${EMAIL}`}
            className="text-foreground-secondary hover:text-accent-bright focus-visible:ring-accent-bright/60 rounded text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            {EMAIL}
          </a>
          <p className="text-foreground-muted text-xs">
            © 2026 {AUTHOR_NAME} · Built with Next.js &amp; Tailwind CSS
          </p>
        </div>

        <nav aria-label="Contact links" className="flex items-center gap-5">
          {links.map(({ href, label, icon: Icon }) => (
            <MotionIconLink
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="text-foreground-muted hover:text-accent-bright transition-colors"
            >
              <Icon size={18} />
            </MotionIconLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
