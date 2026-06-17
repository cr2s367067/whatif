import type { AppContext } from "../../factories/app.factory";
import { error, json } from "../http";
import type { RouteDefinition } from "./index";

export function seedRoutes(app: AppContext): RouteDefinition[] {
  return [
    {
      method: "GET",
      pattern: /^\/seeds\/random$/,
      keys: [],
      handler: async () => {
        try {
          const seed = await app.seedManager.getRandomSeed();
          return json({ id: seed.id, content: seed.content, genre: seed.genre, tone: seed.tone });
        } catch (err) {
          return error("seed_set_unavailable", err instanceof Error ? err.message : "Seed set unavailable.", 409);
        }
      }
    }
  ];
}
