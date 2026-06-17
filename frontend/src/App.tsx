import { useEffect, useState } from "react";
import { StoryDetailPage } from "./pages/StoryDetailPage";
import { StoryFeedPage } from "./pages/StoryFeedPage";
import { ModerationDashboardPage } from "./pages/ModerationDashboardPage";

type Route =
  | { name: "feed" }
  | { name: "story"; slug: string }
  | { name: "moderation" };

function currentRoute(): Route {
  const path = window.location.pathname;
  if (path.startsWith("/stories/")) {
    return { name: "story", slug: decodeURIComponent(path.split("/")[2] ?? "") };
  }
  if (path.startsWith("/moderation")) {
    return { name: "moderation" };
  }
  return { name: "feed" };
}

export function navigateTo(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function App() {
  const [route, setRoute] = useState<Route>(currentRoute);

  useEffect(() => {
    const updateRoute = () => setRoute(currentRoute());
    window.addEventListener("popstate", updateRoute);
    return () => window.removeEventListener("popstate", updateRoute);
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigateTo("/")}>
          What if
        </button>
        <nav className="nav-actions" aria-label="Primary">
          <button onClick={() => navigateTo("/")}>Feed</button>
          <button onClick={() => navigateTo("/moderation")}>Moderation</button>
        </nav>
      </header>
      {route.name === "feed" ? <StoryFeedPage /> : null}
      {route.name === "story" ? <StoryDetailPage slug={route.slug} /> : null}
      {route.name === "moderation" ? <ModerationDashboardPage /> : null}
    </div>
  );
}
