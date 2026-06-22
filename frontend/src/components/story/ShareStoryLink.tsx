import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const COPY_RESET_MS = 5000;

export function ShareStoryLink({ shareUrl }: { shareUrl: string }) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  async function copy() {
    await navigator.clipboard?.writeText(shareUrl);
    setCopied(true);

    if (resetTimer.current) {
      window.clearTimeout(resetTimer.current);
    }

    resetTimer.current = window.setTimeout(() => {
      setCopied(false);
      resetTimer.current = undefined;
    }, COPY_RESET_MS);
  }

  return (
    <div className="row share-link">
      <input value={shareUrl} readOnly aria-label="Share story link" />
      <button
        className={copied ? "share-copy-button copied" : "share-copy-button"}
        onClick={copy}
        title={copied ? "Story link copied" : "Copy story link"}
        aria-label={copied ? "Story link copied" : "Copy story link"}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
