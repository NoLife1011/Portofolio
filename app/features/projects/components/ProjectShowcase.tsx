import { useState } from "react";
import { Link } from "react-router";
import type { Project } from "~/types/project";
import { projectImages } from "~/lib/content";
import { projectMessages as labels } from "~/content/projectMessages";
import { BentoGrid } from "~/components/layout/BentoGrid";
import { ProjectImage } from "./ProjectImage";
import { ProjectThumbnail } from "./ProjectThumbnail";

export function ProjectShowcase({ project }: { project: Project }) {
  const [selected, setSelected] = useState(0);
  const images = projectImages(project);
  return (
    <BentoGrid>
      <div className="col-span-4 space-y-5 lg:col-span-8">
        <ProjectImage asset={images[selected]} />
        <h3>{project.title}</h3>
        <p className="text-secondary">{project.summary}</p>
        <Link
          to={`/karya/${project.slug}`}
          className="inline-flex min-h-11 items-center text-link underline underline-offset-4"
        >
          {labels.viewDetails}
        </Link>
      </div>
      <div
        role="group"
        aria-label={labels.gallery}
        className="col-span-4 flex flex-col gap-4"
      >
        {images.map((asset, index) => (
          <ProjectThumbnail
            key={`${asset.src}-${index}`}
            asset={asset}
            selected={selected === index}
            onSelect={() => setSelected(index)}
          />
        ))}
      </div>
    </BentoGrid>
  );
}
