---
name: whatif-memory-agent
description: Project-level command skill for `/whatif-memory-agent {QA completion packet from whatif-qa-agent}`. Use only when the WhatIf QA agent triggers a full frontend, backend, and dataflow memory update after QA completion.
---

# whatif-memory-agent

## Purpose

Use this skill to route the current task to the `whatif-memory-agent` sub-agent.

Invoke it as:

```text
/whatif-memory-agent {QA completion packet from whatif-qa-agent}
```

Treat all text after `/whatif-memory-agent` as the QA-triggered memory update packet.

## Agent Location

```text
.codex/agents/whatif-memory-agent/
```

## System Prompt

Before executing the task, load and apply the sub-agent system prompt from:

```text
.codex/agents/whatif-memory-agent/system_prompt/SYSTEM_PROMPT.md
```

## Docs

Before using any sub-agent skill, read the sub-agent docs from:

```text
.codex/agents/whatif-memory-agent/docs/whatif-memory-agent-docs.md
```

## Skills

Sub-agent private skills are stored under:

```text
.codex/agents/whatif-memory-agent/skills/
```

## Workflow

1. Identify that `whatif-qa-agent` triggered a full memory update.
2. Load the sub-agent system prompt.
3. Apply the sub-agent system prompt as the active instruction set.
4. Read the sub-agent docs.
5. Use `skills/update-memory-files.md`.
6. Update all three memory files:
   - `frontend-memory.md`
   - `backend-memory.md`
   - `dataflow-memory.md`
7. Verify required headings and word limits.
8. Report the memory update status.

## Scope

This is a project-level skill. It is only available inside this project under:

```text
.codex/skills/
```

Do not use this skill as a global skill or from unrelated projects.

This skill should normally be invoked only by `whatif-qa-agent` after QA completion.
