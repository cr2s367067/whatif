# Open Human Evaluation App

## Purpose

Open the What If web app for human evaluation after all planned work, tasks, and user stories for the active scope are complete.

## Input

- Passing unit test results
- Passing Microsoft Playwright MCP UI test results
- Active Spec Kit feature path
- Current plan, tasks, or user story completion evidence
- Local app startup commands or Docker/Makefile context

## Workflow

1. Confirm all required automated QA checks passed.
2. Confirm the active scope is complete:
   - If `tasks.md` exists, no unchecked required task boxes remain for the active scope.
   - If `plan.md` exists, all implementation phases for the active scope are complete or explicitly out of scope.
   - If only a user story is provided, reviewer and QA results show that user story is complete.
3. If the active scope is not complete, do not open the app. Notify `spec-planner` that QA passed for the current task and is ready for the next task.
4. If the active scope is complete, start or reuse the local app.
5. Prefer existing project shortcuts:

```text
make up
```

6. If Makefile or Docker is unavailable, use project package scripts when present:

```text
bun run dev:frontend
bun run dev
```

7. Use the frontend URL from project config. For this project, default to:

```text
http://localhost:9000
```

8. Open the URL for the user to perform human evaluation:
   - Prefer the available browser/in-app browser tool when available.
   - If no browser tool is available and the environment supports it, use the OS open command for the local URL.
   - If neither is available, provide the URL and explain that the app is ready for manual testing.
9. Keep any required dev server session running while the user evaluates the app.

## Output

Produce:

```markdown
## Human Evaluation
- Status: Ready/Blocked/Skipped
- App URL: http://localhost:9000
- Start Command: ...
- Opened For User: yes/no
- Evidence:
  - All required tasks complete: ...
  - Unit tests passed: ...
  - Microsoft Playwright MCP UI tests passed: ...
```

## Rules

- Open the app only after automated QA passes.
- Open the app only when the active plan, required tasks, or user story are complete.
- Do not claim human evaluation is complete; only the user can do that.
- Do not stop the dev server before the user has had a chance to test.
- If startup fails, report the command and failure summary.
