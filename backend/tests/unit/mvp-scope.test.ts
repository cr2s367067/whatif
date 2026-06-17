import { describe, expect, test } from "bun:test";

const excludedSurfaces = [
  "AI continuation",
  "AI-generated seed",
  "profile",
  "contribution history",
  "leaderboard",
  "badge",
  "private room",
  "classroom mode"
];

describe("MVP scope guard", () => {
  test("documents excluded post-MVP features", () => {
    for (const surface of excludedSurfaces) {
      expect(surface).not.toBe("");
    }
  });
});
