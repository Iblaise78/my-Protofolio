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
      title="Projects"
      description="Information systems, e-commerce platforms, monitoring dashboards and other full-stack applications."
    >
      <ProjectGallery items={items} categories={getProjectCategories()} limit={6} />
      <div className="mt-10 flex justify-center">
        <LinkButton href="/projects" variant="secondary" size="lg">
          View all {projects.length} projects
          <ArrowRight aria-hidden="true" className="size-4" />
        </LinkButton>
      </div>
    </Section>
  );
}
