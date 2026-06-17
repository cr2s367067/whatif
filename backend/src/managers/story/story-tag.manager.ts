import type { Repository } from "../../repositories/repository.types";
import type { AppState, StoryTag } from "./story.types";

export class StoryTagManager {
  constructor(private readonly repository: Repository<AppState>) {}

  async listTags(): Promise<StoryTag[]> {
    const state = await this.repository.read();
    return state.tags;
  }
}
