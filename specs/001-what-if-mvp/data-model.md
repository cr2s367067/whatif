# Data Model: MVP Story Loop

## Visitor

Anonymous participant used for continuity and abuse prevention without account
creation.

Fields:

- `id`: stable anonymous visitor identifier
- `sessionId`: browser/session identifier
- `createdAt`: first seen timestamp
- `lastSeenAt`: latest activity timestamp
- `rateLimitState`: contribution, reaction, and report counters/windows

Relationships:

- Creates many `Story` records
- Creates many `StoryLine`, `StoryReaction`, and `Report` records

Validation:

- Must not require profile, email, username, or login credential
- Must be sufficient for rate limiting and duplicate reaction/report controls

## Story

Public collaborative story chain.

Fields:

- `id`: unique identifier
- `slug`: stable public URL slug
- `title`: short generated or derived display title
- `status`: `active`, `hidden`, `closed`
- `visibility`: `public`, `hidden`
- `tagIds`: lightweight discovery tags
- `createdByVisitorId`: anonymous starter
- `createdAt`, `updatedAt`: timestamps
- `latestLineId`: current latest line

Relationships:

- Has many ordered `StoryLine` records
- Has many `StoryReaction` records
- Has many `Report` records

State transitions:

- `active` -> `hidden` when high-risk content or moderation action hides it
- `hidden` -> `active` when moderation restores it
- `active` -> `closed` when story is no longer accepting continuations

## StoryLine

One sentence contribution in a story.

Fields:

- `id`: unique identifier
- `storyId`: parent story
- `visitorId`: anonymous contributor
- `content`: submitted sentence
- `orderIndex`: chronological position
- `sourceType`: `manual` or `predefined_seed`
- `baseLatestLineId`: latest line shown when contributor began submitting
- `moderationStatus`: `visible`, `pending_review`, `hidden`, `rejected`
- `createdAt`: timestamp

Validation:

- Content must contain exactly one sentence
- Content must be 1-30 words
- Content must not be blank, spam-only, or high-risk unsafe content
- Continuation must reference the current latest line; stale submissions require
  review of the updated latest line before publication

Relationships:

- Belongs to one `Story`
- Created by one `Visitor`
- Can receive `StoryReaction` and `Report` records

## SeedSentence

Predefined starter help.

Fields:

- `id`: unique identifier
- `content`: one sentence seed
- `genre`: optional lightweight category
- `tone`: optional lightweight tone
- `active`: whether available for random selection
- `createdAt`, `updatedAt`: timestamps

Validation:

- Exactly 50 active seed sentences must exist before starter help is available
- Active seed content must be one sentence and 30 words or fewer
- Seed generation must not use AI in the MVP

## StoryReaction

Lightweight social feedback without profiles.

Fields:

- `id`: unique identifier
- `visitorId`: anonymous reacting visitor
- `targetType`: `story` or `story_line`
- `targetId`: target record
- `reactionType`: allowed reaction value such as `like`, `funny`, `unexpected`,
  or `emotional`
- `createdAt`: timestamp

Validation:

- Visitor may not spam duplicate reactions beyond the allowed product rule
- Hidden content cannot receive public reactions

## Report

Visitor-submitted safety report.

Fields:

- `id`: unique identifier
- `reporterVisitorId`: anonymous reporter
- `targetType`: `story` or `story_line`
- `targetId`: target record
- `reason`: selected or short text reason
- `status`: `open`, `in_review`, `resolved`
- `riskLevel`: `low`, `medium`, `high`
- `createdAt`, `resolvedAt`: timestamps

Validation:

- Report target must exist
- Reason must be present
- Repeated report spam is rate limited

State transitions:

- `open` -> `in_review` when moderation begins
- `open` or `in_review` -> `resolved` when an action is recorded

## ModerationAction

Moderator or system safety decision.

Fields:

- `id`: unique identifier
- `reportId`: optional related report
- `targetType`: `story` or `story_line`
- `targetId`: target record
- `actionType`: `hide`, `unhide`, `resolve`, `reject`
- `reason`: concise action reason
- `actorType`: `system` or `moderator`
- `createdAt`: timestamp

Validation:

- Hide/unhide actions must update public visibility or moderation state
- High-risk auto-hide must record a system action

## StoryTag

Lightweight discovery label.

Fields:

- `id`: unique identifier
- `name`: display label
- `slug`: URL-safe label

Validation:

- Tags support simple feed filtering only
- Tags must not become complex recommendations or social graph features
