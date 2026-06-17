---
name: spec-planner
description: Project-level command skill for `/spec-planner {user story, feature request, or QA completion notification}`. Use when the user asks the Spec Planner agent to understand a user story, inspect local Spec Kit artifacts, observe current project tasks, create a Spec Kit-aligned development plan with QA readiness notes, automatically hand the valid plan to `/whatif-coding-agent`, ensure coding-agent output is reviewed by `/whatif-reviewer`, expect pass results to route to `/whatif-qa-agent`, acknowledge QA completion readiness for the next task, or record human-evaluation readiness after QA opens the web app.
---

# Spec Planner Command

Use this project-level skill when the user writes:

```text
/spec-planner {user story or feature request}
```

This skill is the Codex-facing trigger for the project-local `spec-planner` agent.

## Workflow

1. Treat all text after `/spec-planner` as the user story, feature request, or QA completion notification.
2. Read the spec-planner system prompt first:

```text
.codex/agents/spec-planner/system_prompt/SYSTEM_PROMPT.md
```

3. Apply that system prompt as the active operating instructions.
4. Read the spec-planner docs before using agent-private skills:

```text
.codex/agents/spec-planner/docs/spec-planner-docs.md
```

5. Use the docs to decide which files under `.codex/agents/spec-planner/skills/` are relevant.
6. If the input is a QA completion notification, acknowledge readiness for the next task or user story and do not create a new plan.
7. Otherwise observe local Spec Kit context, then create the development plan.
8. After the plan passes validation, load `.codex/skills/whatif-coding-agent/SKILL.md`, apply `.codex/agents/whatif-coding-agent/system_prompt/SYSTEM_PROMPT.md`, and pass the full plan to `/whatif-coding-agent`.
9. After coding-agent output is available, confirm it includes a `Review Handoff` to `/whatif-reviewer`. If reviewable output lacks the handoff, load `.codex/skills/whatif-reviewer/SKILL.md`, apply `.codex/agents/whatif-reviewer/system_prompt/SYSTEM_PROMPT.md`, and pass the coding-agent output, original plan, and Spec Kit context to `/whatif-reviewer` as a fallback.
10. After reviewer pass, expect reviewer to trigger `/whatif-qa-agent`.
11. Do not trigger the coding agent if the plan is blocked, invalid, or explicitly planning-only.

## Important Distinction

- `.codex/skills/spec-planner/` is the project-level command skill that triggers the agent.
- `.codex/agents/spec-planner/skills/` contains private reusable workflows for the `spec-planner` agent.
- Do not create or store private planning workflows under `.codex/skills/spec-planner/`.

## Missing Prompt Handling

If `.codex/agents/spec-planner/system_prompt/SYSTEM_PROMPT.md` is missing, stop and report the missing path. Do not create a development plan without first loading the spec-planner system prompt.
