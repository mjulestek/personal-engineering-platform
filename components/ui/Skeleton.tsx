import { CSSProperties } from "react";
import { Card } from "./Card";

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  style?: CSSProperties;
}

export function Skeleton({ width = "100%", height = 16, style }: SkeletonProps) {
  return <div className="eng-skeleton" style={{ width, height, ...style }} aria-hidden="true" />;
}

export function ProjectCardSkeleton() {
  return (
    <Card spot={false} style={{ padding: 22 }}>
      <Skeleton width={90} height={20} style={{ marginBottom: 14, borderRadius: 999 }} />
      <Skeleton height={20} style={{ marginBottom: 10 }} />
      <Skeleton height={14} style={{ marginBottom: 6 }} />
      <Skeleton height={14} width="70%" />
    </Card>
  );
}
