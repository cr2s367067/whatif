import { Send } from "lucide-react";
import { validateDraftSentence } from "../../view-models/story-detail.viewmodel";

interface StoryComposerProps {
  value: string;
  label: string;
  submitLabel: string;
  variant?: "default" | "hero";
  disabled?: boolean;
  onChange(value: string): void;
  onSubmit(): void;
}

export function StoryComposer({ value, label, submitLabel, variant = "default", disabled, onChange, onSubmit }: StoryComposerProps) {
  const validation = validateDraftSentence(value);
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
  return (
    <div className={variant === "hero" ? "composer composer-hero" : "composer panel stack"}>
      <div className="field">
        <label>{label}</label>
        <textarea value={value} onChange={(event) => onChange(event.target.value)} maxLength={240} />
      </div>
      <div className="composer-actions">
        <span className={words > 30 ? "error" : "muted"}>{words}/30 words</span>
        {validation ? <span className="error">{validation}</span> : <span className="muted">One connected sentence.</span>}
        <button className="primary" disabled={disabled || Boolean(validation)} onClick={onSubmit}>
          <Send size={16} /> {submitLabel}
        </button>
      </div>
    </div>
  );
}
