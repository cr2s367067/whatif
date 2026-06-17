import { describe, expect, test } from "bun:test";
import type { StoryDetailDto } from "../../../shared/src/types";
import { createTestApp, requestJson } from "../helpers/test-app";

describe("story loop API contract", () => {
  test("creates, reads, and continues a story without login", async () => {
    const { fetch } = createTestApp();
    const created = await requestJson<StoryDetailDto>(fetch, "/stories", {
      method: "POST",
      body: JSON.stringify({ content: "The vending machine asked for a secret." })
    });
    expect(created.response.status).toBe(201);
    expect(created.body.latestLine.content).toContain("vending machine");

    const read = await requestJson<StoryDetailDto>(fetch, `/stories/${created.body.slug}`);
    expect(read.response.status).toBe(200);
    expect(read.body.lines).toHaveLength(1);

    const continued = await requestJson<StoryDetailDto>(fetch, `/stories/${created.body.id}/lines`, {
      method: "POST",
      body: JSON.stringify({ content: "Mara paid with a rumor she found in her pocket.", baseLatestLineId: created.body.latestLine.id })
    });
    expect(continued.response.status).toBe(201);
    expect(continued.body.lines).toHaveLength(2);
  });

  test("rejects invalid and stale continuations", async () => {
    const { fetch } = createTestApp();
    const created = await requestJson<StoryDetailDto>(fetch, "/stories", {
      method: "POST",
      body: JSON.stringify({ content: "A quiet comet parked above the gym." })
    });
    const invalid = await requestJson(fetch, `/stories/${created.body.id}/lines`, {
      method: "POST",
      body: JSON.stringify({ content: "Too much. Another sentence.", baseLatestLineId: created.body.latestLine.id })
    });
    expect(invalid.response.status).toBe(400);

    await requestJson<StoryDetailDto>(fetch, `/stories/${created.body.id}/lines`, {
      method: "POST",
      body: JSON.stringify({ content: "Everyone pretended the ceiling was normal.", baseLatestLineId: created.body.latestLine.id })
    });
    const stale = await requestJson(fetch, `/stories/${created.body.id}/lines`, {
      method: "POST",
      body: JSON.stringify({ content: "Then the bleachers started whispering.", baseLatestLineId: created.body.latestLine.id })
    });
    expect(stale.response.status).toBe(409);
  });
});
