import seeds from "../../../../data/seeds/predefined-seeds.json";
import type { Repository } from "../../repositories/repository.types";
import { validateStoryLine } from "../../validation/story-line.validation";
import type { AppState, SeedSentence } from "../story/story.types";

function normalizeSeed(seed: (typeof seeds)[number], now: string): SeedSentence {
  return {
    id: seed.id,
    content: seed.content,
    genre: seed.genre,
    tone: seed.tone,
    active: seed.active,
    createdAt: now,
    updatedAt: now
  };
}

export class SeedManager {
  constructor(private readonly repository: Repository<AppState>) {}

  async ensureSeedsLoaded(): Promise<SeedSentence[]> {
    return this.repository.update((state) => {
      if (state.seeds.length === 0) {
        const now = new Date().toISOString();
        state.seeds.push(...seeds.map((seed) => normalizeSeed(seed, now)));
      }
      return state.seeds;
    });
  }

  async getActiveSeeds(): Promise<SeedSentence[]> {
    const state = await this.repository.read();
    return state.seeds.filter((seed) => seed.active);
  }

  async assertExactlyFiftyActive(): Promise<SeedSentence[]> {
    const allSeeds = await this.ensureSeedsLoaded();
    const active = allSeeds.filter((seed) => seed.active);
    if (active.length !== 50) {
      throw new Error(`Starter help requires exactly 50 active seeds; found ${active.length}.`);
    }
    for (const seed of active) {
      const validation = validateStoryLine(seed.content);
      if (!validation.valid) {
        throw new Error(`Seed ${seed.id} is invalid: ${validation.reason}`);
      }
    }
    return active;
  }

  async getRandomSeed(random = Math.random): Promise<SeedSentence> {
    const active = await this.assertExactlyFiftyActive();
    return active[Math.floor(random() * active.length)] ?? active[0];
  }

  async findSeed(seedSentenceId?: string | null): Promise<SeedSentence | undefined> {
    if (!seedSentenceId) return undefined;
    const active = await this.assertExactlyFiftyActive();
    return active.find((seed) => seed.id === seedSentenceId);
  }
}
