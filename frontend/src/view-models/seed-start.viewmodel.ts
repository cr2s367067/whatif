import type { SeedSentenceDto } from "../../../shared/src/types";
import { validateDraftSentence } from "./story-detail.viewmodel";

export interface SeedStartViewModel {
  seed?: SeedSentenceDto;
  draft: string;
  error?: string;
}

export function createSeedStartViewModel(seed?: SeedSentenceDto): SeedStartViewModel {
  return { seed, draft: seed?.content ?? "" };
}

export function setSeedDraft(vm: SeedStartViewModel, draft: string): SeedStartViewModel {
  return { ...vm, draft, error: validateDraftSentence(draft) };
}
