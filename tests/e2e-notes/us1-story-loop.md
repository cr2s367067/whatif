# US1 Story Loop Evidence

- Start story is implemented through `POST /stories` and `StoryFeedPage`.
- Story detail is implemented through `GET /stories/{slug}` and `StoryDetailPage`.
- Continue story is implemented through `POST /stories/{storyId}/lines`.
- One-sentence, 30-word, blank, punctuation-only, and stale latest-line checks are covered by Bun tests.
- No sign-up or login is required; anonymous visitor state uses `X-Visitor-Id`.

Verification:

- `backend/tests/integration/story-loop.contract.test.ts`
- `frontend/tests/unit/story-detail.viewmodel.test.ts`
