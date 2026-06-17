import { describe, expect, test } from "bun:test";
import type { StoryDetailDto, StoryPreviewDto } from "../../../shared/src/types";
import { createTestApp, requestJson } from "../helpers/test-app";

describe("story feed API contract", () => {
  test("lists public stories with stable share URLs", async () => {
    const { fetch } = createTestApp();
    const created = await requestJson<StoryDetailDto>(fetch, "/stories", {
      method: "POST",
      body: JSON.stringify({ content: "The hallway clock started counting sideways." })
    });
    const feed = await requestJson<{ stories: StoryPreviewDto[] }>(fetch, "/stories");
    expect(feed.response.status).toBe(200);
    expect(feed.body.stories[0]?.shareUrl).toContain(`/stories/${created.body.slug}`);
  });
});
