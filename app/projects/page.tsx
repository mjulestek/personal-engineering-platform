"use client";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useProjects } from "@/lib/hooks/useContent";
import { AsyncBoundary } from "@/components/ui/AsyncBoundary";
import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { TagList } from "@/components/ui/TagList";
import { ProjectCardSkeleton } from "@/components/ui/Skeleton";

export default function ProjectsPage() {
  const { data: projects, loading, error, retry } = useProjects();

  return (
    <PageSection>
      <SectionHeading level="h1" eyebrow="projects" title="All projects" description="Every project below is real — click through for the detail view." />
      <AsyncBoundary
        loading={loading}
        error={error}
        onRetry={retry}
        errorMessage="Couldn't load the project list."
        skeleton={
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </div>
        }
      >
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {projects?.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <Link href={`/projects/${p.id}`} style={{ display: "block" }}>
                <Card style={{ padding: 24, cursor: "pointer" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <Pill tone={p.status}>{p.statusLabel}</Pill>
                    <ExternalLink size={15} color="var(--text-faint)" />
                  </div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ fontSize: ".9rem", color: "var(--text-muted)", marginBottom: 16 }}>{p.summary}</p>
                  <TagList tags={p.tags} />
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </AsyncBoundary>
    </PageSection>
  );
}
