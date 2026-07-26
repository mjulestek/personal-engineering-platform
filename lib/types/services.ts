export interface PipelineStatus {
  jobName: string;
  status: string;
  lastRunAt: string;
}

export interface BuildInfo {
  buildNumber: number;
  status: string;
  duration: string;
}

export interface JenkinsService {
  getPipelineStatus(jobName: string): Promise<PipelineStatus>;
  getBuildHistory(jobName: string, limit?: number): Promise<BuildInfo[]>;
}

export interface NexusArtifact {
  name: string;
  version: string;
  format: string;
}

export interface DockerImage {
  image: string;
  tag: string;
  pushedAt: string;
}

export interface NexusService {
  getArtifacts(repoName: string): Promise<NexusArtifact[]>;
  getDockerImages(repoName: string): Promise<DockerImage[]>;
}

export interface RepoStats {
  stars: number;
  forks: number;
  openIssues: number;
}

export interface CommitInfo {
  sha: string;
  message: string;
  date: string;
}

export interface ReleaseInfo {
  tag: string;
  publishedAt: string;
}

/** Repo METADATA via the GitHub REST API — distinct from ContentLoader,
 * which reads repo FILES. Kept separate on purpose. */
export interface GitHubApiService {
  getRepoStats(repoUrl: string): Promise<RepoStats>;
  getLatestCommit(repoUrl: string): Promise<CommitInfo>;
  getLatestRelease(repoUrl: string): Promise<ReleaseInfo>;
}

export interface YouTubeVideo {
  videoId: string;
  title: string;
  publishedAt: string;
}

export interface YouTubeService {
  getPlaylistVideos(playlistId: string): Promise<YouTubeVideo[]>;
}
