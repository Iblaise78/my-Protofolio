import { ArrowRight } from "lucide-react";
import { getProjectCategories, projects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { LinkButton } from "@/components/ui/button";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { withCovers } from "@/components/projects/load";

export async function ProjectsSection() {
  // Featured projects first, then the rest, keeping data order.
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];
  const items = await withCovers(ordered);
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Project Portfolio"
      title="Systems built to solve real problems"
      description="Information systems, e-commerce platforms, monitoring dashboards and full-stack applications. Each badge shows the project's actual status."
    >
      <ProjectGallery items={items} categories={getProjectCategories()} limit={6} />
      <div className="mt-10 flex justify-center">
        <LinkButton href="/projects" variant="secondary" size="lg">
          View all {projects.length} projects
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </LinkButton>
      </div>
    </Section>
  );
}
