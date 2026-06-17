export type TargetType = "story" | "story_line";
export type StoryStatus = "active" | "hidden" | "closed";
export type Visibility = "public" | "hidden";
export type SourceType = "manual" | "predefined_seed";
export type ModerationStatus = "visible" | "pending_review" | "hidden" | "rejected";
export type ReactionType = "like" | "funny" | "unexpected" | "emotional";
export type ReportStatus = "open" | "in_review" | "resolved";
export type RiskLevel = "low" | "medium" | "high";
export type ModerationActionType = "hide" | "unhide" | "resolve" | "reject";
export type ActorType = "system" | "moderator";

export interface ApiError {
  code: string;
  message: string;
}

export interface StoryLineDto {
  id: string;
  storyId: string;
  content: string;
  orderIndex: number;
  sourceType: SourceType;
  moderationStatus: ModerationStatus;
  createdAt: string;
}

export interface StoryPreviewDto {
  id: string;
  slug: string;
  title: string;
  latestLine: StoryLineDto;
  lineCount: number;
  tagNames: string[];
  shareUrl: string;
}

export interface StoryDetailDto {
  id: string;
  slug: string;
  title: string;
  lines: StoryLineDto[];
  latestLine: StoryLineDto;
  shareUrl: string;
  reactions: Record<ReactionType, number>;
  tagNames: string[];
}

export interface SeedSentenceDto {
  id: string;
  content: string;
  genre?: string;
  tone?: string;
}

export interface StoryReactionDto {
  id: string;
  targetType: TargetType;
  targetId: string;
  reactionType: ReactionType;
  createdAt: string;
}

export interface ReportDto {
  id: string;
  targetType: TargetType;
  targetId: string;
  reason: string;
  status: ReportStatus;
  riskLevel: RiskLevel;
  createdAt: string;
  resolvedAt?: string;
}

export interface ModerationActionDto {
  id: string;
  reportId?: string;
  targetType: TargetType;
  targetId: string;
  actionType: ModerationActionType;
  reason: string;
  actorType: ActorType;
  createdAt: string;
}

export interface CreateStoryRequest {
  content: string;
  seedSentenceId?: string | null;
  tagIds?: string[];
}

export interface AddStoryLineRequest {
  content: string;
  baseLatestLineId: string;
}

export interface ReactRequest {
  targetType: TargetType;
  targetId: string;
  reactionType: ReactionType;
}

export interface ReportRequest {
  targetType: TargetType;
  targetId: string;
  reason: string;
}

export interface ModerationActionRequest {
  reportId?: string | null;
  targetType: TargetType;
  targetId: string;
  actionType: ModerationActionType;
  reason: string;
}
