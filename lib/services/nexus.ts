import type { NexusService, NexusArtifact, DockerImage } from "@/lib/types/services";
import { mockDelay } from "@/lib/mockDelay";

export class MockNexusService implements NexusService {
  async getArtifacts(repoName: string): Promise<NexusArtifact[]> {
    return mockDelay([
      { name: "app-service", version: "1.4.2", format: "maven2" },
      { name: "app-service", version: "1.4.1", format: "maven2" },
    ]);
  }
  async getDockerImages(repoName: string): Promise<DockerImage[]> {
    return mockDelay([{ image: "app-service", tag: "1.4.2", pushedAt: "2026-07-22" }]);
  }
}
