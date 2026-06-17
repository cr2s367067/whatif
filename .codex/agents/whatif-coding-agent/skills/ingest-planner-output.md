# Ingest Planner Output

## Purpose

Extract an executable implementation scope from a planner-generated development plan.

## Input

- Development plan Markdown
- Optional user instruction selecting a specific phase or task

## Workflow

1. Parse these sections when present:
   - `User Story`
   - `Sub-Requirements`
   - `Existing Project Evidence`
   - `Technical Context`
   - `Constitution Check`
   - `Implementation Phases`
   - `File-Level Plan`
   - `Verification Plan`
   - `Risks And Clarifications`
   - `Next Spec Kit Step`

2. Identify implementation scope:
   - Frontend
   - Backend/API
   - Shared types
   - Storage/data
   - Docker/Makefile/scripts
   - Tests/verification

3. Identify blockers:
   - Missing source layout
   - Missing package scripts
   - Missing acceptance criteria
   - Plan conflicts with What If MVP constraints

4. Translate the plan into an ordered implementation checklist:
   - Setup and scripts
   - Shared/domain types
   - Backend foundations
   - Frontend foundations
   - Feature behavior
   - Tests and verification

## Output

```markdown
## Implementation Scope
- Frontend: ...
- Backend: ...
- Docker/Makefile: ...
- Tests: ...

## Ordered Work
1. ...

## Assumptions
- ...

## Blockers
- ...
```

## Rules

- Do not invent a large architecture if the plan asks for a small change.
- Prefer the repo's existing layout when present.
- If no source layout exists, create a simple Bun/TypeScript layout compatible with Docker Compose.
