import { join } from "node:path";
import { JsonRepository } from "../repositories/json.repository";
import type { Repository } from "../repositories/repository.types";
import { ModerationManager } from "../managers/moderation/moderation.manager";
import { ReactionManager } from "../managers/reaction/reaction.manager";
import { ReportManager } from "../managers/report/report.manager";
import { SeedManager } from "../managers/seed/seed.manager";
import { StoryFeedManager } from "../managers/story/story-feed.manager";
import { StoryTagManager } from "../managers/story/story-tag.manager";
import { StoryManager } from "../managers/story/story.manager";
import { emptyAppState, type AppState } from "../managers/story/story.types";
import { VisitorManager } from "../managers/visitor/visitor.manager";

export interface AppContext {
  repository: Repository<AppState>;
  visitorManager: VisitorManager;
  seedManager: SeedManager;
  storyManager: StoryManager;
  storyFeedManager: StoryFeedManager;
  storyTagManager: StoryTagManager;
  reactionManager: ReactionManager;
  reportManager: ReportManager;
  moderationManager: ModerationManager;
}

export function createAppContext(repository?: Repository<AppState>): AppContext {
  const dataPath = Bun.env.WHATIF_DATA_PATH ?? join(process.cwd(), "data/runtime/state.json");
  const resolvedRepository = repository ?? new JsonRepository<AppState>(dataPath, emptyAppState);
  const visitorManager = new VisitorManager(resolvedRepository);
  const seedManager = new SeedManager(resolvedRepository);
  const storyTagManager = new StoryTagManager(resolvedRepository);
  const storyManager = new StoryManager(resolvedRepository, seedManager);
  const storyFeedManager = new StoryFeedManager(resolvedRepository);
  const moderationManager = new ModerationManager(resolvedRepository);
  const reactionManager = new ReactionManager(resolvedRepository);
  const reportManager = new ReportManager(resolvedRepository, moderationManager);

  return {
    repository: resolvedRepository,
    visitorManager,
    seedManager,
    storyManager,
    storyFeedManager,
    storyTagManager,
    reactionManager,
    reportManager,
    moderationManager
  };
}
