import { Link } from "react-router";
import type { Project } from "~/types/project";
import { projectMessages as labels } from "~/content/projectMessages";
import { Container } from "~/components/layout/Container";
import { Tag } from "~/components/ui/Tag";
import { ButtonLink } from "~/components/ui/Button";
import { ProjectImage } from "./ProjectImage";

export function ProjectDetail({ project }: { project: Project }) {
  const study = project.caseStudy;
  const lists = [
    { title: labels.contributions, items: study.contributions },
    { title: labels.features, items: study.features },
    { title: labels.results, items: study.results },
    { title: labels.learnings, items: study.learnings ?? [] },
  ];
  return (
    <main id="main-content" tabIndex={-1} className="py-[var(--section-space)]">
      <Container>
        <article className="mx-auto max-w-4xl space-y-12">
          <Link
            to="/#karya"
            className="inline-flex min-h-11 items-center text-link underline underline-offset-4"
          >
            {labels.back}
          </Link>
          <header className="space-y-5">
            <p className="text-sm text-secondary">
              {labels.categories[project.category]}
            </p>
            <h1>{project.title}</h1>
            <p className="text-secondary">{project.summary}</p>
            <p>{project.role}</p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <Tag key={technology}>{technology}</Tag>
              ))}
            </div>
          </header>
          <ProjectImage asset={project.thumbnail} priority />
          <section className="space-y-4">
            <h2>{labels.overview}</h2>
            <p className="text-secondary">{study.overview}</p>
          </section>
          <section className="space-y-4">
            <h2>{labels.objective}</h2>
            <p className="text-secondary">{study.objective}</p>
          </section>
          {lists
            .filter((list) => list.items.length > 0)
            .map((list) => (
              <section key={list.title} className="space-y-4">
                <h2>{list.title}</h2>
                <ul className="list-disc space-y-3 pl-5 text-secondary">
                  {list.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          {study.challenges.length > 0 && (
            <section className="space-y-6">
              <h2>{labels.challenges}</h2>
              {study.challenges.map((challenge, index) => (
                <div key={index} className="space-y-3">
                  <h3>{challenge.problem}</h3>
                  <p className="text-secondary">{challenge.solution}</p>
                </div>
              ))}
            </section>
          )}
          {project.gallery.length > 0 && (
            <section className="space-y-6">
              <h2>{labels.gallery}</h2>
              {project.gallery.map((asset, index) => (
                <ProjectImage key={`${asset.src}-${index}`} asset={asset} />
              ))}
            </section>
          )}
          {project.links && (
            <div className="flex flex-wrap gap-3">
              {project.links.demo && (
                <ButtonLink href={project.links.demo}>{labels.demo}</ButtonLink>
              )}
              {project.links.repository && (
                <ButtonLink href={project.links.repository} variant="secondary">
                  {labels.repository}
                </ButtonLink>
              )}
            </div>
          )}
        </article>
      </Container>
    </main>
  );
}
