# Handoff To Reviewer

## Purpose

Pass the completed coding-agent result to `whatif-reviewer` after implementation and verification.

## Input

- Original planner-generated development plan
- Spec Kit feature path or requirement context
- Implementation summary
- Changed paths
- Verification results
- Notes, assumptions, blockers, or validation gaps

## Workflow

1. Confirm implementation work is complete enough to review.
2. Confirm `skills/verify-implementation.md` has been used and verification results are recorded.
3. Build a reviewer packet containing:
   - Original planner development plan
   - Active Spec Kit feature path from the plan, `.specify/feature.json`, or `specs/`
   - Coding-agent implementation summary
   - Changed paths
   - Verification results
   - Validation gaps, skipped checks, assumptions, or blockers
4. Read the project-level reviewer skill:

```text
/{current_root_folder}/.codex/skills/whatif-reviewer/SKILL.md
```

5. Read and apply the reviewer system prompt:

```text
/{current_root_folder}/.codex/agents/whatif-reviewer/system_prompt/SYSTEM_PROMPT.md
```

6. Read reviewer docs and config before the reviewer makes a routing decision:

```text
/{current_root_folder}/.codex/agents/whatif-reviewer/docs/whatif-reviewer-docs.md
/{current_root_folder}/.codex/agents/whatif-reviewer/docs/config.yaml
```

7. Pass the full review packet to:

```text
/whatif-reviewer {coding agent output, original plan, and Spec Kit requirement context}
```

8. Continue execution under the `whatif-reviewer` instructions.

## Output

When reviewer handoff occurs, include:

```markdown
## Review Handoff
- Triggered: `/whatif-reviewer`
- Input: coding-agent output, original plan, and Spec Kit requirement context
```

When reviewer handoff cannot occur, include:

```markdown
## Review Handoff
- Status: Skipped
- Reason: ...
```

## Rules

- Do not summarize away the original plan; pass it in the reviewer packet.
- Do not omit verification gaps or skipped checks.
- Do not call `spec-planner` directly from the coding agent for review failures; that routing belongs to `whatif-reviewer`.
- If reviewer files are missing, stop and report the missing reviewer path.
