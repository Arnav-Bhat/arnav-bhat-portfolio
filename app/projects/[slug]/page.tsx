import { Suspense } from "react";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OWNER } from "@/content/owner";
import { getProjectBySlug, PROJECTS } from "@/content/projects";
import { CaseStudyView } from "@/components/projects/CaseStudyView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title + " — Arnav Bhat",
      description: project.tagline,
      images: ["/opengraph-image"],
    },
    openGraph: {
      images: ["/opengraph-image"],
      type: "website",
      title: `${project.title} — Arnav Bhat`,
      description: project.tagline,
      url: `${siteUrl}/projects/${project.slug}`,
    },
  };
}

export default function ProjectCaseStudyPage({ params }: PageProps) {
  return (
    <>
      <SiteNavbar isHomePage={false} />
      <Suspense
        fallback={
          <main id="main-content" className="wrap pt-32" role="status">
            Loading case study…
          </main>
        }
      >
        <Study params={params} />
      </Suspense>
    </>
  );
}
async function Study({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.tagline,

    operatingSystem: "Cross-platform",
    author: {
      "@type": "Person",
      name: OWNER.name,
    },
    codeRepository: project.repositoryUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <CaseStudyView key={slug} project={project} />
    </>
  );
}
