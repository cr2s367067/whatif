# US2 Feed And Share Evidence

- Public feed is implemented through `GET /stories` and `StoryFeedPage`.
- Feed previews include title, latest line, line count, tag names, and share URL.
- Story links use stable `/stories/{slug}` paths.
- Hidden stories and hidden/high-risk lines are excluded from feed/detail mapping.

Verification:

- `backend/tests/integration/story-feed.contract.test.ts`
- `frontend/tests/unit/story-feed.viewmodel.test.ts`
- `bun run build`
