import { ElementType } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: ElementType;
}

export function SectionHeading({ eyebrow, title, description, level: HeadingTag = "h2" as ElementType }: SectionHeadingProps) {
  return (
    <Reveal className="eng-section-head">
      {eyebrow && <div className="eng-eyebrow">{eyebrow}</div>}
      <HeadingTag>{title}</HeadingTag>
      {description && <p>{description}</p>}
    </Reveal>
  );
}
