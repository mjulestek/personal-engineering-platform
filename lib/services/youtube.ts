import type { YouTubeService, YouTubeVideo } from "@/lib/types/services";
import { mockDelay } from "@/lib/mockDelay";

export class MockYouTubeService implements YouTubeService {
  async getPlaylistVideos(playlistId: string): Promise<YouTubeVideo[]> {
    return mockDelay([{ videoId: "demo1", title: "EKS pipeline walkthrough", publishedAt: "2026-07-15" }]);
  }
}
