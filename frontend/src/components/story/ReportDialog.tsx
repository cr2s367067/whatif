import type { TargetType } from "../../../../shared/src/types";

interface ReportDialogProps {
  targetType: TargetType;
  targetId: string;
  reason: string;
  onReason(reason: string): void;
  onCancel(): void;
  onSubmit(): void;
}

export function ReportDialog({ targetType, targetId, reason, onReason, onCancel, onSubmit }: ReportDialogProps) {
  return (
    <div className="dialog-backdrop" role="dialog" aria-modal="true">
      <div className="dialog stack">
        <h2>Report {targetType === "story" ? "story" : "line"}</h2>
        <p className="target-chip">Target: {targetId}</p>
        <div className="field">
          <label>Reason</label>
          <textarea value={reason} onChange={(event) => onReason(event.target.value)} />
        </div>
        <div className="row dialog-actions">
          <button onClick={onCancel}>Cancel</button>
          <button className="primary" disabled={!reason.trim()} onClick={onSubmit}>
            Submit report
          </button>
        </div>
      </div>
    </div>
  );
}
