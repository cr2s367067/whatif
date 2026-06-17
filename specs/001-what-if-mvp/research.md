# Research: MVP Story Loop

## Decision: Bun TypeScript Backend

**Rationale**: The project constitution and runtime guidance identify Bun and
TypeScript as the current stack. Bun can run TypeScript directly, serve a small
HTTP API, and run focused tests without adding heavyweight backend scaffolding.

**Alternatives considered**: Node.js with Express was rejected because it adds a
second runtime. Serverless-only APIs were rejected because local MVP iteration
and Docker hosting are already scaffolded.

## Decision: React + Vite TypeScript Frontend

**Rationale**: The MVP needs a responsive browser UI with feed, story detail,
contribution, sharing, reporting, and moderation screens. React + Vite is a
small TypeScript web setup that fits the existing Docker/Vite-compatible
frontend command convention.

**Alternatives considered**: Next.js was considered for SEO-friendly pages but
is heavier for this MVP. Plain TypeScript DOM was considered but would slow
stateful UI work across feed, story, moderation, and validation views.

## Decision: File-Backed JSON Storage For MVP

**Rationale**: The project says database implementation should stay simple for
MVP. File-backed JSON keeps setup low-friction, supports deterministic fixtures,
and can persist stories, lines, reactions, reports, moderation actions, visitor
state, and seed sentences during local beta testing.

**Alternatives considered**: SQLite was considered but adds schema migration
work before the first usability test. PostgreSQL was rejected for MVP planning
because it adds operational setup beyond the current delivery goal.

## Decision: Managers With Repository Boundaries

**Rationale**: Story, seed, reaction, report, and moderation behavior each have
strict rules. Managers keep business rules testable while repositories isolate
storage. This supports later storage replacement without changing the API
contract or frontend service layer.

**Alternatives considered**: Direct route-to-file access was rejected because it
would scatter validation, moderation, and rate-limit rules across endpoint
handlers.

## Decision: Safety Gates Before Public Publication

**Rationale**: Public UGC requires filtering, spam detection, rate limiting,
reports, admin review, and auto-hide from launch. Story line creation and
continuation must run validation and safety checks before content appears in
public feeds or story pages.

**Alternatives considered**: Post-publication-only moderation was rejected
because high-risk content could be exposed before review. Human-only moderation
was rejected because the MVP needs immediate filtering and auto-hide behavior.

## Decision: Anonymous Visitor State

**Rationale**: MVP public actions cannot require accounts, but the product still
needs rate limits, reactions, reports, and contribution conflict handling.
Anonymous visitor state provides a low-friction identifier for safety and
continuity without profiles or contribution history.

**Alternatives considered**: Required login was rejected by constitution.
No visitor state was rejected because rate limiting and duplicate reaction or
report control would be ineffective.

## Decision: Stale Latest-Line Conflict Handling

**Rationale**: A continuation must connect to the latest line. If another
visitor adds a line while someone is writing, the pending writer must review the
updated latest line before publishing.

**Alternatives considered**: Accepting stale continuations was rejected because
it breaks story coherence. Locking a story while one visitor writes was rejected
because it adds friction and slows the playful loop.
