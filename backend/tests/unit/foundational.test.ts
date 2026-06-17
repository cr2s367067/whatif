import { describe, expect, test } from "bun:test";
import { evaluateContentSafety } from "../../src/managers/moderation/moderation.rules";
import { applyRateLimit } from "../../src/managers/moderation/rate-limit.rules";
import { validateStoryLine } from "../../src/validation/story-line.validation";
import { createTestApp } from "../helpers/test-app";

describe("foundational rules", () => {
  test("validates one sentence and 30 words", () => {
    expect(validateStoryLine("The door opened before anyone knocked.").valid).toBe(true);
    expect(validateStoryLine("One sentence. Another sentence.").code).toBe("multiple_sentences");
    expect(validateStoryLine(Array.from({ length: 31 }, (_, index) => `word${index}`).join(" ")).code).toBe("too_many_words");
    expect(validateStoryLine("   ").code).toBe("empty_line");
  });

  test("does not block common abbreviation punctuation", () => {
    expect(validateStoryLine("Dr. Mira found the map under the stairs.").valid).toBe(true);
  });

  test("loads exactly 50 predefined active seeds", async () => {
    const { app } = createTestApp();
    const seeds = await app.seedManager.assertExactlyFiftyActive();
    expect(seeds).toHaveLength(50);
  });

  test("creates anonymous visitor state without login fields", async () => {
    const { app } = createTestApp();
    const visitor = await app.visitorManager.getOrCreateVisitor("anon-1");
    expect(visitor.id).toBe("anon-1");
    expect("email" in visitor).toBe(false);
    expect("username" in visitor).toBe(false);
  });

  test("flags spam and high-risk content before publication", () => {
    expect(evaluateContentSafety("hello hello hello hello hello hello").publishable).toBe(false);
    expect(evaluateContentSafety("The note mentioned a terror plan.").riskLevel).toBe("high");
  });

  test("applies contribution rate limits", async () => {
    const { app } = createTestApp();
    const visitor = await app.visitorManager.getOrCreateVisitor("rate-1");
    for (let index = 0; index < 8; index += 1) {
      expect(applyRateLimit(visitor, "contribution").allowed).toBe(true);
    }
    expect(applyRateLimit(visitor, "contribution").allowed).toBe(false);
  });
});
