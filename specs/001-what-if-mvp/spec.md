# Feature Specification: What if MVP

**Feature Branch**: `001-what-if-mvp`

**Created**: 2026-06-08

**Status**: Draft

**Input**: User description: "What if constitution and project overview for the web-first collaborative storytelling MVP"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Continue a Public Story (Priority: P1)

As a visitor, I want to open a public story, read the latest sentence, and add
one connected sentence so that the story grows through shared imagination.

**Why this priority**: This is the core behavior the MVP exists to prove:
read one sentence, add one sentence, and continue the story.

**Independent Test**: A visitor can open a public story page without signing in,
see the latest sentence, submit one valid continuation sentence of 30 words or
fewer, and see the new sentence appear in the story chain.

**Acceptance Scenarios**:

1. **Given** a public story with at least one visible sentence, **When** a
   visitor opens the story page, **Then** the visitor sees the full story chain,
   the latest sentence, and a visible continuation action.
2. **Given** a visitor enters one connected sentence of 30 words or fewer,
   **When** the visitor submits the continuation, **Then** the sentence is added
   as the newest line and the story page shows the updated chain.
3. **Given** a visitor enters multiple sentences or more than 30 words,
   **When** the visitor submits the continuation, **Then** the submission is
   rejected with clear feedback and is not added to the story.

---

### User Story 2 - Start a Public Story (Priority: P1)

As a visitor, I want to start a public story with one short sentence so that
other people can continue it.

**Why this priority**: The product needs a simple way to create stories for the
public loop while preserving the one-sentence rule.

**Independent Test**: A visitor can create a public story without signing in,
using either a manually written first sentence or a randomly selected predefined
seed sentence, and then open the new shareable story page.

**Acceptance Scenarios**:

1. **Given** a visitor writes one valid starting sentence, **When** the visitor
   creates the story, **Then** a new public story is created with that sentence
   as the first line.
2. **Given** a visitor wants help starting, **When** the visitor requests a
   random seed, **Then** the product presents one sentence selected from exactly
   50 predefined seed sentences.
3. **Given** a visitor uses, edits, or replaces a random seed with one valid
   sentence, **When** the visitor creates the story, **Then** the story is
   published with a stable shareable page.

---

### User Story 3 - Browse and Read Public Stories (Priority: P2)

As a visitor, I want to browse public stories and read story chains so that I
can quickly find something interesting to continue.

**Why this priority**: Discovery helps users reach the core loop, but it depends
on the start and continuation flows being clear.

**Independent Test**: A visitor can open the public story feed, choose a story,
and read the full story chain without signing in or installing anything.

**Acceptance Scenarios**:

1. **Given** public stories exist, **When** a visitor opens the story feed,
   **Then** the visitor sees story previews with enough context to decide what
   to open.
2. **Given** a visitor selects a story preview, **When** the story page opens,
   **Then** the visitor can read the story chain in chronological order and see
   the latest sentence clearly.
3. **Given** a story has no visible lines because of moderation status,
   **When** a visitor opens it, **Then** the product shows a safe empty or
   unavailable state instead of exposing hidden content.

---

### User Story 4 - React, Share, and Report (Priority: P2)

As a visitor, I want to react to, share, and report public stories or story
lines so that the experience feels social, spreadable, and safe.

**Why this priority**: Reactions and sharing support the social game loop, while
reporting is required for public user-generated content.

**Independent Test**: A visitor can react to visible content, copy or open a
shareable story link, and submit a report for inappropriate content without
signing in.

**Acceptance Scenarios**:

1. **Given** a visible story or story line, **When** a visitor reacts, **Then**
   the reaction is recorded and reflected in the experience.
2. **Given** a public story page, **When** a visitor shares the story, **Then**
   the shared link opens the same public story page for another visitor.
3. **Given** a visitor sees inappropriate content, **When** the visitor reports
   the story or line, **Then** the report is saved for moderation review and the
   visitor receives confirmation.

---

### User Story 5 - Review Reported Content (Priority: P3)

As a moderator, I want to review reported stories and story lines so that unsafe
or inappropriate content can be hidden, restored, or resolved.

**Why this priority**: Basic moderation is mandatory before public release, but
it supports rather than replaces the core visitor loop.

**Independent Test**: A moderator can view reported content, see report context,
hide or unhide content, and mark a report as resolved.

**Acceptance Scenarios**:

1. **Given** a report has been submitted, **When** a moderator opens the review
   queue, **Then** the report appears with the target content and reason.
2. **Given** content is high risk, **When** it is flagged by safety controls,
   **Then** it is hidden from public view pending review.
3. **Given** a moderator decides on a report, **When** the moderator resolves
   it, **Then** the content status and report status are updated consistently.

### Edge Cases

- A contribution contains punctuation that appears to split it into multiple
  sentences.
- A contribution has exactly 30 words.
- A contribution has 31 or more words.
- A contribution is empty, whitespace-only, or only punctuation.
- A continuation is submitted after another visitor has already added a newer
  sentence.
- A random seed is requested when one or more seed sentences are inactive.
- A shared story link points to hidden, removed, or unavailable content.
- A visitor tries to react to or report the same target repeatedly.
- Public content is flagged as high risk before a moderator has reviewed it.

## Requirements *(mandatory)*

### Constitutional Requirements

- **CR-001**: If the feature accepts story lines, the system MUST validate that
  each submitted line is one sentence and no more than 30 words.
- **CR-002**: MVP story reading, starting, continuing, reacting, reporting, and
  sharing MUST NOT require sign-up or login.
- **CR-003**: Public story pages MUST have stable shareable web URLs when story
  content is exposed.
- **CR-004**: If starter help is included, the system MUST randomly select from
  exactly 50 predefined seed sentences and MUST NOT generate AI continuations
  or AI seed sentences.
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

- **FR-001**: Visitors MUST be able to browse public stories from a web-first
  public story feed without signing in.
- **FR-002**: Visitors MUST be able to open a public story page and read visible
  story lines in chronological order.
- **FR-003**: Public story pages MUST clearly identify the latest visible story
  sentence before the continuation input.
- **FR-004**: Visitors MUST be able to continue a public story with exactly one
  sentence connected to the latest visible sentence.
- **FR-005**: The product MUST reject story contributions that are empty,
  multi-sentence, or longer than 30 words.
- **FR-006**: Rejected contributions MUST show clear user-facing feedback that
  explains the violated rule.
- **FR-007**: Visitors MUST be able to start a public story with one valid
  manually written sentence.
- **FR-008**: Visitors MUST be able to request one random predefined seed
  sentence when starting a story.
- **FR-009**: The seed feature MUST draw only from a configured set of exactly
  50 predefined seed sentences.
- **FR-010**: Visitors MUST be able to use, edit, or replace a random seed
  before creating the story.
- **FR-011**: Each public story MUST have a stable shareable page that can be
  opened by another visitor without signing in.
- **FR-012**: Visitors MUST be able to react to visible stories or story lines
  without signing in.
- **FR-013**: Visitors MUST be able to report visible stories or story lines
  without signing in.
- **FR-014**: Reports MUST capture the reported target, report reason, report
  status, and time of submission.
- **FR-015**: Safety controls MUST support content filtering, spam detection,
  rate limiting, and high-risk auto-hide for public story content.
- **FR-016**: Moderators MUST be able to view reported stories and story lines
  in a basic review experience.
- **FR-017**: Moderators MUST be able to hide, unhide, and resolve reported
  content.
- **FR-018**: Hidden or removed content MUST NOT appear as normal visible story
  content on public story pages or feeds.
- **FR-019**: The product MUST avoid MVP-only features listed as out of scope,
  including accounts, profiles, AI writing help, generated media, native apps,
  branching paths, rankings, private spaces, classroom modes, multi-language
  chains, complex recommendations, and complex social graph features.
- **FR-020**: User-facing copy and flows MUST present the product as a playful
  social storytelling game, not as a formal writing platform.

### Key Entities *(include if feature involves data)*

- **Visitor**: An anonymous person using the web MVP to read, start, continue,
  react to, share, or report stories.
- **Story**: A public collaborative story with a stable shareable page,
  visibility status, and ordered story lines.
- **Story Line**: One sentence in a story chain, including its content, order,
  authoring visitor, whether it began as manual text or a predefined seed, and
  moderation status.
- **Seed Sentence**: One of exactly 50 predefined starting sentences that can be
  randomly selected for story creation help.
- **Reaction**: A lightweight response from a visitor to a visible story or
  story line.
- **Report**: A visitor-submitted safety report targeting a story or story line.
- **Moderation Action**: A review decision that changes content visibility or
  report status.

### MVP Scope Boundaries

The MVP MUST stay focused on public story creation, continuation, reading,
reactions, reporting, sharing, random predefined seed help, and basic
moderation. It MUST NOT become a full writing platform, AI writing tool, video
generation app, complex social network, or native mobile app during MVP.

Future exploration of AI assistance, generated audio/video, branching paths,
user identity, contribution history, private/community modes, and richer social
features is out of scope until the core storytelling loop is validated.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 90% of test visitors can open a public story and submit
  a valid continuation sentence in under 45 seconds without signing in.
- **SC-002**: At least 90% of test visitors can start a public story in under
  60 seconds without signing in.
- **SC-003**: 100% of accepted story contributions contain one sentence and no
  more than 30 words during validation testing.
- **SC-004**: 100% of multi-sentence, empty, and 31+ word submissions are
  rejected before becoming visible story content during validation testing.
- **SC-005**: 100% of public story pages used in validation can be opened from a
  shared link without account setup or app installation.
- **SC-006**: 100% of random seed starts in validation use a sentence from the
  50 predefined seed sentence set.
- **SC-007**: At least 90% of test visitors understand what sentence they are
  continuing before submitting a continuation.
- **SC-008**: 100% of submitted reports appear in moderation review with the
  reported target and reason.
- **SC-009**: 100% of high-risk content identified by safety controls is hidden
  from public story views pending review.
- **SC-010**: During beta, at least 30% of created stories receive one
  continuation within 24 hours.
- **SC-011**: During beta, at least 20% of visitors return within 7 days to view
  or continue a story.

## Assumptions

- Users access the MVP through modern web browsers, with mobile-friendly layouts
  treated as the primary experience.
- MVP participation remains anonymous and does not require accounts, profiles,
  or login.
- Moderators may have access to a basic review experience even though public
  visitor flows do not require authentication.
- Story content is public by default unless hidden or removed by moderation.
- Seed sentence help uses exactly 50 predefined sentences maintained by the
  product team.
- Reactions are lightweight and do not create profiles, contribution history, or
  social graph features.
- Safety controls can use reasonable anonymous signals to limit abuse while
  preserving no-login public participation.
- The interface uses the approved positioning: "What if is a social storytelling
  game where everyone adds one short sentence, and nobody knows where the story
  will go next."
