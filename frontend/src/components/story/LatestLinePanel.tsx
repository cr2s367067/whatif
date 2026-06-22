import type { StoryLineDto } from "../../../../shared/src/types";

export function LatestLinePanel({ line }: { line: StoryLineDto }) {
  return (
    <section className="notice latest-line-card" aria-label="Latest line">
      <span className="eyebrow">Latest line</span>
      <strong>Continue from here</strong>
      <p>{line.content}</p>
    </section>
  );
}
