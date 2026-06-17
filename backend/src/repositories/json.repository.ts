import { dirname } from "node:path";
import type { Repository } from "./repository.types";

export class JsonRepository<TState> implements Repository<TState> {
  private queue: Promise<unknown> = Promise.resolve();

  constructor(
    private readonly filePath: string,
    private readonly createInitialState: () => TState
  ) {}

  async read(): Promise<TState> {
    try {
      const file = Bun.file(this.filePath);
      if (!(await file.exists())) {
        const initial = this.createInitialState();
        await this.write(initial);
        return structuredClone(initial);
      }
      return (await file.json()) as TState;
    } catch {
      const initial = this.createInitialState();
      await this.write(initial);
      return structuredClone(initial);
    }
  }

  async write(state: TState): Promise<void> {
    await Bun.$`mkdir -p ${dirname(this.filePath)}`.quiet();
    await Bun.write(this.filePath, `${JSON.stringify(state, null, 2)}\n`);
  }

  async update<T>(mutator: (state: TState) => T | Promise<T>): Promise<T> {
    const run = async () => {
      const state = await this.read();
      const result = await mutator(state);
      await this.write(state);
      return result;
    };
    const next = this.queue.then(run, run);
    this.queue = next.catch(() => undefined);
    return next;
  }
}
