# US4 Safety Evidence

- Reactions are implemented through `POST /reactions` and `ReactionBar`.
- Reports are implemented through `POST /reports` and `ReportDialog`.
- Moderation review is implemented through `GET /moderation/reports`, `POST /moderation/actions`, and `ModerationDashboardPage`.
- High-risk reports auto-hide public targets; moderation actions can hide, unhide, resolve, or reject.
- Hidden content is excluded from public feed/story responses.

Verification:

- `backend/tests/integration/safety.contract.test.ts`
- `backend/tests/unit/safety.manager.test.ts`
- `frontend/tests/unit/safety.viewmodel.test.ts`
