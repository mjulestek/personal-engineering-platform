import { services } from "@/lib/services/registry";
import { ProjectDetailClient } from "./ProjectDetailClient";

// Required for output:'export' — a static export has no server at runtime
// to resolve /projects/[id] on demand, so every valid id must be known
// at build time. Skipping this is the single most common mistake with
// dynamic routes under static export.
export async function generateStaticParams() {
  const projects = await services.content.getAllProjectsMeta();
  return projects.map((p) => ({ id: p.id }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProjectDetailClient id={id} />;
}
