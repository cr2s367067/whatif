# Ingest Reviewer Result

## Purpose

Normalize reviewer output into a QA packet and decide which QA stage to run.

## Input

- Reviewer pass result
- Original planner development plan
- Coding-agent output
- Changed paths
- Verification results
- Spec Kit feature path or requirement context

## Workflow

1. Confirm reviewer status is `Pass`.
2. Extract the original plan and Spec Kit feature path.
3. Extract changed paths and verification results.
4. Determine QA stage:
   - Use `feature-reviewed` when reviewer passed feature implementation output.
   - Use `test-code-reviewed` when reviewer passed a plan titled `QA Test Implementation` or changed paths are test files/test harness files.
5. Identify missing context that affects test planning or execution.
6. Stop if reviewer status is not `Pass`.

## Output

Produce:

```markdown
## QA Packet
- Review Status: Pass/Blocked
- QA Stage: feature-reviewed/test-code-reviewed
- Feature Path: ...
- Original Plan: present/missing
- Changed Paths: ...
- Verification Results: ...
- Missing Context: ...
```
