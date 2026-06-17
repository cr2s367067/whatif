import type { Repository } from "../../repositories/repository.types";
import type { AppState, Visitor } from "../story/story.types";

export class VisitorManager {
  constructor(private readonly repository: Repository<AppState>) {}

  async getOrCreateVisitor(visitorId?: string | null, sessionId?: string | null): Promise<Visitor> {
    return this.repository.update((state) => {
      const now = new Date().toISOString();
      const id = visitorId || crypto.randomUUID();
      const existing = state.visitors.find((visitor) => visitor.id === id);
      if (existing) {
        existing.lastSeenAt = now;
        return existing;
      }
      const visitor: Visitor = {
        id,
        sessionId: sessionId || id,
        createdAt: now,
        lastSeenAt: now,
        rateLimitState: {}
      };
      state.visitors.push(visitor);
      return visitor;
    });
  }
}
