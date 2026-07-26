import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { CertCard } from "@/components/ui/CertCard";
import { CERTIFICATIONS } from "@/lib/data/certifications";

export default function CertificationsPage() {
  return (
    <PageSection>
      <SectionHeading level="h1" eyebrow="certifications" title="Credentials & training" />
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        {CERTIFICATIONS.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 50}>
            <CertCard cert={cert} />
          </Reveal>
        ))}
      </div>
    </PageSection>
  );
}
