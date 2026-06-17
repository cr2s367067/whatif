import { describe, expect, test } from "bun:test";
import { createTestApp } from "../helpers/test-app";

describe("safety managers", () => {
  test("auto-hides high-risk reports and blocks hidden reactions", async () => {
    const { app } = createTestApp();
    const visitor = await app.visitorManager.getOrCreateVisitor("safety-visitor");
    const story = await app.storyManager.createStory(visitor, { content: "The library floor opened like a mouth." });
    const report = await app.reportManager.report(visitor, { targetType: "story", targetId: story.id, reason: "terror threat" });
    expect(report.riskLevel).toBe("high");
    await expect(app.storyManager.getBySlug(story.slug)).rejects.toThrow("Story not found or hidden.");
    await expect(app.reactionManager.react(visitor, { targetType: "story", targetId: story.id, reactionType: "like" })).rejects.toThrow(
      "visible public content"
    );
  });
});
