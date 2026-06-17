import type { ModerationActionDto, ModerationActionRequest, ReportDto } from "../../../../shared/src/types";
import type { Repository } from "../../repositories/repository.types";
import { DomainError } from "../story/story.manager";
import type { AppState, ModerationAction, Report } from "../story/story.types";

export class ModerationManager {
  constructor(private readonly repository: Repository<AppState>) {}

  async listReports(): Promise<ReportDto[]> {
    const state = await this.repository.read();
    return state.reports
      .slice()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map(reportToDto);
  }

  async recordAction(input: ModerationActionRequest, actorType: "system" | "moderator" = "moderator"): Promise<ModerationActionDto> {
    return this.repository.update((state) => {
      const now = new Date().toISOString();
      const action: ModerationAction = {
        id: crypto.randomUUID(),
        reportId: input.reportId ?? undefined,
        targetType: input.targetType,
        targetId: input.targetId,
        actionType: input.actionType,
        reason: input.reason,
        actorType,
        createdAt: now
      };
      applyVisibilityAction(state, action);
      if (input.reportId) {
        const report = state.reports.find((candidate) => candidate.id === input.reportId);
        if (report) {
          report.status = "resolved";
          report.resolvedAt = now;
        }
      }
      state.moderationActions.push(action);
      return actionToDto(action);
    });
  }

  async autoHideHighRisk(targetType: "story" | "story_line", targetId: string, reason: string): Promise<ModerationActionDto> {
    return this.recordAction({ targetType, targetId, actionType: "hide", reason }, "system");
  }
}

function applyVisibilityAction(state: AppState, action: ModerationAction) {
  if (action.targetType === "story") {
    const story = state.stories.find((candidate) => candidate.id === action.targetId);
    if (!story) throw new DomainError("invalid_target", "Moderation target was not found.");
    if (action.actionType === "hide" || action.actionType === "reject") {
      story.status = "hidden";
      story.visibility = "hidden";
    }
    if (action.actionType === "unhide") {
      story.status = "active";
      story.visibility = "public";
    }
    story.updatedAt = action.createdAt;
    return;
  }
  const line = state.storyLines.find((candidate) => candidate.id === action.targetId);
  if (!line) throw new DomainError("invalid_target", "Moderation target was not found.");
  if (action.actionType === "hide" || action.actionType === "reject") line.moderationStatus = "hidden";
  if (action.actionType === "unhide") line.moderationStatus = "visible";
}

export function reportToDto(report: Report): ReportDto {
  return {
    id: report.id,
    targetType: report.targetType,
    targetId: report.targetId,
    reason: report.reason,
    status: report.status,
    riskLevel: report.riskLevel,
    createdAt: report.createdAt,
    resolvedAt: report.resolvedAt
  };
}

function actionToDto(action: ModerationAction): ModerationActionDto {
  return {
    id: action.id,
    reportId: action.reportId,
    targetType: action.targetType,
    targetId: action.targetId,
    actionType: action.actionType,
    reason: action.reason,
    actorType: action.actorType,
    createdAt: action.createdAt
  };
}
