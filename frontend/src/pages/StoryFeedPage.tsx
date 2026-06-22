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
    <main className="page feed-page">
      <section className="feed-hero">
        <div className="feed-hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">One line at a time</p>
            <h1>What should happen next?</h1>
            <p className="muted">Start a public story with one sentence, or jump into a chain someone already began.</p>
          </div>
          <div className="story-stage" aria-hidden="true">
            <div className="stage-card stage-card-main">
              <span>Prompt</span>
              <strong>One sentence starts the room.</strong>
            </div>
            <div className="stage-card stage-card-next">
              <span>Next player</span>
              <strong>Continue the latest line.</strong>
            </div>
            <div className="stage-spark">?</div>
          </div>
        </div>
        {error ? <p className="error">{error}</p> : null}
        <StoryComposer
          value={draft}
          label="What should we work into a story?"
          submitLabel="Start story"
          variant="hero"
          onChange={setDraft}
          onSubmit={startStory}
        />
        <SeedStarter
          onUse={(nextSeed) => {
            setSeed(nextSeed);
            setDraft(nextSeed.content);
          }}
        />
      </section>
      <section className="feed-section">
        <div className="section-heading">
          <div>
            <p className="muted">Public stories</p>
            <h2>Continue from an open thread</h2>
          </div>
          <span className="story-count">{stories.length} live</span>
        </div>
        <StoryFeed stories={stories} onOpen={(slug) => navigateTo(`/stories/${slug}`)} />
      </section>
    </main>
  );
}
