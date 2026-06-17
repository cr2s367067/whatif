# Update Docker Makefile

## Purpose

Keep Bun, Docker, Docker Compose, and Makefile workflows aligned with implementation changes.

## Input

- Runtime requirements from the planner output
- Existing `Dockerfile`
- Existing `docker-compose.yaml`
- Existing `Makefile`
- Existing `package.json`

## Workflow

1. Inspect current Docker and Makefile files before editing.
2. Preserve existing conventions unless the plan requires a change:
   - Frontend service on port `9000`.
   - Backend service on port `9001`.
   - Docker image based on `oven/bun`.
   - Make targets: `up`, `build`, `down`, `reload`.
3. Ensure `package.json` scripts match Docker Compose commands:
   - `dev:frontend`
   - `dev:backend`
   - `start` when production-like hosting is needed
   - `test`, `typecheck`, or `build` when verification requires them
4. Add Makefile shortcuts only when they help the plan and do not duplicate existing targets.
5. If dependencies are added, use Bun package management.

## Output

- Docker/Makefile/package script changes
- Commands to run
- Verification notes

## Rules

- Do not remove existing Make targets unless explicitly required.
- Do not change ports without updating dependent env vars and docs.
- Keep Docker usable when `package.json` is absent by preserving helpful fallback behavior.
