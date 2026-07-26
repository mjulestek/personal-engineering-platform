import type { GitHubApiService, RepoStats, CommitInfo, ReleaseInfo } from "@/lib/types/services";
import { mockDelay } from "@/lib/mockDelay";

export class MockGitHubApiService implements GitHubApiService {
  async getRepoStats(repoUrl: string): Promise<RepoStats> {
    return mockDelay({ stars: 3, forks: 0, openIssues: 1 });
  }
  async getLatestCommit(repoUrl: string): Promise<CommitInfo> {
    return mockDelay({ sha: "a1b2c3d", message: "Fix IAM policy resource scoping", date: "2026-07-22" });
  }
  async getLatestRelease(repoUrl: string): Promise<ReleaseInfo> {
    return mockDelay({ tag: "v1.2.0", publishedAt: "2026-07-10" });
  }
}
