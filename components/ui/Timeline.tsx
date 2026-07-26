import { Reveal } from "./Reveal";
import type { TimelineItem } from "@/lib/data/timeline";

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="eng-timeline">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 50} className="eng-timeline-item">
          <span className="eng-timeline-when">{item.when}</span>
          <h4 style={item.faint ? { color: "var(--text-faint)", fontStyle: "italic" } : undefined}>{item.title}</h4>
          <p>{item.desc}</p>
        </Reveal>
      ))}
    </div>
  );
}
