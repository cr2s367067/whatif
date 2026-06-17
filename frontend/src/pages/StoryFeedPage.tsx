import { useEffect, useState } from "react";
import type { SeedSentenceDto, StoryPreviewDto } from "../../../shared/src/types";
import { navigateTo } from "../App";
import { StoryFeed } from "../components/feed/StoryFeed";
import { SeedStarter } from "../components/story/SeedStarter";
import { StoryComposer } from "../components/story/StoryComposer";
import { feedService } from "../services/feed.service";
import { storyService } from "../services/story.service";

export function StoryFeedPage() {
  const [stories, setStories] = useState<StoryPreviewDto[]>([]);
  const [draft, setDraft] = useState("");
  const [seed, setSeed] = useState<SeedSentenceDto>();
  const [error, setError] = useState<string>();

  async function loadStories() {
    const result = await feedService.list();
    setStories(result.stories);
  }

  useEffect(() => {
    void loadStories().catch((err) => setError(err instanceof Error ? err.message : "Could not load feed."));
  }, []);

  async function startStory() {
    setError(undefined);
    try {
      const story = await storyService.create({ content: draft, seedSentenceId: seed?.id });
      navigateTo(`/stories/${story.slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start story.");
    }
  }

  return (
    <main className="page layout-grid">
      <section className="stack">
        <div>
          <h1>One sentence. Then someone else takes it somewhere weird.</h1>
          <p className="muted">Browse public stories, add one short connected line, and see what happens next.</p>
        </div>
        {error ? <p className="error">{error}</p> : null}
        <StoryFeed stories={stories} onOpen={(slug) => navigateTo(`/stories/${slug}`)} />
      </section>
      <aside className="stack">
        <SeedStarter
          onUse={(nextSeed) => {
            setSeed(nextSeed);
            setDraft(nextSeed.content);
          }}
        />
        <StoryComposer
          value={draft}
          label="Start with one sentence"
          submitLabel="Start story"
          onChange={setDraft}
          onSubmit={startStory}
        />
      </aside>
    </main>
  );
}
