import { Copy } from "lucide-react";

export function ShareStoryLink({ shareUrl }: { shareUrl: string }) {
  async function copy() {
    await navigator.clipboard?.writeText(shareUrl);
  }

  return (
    <div className="row">
      <input value={shareUrl} readOnly aria-label="Share story link" />
      <button onClick={copy} title="Copy story link">
        <Copy size={16} /> Copy
      </button>
    </div>
  );
}
