import type { StoryPreviewDto } from "../../../../shared/src/types";
import { StoryPreviewCard } from "./StoryPreviewCard";

interface StoryFeedProps {
  stories: StoryPreviewDto[];
  onOpen(slug: string): void;
}

export function StoryFeed({ stories, onOpen }: StoryFeedProps) {
  if (stories.length === 0) {
    return <p className="empty-state">No public stories yet. Start the first one.</p>;
  }
  return (
    <div className="story-card-grid">
      {stories.map((story) => (
        <StoryPreviewCard key={story.id} story={story} onOpen={onOpen} />
      ))}
    </div>
  );
}
