# Tasks: MVP Story Loop

**Input**: Design documents from `/specs/001-what-if-mvp/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/openapi.yaml`, `quickstart.md`
**Testing**: Tests are included because the constitution and plan require verifiable validation for sentence rules, anonymous access, public sharing, predefined seeds, reports/moderation, spam/rate limits, and MVP scope exclusions.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel because it touches different files or modules
- **[US#]**: User story label for independently testable story work
- Each task names the exact file path(s) to create or modify

## Phase 1: Setup

**Purpose**: Establish the Bun, TypeScript, frontend, backend, and shared package skeleton.

- [X] T001 Create root package manifest with Bun workspaces and scripts in `package.json`
- [X] T002 Create TypeScript configs for app/shared packages in `tsconfig.json`, `frontend/tsconfig.json`, `backend/tsconfig.json`, `shared/tsconfig.json`
- [X] T003 Create frontend Vite entry and app shell in `frontend/index.html`, `frontend/src/main.tsx`, `frontend/src/App.tsx`
- [X] T004 Create backend server entry and route registration shell in `backend/src/api/server.ts`, `backend/src/api/routes/index.ts`
- [X] T005 [P] Create shared contract/type barrel files in `shared/src/types/index.ts`, `shared/src/contracts/index.ts`
- [X] T006 [P] Add initial style tokens for playful mobile-first UI in `frontend/src/styles/theme.css`

## Phase 2: Foundational

**Purpose**: Build domain primitives, validation, seed data, anonymous visitor state, minimum safety rules, and manager wiring required by all stories.

**Critical**: User story implementation starts only after this phase is complete. Public UGC release is still blocked until US4 report, moderation, and high-risk hide flows are complete; earlier stories are local demonstration milestones only.

- [X] T007 Create file-backed repository infrastructure in `backend/src/repositories/json.repository.ts`, `backend/src/repositories/repository.types.ts`
- [X] T008 Create core domain types for Visitor, Story, StoryLine, SeedSentence, StoryReaction, Report, ModerationAction, StoryTag in `backend/src/managers/story/story.types.ts`
- [X] T009 [P] Create shared frontend/backend DTO types matching OpenAPI in `shared/src/types/story.dto.ts`
- [X] T010 Implement one-sentence and 30-word validation in `backend/src/validation/story-line.validation.ts`
- [X] T011 [P] Implement 50 predefined seed fixture data in `data/seeds/predefined-seeds.json`
- [X] T012 Implement seed manager active-count guard and random selection in `backend/src/managers/seed/seed.manager.ts`
- [X] T013 Implement anonymous visitor/session manager for no-login MVP state in `backend/src/managers/visitor/visitor.manager.ts`
- [X] T014 Implement moderation rules for filtering, spam detection, risk level, and auto-hide decisions in `backend/src/managers/moderation/moderation.rules.ts`
- [X] T015 Implement rate-limit rules for contribution/reaction/report actions in `backend/src/managers/moderation/rate-limit.rules.ts`
- [X] T016 Create backend factory wiring repositories and managers in `backend/src/factories/app.factory.ts`
- [X] T017 [P] Create API response/error helpers in `backend/src/api/http.ts`
- [X] T018 [P] Add foundational Bun tests for validation, seed count, anonymous state, moderation/rate-limit rules in `backend/tests/unit/foundational.test.ts`

## Phase 3: User Story 1 - Start and Continue a Story (Priority: P1)

**Goal**: A visitor can start a public story, open it, read the latest line, and add one valid continuation sentence without signing in.

**Independent Test**: Create a story, open its public page, submit valid and invalid continuations, and verify only valid connected lines appear in order.

- [X] T019 [P] [US1] Add contract tests for POST `/stories`, GET `/stories/{slug}`, POST `/stories/{storyId}/lines` in `backend/tests/integration/story-loop.contract.test.ts`
- [X] T020 [P] [US1] Add view-model tests for story creation/continuation validation and stale latest-line handling in `frontend/tests/unit/story-detail.viewmodel.test.ts`
- [X] T021 [US1] Implement Story manager create/read/continue use cases in `backend/src/managers/story/story.manager.ts`
- [X] T022 [US1] Implement story route handlers for create/detail/continue in `backend/src/api/routes/story.routes.ts`
- [X] T023 [US1] Wire story routes into backend server in `backend/src/api/routes/index.ts`
- [X] T024 [US1] Implement frontend story API service for create/detail/continue in `frontend/src/services/story.service.ts`
- [X] T025 [US1] Implement story detail view model with latest-line and stale conflict state in `frontend/src/view-models/story-detail.viewmodel.ts`
- [X] T026 [US1] Implement story start and continuation components in `frontend/src/components/story/StoryComposer.tsx`, `frontend/src/components/story/LatestLinePanel.tsx`
- [X] T027 [US1] Implement story detail page showing full chain and contribution flow in `frontend/src/pages/StoryDetailPage.tsx`
- [X] T028 [US1] Connect story detail route in `frontend/src/App.tsx`
- [X] T029 [US1] Add US1 quickstart notes/evidence checklist in `tests/e2e-notes/us1-story-loop.md`

## Phase 4: User Story 2 - Find and Share Public Stories (Priority: P2)

**Goal**: A visitor can browse public stories, filter by lightweight tags/categories, open a story, and share a stable public story link.

**Independent Test**: Load the feed, apply a tag/category filter, open a story preview, copy/share its public URL, and verify the URL reopens the same story.

- [X] T030 [P] [US2] Add contract tests for GET `/stories` and public share URL behavior in `backend/tests/integration/story-feed.contract.test.ts`
- [X] T031 [P] [US2] Add view-model tests for feed loading, tag filtering, and share link state in `frontend/tests/unit/story-feed.viewmodel.test.ts`
- [X] T032 [US2] Implement story feed query and preview mapping in `backend/src/managers/story/story-feed.manager.ts`
- [X] T033 [US2] Implement feed route handler with optional tag/status filtering in `backend/src/api/routes/feed.routes.ts`
- [X] T034 [US2] Implement story tag manager for lightweight category discovery in `backend/src/managers/story/story-tag.manager.ts`
- [X] T035 [US2] Implement frontend feed API service in `frontend/src/services/feed.service.ts`
- [X] T036 [US2] Implement feed view model in `frontend/src/view-models/story-feed.viewmodel.ts`
- [X] T037 [US2] Implement mobile-first feed and story preview components in `frontend/src/components/feed/StoryFeed.tsx`, `frontend/src/components/feed/StoryPreviewCard.tsx`
- [X] T038 [US2] Implement public feed page and share link UI in `frontend/src/pages/StoryFeedPage.tsx`, `frontend/src/components/story/ShareStoryLink.tsx`
- [X] T039 [US2] Connect feed route and story slug navigation in `frontend/src/App.tsx`
- [X] T040 [US2] Add US2 quickstart notes/evidence checklist in `tests/e2e-notes/us2-feed-share.md`

## Phase 5: User Story 3 - Use a Predefined Seed to Start (Priority: P3)

**Goal**: A visitor can request a random starter from exactly 50 predefined seed sentences, accept it, edit it within rules, or replace it.

**Independent Test**: Request multiple random seeds, verify each comes from the predefined set, confirm the active set has exactly 50 entries, and start a story from an accepted or edited seed.

- [X] T041 [P] [US3] Add contract tests for GET `/seeds/random` and exactly-50 guard in `backend/tests/integration/seed.contract.test.ts`
- [X] T042 [P] [US3] Add view-model tests for seed request, accept, edit, replace flow in `frontend/tests/unit/seed-start.viewmodel.test.ts`
- [X] T043 [US3] Implement seed API route handler in `backend/src/api/routes/seed.routes.ts`
- [X] T044 [US3] Wire seed route into backend route index in `backend/src/api/routes/index.ts`
- [X] T045 [US3] Implement frontend seed service in `frontend/src/services/seed.service.ts`
- [X] T046 [US3] Implement seed start view model in `frontend/src/view-models/seed-start.viewmodel.ts`
- [X] T047 [US3] Implement seed picker/start story component in `frontend/src/components/story/SeedStarter.tsx`
- [X] T048 [US3] Integrate seed starter into feed/start flow in `frontend/src/pages/StoryFeedPage.tsx`
- [X] T049 [US3] Add US3 quickstart notes/evidence checklist in `tests/e2e-notes/us3-seeds.md`

## Phase 6: User Story 4 - React, Report, and Moderate (Priority: P4)

**Goal**: A visitor can react to or report story content, high-risk content can be auto-hidden, and admins can review reports without login requirements for public participation.

**Independent Test**: React to a story, submit a report, verify high-risk content is hidden from public feed/detail responses, and complete an admin review action.

- [X] T050 [P] [US4] Add contract tests for POST `/reactions`, POST `/reports`, GET `/moderation/reports`, POST `/moderation/actions` in `backend/tests/integration/safety.contract.test.ts`
- [X] T051 [P] [US4] Add manager tests for report review, high-risk auto-hide, hidden public content, and reaction/report rate limits in `backend/tests/unit/safety.manager.test.ts`
- [X] T052 [P] [US4] Add view-model tests for reaction, report, and moderation states in `frontend/tests/unit/safety.viewmodel.test.ts`
- [X] T053 [US4] Implement reaction manager and route handler in `backend/src/managers/reaction/reaction.manager.ts`, `backend/src/api/routes/reaction.routes.ts`
- [X] T054 [US4] Implement report manager and route handler in `backend/src/managers/report/report.manager.ts`, `backend/src/api/routes/report.routes.ts`
- [X] T055 [US4] Implement moderation manager and moderation routes in `backend/src/managers/moderation/moderation.manager.ts`, `backend/src/api/routes/moderation.routes.ts`
- [X] T056 [US4] Wire reaction, report, and moderation routes into `backend/src/api/routes/index.ts`
- [X] T057 [US4] Implement frontend reaction/report/moderation services in `frontend/src/services/reaction.service.ts`, `frontend/src/services/report.service.ts`, `frontend/src/services/moderation.service.ts`
- [X] T058 [US4] Implement safety view models in `frontend/src/view-models/reaction.viewmodel.ts`, `frontend/src/view-models/report.viewmodel.ts`, `frontend/src/view-models/moderation.viewmodel.ts`
- [X] T059 [US4] Implement reaction and report UI components in `frontend/src/components/story/ReactionBar.tsx`, `frontend/src/components/story/ReportDialog.tsx`
- [X] T060 [US4] Implement moderation dashboard page in `frontend/src/pages/ModerationDashboardPage.tsx`
- [X] T061 [US4] Ensure hidden/high-risk content is excluded from public feed/story pages in `backend/src/managers/story/story-feed.manager.ts`, `backend/src/managers/story/story.manager.ts`
- [X] T062 [US4] Add US4 quickstart notes/evidence checklist in `tests/e2e-notes/us4-safety.md`

## Phase 7: Final Polish and Cross-Cutting

**Purpose**: Align docs/contracts, verify MVP scope, and capture smoke-test evidence.

- [X] T063 [P] Add OpenAPI contract copy and shared DTO alignment notes in `shared/src/contracts/openapi.md`
- [X] T064 [P] Add no-overbuild MVP guard tests for excluded features in `backend/tests/unit/mvp-scope.test.ts`
- [X] T065 [P] Add mobile/playful UI review checklist in `tests/e2e-notes/mobile-social-game-ui.md`
- [X] T066 Run full Bun test suite and document results in `tests/e2e-notes/test-results.md`
- [X] T067 Run quickstart smoke journey and document results in `tests/e2e-notes/quickstart-results.md`
- [X] T068 Update README or project notes with run commands and feature scope in `what_if_project_overview.md`

## Dependencies

- Phase 1 setup must complete before Phase 2 foundational work.
- Phase 2 foundational work blocks all user stories.
- User stories can proceed by priority after foundational work for local demonstration: US1 first, then US2, then US3, then US4.
- US2 depends on US1 story read/create foundations for public story links.
- US3 depends on US1 story creation for seed-based starts.
- US4 depends on US1 story entities and US2 public feed/story visibility.
- Any public or externally hosted UGC release is blocked until US4 safety tasks T050-T062 are complete.
- Phase 7 polish runs after the targeted user stories are implemented.

## Parallel Examples

### US1

- T019 and T020 can run in parallel before implementation.
- T024 can run after route contracts are known while T021 and T022 are implemented.
- T026 can run after T025 while T027 integrates the completed components.

### US2

- T030 and T031 can run in parallel.
- T035 and T036 can proceed while backend feed mapping in T032 and T033 is completed.
- T037 and T038 can run once the feed view model contract is stable.

### US3

- T041 and T042 can run in parallel.
- T045 and T046 can proceed after the seed API contract is fixed.
- T047 and T048 can be split between component and page integration work.

### US4

- T050, T051, and T052 can run in parallel.
- T053, T054, and T055 touch separate managers/routes and can proceed in parallel after tests are defined.
- T057, T058, T059, and T060 can be split across frontend service, state, component, and page work.

## Implementation Strategy

### Local Demo First

1. Complete Phase 1 and Phase 2.
2. Complete Phase 3 (US1).
3. Verify the core loop: start story, read latest line, add a valid continuation, reject invalid continuation.
4. Use this only as a local/internal demonstration of the core loop; do not publish or expose public UGC until US4 and safety verification are complete.

### Incremental Delivery

1. Deliver US1 as the core public story loop.
2. Add US2 to make stories discoverable and shareable.
3. Add US3 to support predefined random seed starts.
4. Add US4 to complete required public UGC safety controls; this is the release gate for any published or externally hosted UGC.
5. Finish Phase 7 verification and documentation.

## Summary

- Total tasks: 68
- Setup tasks: 6
- Foundational tasks: 12
- US1 tasks: 11
- US2 tasks: 11
- US3 tasks: 9
- US4 tasks: 13
- Polish tasks: 6
- Parallelizable tasks: 18
- Independent testable slices: US1 story loop, US2 feed/share, US3 predefined seeds, US4 reactions/reports/moderation
