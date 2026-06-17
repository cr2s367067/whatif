import type { AddStoryLineRequest, CreateStoryRequest, StoryDetailDto } from "../../../shared/src/types";
import { apiFetch } from "./http";

export const storyService = {
  create(input: CreateStoryRequest) {
    return apiFetch<StoryDetailDto>("/stories", {
      method: "POST",
      body: JSON.stringify(input)
    });
  },
  get(slug: string) {
    return apiFetch<StoryDetailDto>(`/stories/${encodeURIComponent(slug)}`);
  },
  continue(storyId: string, input: AddStoryLineRequest) {
    return apiFetch<StoryDetailDto>(`/stories/${storyId}/lines`, {
      method: "POST",
      body: JSON.stringify(input)
    });
  }
};
