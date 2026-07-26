import { ReactNode, CSSProperties } from "react";
import { cx } from "@/lib/cx";

interface PageSectionProps {
  children: ReactNode;
  maxWidth?: number;
  className?: string;
  style?: CSSProperties;
}

export function PageSection({ children, maxWidth, className = "", style }: PageSectionProps) {
  return (
    <section
      className={cx("eng-container", className)}
      style={{ padding: "56px 0", ...(maxWidth ? { maxWidth } : {}), ...style }}
    >
      {children}
    </section>
  );
}
