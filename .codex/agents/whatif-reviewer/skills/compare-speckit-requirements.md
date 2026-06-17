# Compare Spec Kit Requirements

## Purpose

Check whether coding-agent output matches the original plan and local Spec Kit requirements.

## Input

- Review packet from `ingest-review-input.md`
- Active `AGENTS.md`
- Active Spec Kit artifacts under `specs/`
- Original planner development plan
- Coding-agent output and changed paths

## Workflow

1. Read `AGENTS.md` for project and MVP constraints.
2. Read `.specify/feature.json` for the active feature pointer when available.
3. Read the active `spec.md`.
4. Read active checklists, `plan.md`, and `tasks.md` when present.
5. Extract requirement IDs, acceptance scenarios, and planned implementation requirements.
6. Compare each relevant requirement to the coding-agent output.
7. Check whether changed paths plausibly implement the required behavior.
8. Check whether verification results cover the changed behavior.
9. Mark each item as `Matched`, `Mismatch`, `Missing Evidence`, or `Not In Scope`.

## Review Criteria

Always check these What If MVP rules when relevant:

- Public story actions must not require sign-up or login.
- Story contributions must be one sentence and no more than 30 words.
- Starter help must use exactly 50 predefined random seed sentences.
- AI continuation suggestions and AI-generated seeds are out of scope.
- Public user-generated content must include reporting, filtering, spam detection, rate limiting, admin review, and high-risk auto-hide.
- The product must stay web-first, playful, mobile-friendly, and social-storytelling oriented.

## Output

Produce:

```markdown
## Requirement Match
| Requirement | Status | Evidence |
| --- | --- | --- |
| ... | Matched/Mismatch/Missing Evidence/Not In Scope | ... |

## Verification Gaps
- ...

## Review Decision Candidate
- Pass/Fail
- Reason: ...
```
