import type { ReportDto, ReportRequest } from "../../../../shared/src/types";
import type { Repository } from "../../repositories/repository.types";
import { evaluateContentSafety } from "../moderation/moderation.rules";
import { applyRateLimit } from "../moderation/rate-limit.rules";
import type { ModerationManager } from "../moderation/moderation.manager";
import { reportToDto } from "../moderation/moderation.manager";
import { DomainError, requireVisitor } from "../story/story.manager";
import type { AppState, Report, Visitor } from "../story/story.types";

export class ReportManager {
  constructor(
    private readonly repository: Repository<AppState>,
    private readonly moderationManager: ModerationManager
  ) {}

  async report(visitor: Visitor, input: ReportRequest): Promise<ReportDto> {
    const report = await this.repository.update((state) => {
      const persistedVisitor = requireVisitor(state, visitor);
      const rate = applyRateLimit(persistedVisitor, "report");
      if (!rate.allowed) throw new DomainError("rate_limited", "Please wait before reporting again.", 429);
      if (!targetExists(state, input.targetType, input.targetId)) {
        throw new DomainError("invalid_target", "Report target was not found.");
      }
      if (!input.reason.trim()) {
        throw new DomainError("missing_reason", "Choose or write a report reason.");
      }
      const safety = evaluateContentSafety(input.reason);
      const reportRecord: Report = {
        id: crypto.randomUUID(),
        reporterVisitorId: visitor.id,
        targetType: input.targetType,
        targetId: input.targetId,
        reason: input.reason.trim(),
        status: "open",
        riskLevel: safety.riskLevel,
        createdAt: new Date().toISOString()
      };
      state.reports.push(reportRecord);
      return reportRecord;
    });

    if (report.riskLevel === "high") {
      await this.moderationManager.autoHideHighRisk(report.targetType, report.targetId, "High-risk report reason");
    }
    return reportToDto(report);
  }
}

function targetExists(state: AppState, targetType: string, targetId: string) {
  if (targetType === "story") {
    return state.stories.some((story) => story.id === targetId);
  }
  return state.storyLines.some((line) => line.id === targetId);
}
