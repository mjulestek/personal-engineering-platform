import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { TagList } from "@/components/ui/TagList";
import { SKILLS } from "@/lib/data/skills";

export default function SkillsPage() {
  return (
    <PageSection>
      <SectionHeading level="h1" eyebrow="skills" title="What's already wired in" />
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {SKILLS.map((group, i) => (
          <Reveal key={group.category} delay={i * 50}>
            <Card style={{ padding: 20 }}>
              <h3 style={{ fontSize: "1rem", marginBottom: 12 }}>{group.category}</h3>
              <TagList tags={group.items} />
            </Card>
          </Reveal>
        ))}
      </div>
    </PageSection>
  );
}
