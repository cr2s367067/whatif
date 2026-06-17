import type { StoryLineDto } from "../../../../shared/src/types";

export function LatestLinePanel({ line }: { line: StoryLineDto }) {
  return (
    <section className="notice" aria-label="Latest line">
      <strong>Latest line</strong>
      <p>{line.content}</p>
    </section>
  );
}
