---
name: whatif-reviewer
description: Project-level command skill for `/whatif-reviewer {coding agent output, original plan, and Spec Kit requirement context}`. Use when the user asks the WhatIf reviewer to check coding-agent output against the planner output and Spec Kit requirements, manage the retry loop, pass mismatches back to `/spec-planner`, pass successful reviews to `/whatif-qa-agent`, or stop repeated retry loops after the configured count.
---

# whatif-reviewer

## Purpose

Use this skill to route the current task to the `whatif-reviewer` sub-agent.

Invoke it as:

```text
/whatif-reviewer {coding agent output, original plan, and Spec Kit requirement context}
```

Treat all text after `/whatif-reviewer` as the review packet.

## Agent Location

```text
.codex/agents/whatif-reviewer/
```

## System Prompt

Before executing the task, load and apply the sub-agent system prompt from:

```text
.codex/agents/whatif-reviewer/system_prompt/SYSTEM_PROMPT.md
```

## Docs

Before using any sub-agent skill, read the sub-agent docs from:

```text
.codex/agents/whatif-reviewer/docs/whatif-reviewer-docs.md
```

Also read the review loop config before pass, retry, or stop decisions:

```text
.codex/agents/whatif-reviewer/docs/config.yaml
```

## Skills

Sub-agent private skills are stored under:

```text
.codex/agents/whatif-reviewer/skills/
```

## Workflow

1. Treat all text after `/whatif-reviewer` as the review packet.
2. Load the sub-agent system prompt.
3. Apply the sub-agent system prompt as the active instruction set.
4. Read the sub-agent docs and `docs/config.yaml`.
5. Use the relevant sub-agent skills when needed.
6. Compare coding-agent output against the original plan and Spec Kit requirements.
7. If the review passes, reset the loop count and route the pass result to `/whatif-qa-agent`.
8. If the review fails and retry count is not greater than `5`, create a remediation plan and route it to `/spec-planner`.
9. If retry count is greater than `5`, stop the loop and summarize unresolved mismatches for the user.

## Scope

This is a project-level skill. It is only available inside this project under:

```text
.codex/skills/
```

Do not use this skill as a global skill or from unrelated projects.
