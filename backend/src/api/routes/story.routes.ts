import type { AddStoryLineRequest, CreateStoryRequest } from "../../../../shared/src/types";
import type { AppContext } from "../../factories/app.factory";
import { DomainError } from "../../managers/story/story.manager";
import { error, json, readJson } from "../http";
import type { RouteDefinition } from "./index";

async function visitorFor(app: AppContext, request: Request) {
  return app.visitorManager.getOrCreateVisitor(request.headers.get("x-visitor-id"), request.headers.get("x-session-id"));
}

function handleError(err: unknown) {
  if (err instanceof DomainError) {
    if (err.code === "latest_line_changed") {
      return json({ error: { code: err.code, message: err.message }, latestLine: err.detail }, err.status);
    }
    return error(err.code, err.message, err.status);
  }
  return error("server_error", err instanceof Error ? err.message : "Unexpected server error.", 500);
}

export function storyRoutes(app: AppContext): RouteDefinition[] {
  return [
    {
      method: "POST",
      pattern: /^\/stories$/,
      keys: [],
      handler: async (request) => {
        try {
          const visitor = await visitorFor(app, request);
          const body = await readJson<CreateStoryRequest>(request);
          return json(await app.storyManager.createStory(visitor, body), 201, { "X-Visitor-Id": visitor.id });
        } catch (err) {
          return handleError(err);
        }
      }
    },
    {
      method: "GET",
      pattern: /^\/stories\/([^/]+)$/,
      keys: ["slug"],
      handler: async (_request, params) => {
        try {
          return json(await app.storyManager.getBySlug(params.slug));
        } catch (err) {
          return handleError(err);
        }
      }
    },
    {
      method: "POST",
      pattern: /^\/stories\/([^/]+)\/lines$/,
      keys: ["storyId"],
      handler: async (request, params) => {
        try {
          const visitor = await visitorFor(app, request);
          const body = await readJson<AddStoryLineRequest>(request);
          return json(await app.storyManager.continueStory(visitor, params.storyId, body), 201, { "X-Visitor-Id": visitor.id });
        } catch (err) {
          return handleError(err);
        }
      }
    }
  ];
}
