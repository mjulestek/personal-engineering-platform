import type { ContentLoader } from "@/lib/content/contentLoader";
import type { JenkinsService, NexusService, GitHubApiService, YouTubeService } from "@/lib/types/services";
import { MockGitHubContentLoader } from "@/lib/content/mockContentLoader";
import { MockJenkinsService } from "./jenkins";
import { MockNexusService } from "./nexus";
import { MockGitHubApiService } from "./githubApi";
import { MockYouTubeService } from "./youtube";

// This reads NEXT_PUBLIC_SERVICE_MODE from .env.local / .env.production —
// already correctly set up before this file existed. The entire migration
// path to live integrations is this one constant: every consumer calls
// services.X.method(), never `new MockXService()` directly.
const SERVICE_MODE = process.env.NEXT_PUBLIC_SERVICE_MODE ?? "mock";

function createContentLoader(): ContentLoader {
  if (SERVICE_MODE === "mock") return new MockGitHubContentLoader();
  throw new Error("Real ContentLoader not implemented yet");
}
function createJenkinsService(): JenkinsService {
  if (SERVICE_MODE === "mock") return new MockJenkinsService();
  throw new Error("Real JenkinsService not implemented yet");
}
function createNexusService(): NexusService {
  if (SERVICE_MODE === "mock") return new MockNexusService();
  throw new Error("Real NexusService not implemented yet");
}
function createGitHubApiService(): GitHubApiService {
  if (SERVICE_MODE === "mock") return new MockGitHubApiService();
  throw new Error("Real GitHubApiService not implemented yet");
}
function createYouTubeService(): YouTubeService {
  if (SERVICE_MODE === "mock") return new MockYouTubeService();
  throw new Error("Real YouTubeService not implemented yet");
}

export const services = {
  content: createContentLoader(),
  jenkins: createJenkinsService(),
  nexus: createNexusService(),
  githubApi: createGitHubApiService(),
  youtube: createYouTubeService(),
};
