import { Download } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

export default function ResumePage() {
  return (
    <PageSection maxWidth={640}>
      <SectionHeading level="h1" eyebrow="resume" title="Resume" description="One-page summary — full PDF download alongside it." />
      <Reveal>
        <Card style={{ padding: 24 }} spot={false}>
          <p style={{ color: "var(--text-muted)", fontSize: ".92rem", marginBottom: 18 }}>
            Placeholder in this build — drop a real resume.pdf into /public and point this link at it.
          </p>
          <a href="/resume.pdf" download className="eng-btn eng-btn-primary">
            Download PDF <Download size={15} />
          </a>
        </Card>
      </Reveal>
    </PageSection>
  );
}
