import { RefreshCcw, WandSparkles } from "lucide-react";
import { useState } from "react";
import type { SeedSentenceDto } from "../../../../shared/src/types";
import { seedService } from "../../services/seed.service";

interface SeedStarterProps {
  onUse(seed: SeedSentenceDto): void;
}

export function SeedStarter({ onUse }: SeedStarterProps) {
  const [seed, setSeed] = useState<SeedSentenceDto>();
  const [error, setError] = useState<string>();

  async function loadSeed() {
    setError(undefined);
    try {
      const next = await seedService.random();
      setSeed(next);
      onUse(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Seed unavailable.");
    }
  }

  return (
    <section className="panel stack">
      <div>
        <h2>Need a first line?</h2>
        <p className="muted">Starter help pulls from the fixed 50-sentence set.</p>
      </div>
      {seed ? <div className="story-line">{seed.content}</div> : null}
      {error ? <p className="error">{error}</p> : null}
      <button onClick={loadSeed}>
        {seed ? <RefreshCcw size={16} /> : <WandSparkles size={16} />} {seed ? "Replace seed" : "Get seed"}
      </button>
    </section>
  );
}
