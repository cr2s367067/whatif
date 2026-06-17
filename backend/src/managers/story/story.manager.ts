import type { AddStoryLineRequest, CreateStoryRequest, StoryDetailDto } from "../../../../shared/src/types";
import type { Repository } from "../../repositories/repository.types";
import { validateStoryLine } from "../../validation/story-line.validation";
import { evaluateContentSafety } from "../moderation/moderation.rules";
import { applyRateLimit } from "../moderation/rate-limit.rules";
import type { SeedManager } from "../seed/seed.manager";
import type { AppState, Story, StoryLine, Visitor } from "./story.types";
import { toStoryDetailDto } from "./story.mapper";

export class DomainError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status = 400,
    public readonly detail?: unknown
  ) {
    super(message);
  }
}

function slugify(content: string, suffix: string) {
  const slug = content
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 6)
    .join("-");
  return `${slug || "story"}-${suffix.slice(0, 6)}`;
}

function titleFrom(content: string) {
  const words = content.trim().split(/\s+/).slice(0, 7).join(" ");
  return words.length > 46 ? `${words.slice(0, 43)}...` : words;
}

export class StoryManager {
  constructor(
    private readonly repository: Repository<AppState>,
    private readonly seedManager: SeedManager
  ) {}

  async createStory(visitor: Visitor, input: CreateStoryRequest): Promise<StoryDetailDto> {
    const validation = validateStoryLine(input.content);
    if (!validation.valid) {
      throw new DomainError(validation.code ?? "invalid_line", validation.reason ?? "Invalid story line.");
    }

    const safety = evaluateContentSafety(input.content);
    if (!safety.publishable) {
      throw new DomainError("unsafe_line", "This line needs review before it can become public.");
    }

    if (input.seedSentenceId) {
      const seed = await this.seedManager.findSeed(input.seedSentenceId);
      if (!seed) throw new DomainError("unavailable_seed", "That seed is not available.");
    }

    return this.repository.update((state) => {
      const persistedVisitor = requireVisitor(state, visitor);
      const rate = applyRateLimit(persistedVisitor, "contribution");
      if (!rate.allowed) throw new DomainError("rate_limited", "Please wait before adding another line.", 429);

      const now = new Date().toISOString();
      const storyId = crypto.randomUUID();
      const lineId = crypto.randomUUID();
      const story: Story = {
        id: storyId,
        slug: slugify(input.content, storyId),
        title: titleFrom(input.content),
        status: "active",
        visibility: "public",
        tagIds: input.tagIds?.length ? input.tagIds : ["tag-mystery"],
        createdByVisitorId: visitor.id,
        createdAt: now,
        updatedAt: now,
        latestLineId: lineId
      };
      const line: StoryLine = {
        id: lineId,
        storyId,
        visitorId: visitor.id,
        content: input.content.trim(),
        orderIndex: 0,
        sourceType: input.seedSentenceId ? "predefined_seed" : "manual",
        moderationStatus: "visible",
        createdAt: now
      };
      state.stories.push(story);
      state.storyLines.push(line);
      const detail = toStoryDetailDto(state, story);
      if (!detail) throw new DomainError("story_hidden", "Story is not visible after creation.");
      return detail;
    });
  }

  async getBySlug(slug: string): Promise<StoryDetailDto> {
    const state = await this.repository.read();
    const story = state.stories.find((candidate) => candidate.slug === slug);
    if (!story) throw new DomainError("not_found", "Story not found.", 404);
    const detail = toStoryDetailDto(state, story);
    if (!detail) throw new DomainError("not_found", "Story not found or hidden.", 404);
    return detail;
  }

  async continueStory(visitor: Visitor, storyId: string, input: AddStoryLineRequest): Promise<StoryDetailDto> {
    const validation = validateStoryLine(input.content);
    if (!validation.valid) {
      throw new DomainError(validation.code ?? "invalid_line", validation.reason ?? "Invalid story line.");
    }

    const safety = evaluateContentSafety(input.content);
    if (!safety.publishable) {
      throw new DomainError("unsafe_line", "This line needs review before it can become public.");
    }

    return this.repository.update((state) => {
      const persistedVisitor = requireVisitor(state, visitor);
      const rate = applyRateLimit(persistedVisitor, "contribution");
      if (!rate.allowed) throw new DomainError("rate_limited", "Please wait before adding another line.", 429);

      const story = state.stories.find((candidate) => candidate.id === storyId);
      if (!story || story.status !== "active" || story.visibility !== "public") {
        throw new DomainError("not_found", "Story not found or hidden.", 404);
      }
      if (story.latestLineId !== input.baseLatestLineId) {
        const latestLine = state.storyLines.find((line) => line.id === story.latestLineId);
        throw new DomainError("latest_line_changed", "Someone added a line first. Review the latest line before publishing.", 409, latestLine);
      }
      const now = new Date().toISOString();
      const orderIndex = state.storyLines.filter((line) => line.storyId === storyId).length;
      const line: StoryLine = {
        id: crypto.randomUUID(),
        storyId,
        visitorId: visitor.id,
        content: input.content.trim(),
        orderIndex,
        sourceType: "manual",
        baseLatestLineId: input.baseLatestLineId,
        moderationStatus: "visible",
        createdAt: now
      };
      state.storyLines.push(line);
      story.latestLineId = line.id;
      story.updatedAt = now;
      const detail = toStoryDetailDto(state, story);
      if (!detail) throw new DomainError("story_hidden", "Story is not visible after update.");
      return detail;
    });
  }

  async targetIsVisible(targetType: "story" | "story_line", targetId: string): Promise<boolean> {
    const state = await this.repository.read();
    if (targetType === "story") {
      const story = state.stories.find((candidate) => candidate.id === targetId);
      return Boolean(story && story.status !== "hidden" && story.visibility === "public");
    }
    const line = state.storyLines.find((candidate) => candidate.id === targetId);
    if (!line || line.moderationStatus !== "visible") return false;
    const story = state.stories.find((candidate) => candidate.id === line.storyId);
    return Boolean(story && story.status !== "hidden" && story.visibility === "public");
  }
}

export function requireVisitor(state: AppState, visitor: Visitor): Visitor {
  const persisted = state.visitors.find((candidate) => candidate.id === visitor.id);
  if (!persisted) throw new DomainError("visitor_missing", "Anonymous visitor state was not found.", 500);
  return persisted;
}
