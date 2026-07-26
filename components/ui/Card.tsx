"use client";
import { useRef, KeyboardEvent, MouseEvent, ReactNode, CSSProperties, ElementType } from "react";
import { cx } from "@/lib/cx";

interface CardProps {
  children: ReactNode;
  spot?: boolean;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  tabIndex?: number;
  role?: string;
  as?: ElementType;
}

export function Card({ children, spot = true, className = "", style, onClick, tabIndex, role, as: Tag = "div" }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const pendingPos = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!spot || !cardRef.current) return;
    pendingPos.current = { x: e.clientX, y: e.clientY };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const { x, y } = pendingPos.current;
      cardRef.current.style.setProperty("--mx", `${((x - rect.left) / rect.width) * 100}%`);
      cardRef.current.style.setProperty("--my", `${((y - rect.top) / rect.height) * 100}%`);
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  const Comp = Tag as ElementType;
  return (
    <Comp
      ref={cardRef}
      className={cx("eng-card", spot && "eng-card-spot", className)}
      style={style}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
      tabIndex={tabIndex}
      role={role}
    >
      {children}
    </Comp>
  );
}
