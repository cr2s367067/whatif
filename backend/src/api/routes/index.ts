import type { AppContext } from "../../factories/app.factory";
import { json, notFound } from "../http";
import { feedRoutes } from "./feed.routes";
import { moderationRoutes } from "./moderation.routes";
import { reactionRoutes } from "./reaction.routes";
import { reportRoutes } from "./report.routes";
import { seedRoutes } from "./seed.routes";
import { storyRoutes } from "./story.routes";

export type RouteHandler = (request: Request, params: Record<string, string>) => Promise<Response> | Response;

export interface RouteDefinition {
  method: string;
  pattern: RegExp;
  keys: string[];
  handler: RouteHandler;
}

function matchRoute(route: RouteDefinition, method: string, path: string) {
  if (route.method !== method) return null;
  const match = route.pattern.exec(path);
  if (!match) return null;
  return Object.fromEntries(route.keys.map((key, index) => [key, decodeURIComponent(match[index + 1] ?? "")]));
}

export function createRouter(app: AppContext) {
  const routes: RouteDefinition[] = [
    ...feedRoutes(app),
    ...storyRoutes(app),
    ...seedRoutes(app),
    ...reactionRoutes(app),
    ...reportRoutes(app),
    ...moderationRoutes(app)
  ];

  return async (request: Request): Promise<Response> => {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return json({}, 204);
    }
    for (const route of routes) {
      const params = matchRoute(route, request.method, url.pathname);
      if (params) {
        return route.handler(request, params);
      }
    }
    return notFound("Route not found");
  };
}
