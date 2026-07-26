"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useProjects } from "@/lib/hooks/useContent";
import { useScrollReveal } from "@/lib/hooks/useScrollReveal";
import { useCountUp } from "@/lib/hooks/useCountUp";
import { StatusPanel } from "@/components/ui/StatusPanel";
import { AsyncBoundary } from "@/components/ui/AsyncBoundary";
import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { TagList } from "@/components/ui/TagList";
import { ProjectCardSkeleton } from "@/components/ui/Skeleton";

function StatItem({ target, suffix = "", label, delay }: { target: number; suffix?: string; label: string; delay: number }) {
  const [ref, isVisible] = useScrollReveal(0.5);
  const value = useCountUp(target, isVisible);
  return (
    <div ref={ref} className="eng-reveal in eng-stat" style={{ transitionDelay: `${delay}ms` }}>
      <b>{value}{suffix}</b>
      <span>{label}</span>
    </div>
  );
}

export default function HomePage() {
  const { data: projects, loading, error, retry } = useProjects();

  return (
    <>
      <PageSection style={{ paddingTop: 64 }}>
        <div style={{ display: "grid", gap: 40 }}>
          <Reveal>
            <div className="eng-eyebrow">personal engineering platform</div>
            <h1 style={{ fontSize: "clamp(2rem,4.5vw,3rem)", lineHeight: 1.08, marginBottom: 16 }}>
              A foundation for showing<br />real engineering work.
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", maxWidth: 520, marginBottom: 26 }}>
              Every project on this platform is loaded through a content and service layer designed to be backed
              by real GitHub repos, Jenkins, and Nexus later — with zero UI changes when that happens.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/projects" className="eng-btn eng-btn-primary">
                View projects <ArrowRight size={15} />
              </Link>
              <Link href="/about" className="eng-btn eng-btn-ghost">About this build</Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <StatusPanel />
          </Reveal>
        </div>
      </PageSection>

      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "40px 0" }}>
        <div className="eng-container" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, textAlign: "center" }}>
          <StatItem target={projects?.length ?? 0} label="Projects wired in" delay={0} />
          <StatItem target={4} label="Mock services ready" delay={60} />
          <StatItem target={100} suffix="%" label="UI on the service layer" delay={120} />
        </div>
      </section>

      <PageSection>
        <SectionHeading eyebrow="featured" title="Projects on this platform so far" description="Loaded via useProjects() — content-loader backed, not a hardcoded array." />
        <AsyncBoundary
          loading={loading}
          error={error}
          onRetry={retry}
          errorMessage="Couldn't load projects from the content service."
          skeleton={
            <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
            </div>
          }
        >
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {projects?.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <Link href={`/projects/${p.id}`} style={{ display: "block" }}>
                  <Card style={{ padding: 22, cursor: "pointer" }}>
                    <div style={{ marginBottom: 10 }}>
                      <Pill tone={p.status}>{p.statusLabel}</Pill>
                    </div>
                    <h3 style={{ fontSize: "1.05rem", marginBottom: 8 }}>{p.title}</h3>
                    <p style={{ fontSize: ".88rem", color: "var(--text-muted)", marginBottom: 14 }}>{p.summary}</p>
                    <TagList tags={p.tags} limit={3} />
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </AsyncBoundary>
      </PageSection>
    </>
  );
}
