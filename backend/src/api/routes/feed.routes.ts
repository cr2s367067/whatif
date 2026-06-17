import type { AppContext } from "../../factories/app.factory";
import { json } from "../http";
import type { RouteDefinition } from "./index";

export function feedRoutes(app: AppContext): RouteDefinition[] {
  return [
    {
      method: "GET",
      pattern: /^\/stories$/,
      keys: [],
      handler: async (request) => {
        const url = new URL(request.url);
        const stories = await app.storyFeedManager.listStories({
          tag: url.searchParams.get("tag"),
          status: url.searchParams.get("status")
        });
        return json({ stories });
      }
    }
  ];
}
