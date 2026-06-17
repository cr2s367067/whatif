# Verify Implementation

## Purpose

Verify that the implementation matches the planner output and project constraints.

## Input

- Changed files
- Planner verification plan
- Available package scripts
- Docker/Makefile changes

## Workflow

1. Identify available checks:
   - `bun test`
   - `bun run typecheck`
   - `bun run build`
   - `bun run dev:frontend`
   - `bun run dev:backend`
   - `make build`
   - `make up` smoke check when appropriate
2. Run the narrowest reliable checks for the files changed.
3. If frontend UI changed and a local app can run, perform a browser smoke check when feasible.
4. Verify MVP constraints:
   - No-login public flow preserved.
   - Story line validation exists when in scope.
   - Seed count is exactly 50 when in scope.
   - Safety controls are present when public UGC is exposed.
   - No out-of-scope MVP features were introduced.
5. Record failures or skipped checks.

## Output

```markdown
## Verification
- `command`: pass/fail/skipped
- ...

## Validation Gaps
- ...
```

## Rules

- Do not claim verification passed if checks were skipped.
- Report missing scripts or dependencies clearly.
- Fix failures caused by the implementation before finalizing when feasible.
