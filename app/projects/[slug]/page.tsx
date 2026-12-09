import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProjectBrief from "@/components/projects/project-brief";
import { getProjectBySlug, projects } from "@/lib/projects";
import { AUTHOR_NAME, canonical, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const ogImage = {
    url: `/projects/${project.slug}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: `${project.title} | ${AUTHOR_NAME}`,
  };

  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.tagline,
      url: canonical(`/projects/${project.slug}`),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.tagline,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": project.liveUrl ? "WebApplication" : "SoftwareSourceCode",
    name: project.title,
    description: project.tagline,
    url: canonical(`/projects/${project.slug}`),
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
    programmingLanguage: project.stack,
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
  };

  return (
    <section className="mx-auto max-w-4xl px-6 pt-28 pb-20 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProjectBrief project={project} />
    </section>
  );
}
