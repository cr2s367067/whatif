import type { ModerationActionRequest } from "../../../../shared/src/types";
import type { AppContext } from "../../factories/app.factory";
import { DomainError } from "../../managers/story/story.manager";
import { error, json, readJson } from "../http";
import type { RouteDefinition } from "./index";

export function moderationRoutes(app: AppContext): RouteDefinition[] {
  return [
    {
      method: "GET",
      pattern: /^\/moderation\/reports$/,
      keys: [],
      handler: async () => json({ reports: await app.moderationManager.listReports() })
    },
    {
      method: "POST",
      pattern: /^\/moderation\/actions$/,
      keys: [],
      handler: async (request) => {
        try {
          const body = await readJson<ModerationActionRequest>(request);
          return json(await app.moderationManager.recordAction(body), 201);
        } catch (err) {
          if (err instanceof DomainError) return error(err.code, err.message, err.status);
          return error("server_error", err instanceof Error ? err.message : "Unexpected server error.", 500);
        }
      }
    }
  ];
}
