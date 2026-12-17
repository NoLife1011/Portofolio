import { NotFound } from "~/components/layout/NotFound";
import { useParams } from "react-router";
import { publishedProjects } from "~/content/projects";
import { ProjectDetail } from "~/features/projects/components/ProjectDetail";
import { site } from "~/content/site";
import { pageMetadata } from "~/lib/seo";

export function meta({ params }: { params: { slug?: string } }) {
  const project = publishedProjects.find((item) => item.slug === params.slug);
  if (!project) return [{ title: "Karya tidak ditemukan — Farrel R P" }];
  return pageMetadata(
    `${project.title} — Studi Kasus · Farrel R P`,
    project.summary,
    `/karya/${project.slug}`,
    site.origin,
  );
}

export default function ProjectRoute() {
  const { slug } = useParams();
  const project = publishedProjects.find((item) => item.slug === slug);
  return project ? <ProjectDetail project={project} /> : <NotFound />;
}
