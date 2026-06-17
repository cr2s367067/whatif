# Notify Planner Ready

## Purpose

Tell `spec-planner` that QA has completed and the current task is ready for the next task or user story. This runs after required QA checks pass and `whatif-memory-agent` has been triggered. When all active plan, task, or user story work is complete, coordinate the human-evaluation app handoff after planner notification.

## Input

- Passing unit test results
- Passing Microsoft Playwright MCP UI test results, or explicit not-applicable reason when UI behavior is out of scope
- Memory-agent update status
- Spec Kit feature path
- Completion evidence for active plan, task, or user story scope
- Non-blocking notes

## Workflow

1. Confirm unit tests passed.
2. Confirm Microsoft Playwright MCP UI tests passed when UI behavior is in scope, or record why UI testing is not applicable.
3. Confirm `whatif-memory-agent` was triggered, or record a non-blocking memory update status.
4. Determine whether all active plan, task, or user story work is complete.
5. Build a concise QA completion notice.
6. Load the project-level planner skill:

```text
/{current_root_folder}/.codex/skills/spec-planner/SKILL.md
```

7. Load and apply the planner system prompt:

```text
/{current_root_folder}/.codex/agents/spec-planner/system_prompt/SYSTEM_PROMPT.md
```

8. Pass the notice to:

```text
/spec-planner {QA complete; ready for next task or user story}
```

9. If all active plan, task, or user story work is complete, continue with `open-human-evaluation-app.md`.

## Output

Produce:

```markdown
## Planner Notification
- Triggered: `/spec-planner`
- Status: Ready for next task or user story
- Evidence:
  - Unit tests passed: ...
  - Microsoft Playwright MCP UI tests passed or not applicable: ...
  - Memory updated: ...

## Human Evaluation Next Step
- Required: yes/no
- Reason: ...
```

## Rules

- Do not notify planner as ready if any required QA check is blocked or failing.
- Trigger `whatif-memory-agent` before notifying planner.
- If all active plan, task, or user story work is complete, open the web app for human evaluation after notifying planner.
- Keep the notice informational; do not ask planner to create a new implementation plan unless the user provides a new story.
