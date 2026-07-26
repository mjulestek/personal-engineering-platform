"use client";
import { services } from "@/lib/services/registry";
import { useAsync } from "./useAsync";

export function useJenkinsStatus(jobName: string) {
  return useAsync(() => services.jenkins.getPipelineStatus(jobName), [jobName]);
}
export function useNexusArtifacts(repoName: string) {
  return useAsync(() => services.nexus.getArtifacts(repoName), [repoName]);
}
export function useGitHubRepoStats(repoUrl: string) {
  return useAsync(() => services.githubApi.getRepoStats(repoUrl), [repoUrl]);
}
export function useYouTubeVideos(playlistId: string) {
  return useAsync(() => services.youtube.getPlaylistVideos(playlistId), [playlistId]);
}
