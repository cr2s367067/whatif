# Handoff To QA Agent

## Purpose

Trigger `whatif-qa-agent` after `whatif-reviewer` produces a passing review result.

## Input

- Passing reviewer result
- Original planner development plan
- Coding-agent output
- Changed paths
- Verification results
- Active Spec Kit feature path or requirement context

## Workflow

1. Confirm review status is `Pass`.
2. Confirm the retry count has been reset to `0`.
3. Build a QA packet containing:
   - Reviewer pass result
   - Original planner development plan
   - Coding-agent output summary
   - Changed paths
   - Verification results
   - Active Spec Kit feature path or requirement context
4. Read the project-level QA skill:

```text
/{current_root_folder}/.codex/skills/whatif-qa-agent/SKILL.md
```

5. Read and apply the QA agent system prompt:

```text
/{current_root_folder}/.codex/agents/whatif-qa-agent/system_prompt/SYSTEM_PROMPT.md
```

6. Pass the QA packet to:

```text
/whatif-qa-agent {reviewer pass result, original plan, coding-agent output, and Spec Kit context}
```

7. Continue execution under the `whatif-qa-agent` instructions.

## Output

Produce:

```markdown
## QA Handoff
- Triggered: `/whatif-qa-agent`
- Input: reviewer pass result, original plan, coding-agent output, and Spec Kit context
```

## Rules

- Do not trigger QA on failed, retry-required, or stopped reviews.
- Do not summarize away changed paths or verification results.
- If QA files are missing, stop and report the missing path.
