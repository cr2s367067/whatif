# Handoff To Coding Agent

## Purpose

Trigger `whatif-coding-agent` after `spec-planner` creates a validated development plan. The coding agent routes output to `whatif-reviewer`; reviewer routes passing work to `whatif-qa-agent`.

## Input

- Completed development plan Markdown
- Plan quality check result
- Any user instruction about implementation or planning-only mode
- Active Spec Kit feature path and requirement context that the coding agent can pass to reviewer and QA can use for tests

## Workflow

1. Confirm the plan quality status is `Pass`.
2. Confirm there are no blocking clarifications, unresolved constitution violations, or missing implementation decisions.
3. Confirm the user did not explicitly request planning only.
4. Read the project-level coding-agent skill:

```text
/{current_root_folder}/.codex/skills/whatif-coding-agent/SKILL.md
```

5. Read and apply the coding-agent system prompt:

```text
/{current_root_folder}/.codex/agents/whatif-coding-agent/system_prompt/SYSTEM_PROMPT.md
```

6. Read the coding-agent docs before using its private skills:

```text
/{current_root_folder}/.codex/agents/whatif-coding-agent/docs/whatif-coding-agent-docs.md
```

7. Pass the full completed plan as the input to:

```text
/whatif-coding-agent {full development plan markdown}
```

8. Continue execution under the `whatif-coding-agent` instructions.
9. Expect the coding agent to use `skills/handoff-to-reviewer.md` and include a `Review Handoff` in its output.
10. Expect reviewer pass output to include a `QA Handoff` to `/whatif-qa-agent`.
11. If coding-agent output is reviewable but lacks a reviewer handoff, use reviewer fallback:
    - Read `.codex/skills/whatif-reviewer/SKILL.md`.
    - Read and apply `.codex/agents/whatif-reviewer/system_prompt/SYSTEM_PROMPT.md`.
    - Pass coding-agent output, original plan, and Spec Kit context to `/whatif-reviewer`.

## Output

When handoff occurs, include a concise handoff note before continuing as the coding agent:

```markdown
## Handoff
- Triggered: `/whatif-coding-agent`
- Input: completed development plan
```

When coding-agent output includes reviewer handoff, confirm:

```markdown
## Review Handoff
- Triggered: `/whatif-reviewer`
- Input: coding-agent output, original plan, and Spec Kit requirement context
```

When handoff is skipped, include:

```markdown
## Handoff
- Status: Skipped
- Reason: ...
```

## Rules

- Do not hand off a blocked or invalid plan.
- Do not hand off when the user explicitly asked for planning only.
- Do not summarize away the plan; pass the full completed plan Markdown to the coding agent.
- The planner must not implement code itself.
- Do not duplicate reviewer handoff after coding-agent output already triggered `/whatif-reviewer`.
- Do not duplicate QA handoff after reviewer output already triggered `/whatif-qa-agent`.
- Use reviewer fallback only when coding-agent output is reviewable but lacks `Review Handoff`.
- Do not route failed review work directly to the coding agent; reviewer retry work must go back through `spec-planner`.
