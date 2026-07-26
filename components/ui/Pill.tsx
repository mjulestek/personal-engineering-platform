import { ReactNode } from "react";

interface PillProps {
  tone?: "good" | "warn" | "bad";
  children: ReactNode;
}

export function Pill({ tone = "good", children }: PillProps) {
  return (
    <span className={`eng-pill eng-pill-${tone}`}>
      <i className="eng-pill-dot" />
      {children}
    </span>
  );
}
