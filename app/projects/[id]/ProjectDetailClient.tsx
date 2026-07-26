"use client";
import Link from "next/link";
import { ArrowLeft, FileText, GitCommit, Image as ImageIcon } from "lucide-react";
import { useProject, useProjectDocs, useProjectDecisions, useProjectDiagrams, useProjectScreenshots } from "@/lib/hooks/useContent";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { TagList } from "@/components/ui/TagList";
import { AsyncBoundary } from "@/components/ui/AsyncBoundary";
import { Skeleton } from "@/components/ui/Skeleton";
import { Badge } from "@/components/ui/Badge";

export function ProjectDetailClient({ id }: { id: string }) {
  const { data: project, loading, error, retry } = useProject(id);
  const { data: docs, loading: docsLoading, error: docsError, retry: retryDocs } = useProjectDocs(id);
  const { data: decisions, loading: decisionsLoading, error: decisionsError, retry: retryDecisions } = useProjectDecisions(id);
  const { data: diagrams } = useProjectDiagrams(id);
  const { data: screenshots } = useProjectScreenshots(id);

  return (
    <PageSection maxWidth={760}>
      <Link href="/projects" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--text-muted)", fontSize: ".86rem", marginBottom: 24 }}>
        <ArrowLeft size={15} /> Back to all projects
      </Link>

      <AsyncBoundary
        loading={loading}
        error={error || (!loading && !project)}
        onRetry={retry}
        errorMessage="Project not found or failed to load."
        skeleton={
          <>
            <Skeleton width={140} height={20} style={{ marginBottom: 24, borderRadius: 999 }} />
            <Skeleton height={32} style={{ marginBottom: 14, maxWidth: 480 }} />
            <Skeleton height={16} style={{ marginBottom: 8 }} />
            <Skeleton height={16} width="80%" />
          </>
        }
      >
        {project && (
          <Reveal>
            <div style={{ marginBottom: 14 }}>
              <Pill tone={project.status}>{project.statusLabel}</Pill>
            </div>
            <h1 style={{ fontSize: "clamp(1.6rem,3vw,2.1rem)", marginBottom: 14 }}>{project.title}</h1>
            <p style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: 20 }}>{project.summary}</p>
            <div style={{ marginBottom: 32 }}>
              <TagList tags={project.tags} />
            </div>
          </Reveal>
        )}
      </AsyncBoundary>

      {project && (
        <>
          <Reveal delay={40} style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: "1rem", marginBottom: 12 }}>Documentation</h2>
            <Card spot={false} style={{ padding: "4px 18px" }}>
              <AsyncBoundary loading={docsLoading} error={docsError} onRetry={retryDocs} errorMessage="Couldn't load documentation." skeleton={<div style={{ padding: "14px 0" }}><Skeleton height={14} /></div>}>
                {docs?.map((d) => (
                  <div className="eng-doc-row" key={d.slug}>
                    <div className="eng-doc-ic"><FileText size={15} /></div>
                    <div><h4>{d.title}</h4><p>{d.excerpt}</p></div>
                  </div>
                ))}
              </AsyncBoundary>
            </Card>
          </Reveal>

          <Reveal delay={80} style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: "1rem", marginBottom: 12 }}>Engineering decisions</h2>
            <Card spot={false} style={{ padding: "4px 18px" }}>
              <AsyncBoundary loading={decisionsLoading} error={decisionsError} onRetry={retryDecisions} errorMessage="Couldn't load engineering decisions." skeleton={<div style={{ padding: "14px 0" }}><Skeleton height={14} /></div>}>
                {decisions?.map((d) => (
                  <div className="eng-doc-row" key={d.id}>
                    <div className="eng-doc-ic"><GitCommit size={15} /></div>
                    <div>
                      <h4>{d.title} <Badge>{d.status}</Badge></h4>
                      <p>{d.decision}</p>
                    </div>
                  </div>
                ))}
              </AsyncBoundary>
            </Card>
          </Reveal>

          <Reveal delay={120}>
            <h2 style={{ fontSize: "1rem", marginBottom: 12 }}>Diagrams &amp; screenshots</h2>
            <Card spot={false} style={{ padding: "4px 18px" }}>
              {diagrams?.map((d) => (
                <div className="eng-doc-row" key={d.id}>
                  <div className="eng-doc-ic"><ImageIcon size={15} /></div>
                  <div><h4>{d.title}</h4><span className="eng-asset-path">{d.sourcePath}</span></div>
                </div>
              ))}
              {screenshots?.map((s) => (
                <div className="eng-doc-row" key={s.id}>
                  <div className="eng-doc-ic"><ImageIcon size={15} /></div>
                  <div><h4>{s.caption}</h4><span className="eng-asset-path">{s.sourcePath}</span></div>
                </div>
              ))}
              {diagrams && screenshots && diagrams.length === 0 && screenshots.length === 0 && (
                <p style={{ padding: "14px 0", color: "var(--text-faint)", fontSize: ".85rem" }}>No visual assets recorded for this project yet.</p>
              )}
            </Card>
          </Reveal>
        </>
      )}
    </PageSection>
  );
}
