import { Badge } from "./Badge";

interface TagListProps {
  tags: string[];
  limit?: number;
}

export function TagList({ tags, limit }: TagListProps) {
  const shown = limit ? tags.slice(0, limit) : tags;
  return (
    <div className="eng-skill-chip-row">
      {shown.map((t) => (
        <Badge key={t}>{t}</Badge>
      ))}
    </div>
  );
}
