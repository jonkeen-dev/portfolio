import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not found",
  description: "This page may not be built yet, or the link might be off.",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-start justify-center px-6 pt-28 pb-20 sm:pt-32">
      <p className="text-accent-bright font-mono text-sm">404</p>
      <h1 className="page-h1 mt-3">Nothing here yet.</h1>
      <p className="prose-body mt-4 max-w-md">
        Either the page hasn&apos;t been built or the link is wrong. Probably the first one.
      </p>
      <Link href="/" className="btn-secondary mt-8">
        Back home
      </Link>
    </section>
  );
}
