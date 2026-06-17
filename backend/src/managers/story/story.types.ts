import type {
  ActorType,
  ModerationActionType,
  ModerationStatus,
  ReactionType,
  ReportStatus,
  RiskLevel,
  SourceType,
  StoryStatus,
  TargetType,
  Visibility
} from "../../../../shared/src/types";

export interface RateLimitBucket {
  count: number;
  resetAt: string;
}

export interface Visitor {
  id: string;
  sessionId: string;
  createdAt: string;
  lastSeenAt: string;
  rateLimitState: Record<string, RateLimitBucket>;
}

export interface Story {
  id: string;
  slug: string;
  title: string;
  status: StoryStatus;
  visibility: Visibility;
  tagIds: string[];
  createdByVisitorId: string;
  createdAt: string;
  updatedAt: string;
  latestLineId: string;
}

export interface StoryLine {
  id: string;
  storyId: string;
  visitorId: string;
  content: string;
  orderIndex: number;
  sourceType: SourceType;
  baseLatestLineId?: string;
  moderationStatus: ModerationStatus;
  createdAt: string;
}

export interface SeedSentence {
  id: string;
  content: string;
  genre?: string;
  tone?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StoryReaction {
  id: string;
  visitorId: string;
  targetType: TargetType;
  targetId: string;
  reactionType: ReactionType;
  createdAt: string;
}

export interface Report {
  id: string;
  reporterVisitorId: string;
  targetType: TargetType;
  targetId: string;
  reason: string;
  status: ReportStatus;
  riskLevel: RiskLevel;
  createdAt: string;
  resolvedAt?: string;
}

export interface ModerationAction {
  id: string;
  reportId?: string;
  targetType: TargetType;
  targetId: string;
  actionType: ModerationActionType;
  reason: string;
  actorType: ActorType;
  createdAt: string;
}

export interface StoryTag {
  id: string;
  name: string;
  slug: string;
}

export interface AppState {
  visitors: Visitor[];
  stories: Story[];
  storyLines: StoryLine[];
  seeds: SeedSentence[];
  reactions: StoryReaction[];
  reports: Report[];
  moderationActions: ModerationAction[];
  tags: StoryTag[];
}

export function emptyAppState(): AppState {
  return {
    visitors: [],
    stories: [],
    storyLines: [],
    seeds: [],
    reactions: [],
    reports: [],
    moderationActions: [],
    tags: [
      { id: "tag-mystery", name: "Mystery", slug: "mystery" },
      { id: "tag-chaos", name: "Chaos", slug: "chaos" },
      { id: "tag-soft", name: "Soft", slug: "soft" }
    ]
  };
}
