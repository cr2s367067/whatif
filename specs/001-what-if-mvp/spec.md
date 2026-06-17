# Feature Specification: MVP Story Loop

**Feature Branch**: `001-what-if-mvp`

**Created**: 2026-06-17

**Status**: Draft

**Input**: User description: "MVP Boundary and What if project overview attachment"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Start and Continue a Story (Priority: P1)

As a mobile-first creative visitor, I want to start a public story or add the
next sentence to an existing public story so that the story grows through many
people's imagination.

**Why this priority**: This is the core product loop. Without one-sentence
starting and continuation, the product cannot test whether collaborative
line-by-line storytelling is fun enough for users to return.

**Independent Test**: A visitor can open the web experience without signing in,
start a public story with one valid sentence, open that story page, see the
latest line, add one valid continuation sentence, and see the updated story
chain.

**Acceptance Scenarios**:

1. **Given** a visitor has not signed in, **When** they submit one valid
   beginning sentence of 30 words or fewer, **Then** a public story is created
   and the first line appears in the story chain.
2. **Given** a public story has at least one line, **When** a visitor opens the
   story page, **Then** the latest line is clearly visible next to the
   continuation action.
3. **Given** a visitor is viewing the latest line, **When** they submit one
   valid continuation sentence of 30 words or fewer, **Then** the new sentence
   is added after the previous line and the story chain grows.
4. **Given** a visitor submits multiple sentences or more than 30 words,
   **When** the submission is checked, **Then** the line is rejected before
   publishing with clear feedback.

---

### User Story 2 - Find and Share Public Stories (Priority: P2)

As a visitor, I want to browse public stories and share a story link so that I
can quickly find something interesting and invite others to read or continue it.

**Why this priority**: Discovery and sharing bring people into the story loop
without accounts, installs, or complex social features.

**Independent Test**: A visitor can open the public feed, choose a story, read
the full chain, copy or use a shareable link, and open that link directly in a
new browser session without signing in.

**Acceptance Scenarios**:

1. **Given** public stories exist, **When** a visitor opens the feed, **Then**
   they can see story previews with enough context to choose one.
2. **Given** a visitor opens a story from the feed, **When** the story page
   loads, **Then** the full story chain appears in chronological order.
3. **Given** a visitor shares a story link, **When** another person opens it,
   **Then** the story page is readable and continuable without sign-up or login.
4. **Given** a story has a lightweight category or tag, **When** a visitor
   browses by that category, **Then** matching public stories are discoverable.

---

### User Story 3 - Use a Predefined Seed to Start (Priority: P3)

As a visitor who does not know how to begin, I want a random predefined seed
sentence so that I can start a story quickly without AI-generated help.

**Why this priority**: Seed help reduces blank-page friction while preserving
the MVP rule that story creation is based on predefined seeds and user-written
lines.

**Independent Test**: A visitor can request starter help, receive one sentence
from the fixed 50-seed set, edit or replace it, and create a public story from
the final sentence.

**Acceptance Scenarios**:

1. **Given** the visitor requests starter help, **When** the system selects a
   seed, **Then** exactly one active seed sentence from the predefined 50-item
   set is shown.
2. **Given** a seed sentence is shown, **When** the visitor accepts, edits, or
   replaces it with a valid sentence, **Then** the story can be created from
   the final sentence.
3. **Given** starter help is used, **When** the story is created, **Then** no AI
   continuation suggestion or AI-generated seed is used.

---

### User Story 4 - React, Report, and Moderate (Priority: P4)

As a visitor and as a moderator, I want lightweight reactions and safety
controls so that public collaborative stories feel fun and safe from the first
public release.

**Why this priority**: Public user-generated content requires safety controls
before launch, and reactions provide lightweight social feedback without
profiles or complex social graph features. The demonstration app may be shown
locally before launch, but it must not publish public UGC until this safety
slice is complete.

**Independent Test**: A visitor can react to a story or line, report a story or
line, high-risk content can be hidden from public view, and a moderator can
review and resolve reported content.

**Acceptance Scenarios**:

1. **Given** a public story or line is visible, **When** a visitor reacts,
   **Then** the reaction is recorded and reflected without requiring login.
2. **Given** a visitor sees inappropriate content, **When** they submit a
   report with a reason, **Then** the report is saved for moderation review.
3. **Given** content is identified as high risk, **When** safety checks run,
   **Then** the content is hidden from public view pending review.
4. **Given** a moderator reviews a report, **When** they resolve it, **Then**
   the reported content is marked as hidden or visible with a recorded outcome.

### Edge Cases

- Another visitor adds a continuation while someone is writing; the writer must
  see the updated latest line before publishing.
- A submitted sentence includes abbreviations, initials, or punctuation that
  could look like multiple sentences; validation must avoid blocking common
  single-sentence usage unnecessarily.
- A submitted line contains only whitespace, repeated punctuation, spam, or
  unsafe content; it must not publish as a story line.
- A visitor repeatedly submits reactions, reports, or story lines too quickly;
  safety controls must limit abuse while keeping normal use low-friction.
- A shared link points to hidden or removed content; the page must avoid
  exposing unsafe content and provide a clear public state.
- The predefined seed set has fewer or more than 50 active items; starter help
  must not proceed until the active seed set is exactly 50.

## Requirements *(mandatory)*

### Constitutional Requirements

- **CR-001**: If the feature accepts story lines, the system MUST validate that
  each submitted line is one sentence and no more than 30 words.
- **CR-002**: MVP story reading, starting, continuing, reacting, reporting, and
  sharing MUST NOT require sign-up or login.
- **CR-003**: Public story pages MUST have stable shareable web URLs when story
  content is exposed.
- **CR-004**: If starter help is included, the system MUST randomly select from
  exactly 50 predefined seed sentences and MUST NOT generate AI continuations.
- **CR-005**: If public user-generated story content is exposed, the system MUST
  include reporting, filtering, spam detection, rate limiting, admin review, and
  auto-hide for high-risk content.
- **CR-006**: If the feature accepts story lines, the contribution UI MUST show
  the previous/latest sentence near the editor and guide the user to write a
  connected continuation.
- **CR-007**: User-facing MVP experiences MUST remain playful, mobile-friendly,
  and social-game oriented for creative users around ages 16-24.
- **CR-008**: MVP scope MUST NOT introduce user profiles, contribution history,
  AI writing help, generated audio/video, native apps, branching paths,
  leaderboards, badges, private rooms, classroom mode, multi-language chains,
  complex recommendations, or complex social graph features.

### Functional Requirements

- **FR-001**: Visitors MUST be able to start a public story without sign-up or
  login.
- **FR-002**: Visitors MUST be able to continue a public story without sign-up
  or login.
- **FR-003**: The system MUST accept only one sentence per story line.
- **FR-004**: The system MUST accept only story lines of 30 words or fewer.
- **FR-005**: The system MUST reject invalid story lines before publication and
  explain the reason in user-facing language.
- **FR-006**: The story page MUST show the full story chain in chronological
  order.
- **FR-007**: The contribution flow MUST show the latest line close to the
  continuation input.
- **FR-008**: The contribution flow MUST guide visitors to write a sentence that
  connects to the latest line and remains easy for the next person to continue.
- **FR-009**: The system MUST detect when a newer latest line exists before a
  pending continuation is published and require the visitor to review the
  updated context.
- **FR-010**: Visitors MUST be able to browse public stories from a feed.
- **FR-011**: Story previews in the public feed MUST provide enough context for
  visitors to decide whether to open or continue the story.
- **FR-012**: Public story pages MUST be readable through stable shareable web
  links.
- **FR-013**: Visitors MUST be able to share public story pages without sign-up
  or login.
- **FR-014**: Starter help MUST use exactly 50 predefined seed sentences.
- **FR-015**: Starter help MUST randomly present one active predefined seed
  sentence when requested.
- **FR-016**: Visitors MUST be able to accept, edit, or replace a predefined
  seed before creating the story.
- **FR-017**: The MVP MUST NOT provide AI continuation suggestions,
  AI-generated seeds, generated audio, generated video, native app-only flows,
  profiles, contribution history, branching paths, leaderboards, badges,
  private rooms, classroom mode, multi-language chains, complex
  recommendations, or complex social graph features.
- **FR-018**: Visitors MUST be able to react to a public story or story line
  without sign-up or login.
- **FR-019**: Visitors MUST be able to report a public story or story line
  without sign-up or login.
- **FR-020**: The system MUST include content filtering, spam detection, rate
  limiting, report review, and auto-hide for high-risk public content.
- **FR-021**: Moderators MUST be able to review reports, hide or unhide
  reported content, and record a resolution.
- **FR-022**: Public pages MUST not expose content that is hidden or pending
  high-risk review.
- **FR-023**: The MVP experience MUST use playful, low-pressure social game
  framing rather than serious writing-tool framing.
- **FR-024**: The system MUST preserve enough anonymous visitor state to apply
  contribution, reaction, report, spam, and rate-limit rules without requiring
  accounts.

### Key Entities *(include if feature involves data)*

- **Visitor**: An anonymous person using the MVP; associated with story starts,
  continuations, reactions, reports, and safety limits without requiring an
  account.
- **Story**: A public collaborative story with a stable shareable location,
  visibility state, lightweight categorization, and ordered lines.
- **StoryLine**: One sentence in a story chain; includes content, order,
  source type, moderation state, and the visitor who submitted it.
- **SeedSentence**: One of exactly 50 active predefined starter sentences used
  when visitors request help starting a story.
- **StoryReaction**: A lightweight reaction from a visitor to a story or line.
- **Report**: A visitor-submitted safety report against a story or line,
  including reason and review status.
- **ModerationAction**: A recorded moderation outcome such as hide, unhide, or
  resolve report.
- **StoryTag**: A lightweight category or prompt label used only for basic
  discovery and not for complex recommendations.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 90% of first-time visitors can create a valid public
  story from the start flow in under 60 seconds during usability testing.
- **SC-002**: At least 90% of first-time visitors can open a public story and
  add a valid continuation in under 45 seconds during usability testing.
- **SC-003**: 100% of submitted story lines over 30 words or clearly containing
  multiple sentences are blocked before public publication in validation tests.
- **SC-004**: 100% of public story pages tested through shared links are
  readable without sign-up, login, or app installation.
- **SC-005**: Starter help never appears unless exactly 50 predefined active
  seed sentences are available.
- **SC-006**: At least 95% of successful continuation attempts happen with the
  latest line visible in the same contribution flow.
- **SC-007**: 100% of reported stories and story lines appear in moderation
  review with a clear target and reason.
- **SC-008**: 100% of content marked high risk is hidden from public story
  reading before moderator resolution.
- **SC-009**: During beta, at least 30% of created public stories receive one
  continuation within 24 hours.
- **SC-010**: During beta, at least 20% of visitors return within 7 days to read
  or continue a story.
- **SC-011**: In product review, all MVP screens are judged playful,
  mobile-friendly, and social-game oriented rather than formal writing-tool
  oriented.

## Assumptions

- Visitors access the MVP through modern web browsers on mobile and desktop.
- MVP participation remains anonymous and account-free for reading, starting,
  continuing, reacting, reporting, and sharing.
- Anonymous visitor state may be used only to support continuity, safety,
  abuse prevention, and rate limiting.
- Public stories are visible to anyone with the link unless hidden by safety or
  moderation state.
- Basic story tags may support simple feed discovery, but friend graphs,
  personalization, and complex recommendations are out of scope.
- Post-MVP AI, audio, video, native apps, profiles, private rooms, classrooms,
  and branching story paths remain excluded from this feature.
