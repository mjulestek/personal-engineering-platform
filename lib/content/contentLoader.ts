import type {
  ProjectMeta,
  DocPage,
  EngineeringDecision,
  DiagramAsset,
  ScreenshotAsset,
} from "@/lib/types/content";

/**
 * The abstraction every page depends on. Swapping MockGitHubContentLoader
 * for a real implementation that reads from raw.githubusercontent.com and
 * parses frontmatter is the entire migration — no page ever imports the
 * mock class directly, only this interface via the services registry.
 */
export interface ContentLoader {
  getAllProjectsMeta(): Promise<ProjectMeta[]>;
  getProjectMeta(id: string): Promise<ProjectMeta | null>;
  getProjectDocs(id: string): Promise<DocPage[]>;
  getProjectDecisions(id: string): Promise<EngineeringDecision[]>;
  getProjectDiagrams(id: string): Promise<DiagramAsset[]>;
  getProjectScreenshots(id: string): Promise<ScreenshotAsset[]>;
}
