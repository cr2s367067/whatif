import { describe, expect, test } from "bun:test";
import { createSeedStartViewModel, setSeedDraft } from "../../src/view-models/seed-start.viewmodel";

describe("seed start view model", () => {
  test("accepts, edits, and validates seed draft", () => {
    const vm = createSeedStartViewModel({ id: "seed-1", content: "The door winked at noon." });
    expect(vm.draft).toBe("The door winked at noon.");
    expect(setSeedDraft(vm, "One sentence only.").error).toBeUndefined();
    expect(setSeedDraft(vm, "One. Two.").error).toContain("one sentence");
  });
});
