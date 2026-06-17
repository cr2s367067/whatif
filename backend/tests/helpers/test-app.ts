import type { Repository } from "../../src/repositories/repository.types";
import { createAppContext } from "../../src/factories/app.factory";
import { createRouter } from "../../src/api/routes";
import { emptyAppState, type AppState } from "../../src/managers/story/story.types";

class MemoryRepository implements Repository<AppState> {
  constructor(private state: AppState = emptyAppState()) {}

  async read(): Promise<AppState> {
    return structuredClone(this.state);
  }

  async write(state: AppState): Promise<void> {
    this.state = structuredClone(state);
  }

  async update<T>(mutator: (state: AppState) => T | Promise<T>): Promise<T> {
    const next = structuredClone(this.state);
    const result = await mutator(next);
    this.state = next;
    return result;
  }
}

export function createTestApp() {
  const repository = new MemoryRepository();
  const app = createAppContext(repository);
  const fetch = createRouter(app);
  return { app, fetch, repository };
}

export async function requestJson<T>(fetch: (request: Request) => Promise<Response>, path: string, init: RequestInit = {}) {
  const response = await fetch(
    new Request(`http://localhost:9001${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        "X-Visitor-Id": "test-visitor",
        ...(init.headers ?? {})
      }
    })
  );
  const body = await response.json();
  return { response, body: body as T };
}
