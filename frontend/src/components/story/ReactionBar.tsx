import type { ReactionType, StoryDetailDto, TargetType } from "../../../../shared/src/types";
import { reactionCount, reactionLabels } from "../../view-models/reaction.viewmodel";

interface ReactionBarProps {
  story: StoryDetailDto;
  targetType: TargetType;
  targetId: string;
  onReact(type: ReactionType): void;
}

export function ReactionBar({ story, onReact }: ReactionBarProps) {
  return (
    <div className="reaction-bar" aria-label="Reactions">
      {(Object.keys(reactionLabels) as ReactionType[]).map((type) => (
        <button className="reaction-button" key={type} onClick={() => onReact(type)}>
          {reactionLabels[type]} {reactionCount(story, type)}
        </button>
      ))}
    </div>
  );
}
