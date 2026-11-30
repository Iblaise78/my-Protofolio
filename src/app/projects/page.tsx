import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProjectCategories, projects, statusLabels } from "@/data/projects";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { withCovers } from "@/components/projects/load";

export const metadata: Metadata = {
  title: "Projects",
  description: "Information systems, e-commerce platforms, monitoring dashboards and full-stack applications built by Blaise Impoze.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects | Blaise Impoze", url: "/projects" },
};

export default async function ProjectsPage() {
  const items = await withCovers(projects);
  const counts = Object.entries(statusLabels)
    .map(([k, label]) => ({ label, n: projects.filter((p) => p.status === k).length }))
    .filter((c) => c.n > 0);

  return (
    <div className="container-page pt-32 pb-24 sm:pt-40">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft aria-hidden="true" className="size-4" /> Back to home
      </Link>
      <header className="mt-8 mb-12 max-w-3xl">
        <p className="eyebrow text-primary">Project Portfolio</p>
        <h1 className="mt-4 text-h2 font-semibold sm:text-[3.5rem] sm:leading-[1.05]">All projects</h1>
        <p className="mt-5 text-lg text-muted">
          {projects.length} projects across information systems, security, e-commerce, networking and emerging technology. Use the filters to browse by category.
        </p>
        <p className="mt-4 font-mono text-xs text-subtle">
          {counts.map((c) => `${c.n} ${c.label.toLowerCase()}`).join(" · ")}
        </p>
      </header>
      <ProjectGallery items={items} categories={getProjectCategories()} headingLevel="h2" />
    </div>
  );
}
