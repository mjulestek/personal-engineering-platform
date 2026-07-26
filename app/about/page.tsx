import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal } from "@/components/ui/Reveal";

export default function AboutPage() {
  return (
    <PageSection maxWidth={680}>
      <SectionHeading level="h1" eyebrow="about" title="About this platform" />
      <Reveal>
        <p style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: 16 }}>
          This is the foundation for a Personal Engineering Platform — built to hold every DevOps, Cloud, and
          Platform Engineering project going forward.
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: "1rem" }}>
          Built and maintained by Jules Munyaneza, based in Hamburg, Germany. AWS re/Start graduate and AWS
          Certified Cloud Practitioner, currently finishing a DevOps Engineering Bootcamp.
        </p>
      </Reveal>
    </PageSection>
  );
}
