import type { ModerationActionDto, ModerationActionRequest, ReportDto } from "../../../shared/src/types";
import { apiFetch } from "./http";

export const moderationService = {
  listReports() {
    return apiFetch<{ reports: ReportDto[] }>("/moderation/reports");
  },
  recordAction(input: ModerationActionRequest) {
    return apiFetch<ModerationActionDto>("/moderation/actions", {
      method: "POST",
      body: JSON.stringify(input)
    });
  }
};
