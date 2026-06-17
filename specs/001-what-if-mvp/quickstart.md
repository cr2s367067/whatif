# Quickstart: MVP Story Loop

## Prerequisites

- Bun installed locally, or Docker with Compose available
- Project root is the working directory

## Start The App

Preferred local container flow:

```bash
make up
```

If running directly after implementation scripts exist:

```bash
bun install
bun run dev:backend
bun run dev:frontend
```

Default local URLs:

- Frontend: `http://localhost:9000`
- Backend: `http://localhost:9001`

## Seed Data Check

Before enabling starter help, verify exactly 50 active predefined seed sentences
exist. Starter help must be unavailable if the active seed count is not exactly
50.

## MVP Journey Checks

1. Open the public feed without signing in.
2. Start a story with one sentence of 30 words or fewer.
3. Confirm the new story has a stable public story page.
4. Open the story page in a new browser session without signing in.
5. Confirm the full story chain appears in chronological order.
6. Confirm the latest line is visible next to the continuation input.
7. Add one continuation sentence of 30 words or fewer.
8. Confirm the story chain updates with the new latest line.
9. Try a multi-sentence or 31+ word line and confirm it is rejected before
   publication with clear feedback.
10. Request starter help and confirm one predefined seed appears.
11. React to a story or line without signing in.
12. Report a story or line without signing in.
13. Confirm reported content appears in moderation review.
14. Mark content high risk and confirm it is hidden from public story pages.
15. Resolve a report and confirm the moderation outcome is recorded.
16. Copy a public story link and confirm it opens directly without login or app
    installation.

## Test Commands

Run focused tests as implementation adds them:

```bash
bun test
```

Expected coverage areas:

- One-sentence validation
- 30-word maximum validation
- Exactly 50 active seed sentences
- Anonymous read/start/continue/react/report/share access
- Stale latest-line conflict handling
- Report review and high-risk auto-hide
- Hidden content not exposed on public pages

## Constitution Smoke Check

Before considering the feature complete, verify:

- No sign-up or login is required for MVP public actions.
- No AI suggestions, AI-generated seeds, generated media, profiles,
  contribution history, native app-only flows, branching, leaderboards, badges,
  private rooms, classroom mode, multi-language chains, complex recommendations,
  or social graph features are present.
- Public UGC safety controls ship with the public story loop.
- The web UI feels playful, mobile-friendly, and social-game oriented.
