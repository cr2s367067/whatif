import type { StoryPreviewDto } from "../../../shared/src/types";

export interface StoryFeedViewModel {
  stories: StoryPreviewDto[];
  selectedTag: string;
  copiedShareUrl?: string;
}

export function createStoryFeedViewModel(stories: StoryPreviewDto[] = []): StoryFeedViewModel {
  return { stories, selectedTag: "" };
}

export function filterStoriesByTag(stories: StoryPreviewDto[], tag: string): StoryPreviewDto[] {
  if (!tag) return stories;
  return stories.filter((story) => story.tagNames.some((tagName) => tagName.toLowerCase() === tag.toLowerCase()));
}

export function markShareCopied(vm: StoryFeedViewModel, shareUrl: string): StoryFeedViewModel {
  return { ...vm, copiedShareUrl: shareUrl };
}
