import type { StoryPreviewDto } from "../../../../shared/src/types";

interface StoryPreviewCardProps {
  story: StoryPreviewDto;
  onOpen(slug: string): void;
}

export function StoryPreviewCard({ story, onOpen }: StoryPreviewCardProps) {
  return (
    <button className="card preview-card" onClick={() => onOpen(story.slug)}>
      <span className="card-title">{story.title}</span>
      <span className="card-line">{story.latestLine.content}</span>
      <span className="card-meta">{story.lineCount} lines</span>
      <span className="tag-row">
        {story.tagNames.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </span>
      <span className="preview-ghost" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </button>
  );
}
