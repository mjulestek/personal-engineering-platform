import type { JenkinsService, PipelineStatus, BuildInfo } from "@/lib/types/services";
import { mockDelay } from "@/lib/mockDelay";

export class MockJenkinsService implements JenkinsService {
  async getPipelineStatus(jobName: string): Promise<PipelineStatus> {
    return mockDelay({ jobName, status: "success", lastRunAt: "2026-07-23T09:14:00Z" });
  }
  async getBuildHistory(jobName: string, limit = 5): Promise<BuildInfo[]> {
    const history: BuildInfo[] = [
      { buildNumber: 214, status: "success", duration: "3m 12s" },
      { buildNumber: 213, status: "success", duration: "3m 08s" },
      { buildNumber: 212, status: "failed", duration: "1m 44s" },
      { buildNumber: 211, status: "success", duration: "3m 21s" },
    ];
    return mockDelay(history.slice(0, limit));
  }
}
