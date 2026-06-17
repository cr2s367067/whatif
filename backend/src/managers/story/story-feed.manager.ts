import type { StoryPreviewDto } from "../../../../shared/src/types";
import type { Repository } from "../../repositories/repository.types";
import type { AppState } from "./story.types";
import { toStoryPreviewDto } from "./story.mapper";

export class StoryFeedManager {
  constructor(private readonly repository: Repository<AppState>) {}

  async listStories(options: { tag?: string | null; status?: string | null } = {}): Promise<StoryPreviewDto[]> {
    const state = await this.repository.read();
    return state.stories
      .filter((story) => story.visibility === "public" && story.status !== "hidden")
      .filter((story) => !options.status || story.status === options.status)
      .filter((story) => {
        if (!options.tag) return true;
        const tag = state.tags.find((candidate) => candidate.slug === options.tag || candidate.id === options.tag);
        return tag ? story.tagIds.includes(tag.id) : false;
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .map((story) => toStoryPreviewDto(state, story))
      .filter((story): story is StoryPreviewDto => Boolean(story));
  }
}
