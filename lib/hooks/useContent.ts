"use client";
import { services } from "@/lib/services/registry";
import { useAsync } from "./useAsync";

export function useProjects() {
  return useAsync(() => services.content.getAllProjectsMeta(), []);
}
export function useProject(id: string) {
  return useAsync(() => services.content.getProjectMeta(id), [id]);
}
export function useProjectDocs(id: string) {
  return useAsync(() => services.content.getProjectDocs(id), [id]);
}
export function useProjectDecisions(id: string) {
  return useAsync(() => services.content.getProjectDecisions(id), [id]);
}
export function useProjectDiagrams(id: string) {
  return useAsync(() => services.content.getProjectDiagrams(id), [id]);
}
export function useProjectScreenshots(id: string) {
  return useAsync(() => services.content.getProjectScreenshots(id), [id]);
}
