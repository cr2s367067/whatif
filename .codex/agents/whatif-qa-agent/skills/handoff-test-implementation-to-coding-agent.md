# Handoff Test Implementation To Coding Agent

## Purpose

Ask `whatif-coding-agent` to implement the test code described by the QA TDD testing plan.

## Input

- QA test implementation plan
- Original planner development plan
- Active Spec Kit context
- Reviewer pass result

## Workflow

1. Build a focused coding-agent plan titled:

```markdown
# Development Plan: QA Test Implementation For {feature or story}
```

2. Include:
   - TDD testing plan
   - Test files to create or update
   - Expected Bun test commands
   - UI scenarios to support for Microsoft Playwright MCP
   - Explicit instruction to avoid feature re-planning
3. Load the project-level coding-agent skill:

```text
/{current_root_folder}/.codex/skills/whatif-coding-agent/SKILL.md
```

4. Load and apply the coding-agent system prompt:

```text
/{current_root_folder}/.codex/agents/whatif-coding-agent/system_prompt/SYSTEM_PROMPT.md
```

5. Pass the plan to:

```text
/whatif-coding-agent {QA test implementation plan}
```

6. Let coding-agent implement test code and hand its output to `whatif-reviewer`.

## Output

Produce:

```markdown
## Coding-Agent Handoff
- Triggered: `/whatif-coding-agent`
- Input: QA test implementation plan
```

## Rules

- Do not implement test code directly as QA agent.
- Do not ask coding-agent to change product behavior unless test harness setup proves it is required.
- Preserve the original requirement and Spec Kit context in the handoff.
