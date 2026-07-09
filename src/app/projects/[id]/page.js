import ProjectDetailClient from "./ProjectDetailClient";
import projectsData from "@/data/projects.json";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  return <ProjectDetailClient id={id} />;
}
