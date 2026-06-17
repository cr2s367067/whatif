import { describe, expect, test } from "bun:test";
import { createStoryFeedViewModel, filterStoriesByTag, markShareCopied } from "../../src/view-models/story-feed.viewmodel";

describe("story feed view model", () => {
  test("filters by tag and tracks copied share links", () => {
    const stories = [
      { id: "1", slug: "a", title: "A", latestLine: {} as never, lineCount: 1, tagNames: ["Mystery"], shareUrl: "u1" },
      { id: "2", slug: "b", title: "B", latestLine: {} as never, lineCount: 1, tagNames: ["Chaos"], shareUrl: "u2" }
    ];
    expect(filterStoriesByTag(stories, "Mystery")).toHaveLength(1);
    expect(markShareCopied(createStoryFeedViewModel(stories), "u2").copiedShareUrl).toBe("u2");
  });
});
