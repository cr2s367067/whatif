import type { SeedSentenceDto } from "../../../shared/src/types";
import { apiFetch } from "./http";

export const seedService = {
  random() {
    return apiFetch<SeedSentenceDto>("/seeds/random");
  }
};
