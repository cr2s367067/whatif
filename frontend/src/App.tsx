import { useEffect, useState } from "react";
import { Home, PenLine, Plus, ShieldCheck } from "lucide-react";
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
      <aside className="side-rail">
        <div className="rail-top">
          <button className="brand" onClick={() => navigateTo("/")}>
            <span className="brand-mark">Wi</span>
            <span>
              <strong>What if</strong>
              <small>Story playground</small>
            </span>
          </button>
          <button className="rail-create" onClick={() => navigateTo("/")}>
            <Plus size={17} /> New story
          </button>
        </div>
        <nav className="nav-actions" aria-label="Primary">
          <button className={route.name === "feed" ? "nav-button active" : "nav-button"} onClick={() => navigateTo("/")}>
            <Home size={17} /> Feed
          </button>
          <button className={route.name === "story" ? "nav-button active" : "nav-button"} onClick={() => navigateTo("/")}>
            <PenLine size={17} /> Stories
          </button>
          <button
            className={route.name === "moderation" ? "nav-button active" : "nav-button"}
            onClick={() => navigateTo("/moderation")}
          >
            <ShieldCheck size={17} /> Moderation
          </button>
        </nav>
      </aside>
      <div className="app-content">
        {route.name === "feed" ? <StoryFeedPage /> : null}
        {route.name === "story" ? <StoryDetailPage slug={route.slug} /> : null}
        {route.name === "moderation" ? <ModerationDashboardPage /> : null}
      </div>
    </div>
  );
}
