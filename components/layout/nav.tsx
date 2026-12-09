"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

import { RESUME_URL, SITE_NAME } from "@/lib/site";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
] as const;

const emptySubscribe = () => () => {};
const useIsHydrated = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

const useIsScrolled = () =>
  useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 16,
    () => false,
  );

export default function Nav() {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const hydrated = useIsHydrated();
  const scrolled = useIsScrolled();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const isDark = hydrated ? resolvedTheme === "dark" : true;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 border-border-subtle border-b backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="text-accent-bright focus-visible:ring-accent-bright/60 rounded font-mono text-sm font-medium tracking-tight transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:outline-none"
          >
            {SITE_NAME}
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-2 sm:flex">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`focus-visible:ring-accent-bright/60 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                    active
                      ? "bg-accent-bright/12 text-accent-bright"
                      : "text-foreground-secondary hover:bg-surface-elevated/70 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border-subtle bg-surface/80 text-foreground hover:border-border-hover hover:text-accent-bright focus-visible:ring-accent-bright/60 hidden rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none sm:inline-flex"
            >
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            <button
              type="button"
              role="switch"
              aria-checked={hydrated ? isDark : undefined}
              aria-label="Toggle dark mode"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="border-border-subtle bg-surface-elevated hover:border-border-hover focus-visible:ring-accent-bright/60 relative inline-flex h-7 w-12 items-center rounded-full border p-0.5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="sr-only">Toggle theme</span>
              <span
                aria-hidden="true"
                className="bg-accent-bright text-background flex h-5 w-5 translate-x-0 items-center justify-center rounded-full transition-transform duration-200 dark:translate-x-5"
              >
                {isDark ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
              </span>
            </button>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="border-border-subtle/60 flex items-center justify-between gap-2 border-t py-2 text-sm sm:hidden"
        >
          <div className="flex items-center gap-2">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`focus-visible:ring-accent-bright/60 rounded-md px-2.5 py-1 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                    active
                      ? "bg-accent-bright/12 text-accent-bright"
                      : "text-foreground-secondary hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground-secondary hover:text-accent-bright focus-visible:ring-accent-bright/60 rounded px-2 py-1 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            Resume ↗<span className="sr-only"> (opens in a new tab)</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
