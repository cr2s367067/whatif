import type { ReactionType, StoryDetailDto } from "../../../shared/src/types";

export const reactionLabels: Record<ReactionType, string> = {
  like: "Like",
  funny: "Funny",
  unexpected: "Unexpected",
  emotional: "Emotional"
};

export function reactionCount(story: StoryDetailDto, type: ReactionType): number {
  return story.reactions[type] ?? 0;
}
