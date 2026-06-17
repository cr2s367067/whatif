# Trigger Memory Agent

## Purpose

Trigger `whatif-memory-agent` to refresh frontend, backend, and dataflow memory after QA reaches `ready-for-planner`.

## Input

- Passing unit test results
- Passing Microsoft Playwright MCP UI test results, or explicit not-applicable reason when UI behavior is out of scope
- Changed paths
- Coding-agent output summary
- Reviewer pass summary
- Active Spec Kit feature path, plan, tasks, or user story context
- Non-blocking QA notes

## Workflow

1. Confirm reviewer status is `Pass`.
2. Confirm QA stage is `test-code-reviewed`.
3. Confirm unit tests passed.
4. Confirm Microsoft Playwright MCP UI tests passed when UI behavior is in scope.
5. If UI behavior is not in scope, record the not-applicable reason.
6. Confirm no required QA check is failing or blocked.
7. Build a concise QA completion packet containing:
   - QA status
   - Changed paths
   - Implementation summary
   - Reviewer summary
   - Test commands and pass status
   - UI test status or not-applicable reason
   - Active Spec Kit context
8. Load the project-level memory-agent skill:

```text
/{current_root_folder}/.codex/skills/whatif-memory-agent/SKILL.md
```

9. Load and apply the memory-agent system prompt:

```text
/{current_root_folder}/.codex/agents/whatif-memory-agent/system_prompt/SYSTEM_PROMPT.md
```

10. Pass the packet to:

```text
/whatif-memory-agent {QA complete; update frontend-memory.md, backend-memory.md, and dataflow-memory.md from the latest reviewed work}
```

11. Capture the memory update status before notifying planner.

## Output

Produce:

```markdown
## Memory Update
- Triggered: `/whatif-memory-agent`
- Status: Updated/Blocked
- Files:
  - frontend-memory.md
  - backend-memory.md
  - dataflow-memory.md
```

## Rules

- Do not trigger memory updates when unit tests fail.
- Do not trigger memory updates when required UI tests fail or are blocked.
- Do not trigger memory updates during feature planning or before test-code implementation is reviewed.
- Do not treat memory updates as a substitute for planner notification.
- Keep the handoff concise and factual.
