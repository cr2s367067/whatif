import { describe, expect, test } from "bun:test";
import { highRiskReports, openReports } from "../../src/view-models/moderation.viewmodel";
import { validateReportReason } from "../../src/view-models/report.viewmodel";

describe("safety view models", () => {
  test("validates reports and groups moderation states", () => {
    const reports = [
      { id: "1", targetType: "story", targetId: "s1", reason: "spam", status: "open", riskLevel: "low", createdAt: "now" },
      { id: "2", targetType: "story", targetId: "s2", reason: "unsafe", status: "resolved", riskLevel: "high", createdAt: "now" }
    ] as const;
    expect(validateReportReason("")).toContain("reason");
    expect(openReports([...reports])).toHaveLength(1);
    expect(highRiskReports([...reports])).toHaveLength(1);
  });
});
