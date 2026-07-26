"use client";
import { ReactNode, CSSProperties } from "react";
import { useScrollReveal } from "@/lib/hooks/useScrollReveal";
import { cx } from "@/lib/cx";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

export function Reveal({ children, delay = 0, className = "", style }: RevealProps) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={cx("eng-reveal", isVisible && "in", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}
