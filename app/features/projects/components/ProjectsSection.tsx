import { publishedProjects } from "~/content/projects";
import { orderedProjects } from "~/lib/content";
import { projectMessages as labels } from "~/content/projectMessages";
import { Section } from "~/components/layout/Section";
import { SectionHeading } from "~/components/layout/SectionHeading";
import { BentoGrid } from "~/components/layout/BentoGrid";
import { ProjectCard } from "./ProjectCard";
import { ProjectShowcase } from "./ProjectShowcase";

export function ProjectsSection({
  featuredOnly = false,
}: {
  featuredOnly?: boolean;
}) {
  const projects = orderedProjects(publishedProjects);
  if (!projects.length) return null;
  const featured = projects.find((project) => project.featured);
  if (featuredOnly)
    return featured ? (
      <Section aria-labelledby="published-featured-title">
        <SectionHeading id="published-featured-title" title={labels.featured} />
        <ProjectShowcase key={featured.id} project={featured} />
      </Section>
    ) : null;
  return (
    <>
      <Section
        id="karya"
        tabIndex={-1}
        aria-labelledby="published-projects-title"
      >
        <SectionHeading id="published-projects-title" title={labels.title} />
        <BentoGrid>
          {projects.map((project) => (
            <div key={project.id} className="col-span-4">
              <ProjectCard project={project} />
            </div>
          ))}
        </BentoGrid>
      </Section>
    </>
  );
}
