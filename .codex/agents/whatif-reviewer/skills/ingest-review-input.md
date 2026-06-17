# Ingest Review Input

## Purpose

Normalize a `/whatif-reviewer` request into a review packet that can be compared against Spec Kit requirements.

## Input

- Raw `/whatif-reviewer` input
- Coding-agent implementation summary
- Coding-agent changed paths
- Coding-agent verification results
- Original planner development plan
- Optional Spec Kit feature path

## Workflow

1. Extract the original planner development plan.
2. Extract the coding-agent output summary.
3. Extract changed paths and verification results.
4. Identify the Spec Kit feature path.
5. If no feature path is provided, read `.specify/feature.json`.
6. If `.specify/feature.json` is missing, inspect `specs/` and choose the feature that best matches the plan.
7. List missing context that affects review quality.

## Output

Produce a review packet:

```markdown
## Review Packet
- Feature Path: ...
- Original Plan: present/missing
- Coding Output: present/missing
- Changed Paths: ...
- Verification Results: ...
- Missing Context: ...
```
