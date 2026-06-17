import type { StoryDetailDto } from "../../../shared/src/types";

export interface StoryDetailViewModel {
  story?: StoryDetailDto;
  draft: string;
  error?: string;
  staleLatestLine?: string;
}

export function createStoryDetailViewModel(story?: StoryDetailDto): StoryDetailViewModel {
  return { story, draft: "" };
}

export function validateDraftSentence(draft: string): string | undefined {
  const trimmed = draft.trim();
  if (!trimmed) return "Write one sentence first.";
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length > 30) return "Keep it to 30 words or fewer.";
  const endings = trimmed.match(/[.!?](?:\s|$)/g) ?? [];
  if (endings.length > 1) return "Add exactly one sentence.";
  return undefined;
}

export function latestLineId(story: StoryDetailDto | undefined): string {
  return story?.latestLine.id ?? "";
}

export function applyStoryConflict(vm: StoryDetailViewModel, latestLineContent: string): StoryDetailViewModel {
  return {
    ...vm,
    error: "Someone added a line first. Read the new latest line before posting.",
    staleLatestLine: latestLineContent
  };
}
