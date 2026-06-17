import type { StoryPreviewDto } from "../../../../shared/src/types";

interface StoryPreviewCardProps {
  story: StoryPreviewDto;
  onOpen(slug: string): void;
}

export function StoryPreviewCard({ story, onOpen }: StoryPreviewCardProps) {
  return (
    <button className="card preview-card" onClick={() => onOpen(story.slug)}>
      <strong>{story.title}</strong>
      <span>{story.latestLine.content}</span>
      <span className="muted">{story.lineCount} lines</span>
      <span className="row">
        {story.tagNames.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </span>
    </button>
  );
}
