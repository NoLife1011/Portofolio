import { Link } from "react-router";
import type { Project } from "~/types/project";
import { Card } from "~/components/ui/Card";
import { Tag } from "~/components/ui/Tag";
import { projectMessages as labels } from "~/content/projectMessages";
import { ProjectImage } from "./ProjectImage";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card variant="project" className="space-y-5">
      <ProjectImage
        asset={project.thumbnail}
        sizes="(min-width: 1024px) 33vw, 100vw"
      />
      <p className="text-sm text-secondary">
        {labels.categories[project.category]}
      </p>
      <h3>{project.title}</h3>
      <p className="text-secondary">{project.summary}</p>
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <Tag key={technology}>{technology}</Tag>
        ))}
      </div>
      <Link
        to={`/karya/${project.slug}`}
        className="inline-flex min-h-11 items-center text-link underline underline-offset-4"
        aria-label={`${labels.viewDetails}: ${project.title}`}
      >
        {labels.viewDetails}
      </Link>
    </Card>
  );
}
