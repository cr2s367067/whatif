import { useEffect, useState } from "react";
import type { ReactionType, StoryDetailDto, TargetType } from "../../../shared/src/types";
import { LatestLinePanel } from "../components/story/LatestLinePanel";
import { ReactionBar } from "../components/story/ReactionBar";
import { ReportDialog } from "../components/story/ReportDialog";
import { ShareStoryLink } from "../components/story/ShareStoryLink";
import { StoryComposer } from "../components/story/StoryComposer";
import { reactionService } from "../services/reaction.service";
import { reportService } from "../services/report.service";
import { storyService } from "../services/story.service";
import { latestLineId } from "../view-models/story-detail.viewmodel";

export function StoryDetailPage({ slug }: { slug: string }) {
  const [story, setStory] = useState<StoryDetailDto>();
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string>();
  const [reportTarget, setReportTarget] = useState<{ targetType: TargetType; targetId: string }>();
  const [reportReason, setReportReason] = useState("");

  async function loadStory() {
    setStory(await storyService.get(slug));
  }

  useEffect(() => {
    void loadStory().catch((err) => setError(err instanceof Error ? err.message : "Could not load story."));
  }, [slug]);

  async function addLine() {
    if (!story) return;
    setError(undefined);
    try {
      const updated = await storyService.continue(story.id, { content: draft, baseLatestLineId: latestLineId(story) });
      setStory(updated);
      setDraft("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add line.");
      await loadStory().catch(() => undefined);
    }
  }

  async function react(reactionType: ReactionType) {
    if (!story) return;
    await reactionService.react({ targetType: "story", targetId: story.id, reactionType });
    await loadStory();
  }

  async function submitReport() {
    if (!reportTarget) return;
    await reportService.report({ ...reportTarget, reason: reportReason });
    setReportTarget(undefined);
    setReportReason("");
  }

  if (!story) {
    return <main className="page">{error ? <p className="error">{error}</p> : <p>Loading story...</p>}</main>;
  }

  return (
    <main className="page layout-grid">
      <section className="stack">
        <div>
          <h1>{story.title}</h1>
          <ShareStoryLink shareUrl={story.shareUrl} />
        </div>
        <div className="panel stack">
          {story.lines.map((line) => (
            <article className="story-line" key={line.id}>
              <p>{line.content}</p>
              <button onClick={() => setReportTarget({ targetType: "story_line", targetId: line.id })}>Report line</button>
            </article>
          ))}
        </div>
        <ReactionBar story={story} targetType="story" targetId={story.id} onReact={react} />
        <button onClick={() => setReportTarget({ targetType: "story", targetId: story.id })}>Report story</button>
      </section>
      <aside className="stack">
        <LatestLinePanel line={story.latestLine} />
        {error ? <p className="error">{error}</p> : null}
        <StoryComposer value={draft} label="Continue from the latest line" submitLabel="Add line" onChange={setDraft} onSubmit={addLine} />
      </aside>
      {reportTarget ? (
        <ReportDialog
          {...reportTarget}
          reason={reportReason}
          onReason={setReportReason}
          onCancel={() => setReportTarget(undefined)}
          onSubmit={submitReport}
        />
      ) : null}
    </main>
  );
}
