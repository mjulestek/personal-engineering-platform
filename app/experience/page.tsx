import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { EXPERIENCE } from "@/lib/data/experience";

export default function ExperiencePage() {
  return (
    <PageSection maxWidth={760}>
      <SectionHeading level="h1" eyebrow="experience" title="Hands-on work" />
      <Reveal>
        {EXPERIENCE.map((exp) => (
          <div className="eng-exp-item" key={exp.role}>
            <span className="period">{exp.period}</span>
            <div>
              <h3>{exp.role}</h3>
              <span className="org">{exp.org}</span>
              <ul>
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </Reveal>
    </PageSection>
  );
}
