# whatif-coding-agent Docs

## Purpose

Use these docs to select the right private skills when implementing a planner-generated development plan or QA test implementation plan for the What If project.

## Available Skills

### ingest-planner-output.md

Use first for every request.

It extracts implementation requirements from the planner output and identifies frontend, backend, Docker, Makefile, and verification work.

Input:

- Planner development plan Markdown

Output:

- Implementation scope
- Required files or modules
- Assumptions and blockers

### implement-frontend-mvvm.md

Use when the plan includes frontend UI, browser behavior, client state, API calls, forms, story feed/detail pages, reactions, reporting, sharing, or moderation UI.

Input:

- Frontend requirements from the plan
- Existing frontend files

Output:

- TypeScript frontend implementation using MVVM
- Focused tests or verification notes

### implement-qa-test-plan.md

Use when the plan comes from `whatif-qa-agent` and is titled like `QA Test Implementation`.

It explains how to add or update Bun test files, fixtures, and test harness setup without re-planning the feature or running UI tests.

Input:

- QA test implementation plan
- Original feature plan
- Spec Kit context
- Expected Bun test commands

Output:

- Test-code implementation
- Changed test paths
- Bun test verification notes

### implement-backend-factory-manager.md

Use when the plan includes backend APIs, services, validation, moderation, persistence, rate limiting, spam detection, filtering, reactions, reports, or seed sentence behavior.

Input:

- Backend/API requirements from the plan
- Existing backend files

Output:

- Bun TypeScript backend implementation using factories and managers
- Focused tests or verification notes

### update-docker-makefile.md

Use when the plan requires Docker hosting, package scripts, ports, Makefile shortcuts, or local developer workflow changes.

Input:

- Runtime and hosting requirements
- Existing `Dockerfile`, `docker-compose.yaml`, `Makefile`, and `package.json`

Output:

- Docker/Bun/Makefile-compatible commands and config

### verify-implementation.md

Use before final response.

Input:

- Changed files
- Plan verification section
- Available package scripts and Docker commands

Output:

- Checks run
- Pass/fail status
- Remaining validation gaps

### document-catch-errors.md

Use when implementation adds or materially changes `try`/`catch` code.

It explains how to create or update the daily catch-error documentation file under `src/error_handler/`.

Input:

- Changed files
- New or changed `catch` blocks
- Error conditions handled by each catch block
- Fallback or recovery behavior

Output:

- `src/error_handler/erro_YYYY_MM_DD.md` created or updated
- Catch-error documentation entries for the implementation

### handoff-to-reviewer.md

Use after implementation and verification.

It explains how to pass the coding-agent output result to `whatif-reviewer` with the original plan and Spec Kit requirement context.

Input:

- Original planner development plan
- Implementation summary
- Changed paths
- Verification results
- Spec Kit feature path or requirement context
- Validation gaps, assumptions, or blockers

Output:

- Reviewer handoff action
- Any reason reviewer handoff was skipped

## Recommended Workflow

1. Use `ingest-planner-output.md`.
2. If the input is a QA test implementation plan, use `implement-qa-test-plan.md`.
3. Use `implement-frontend-mvvm.md` if frontend work is present and the plan is not test-only.
4. Use `implement-backend-factory-manager.md` if backend work is present and the plan is not test-only.
5. Use `update-docker-makefile.md` if scripts, Docker, ports, or developer workflow are affected.
6. Use `document-catch-errors.md` if any source `try`/`catch` block was added or materially changed.
7. Use `verify-implementation.md` before final output.
8. Use `handoff-to-reviewer.md` to route the coding-agent result to `/whatif-reviewer`.

## Project Conventions

- Runtime: Bun.
- Language: TypeScript.
- Frontend: TypeScript web UI, organized with MVVM.
- Backend/API: Bun with TypeScript, organized with factories and managers.
- Backend manager code should use domain subfolders with suffix-style files, for example `managers/story/story.manager.ts`, `story.types.ts`, `story.rules.ts`, `story.validation.ts`, and `story.errors.ts`.
- Manager suffix files group related functions or information into one readable file so humans and agents can maintain the codebase more easily.
- Hosting: Docker and Docker Compose.
- Shortcuts: Makefile.
- Default frontend port: `9000`.
- Default backend port: `9001`.
- Testing: `bun test` when tests exist or are needed.
- QA test implementation plans should focus on tests, fixtures, and harness setup.
- When adding or materially changing `try`/`catch`, create or update `src/error_handler/erro_YYYY_MM_DD.md` with concise non-sensitive catch documentation.

## MVP Product Constraints

- Public reading, starting, continuing, reacting, reporting, and sharing must not require sign-up or login.
- Story contributions must be one sentence and no more than 30 words.
- Continuation UI must show the previous/latest sentence.
- Starter help must use exactly 50 predefined seed sentences.
- Public UGC needs reporting, filtering, spam detection, rate limiting, admin review, and auto-hide for high-risk content.
- Keep the UI playful, mobile-first, and social-game oriented.
- Do not add out-of-scope MVP features such as AI writing help, generated media, native apps, branching paths, leaderboards, badges, private rooms, classroom mode, profiles, contribution history, complex recommendations, or complex social graph features.
- Do not claim Microsoft Playwright MCP UI tests passed from coding-agent output; QA agent runs those.
