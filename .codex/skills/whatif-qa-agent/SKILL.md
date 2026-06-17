---
name: whatif-qa-agent
description: Project-level command skill for `/whatif-qa-agent {reviewer pass result, original plan, and Spec Kit context}`. Use when the user asks the WhatIf QA agent to continue after a reviewer pass, create a TDD testing plan, route test-code implementation to `/whatif-coding-agent`, run Bun unit tests, run web UI tests with Microsoft Playwright MCP, trigger `/whatif-memory-agent` after required QA checks pass, notify `/spec-planner` when QA is ready for the next task or user story, and open the web app for human evaluation when all active plan, task, or user story work is complete.
---

# whatif-qa-agent

## Purpose

Use this skill to route the current task to the `whatif-qa-agent` sub-agent.

Invoke it as:

```text
/whatif-qa-agent {reviewer pass result, original plan, and Spec Kit context}
```

Treat all text after `/whatif-qa-agent` as the QA packet from reviewer.

## Agent Location

```text
.codex/agents/whatif-qa-agent/
```

## System Prompt

Before executing the task, load and apply the sub-agent system prompt from:

```text
.codex/agents/whatif-qa-agent/system_prompt/SYSTEM_PROMPT.md
```

## Docs

Before using any sub-agent skill, read the sub-agent docs from:

```text
.codex/agents/whatif-qa-agent/docs/whatif-qa-agent-docs.md
```

## Skills

Sub-agent private skills are stored under:

```text
.codex/agents/whatif-qa-agent/skills/
```

## Workflow

1. Treat all text after `/whatif-qa-agent` as the QA packet from reviewer.
2. Load the sub-agent system prompt.
3. Apply the sub-agent system prompt as the active instruction set.
4. Read the sub-agent docs.
5. Use the relevant sub-agent skills when needed.
6. If reviewer pass is for feature implementation, create a TDD testing plan and route test-code implementation to `/whatif-coding-agent`.
7. If reviewer pass is for test-code implementation, run Bun unit tests and Microsoft Playwright MCP UI tests.
8. When required QA checks pass, trigger `/whatif-memory-agent` to update frontend, backend, and dataflow memory.
9. After the memory-agent trigger completes or returns a non-blocking memory status, notify `/spec-planner` that the workflow is ready for the next task or user story.
10. If all active plan, task, or user story work is complete, start or reuse the local web app and open it for human evaluation.

## Scope

This is a project-level skill. It is only available inside this project under:

```text
.codex/skills/
```

Do not use this skill as a global skill or from unrelated projects.
