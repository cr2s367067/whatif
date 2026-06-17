# Implementation Plan: MVP Story Loop

**Branch**: `001-what-if-mvp` | **Date**: 2026-06-17 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-what-if-mvp/spec.md`

## Summary

Build the web-first What if MVP story loop: anonymous visitors can browse
public stories, open a story page, read the full chain and latest line, start
or continue with one valid sentence, use exactly 50 predefined seeds for
starter help, react, report, share story links, and rely on launch-ready safety
controls. The implementation uses a TypeScript web UI with a Bun TypeScript
backend/API and simple MVP storage so the full loop can be verified quickly as a
local demonstration app; public UGC exposure remains blocked until the safety
slice is complete.

## Technical Context

**Language/Version**: TypeScript with Bun 1.x runtime.

**Primary Dependencies**: Bun HTTP backend, React + Vite TypeScript frontend,
and lightweight local utilities for validation, moderation rules, and
file-backed persistence.

**Storage**: Simple file-backed JSON repository for MVP data under a local data
directory, with explicit model boundaries so it can later move to a managed
database without changing the user-facing contract.

**Testing**: Bun test for backend managers, validation rules, services, and
frontend view-model/service behavior. Manual web smoke checks through the
quickstart for complete MVP journeys.

**Target Platform**: Web-first browser experience, optimized for mobile and
shareable public URLs.

**Project Type**: Web application with `frontend/` and `backend/` workspaces in
one repository.

**Performance Goals**: First-time visitors can create a story in under 60
seconds and continue a story in under 45 seconds; invalid sentence feedback is
shown before publication; feed and story views remain responsive for MVP-sized
test data.

**Constraints**: No sign-up or login for MVP public actions; one sentence and
30-word maximum for story lines; exactly 50 active seed sentences; no AI,
generated media, native app, profile, contribution history, branching,
leaderboard, badge, private room, classroom, multi-language, complex
recommendation, or social graph scope.

**Scale/Scope**: Local demonstration scale with simple storage, public feed,
story detail/chain, seed help, reaction/report flows, and basic moderation
dashboard. Public beta or published UGC exposure requires the complete safety
slice: reporting, filtering, spam detection, rate limiting, admin review, and
high-risk auto-hide.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Core Story Loop**: PASS. The plan centers browse, open, read latest line,
  contribute one sentence, see story growth, react, report, share, and return.
- **Web-First Public UX**: PASS. Web feed, story pages, stable shareable URLs,
  mobile-friendly layout, and browser contribution are primary.
- **Sentence Constraint**: PASS. Server-side validation and frontend feedback
  are required for one sentence and 30 words for every submitted story line.
- **Connected Continuation UX**: PASS. The story page keeps the latest line
  near the contribution input and handles stale latest-line conflicts.
- **Anonymous MVP Access**: PASS. Reading, starting, continuing, reacting,
  reporting, and sharing remain account-free.
- **Seed-Only Starts**: PASS. Starter help uses exactly 50 predefined active
  seed sentences and no AI-generated seeds or AI continuation suggestions.
- **No Overbuild**: PASS. Excluded MVP surfaces remain out of scope.
- **Safety-First UGC**: PASS. Reports, filtering, spam detection, rate
  limiting, admin review, and high-risk auto-hide are required before public
  UGC release; earlier story-loop milestones are local demonstration only.
- **Audience Fit**: PASS. UI work targets a playful, mobile-friendly social
  storytelling game for creative users around ages 16-24.
- **Spec-First Verification**: PASS. Design artifacts and quickstart define
  validation, sharing, reporting, moderation, and no-auth checks.

## Project Structure

### Documentation (this feature)

```text
specs/001-what-if-mvp/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── openapi.yaml
└── tasks.md
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── api/
│   │   ├── routes/
│   │   └── server.ts
│   ├── factories/
│   ├── managers/
│   │   ├── moderation/
│   │   ├── reaction/
│   │   ├── report/
│   │   ├── seed/
│   │   └── story/
│   ├── repositories/
│   └── validation/
└── tests/
    ├── integration/
    └── unit/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   └── view-models/
└── tests/
    └── unit/

shared/
└── src/
    ├── contracts/
    └── types/

data/
└── seeds/

tests/
└── e2e-notes/
```

**Structure Decision**: Use a web app split into `frontend/`, `backend/`, and
`shared/`. Backend code uses managers for story, seed, reaction, report, and
moderation use cases; repositories keep MVP persistence isolated. Frontend view
models handle feed/story/contribution state while services own backend calls.

## Phase 0: Research Summary

Research is captured in [research.md](./research.md). Decisions:

- Use Bun TypeScript for backend and test runtime.
- Use React + Vite for the TypeScript frontend.
- Use file-backed JSON storage for MVP simplicity.
- Use manager/repository boundaries so storage and moderation can evolve.
- Use explicit validation and safety gates before public publication.

## Phase 1: Design Summary

Design artifacts:

- [data-model.md](./data-model.md)
- [contracts/openapi.yaml](./contracts/openapi.yaml)
- [quickstart.md](./quickstart.md)

Post-design constitution re-check: PASS. The design preserves web-first,
anonymous, seed-only, no-AI, no-overbuild, one-sentence validation, safety, and
mobile playful UX requirements. No complexity violations require justification.

## Complexity Tracking

No constitution violations or complexity exceptions.
