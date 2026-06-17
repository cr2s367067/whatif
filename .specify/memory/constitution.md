<!--
Sync Impact Report
Version change: 1.1.0 -> 1.1.1
Modified principles:
- I. Core Story Loop First -> I. Core Story Loop First (clarified line-by-line collaborative story thesis)
- Audience and Positioning (clarified lightweight social game framing and expected story outcomes)
Added sections:
- None
Removed sections:
- None
Templates requiring updates:
- ✅ .specify/templates/plan-template.md (reviewed; no change required)
- ✅ .specify/templates/spec-template.md (reviewed; no change required)
- ✅ .specify/templates/tasks-template.md (reviewed; no change required)
- ✅ .specify/templates/commands/*.md (directory not present in this checkout)
- ✅ AGENTS.md (reviewed; no change required)
- ✅ what_if_project_overview.md (reviewed; already contains supplied framing)
- ✅ what_if_spec_kit_web_first_no_login.md (reviewed; no change required)
Follow-up TODOs: None
-->
# What if Constitution

## Core Principles

### I. Core Story Loop First
All feature work MUST protect and improve the primary loop: browse public
stories, open a public story page, read the latest story line, add one short
continuation sentence, see the story grow, react, report, share the story link,
and return later to see what happened next. P1 scope MUST deliver a working
slice of that loop before secondary discovery, analytics, personalization,
visual polish, or post-MVP experiments expand. What if MUST treat each story as
a line-by-line collaboration: one person writes a line, the next person
continues it, and the story grows through everyone's imagination. Rationale:
the product succeeds only if collaborative one-sentence storytelling is
immediate, repeatable, surprising, and easy to rejoin.

### II. Web-First Shareable Public Experience
The web app MUST be the first optimized product experience. Public story
reading, story sharing pages, story feed, story detail pages, story chain view,
browser-fast contribution, and community discovery MUST be treated as core
surfaces. Every public story page MUST be mobile-friendly, usable without native
app install or account setup, and exposed through a stable shareable URL.
Rationale: growth depends on frictionless browser access and public sharing.

### III. Low-Friction Connected Contribution
The MVP MUST NOT require sign-up or login to start, continue, react to, report,
or share a story. Every submitted story line MUST be one sentence and no more
than 30 words, with server-side validation and user-facing error feedback. The
contribution flow MUST show the previous/latest sentence next to the editor and
MUST frame each continuation as connected to what came before. Each submitted
line MUST be short enough and open-ended enough for the next person to continue.
Rationale: participation must be fast enough to preserve playful momentum while
keeping story chains readable and coherent.

### IV. Safety-First Community Design
Because all story content is user-generated content, safety controls MUST ship
with the first public release. The MVP MUST include reports, content filtering,
spam detection, rate limiting, admin review, and auto-hide for high-risk
content. Reporting MUST be available from public story and line contexts.
Moderation dashboard workflows MUST allow review, hide/unhide, and report
resolution for flagged content. Rationale: public collaborative writing can be
abused immediately, so trust and safety is core infrastructure.

### V. MVP Scope Discipline: Seeds, Not Overbuild
MVP scope MUST include starting a story, continuing a story, public feed, public
story page, full story chain view, reactions, reports, web sharing pages,
random seed selection from exactly 50 predefined seed sentences, and a basic
moderation dashboard. The MVP MUST use predefined seed selection only and MUST
NOT include AI continuation suggestions, AI-generated seed sentences, generated
audio, generated video, native mobile apps, branching story paths, leaderboards,
badges, private rooms, classroom mode, multi-language story chains, user
profiles, contribution history, complex recommendation systems, or complex
social graph features. New features that do not strengthen the core story loop,
public sharing, discovery, or safety MUST be deferred until the MVP is
complete. Rationale: hand-written user contributions are the product, and
constrained scope protects delivery.

### VI. Spec-First Testable Delivery
Every feature MUST start from a spec that names user journeys, acceptance
scenarios, measurable success criteria, and constitution checks. Plans and
tasks MUST include verification for sentence validation, connected continuation
UX, anonymous contribution, sharing URLs, safety controls, and no-AI/no-auth
MVP constraints where relevant. Implementation MUST NOT be considered complete
until the target journey is independently testable through the web UI and
API/server behavior. Rationale: the product rules are simple but strict, and
regressions will harm trust quickly.

## Audience and Positioning

What if MUST be designed as a playful social storytelling game, not as a
serious writing tool, full writing platform, AI writing tool, video generation
app, social network, or native-first mobile app. User-facing MVP design, copy,
and interaction patterns MUST optimize for mobile-first creative users,
especially Gen Z and young Millennials around ages 16-24 who enjoy short-form
storytelling, fandom, roleplay, writing prompts, interactive fiction, and
creative social games. The product MUST feel like a lightweight social game
where many people create one story together and the result can become
unexpected, funny, emotional, dramatic, or chaotic without requiring any one
person to write a complete story alone.

Secondary use by writing clubs, friend groups, fandom communities, language
learners, classrooms, creative party-game users, and online communities MAY be
supported only when it does not add MVP-only modes or slow the public story
loop. The approved positioning is: "What if is a social storytelling game where
everyone adds one short sentence, and nobody knows where the story will go
next." The approved short tagline is: "One sentence. Infinite story paths."

## MVP Product Scope

The initial product scope MUST include these web experiences:

- Public story reading
- Story sharing pages with stable public URLs
- Public story feed
- Story detail page
- Full story chain view
- Story contribution flow for starting and continuing stories
- Reactions
- Reports
- Random seed selection from exactly 50 pre-written seed sentences
- Basic moderation dashboard

The MVP MUST exclude:

- Required sign-up or login
- User profiles
- Contribution history
- AI continuation suggestions
- AI-generated seed sentences
- AI-generated next story lines
- Generated audio
- Generated video
- Native iOS or other native mobile apps
- Branching story paths
- Leaderboards
- Badges
- Private rooms
- Classroom mode
- Multi-language story chains
- Complex recommendation systems
- Complex social graph features

Any scope addition MUST document which core loop, sharing, discovery, or safety
requirement it advances. If the connection is indirect, the item MUST move to
post-MVP scope.

## Delivery Requirements

Feature specs MUST prioritize the core story loop before secondary flows. The
first user story in a feature that touches stories MUST be independently
testable through the web and MUST prove that a user can complete the relevant
loop step without authentication.

Plans MUST include constitution checks for:

- Web-first public UX and shareable URLs
- One-sentence and 30-word maximum validation
- Previous/latest sentence context for connected continuations
- Anonymous MVP access
- Seed-only story starts with 50 predefined seed sentences when starter help is used
- No AI continuation suggestions or AI-generated seed sentences
- No MVP-only user profiles, contribution history, native apps, private rooms,
  classroom mode, branching paths, leaderboards, badges, generated audio/video,
  multi-language chains, complex recommendations, or complex social graphs
- Reporting, filtering, spam detection, rate limiting, admin review, and auto-hide
- Mobile-friendly playful social-game positioning for the target audience
- Testable acceptance criteria for the affected story journey

Tasks MUST include safety and validation work before or alongside public
contribution work. Moderation, report handling, rate limiting, and high-risk
auto-hide MUST NOT be postponed to polish when a feature exposes public UGC.

## Governance

This constitution supersedes conflicting feature requests, templates, and
implementation convenience. All specs, plans, tasks, and reviews MUST check
compliance with the principles above before implementation begins and again
before release.

Amendments MUST include:

- A clear rationale for the change
- A semantic version bump
- The date of amendment
- Updates to affected Spec Kit templates or runtime guidance
- Explicit migration notes when existing behavior or scope changes

Versioning policy:

- MAJOR: Redefines or removes a core principle or weakens MVP safety,
  web-first, no-auth, no-AI, no-overbuild, or target-positioning constraints.
- MINOR: Adds a new principle, required product surface, required exclusion,
  audience/positioning rule, or required delivery gate.
- PATCH: Clarifies wording without changing obligations.

Compliance review MUST reject work that violates sentence limits, requires MVP
authentication, adds AI continuation suggestions or AI-generated seed
sentences, omits required safety controls for public UGC, hides public story
sharing behind non-web flows, or adds post-MVP product surfaces without an
approved scope amendment.

**Version**: 1.1.1 | **Ratified**: 2026-06-03 | **Last Amended**: 2026-06-17
