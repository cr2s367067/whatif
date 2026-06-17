import { describe, expect, test } from "bun:test";
import type { SeedSentenceDto } from "../../../shared/src/types";
import { createTestApp, requestJson } from "../helpers/test-app";

describe("seed API contract", () => {
  test("returns one seed from exactly 50 predefined active seeds", async () => {
    const { app, fetch } = createTestApp();
    expect(await app.seedManager.assertExactlyFiftyActive()).toHaveLength(50);
    const result = await requestJson<SeedSentenceDto>(fetch, "/seeds/random");
    expect(result.response.status).toBe(200);
    expect(result.body.id).toMatch(/^seed-/);
    expect(result.body.content.split(/\s+/).length).toBeLessThanOrEqual(30);
  });
});
