import type { ReactRequest, StoryReactionDto } from "../../../shared/src/types";
import { apiFetch } from "./http";

export const reactionService = {
  react(input: ReactRequest) {
    return apiFetch<StoryReactionDto>("/reactions", {
      method: "POST",
      body: JSON.stringify(input)
    });
  }
};
