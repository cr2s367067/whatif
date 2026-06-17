import { describe, expect, test } from "bun:test";
import { applyStoryConflict, validateDraftSentence } from "../../src/view-models/story-detail.viewmodel";

describe("story detail view model", () => {
  test("validates continuation drafts", () => {
    expect(validateDraftSentence("The hallway answered with music.")).toBeUndefined();
    expect(validateDraftSentence("One. Two.")).toContain("one sentence");
    expect(validateDraftSentence(Array.from({ length: 31 }, () => "word").join(" "))).toContain("30 words");
  });

  test("tracks stale latest-line conflict", () => {
    const next = applyStoryConflict({ draft: "A new line." }, "Someone posted first.");
    expect(next.staleLatestLine).toBe("Someone posted first.");
  });
});
