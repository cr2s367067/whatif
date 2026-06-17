import type { StoryPreviewDto } from "../../../shared/src/types";
import { apiFetch } from "./http";

export const feedService = {
  async list(tag?: string) {
    const query = tag ? `?tag=${encodeURIComponent(tag)}` : "";
    return apiFetch<{ stories: StoryPreviewDto[] }>(`/stories${query}`);
  }
};
