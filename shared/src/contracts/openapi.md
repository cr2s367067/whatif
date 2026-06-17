# OpenAPI Alignment Notes

Source contract: `specs/001-what-if-mvp/contracts/openapi.yaml`.

The shared DTOs in `shared/src/types/story.dto.ts` mirror the MVP API shapes:

- Story feed/detail: `StoryPreviewDto`, `StoryDetailDto`, `StoryLineDto`
- Starter help: `SeedSentenceDto`
- Social/safety: `StoryReactionDto`, `ReportDto`, `ModerationActionDto`
- Requests: create story, continue story, react, report, and moderation action

The backend routes implement the same endpoints:

- `GET /stories`, `POST /stories`, `GET /stories/{slug}`
- `POST /stories/{storyId}/lines`
- `GET /seeds/random`
- `POST /reactions`, `POST /reports`
- `GET /moderation/reports`, `POST /moderation/actions`
