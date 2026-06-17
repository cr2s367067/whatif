import { describe, expect, test } from "bun:test";
import type { ReportDto, StoryDetailDto, StoryReactionDto } from "../../../shared/src/types";
import { createTestApp, requestJson } from "../helpers/test-app";

describe("safety API contract", () => {
  test("records reactions, reports, moderation actions, and hides content", async () => {
    const { fetch } = createTestApp();
    const created = await requestJson<StoryDetailDto>(fetch, "/stories", {
      method: "POST",
      body: JSON.stringify({ content: "The moon mailed everyone a tiny invitation." })
    });
    const reaction = await requestJson<StoryReactionDto>(fetch, "/reactions", {
      method: "POST",
      body: JSON.stringify({ targetType: "story", targetId: created.body.id, reactionType: "funny" })
    });
    expect(reaction.response.status).toBe(201);

    const report = await requestJson<ReportDto>(fetch, "/reports", {
      method: "POST",
      body: JSON.stringify({ targetType: "story", targetId: created.body.id, reason: "Unsafe for the room" })
    });
    expect(report.response.status).toBe(201);

    const queue = await requestJson<{ reports: ReportDto[] }>(fetch, "/moderation/reports");
    expect(queue.body.reports).toHaveLength(1);

    const action = await requestJson(fetch, "/moderation/actions", {
      method: "POST",
      body: JSON.stringify({ reportId: report.body.id, targetType: "story", targetId: created.body.id, actionType: "hide", reason: "Hide for review" })
    });
    expect(action.response.status).toBe(201);

    const hidden = await requestJson(fetch, `/stories/${created.body.slug}`);
    expect(hidden.response.status).toBe(404);
  });
});
