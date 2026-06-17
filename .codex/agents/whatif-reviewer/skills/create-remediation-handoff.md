# Create Remediation Handoff

## Purpose

Create a planner-facing remediation plan when coding-agent output does not match the original plan or Spec Kit requirements.

## Input

- Requirement mismatches
- Verification gaps
- Original planner development plan
- Coding-agent output
- Changed paths
- Current retry count

## Workflow

1. Group mismatches by source:
   - Spec Kit requirement mismatch
   - Planner output mismatch
   - Verification gap
   - Missing evidence
2. For each mismatch, state:
   - Expected behavior
   - Observed coding-agent output or repository evidence
   - Why it does not match
   - Required correction
3. Create a remediation plan for `spec-planner`.
4. Include the original plan and relevant Spec Kit context.
5. Ask `spec-planner` to check the requirement and produce a revised development plan for `whatif-coding-agent`.
6. Do not call `whatif-coding-agent` directly from the reviewer.

## Output

Produce:

```markdown
# Reviewer Remediation Plan

## Retry Count
...

## Original Requirement Context
...

## Mismatches To Resolve
1. ...

## Required Planner Check
- ...

## Requested Planner Output
- Create a revised development plan.
- Preserve the matching work when safe.
- Correct the mismatched or missing requirements.
- Hand the revised plan to `/whatif-coding-agent`.
```
