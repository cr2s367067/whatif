# What If

What If is a demo web app for students who want to learn how to use a coding agent with a Spec-Driven Development (SDD) process to create their own products.

The product example is a collaborative storytelling game where visitors build public stories one sentence at a time. One person starts a story, the next person adds one short continuation, and the story grows through shared imagination.

## Why This Project Exists

This repository is meant to show the full agent workflow, not only the final code.

Students can study how a product idea moves through:

1. Constitution and product rules
2. Feature specification
3. Technical plan
4. Task breakdown
5. Implementation by coding agent
6. Tests, review notes, and local demo evidence

The Spec Kit artifacts live in `specs/001-what-if-mvp/`.

## Demo App Scope

Implemented MVP features:

- Public story feed
- Stable public story detail URLs
- Anonymous story start and continuation
- One sentence per contribution
- 30-word maximum per contribution
- Exactly 50 predefined random seed sentences
- Reactions
- Reports
- Basic moderation review
- High-risk content auto-hide
- Mobile-first playful UI

Out of scope for this MVP:

- Login or sign-up
- User profiles
- AI writing suggestions
- AI-generated seeds
- Generated audio or video
- Native mobile apps
- Branching paths
- Leaderboards or badges
- Private rooms or classroom mode

## Tech Stack

- Runtime: Bun
- Language: TypeScript
- Frontend: React + Vite
- Backend: Bun HTTP API
- Storage: local JSON file persistence
- Tests: Bun test

## Run Locally

Install dependencies:

```bash
bun install
```

Start backend:

```bash
bun run dev:backend
```

Start frontend in another terminal:

```bash
bun run dev:frontend
```

Local URLs:

- Frontend: `http://localhost:9000`
- Backend: `http://localhost:9001`

## Validate

Run the test suite:

```bash
bun test
```

Run TypeScript checks:

```bash
bun run typecheck
```

Build the frontend:

```bash
bun run build
```

Current validation evidence is recorded in `tests/e2e-notes/`.

## SDD Learning Path

Read these files in order to understand the agent-driven process:

1. `.specify/memory/constitution.md`
2. `specs/001-what-if-mvp/spec.md`
3. `specs/001-what-if-mvp/plan.md`
4. `specs/001-what-if-mvp/tasks.md`
5. `tests/e2e-notes/test-results.md`
6. `tests/e2e-notes/quickstart-results.md`

The important lesson: the coding agent should not start from vague instructions. It should work from clear product rules, user stories, tasks, and verification checks.

## Project Status

This is a local demonstration app. It is useful for learning the SDD workflow and testing the What If MVP loop locally.

Before using it as a public UGC product, review and harden moderation, admin access, deployment security, storage, and abuse prevention.
