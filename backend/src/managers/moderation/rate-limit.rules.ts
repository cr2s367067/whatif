import type { RateLimitBucket, Visitor } from "../story/story.types";

export type RateLimitedAction = "contribution" | "reaction" | "report";

const limits: Record<RateLimitedAction, { count: number; windowMs: number }> = {
  contribution: { count: 8, windowMs: 60_000 },
  reaction: { count: 30, windowMs: 60_000 },
  report: { count: 6, windowMs: 60_000 }
};

export interface RateLimitResult {
  allowed: boolean;
  retryAfterMs: number;
}

export function applyRateLimit(visitor: Visitor, action: RateLimitedAction, now = new Date()): RateLimitResult {
  const limit = limits[action];
  const key = action;
  const existing = visitor.rateLimitState[key];
  const nowMs = now.getTime();
  const resetAtMs = existing ? new Date(existing.resetAt).getTime() : 0;
  let bucket: RateLimitBucket;

  if (!existing || resetAtMs <= nowMs) {
    bucket = { count: 0, resetAt: new Date(nowMs + limit.windowMs).toISOString() };
  } else {
    bucket = existing;
  }

  if (bucket.count >= limit.count) {
    visitor.rateLimitState[key] = bucket;
    return { allowed: false, retryAfterMs: Math.max(0, new Date(bucket.resetAt).getTime() - nowMs) };
  }

  bucket.count += 1;
  visitor.rateLimitState[key] = bucket;
  return { allowed: true, retryAfterMs: 0 };
}
