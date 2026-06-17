import type {
  ReactionType,
  StoryDetailDto,
  StoryLineDto,
  StoryPreviewDto
} from "../../../../shared/src/types";
import type { AppState, Story, StoryLine } from "./story.types";

export const publicBaseUrl = () => Bun.env.PUBLIC_BASE_URL ?? "http://localhost:9000";

export function toStoryLineDto(line: StoryLine): StoryLineDto {
  return {
    id: line.id,
    storyId: line.storyId,
    content: line.content,
    orderIndex: line.orderIndex,
    sourceType: line.sourceType,
    moderationStatus: line.moderationStatus,
    createdAt: line.createdAt
  };
}

export function visibleLinesForStory(state: AppState, storyId: string): StoryLine[] {
  return state.storyLines
    .filter((line) => line.storyId === storyId && line.moderationStatus === "visible")
    .sort((a, b) => a.orderIndex - b.orderIndex);
}

export function reactionCounts(state: AppState, story: Story): Record<ReactionType, number> {
  const counts: Record<ReactionType, number> = { like: 0, funny: 0, unexpected: 0, emotional: 0 };
  const lineIds = new Set(state.storyLines.filter((line) => line.storyId === story.id).map((line) => line.id));
  for (const reaction of state.reactions) {
    if (reaction.targetId === story.id || lineIds.has(reaction.targetId)) {
      counts[reaction.reactionType] += 1;
    }
  }
  return counts;
}

export function tagNames(state: AppState, story: Story): string[] {
  return story.tagIds
    .map((tagId) => state.tags.find((tag) => tag.id === tagId)?.name)
    .filter((name): name is string => Boolean(name));
}

export function toStoryDetailDto(state: AppState, story: Story): StoryDetailDto | undefined {
  if (story.status === "hidden" || story.visibility === "hidden") return undefined;
  const lines = visibleLinesForStory(state, story.id);
  const latestLine = lines.at(-1);
  if (!latestLine) return undefined;
  return {
    id: story.id,
    slug: story.slug,
    title: story.title,
    lines: lines.map(toStoryLineDto),
    latestLine: toStoryLineDto(latestLine),
    shareUrl: `${publicBaseUrl()}/stories/${story.slug}`,
    reactions: reactionCounts(state, story),
    tagNames: tagNames(state, story)
  };
}

export function toStoryPreviewDto(state: AppState, story: Story): StoryPreviewDto | undefined {
  const detail = toStoryDetailDto(state, story);
  if (!detail) return undefined;
  return {
    id: detail.id,
    slug: detail.slug,
    title: detail.title,
    latestLine: detail.latestLine,
    lineCount: detail.lines.length,
    tagNames: detail.tagNames,
    shareUrl: detail.shareUrl
  };
}
