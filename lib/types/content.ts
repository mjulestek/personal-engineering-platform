export interface ProjectMeta {
  id: string;
  title: string;
  summary: string;
  status: "good" | "warn" | "bad";
  statusLabel: string;
  tags: string[];
  repoUrl: string;
  lastUpdated: string;
}

export interface DocPage {
  slug: string;
  title: string;
  kind: "readme" | "runbook";
  excerpt: string;
}

/** Architecture Decision Record */
export interface EngineeringDecision {
  id: string;
  title: string;
  status: "proposed" | "accepted" | "superseded";
  context: string;
  decision: string;
}

export interface DiagramAsset {
  id: string;
  title: string;
  kind: "architecture" | "infrastructure" | "cicd";
  sourcePath: string;
}

export interface ScreenshotAsset {
  id: string;
  caption: string;
  sourcePath: string;
}
