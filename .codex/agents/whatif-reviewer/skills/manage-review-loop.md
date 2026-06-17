# Manage Review Loop

## Purpose

Read and update reviewer loop state so failed reviewer passes do not create an endless planner/coder/reviewer cycle.

## Input

- Review decision candidate: `pass` or `fail`
- Current config from `docs/config.yaml`

## Workflow

1. Read:

```text
/{current_root_folder}/.codex/agents/whatif-reviewer/docs/config.yaml
```

2. If the review decision is `pass`, set:

```yaml
review_loop:
  current_count: 0
```

3. If the review decision is `fail`, increment `review_loop.current_count` by `review_loop.increment_on_retry`.
4. Compare the updated count to `review_loop.stop_when_count_greater_than`.
5. If the updated count is greater than the stop threshold, choose `stop`.
6. If the updated count is less than or equal to the stop threshold, choose `retry`.
7. Persist the updated config before reporting the final routing decision.

## Output

Produce:

```markdown
## Loop State
- Previous Count: ...
- Updated Count: ...
- Stop Threshold: ...
- Routing Decision: pass/retry/stop
```

## Rules

- Reset the count to `0` only after a passing review.
- Increment once per failed reviewer pass.
- Stop only when the updated count is greater than `5`.
- Do not route to `spec-planner` after the stop decision.
