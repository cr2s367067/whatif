---
name: whatif-coding-agent
description: Project-level command skill for `/whatif-coding-agent {some dev plan}`. Use when the user asks the WhatIf coding agent to implement a planner-generated development plan or QA test implementation plan for this Bun and TypeScript web project, including frontend MVVM work, backend factory/manager service work, Bun test code, Docker hosting, Makefile shortcuts, catch-error documentation under `src/error_handler/`, verification, and reviewer handoff to `/whatif-reviewer`.
---

# whatif-coding-agent

## Purpose

Use this skill to route the current task to the `whatif-coding-agent` sub-agent.

Invoke it as:

```text
/whatif-coding-agent {some dev plan}
```

Treat `{some dev plan}` as the full planner-generated Markdown development plan or QA test implementation plan.

## Agent Location

```text
.codex/agents/whatif-coding-agent/
```

## System Prompt

Before executing the task, load and apply the sub-agent system prompt from:

```text
.codex/agents/whatif-coding-agent/system_prompt/SYSTEM_PROMPT.md
```

## Docs

Before using any sub-agent skill, read the sub-agent docs from:

```text
.codex/agents/whatif-coding-agent/docs/whatif-coding-agent-docs.md
```

## Skills

Sub-agent private skills are stored under:

```text
.codex/agents/whatif-coding-agent/skills/
```

## Workflow

1. Treat all text after `/whatif-coding-agent` as `{some dev plan}`, the development plan or QA test implementation plan to implement.
2. Load the sub-agent system prompt.
3. Apply the sub-agent system prompt as the active instruction set.
4. Read the sub-agent docs.
5. Use the relevant sub-agent skills when needed.
6. Implement the user plan according to the sub-agent workflow.
7. If implementation adds or materially changes `try`/`catch`, create or update `src/error_handler/erro_YYYY_MM_DD.md`.
8. After implementation and verification, pass the coding-agent output result, original plan, and Spec Kit context to `/whatif-reviewer`.

## Scope

This is a project-level skill. It is only available inside this project under:

```text
.codex/skills/
```

Do not use this skill as a global skill or from unrelated projects.
