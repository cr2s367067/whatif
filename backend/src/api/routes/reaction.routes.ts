import type { ReactRequest } from "../../../../shared/src/types";
import type { AppContext } from "../../factories/app.factory";
import { DomainError } from "../../managers/story/story.manager";
import { error, json, readJson } from "../http";
import type { RouteDefinition } from "./index";

export function reactionRoutes(app: AppContext): RouteDefinition[] {
  return [
    {
      method: "POST",
      pattern: /^\/reactions$/,
      keys: [],
      handler: async (request) => {
        try {
          const visitor = await app.visitorManager.getOrCreateVisitor(request.headers.get("x-visitor-id"));
          const body = await readJson<ReactRequest>(request);
          return json(await app.reactionManager.react(visitor, body), 201, { "X-Visitor-Id": visitor.id });
        } catch (err) {
          if (err instanceof DomainError) return error(err.code, err.message, err.status);
          return error("server_error", err instanceof Error ? err.message : "Unexpected server error.", 500);
        }
      }
    }
  ];
}
