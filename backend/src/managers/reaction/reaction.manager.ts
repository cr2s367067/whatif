import type { ReactRequest, StoryReactionDto } from "../../../../shared/src/types";
import type { Repository } from "../../repositories/repository.types";
import { applyRateLimit } from "../moderation/rate-limit.rules";
import { DomainError, requireVisitor } from "../story/story.manager";
import type { AppState, StoryReaction, Visitor } from "../story/story.types";

export class ReactionManager {
  constructor(private readonly repository: Repository<AppState>) {}

  async react(visitor: Visitor, input: ReactRequest): Promise<StoryReactionDto> {
    return this.repository.update((state) => {
      const persistedVisitor = requireVisitor(state, visitor);
      const rate = applyRateLimit(persistedVisitor, "reaction");
      if (!rate.allowed) throw new DomainError("rate_limited", "Please wait before reacting again.", 429);
      const visible = targetVisible(state, input.targetType, input.targetId);
      if (!visible) throw new DomainError("invalid_target", "You can only react to visible public content.");
      const existing = state.reactions.find(
        (reaction) =>
          reaction.visitorId === visitor.id &&
          reaction.targetType === input.targetType &&
          reaction.targetId === input.targetId &&
          reaction.reactionType === input.reactionType
      );
      if (existing) return toDto(existing);
      const reaction: StoryReaction = {
        id: crypto.randomUUID(),
        visitorId: visitor.id,
        targetType: input.targetType,
        targetId: input.targetId,
        reactionType: input.reactionType,
        createdAt: new Date().toISOString()
      };
      state.reactions.push(reaction);
      return toDto(reaction);
    });
  }
}

function targetVisible(state: AppState, targetType: string, targetId: string): boolean {
  if (targetType === "story") {
    const story = state.stories.find((candidate) => candidate.id === targetId);
    return Boolean(story && story.visibility === "public" && story.status !== "hidden");
  }
  const line = state.storyLines.find((candidate) => candidate.id === targetId);
  if (!line || line.moderationStatus !== "visible") return false;
  const story = state.stories.find((candidate) => candidate.id === line.storyId);
  return Boolean(story && story.visibility === "public" && story.status !== "hidden");
}

function toDto(reaction: StoryReaction): StoryReactionDto {
  return {
    id: reaction.id,
    targetType: reaction.targetType,
    targetId: reaction.targetId,
    reactionType: reaction.reactionType,
    createdAt: reaction.createdAt
  };
}
