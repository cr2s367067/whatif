# What if — Spec Kit Content

## Web-First, No Login, Random Seed Version

---

## 1. Constitution Prompt

Use this for `/speckit.constitution`.

```text
/speckit.constitution Create governing principles for What if, a web-first social storytelling game where users build stories together one sentence at a time.

The project must prioritize the core story loop first: read the latest line, add one short sentence, see the story grow, react, share, and return later.

Every submitted story line must be one sentence and no more than 30 words.
Every submitted story line must be connected to the previous sentence and easy
for the next person to continue.

The first product experience should be optimized for the web. Public story pages, story sharing, community discovery, and fast browser access are core product priorities.

The web version should support:
- Public story reading
- Story sharing pages
- Story feed
- Story detail page
- Story contribution flow
- Reactions
- Reporting
- Basic moderation dashboard

The MVP should not require sign-up or login.

The MVP should use predefined seed generation instead of AI generation. The product should include 50 pre-written seed sentences and randomly select one when the user wants help starting a story.

The MVP should not include AI continuation suggestions. Users should write the next sentence themselves.

The MVP should not include user profiles, contribution history, generated audio,
generated video, native mobile apps, branching story paths, leaderboards,
badges, private rooms, classroom mode, multi-language story chains, complex
recommendation systems, or complex social graph features.

Because the product is user-generated content, moderation and safety are required from day one, including reports, filtering, spam detection, rate limiting, admin review, and auto-hide for high-risk content.

The MVP should include:
- Starting a story
- Continuing a story
- Public story feed
- Public story page
- Story chain view
- Reactions
- Reports
- Web sharing pages
- Random seed generation from 50 predefined seed sentences
- Basic moderation dashboard

The constitution should enforce web-first UX, low-friction story contribution, safety-first community design, MVP scope discipline, shareable public story pages, and spec-first testable delivery.
The product should feel like a playful social storytelling game for mobile-first
creative users, not a serious writing tool.
```

---

## 2. First Version of `/speckit.specify`

Use this for your first feature spec.

```text
/speckit.specify Build the MVP core story loop for What if, a web-first social storytelling game where users create a collaborative story one sentence at a time.

Users can start a public story with one short beginning sentence.

Users can browse public stories from a web story feed.

Users can open a public story page and read the full story chain in chronological order.

Users can clearly see the latest story line before continuing.

Users can add exactly one continuation sentence with no more than 30 words.
Users can see the latest sentence beside the continuation input so their next
sentence connects to what came before.

Users can react to story lines or stories.

Users can report inappropriate content.

Users can share public story pages with other people through a web link.

The MVP should not require sign-up or login.

The MVP should use random seed generation instead of AI seed generation.

The system should include 50 predefined seed sentences.

When a user wants help starting a story, the system randomly selects one seed sentence from the predefined seed list.

The MVP should not include AI continuation suggestions.

The MVP should not include user profiles, contribution history, generated audio,
generated video, native mobile apps, branching story paths, leaderboards,
badges, private rooms, classroom mode, multi-language story chains, complex
recommendation systems, or complex social graph features.

The MVP should focus on proving this question:

Do users enjoy continuing stories line by line on the web, and do they come back to see what happened next?
```

---

# Feature Specification: Core Story Loop MVP

**Feature Branch**: `001-core-story-loop`  
**Created**: 2026-06-03  
**Status**: Draft  
**Product**: What if  
**Platform Priority**: Web-first  

## Feature Goal

Build the MVP core story loop for What if.

The MVP should allow users to create, continue, read, react to, report, and share collaborative stories through the web.

The first version should prove whether users enjoy continuing stories line by line on the web and whether they return to see what happened next.

The MVP should prioritize public story pages, web sharing, community discovery, and low-friction contribution.

The MVP should not require sign-up or login.

The MVP should not use AI continuation suggestions.

The MVP should use 50 predefined seed sentences and randomly select one when users need help starting a story.

---

## Core User Stories

### User Story 1 — Start a Story

As a user, I want to start a story with one short sentence so that other people can continue it.

#### Acceptance Criteria

- User can create a new public story from the web app.
- First story line must be one sentence.
- First story line must be no more than 30 words.
- User can write the first sentence manually.
- User can request a random seed sentence.
- System randomly selects one seed sentence from 50 predefined seed sentences.
- User can use, edit, or replace the random seed before creating the story.
- After creation, the story has a public web page that can be shared.

---

### User Story 2 — Continue a Story

As a user, I want to continue another person’s story with one sentence so that the story grows collaboratively.

#### Acceptance Criteria

- User can browse stories waiting for continuation.
- User can open a public story page.
- User can read the story chain in chronological order.
- User can clearly see the latest line before writing.
- User can submit one continuation sentence.
- Continuation sentence must be no more than 30 words.
- System blocks multi-sentence submissions.
- System blocks submissions over 30 words.
- If another user submits first, the system shows the updated latest line before allowing submission.

---

### User Story 3 — Browse Web Story Feed

As a user, I want to browse public stories from the web so that I can quickly find something interesting to read or continue.

#### Acceptance Criteria

- User can see a public web story feed.
- Feed can show new stories.
- Feed can show stories waiting for continuation.
- Feed can show completed stories.
- Feed can show stories by genre.
- Each story preview shows enough context to help the user decide whether to open it.
- Public story pages can be opened through direct links.
- Public story pages are readable without needing to install anything.
- Public story pages are readable without sign-up or login.

---

### User Story 4 — Share a Story

As a user, I want to share a story link so that other people can read or continue the story from the web.

#### Acceptance Criteria

- Each public story has a shareable URL.
- User can copy a story link.
- Shared links open directly to the story page.
- Story page shows the title, story chain, latest line, and continuation action.
- Users can read public stories without sign-up or login.
- Users can continue public stories without sign-up or login.

---

### User Story 5 — React and Report

As a user, I want to react to good story lines and report inappropriate content so that the community feels fun and safe.

#### Acceptance Criteria

- User can react to story lines.
- User can react to completed stories.
- User can report inappropriate stories or story lines.
- Reported content is saved for moderation review.
- High-risk content can be hidden pending review.
- Admins can review reported content from a basic web moderation dashboard.

---

## Functional Requirements

- FR-001: System must allow users to start a story from the web app without sign-up or login.
- FR-002: System must allow users to continue a story from a web story page without sign-up or login.
- FR-003: Each story line must be one sentence only.
- FR-004: Each story line must be no more than 30 words.
- FR-005: System must show the full story chain in chronological order.
- FR-006: System must clearly show the latest line before continuation.
- FR-007: System must support a public web story feed.
- FR-008: System must support public story pages.
- FR-009: System must support shareable story URLs.
- FR-010: System must allow users to read public stories without sign-up or login.
- FR-011: System must allow users to contribute to public stories without sign-up or login.
- FR-012: System must support reactions.
- FR-013: System must support reporting.
- FR-014: System must support basic moderation status.
- FR-015: System must support a basic web moderation dashboard.
- FR-016: System must include 50 predefined seed sentences.
- FR-017: System must allow users to request a random seed sentence when starting a story.
- FR-018: System must randomly select one seed sentence from the predefined seed list.
- FR-019: System must allow users to edit or replace the random seed before submitting it as the first story line.
- FR-020: System must not include AI continuation suggestions in the MVP.
- FR-021: System must not require sign-up or login in the MVP.

---

## Key Entities

### Visitor

Represents an anonymous person using the web app.

Fields:
- temporary visitor id
- session id
- created stories
- contributed stories
- reactions
- reports
- created at

### Story

Represents a collaborative story chain.

Fields:
- id
- title
- slug
- public URL
- status
- genre
- visibility
- created at
- updated at

### StoryLine

Represents one sentence inside a story.

Fields:
- id
- story id
- visitor id
- content
- order index
- source type: manual or random seed
- moderation status
- created at

### StoryReaction

Represents a visitor reaction.

Fields:
- id
- visitor id
- target type
- target id
- reaction type
- created at

### SeedSentence

Represents one predefined story seed.

Fields:
- id
- content
- genre
- tone
- active status
- created at

### Report

Represents user-submitted safety reports.

Fields:
- id
- reporter visitor id
- target type
- target id
- reason
- status
- created at

### ModerationAction

Represents admin or system moderation actions.

Fields:
- id
- admin id
- target type
- target id
- action type
- reason
- created at

---

## Success Criteria

- User can create a story from the web app in under 60 seconds.
- User can open a story from the web feed and submit a continuation in under 45 seconds.
- Public story pages can be opened and read without installing anything.
- Public story pages can be opened and read without sign-up or login.
- User can copy and share a story link.
- User can request a random seed sentence from the 50 predefined seed sentences.
- 95% of over-30-word submissions are blocked before publishing.
- 95% of multi-sentence submissions are blocked before publishing.
- Reported content appears in the moderation review system.
- During beta, at least 30% of created stories receive one continuation within 24 hours.
- During beta, at least 20% of visitors return within 7 days to view or continue a story.

---

## Out of Scope for MVP

- Sign-up / login
- User accounts
- User profiles
- Contribution history
- AI continuation suggestions
- AI-generated seed sentences
- Generated audio
- Generated video
- Native mobile apps
- Branching story paths
- Leaderboards
- Badges
- AI-generated cover images
- Private rooms
- Classroom mode
- Multi-language story chains
- Complex recommendation systems
- Complex social graph features
