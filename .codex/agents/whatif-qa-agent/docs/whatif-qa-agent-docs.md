# whatif-qa-agent Docs

## Purpose

Use this documentation to decide which `whatif-qa-agent` skills to load before planning or running QA.

The QA agent starts after `whatif-reviewer` passes coding-agent output. It creates TDD-style test plans, asks `whatif-coding-agent` to implement test code, runs Bun unit tests, runs web UI tests with Microsoft Playwright MCP, triggers `whatif-memory-agent` to refresh project memory after required QA checks pass, tells `spec-planner` when the current task is ready for the next task or user story, and opens the web app for human evaluation when all active plan, task, or user story work is complete.

## Available Skills

### ingest-reviewer-result.md

Use this skill first for every QA request.

It identifies whether the QA agent is handling a feature implementation reviewer pass or a test-code implementation reviewer pass.

Input:

- Reviewer pass result
- Original plan
- Coding-agent output
- Spec Kit context

Output:

- QA stage
- Relevant requirements
- Changed paths
- Missing context

### create-tdd-testing-plan.md

Use this skill when the QA stage is `feature-reviewed`.

It creates the testing plan before test code is implemented.

Input:

- Reviewer pass result
- Original plan
- Spec Kit requirements
- Changed paths

Output:

- TDD testing plan
- Unit test requirements
- Microsoft Playwright MCP UI test scenarios

### handoff-test-implementation-to-coding-agent.md

Use this skill after creating the testing plan.

It sends the test implementation plan to `whatif-coding-agent`.

Input:

- TDD testing plan
- Original plan
- Spec Kit context

Output:

- `/whatif-coding-agent` handoff payload

### run-unit-tests.md

Use this skill when test-code implementation has been reviewed and passed.

It runs `bun test` or the narrowest relevant Bun test command.

Input:

- Test implementation result
- Changed test paths
- Available package scripts

Output:

- Unit test command results
- Failure plan when tests fail

### run-playwright-ui-tests.md

Use this skill after unit tests pass and web UI behavior is in scope.

It runs web UI verification using Microsoft Playwright MCP.

Input:

- UI scenarios from the TDD testing plan
- Local dev server target
- Relevant story/user flow

Output:

- Microsoft Playwright MCP UI test results
- UI blockers or screenshots when available

### notify-planner-ready.md

Use this skill after unit tests, Microsoft Playwright MCP UI tests, and the memory-agent trigger pass or produce a non-blocking memory status.

It notifies `spec-planner` that QA is complete and the workflow is ready for the next task or user story.

Input:

- Unit test results
- UI test results
- Spec Kit context
- Remaining non-blocking notes

Output:

- `/spec-planner` readiness notification

### trigger-memory-agent.md

Use this skill after QA reaches `ready-for-planner`, before notifying planner.

It routes a concise QA completion packet to `whatif-memory-agent` so frontend, backend, and dataflow memory are refreshed from the latest reviewed work.

Input:

- Unit test results
- Microsoft Playwright MCP UI test results, or explicit not-applicable reason when UI behavior is out of scope
- Changed paths
- Coding-agent and reviewer summaries
- Spec Kit context

Output:

- `/whatif-memory-agent` handoff payload
- Memory update status

### open-human-evaluation-app.md

Use this skill after unit tests and Microsoft Playwright MCP UI tests pass when all active plan, task, or user story work is complete.

It starts or reuses the local web app and opens it for user human evaluation.

Input:

- Unit test results
- Microsoft Playwright MCP UI test results
- Completion evidence from `tasks.md`, `plan.md`, or reviewer/QA results
- Local app commands and URL

Output:

- Human evaluation readiness status
- App URL
- Start/open command evidence

## Recommended Workflow

1. Use `ingest-reviewer-result.md`.
2. If stage is `feature-reviewed`, use `create-tdd-testing-plan.md`.
3. Use `handoff-test-implementation-to-coding-agent.md` to ask coding-agent to implement test code.
4. When reviewer returns a pass for test-code implementation, use `run-unit-tests.md`.
5. After unit tests pass, use `run-playwright-ui-tests.md`.
6. After required QA checks pass and QA reaches `ready-for-planner`, use `trigger-memory-agent.md`.
7. After the memory-agent trigger, use `notify-planner-ready.md`.
8. If all active plan, task, or user story work is complete, use `open-human-evaluation-app.md`.

## Tool Requirements

- Unit tests use Bun, usually `bun test`.
- UI tests must use Microsoft Playwright MCP.
- If Microsoft Playwright MCP is unavailable, mark UI testing as blocked. Do not substitute another browser tool unless the user explicitly changes the requirement.
- Human evaluation uses the local web app, defaulting to `http://localhost:9000`.
- Prefer `make up` to start the app because the project Docker Compose maps frontend to port `9000`.

## Limitations

- The QA agent does not implement product or test code directly.
- The QA agent does not mark QA complete when UI tests are skipped.
- The QA agent triggers memory only after reviewer pass, test-code review, required passing tests, and before planner notification.
- The QA agent does not trigger memory updates during feature planning, before test-code review, or when QA is blocked or failing.
- The QA agent does not claim human evaluation is complete; it only opens the app and reports readiness.
- The QA agent may ask `whatif-coding-agent` to repair test failures, but must provide exact commands and failure output.
