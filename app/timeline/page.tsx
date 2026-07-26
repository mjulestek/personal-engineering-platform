import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { Timeline } from "@/components/ui/Timeline";
import { TIMELINE_ITEMS } from "@/lib/data/timeline";

export default function TimelinePage() {
  return (
    <PageSection maxWidth={640}>
      <SectionHeading level="h1" eyebrow="journey" title="How I got here" />
      <Reveal>
        <Timeline items={TIMELINE_ITEMS} />
      </Reveal>
    </PageSection>
  );
}
