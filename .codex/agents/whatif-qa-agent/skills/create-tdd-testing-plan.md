# Create TDD Testing Plan

## Purpose

Create a test-first plan for validating reviewer-approved implementation work.

## Input

- QA packet from `ingest-reviewer-result.md`
- Original planner development plan
- Active Spec Kit requirements and acceptance scenarios
- Changed paths from coding-agent implementation

## Workflow

1. Identify behavior that must be protected by tests.
2. Map each test area to Spec Kit requirements or acceptance scenarios.
3. Define unit tests first:
   - Backend manager, validation, service, API, or storage tests
   - Frontend view-model, service, or form behavior tests
   - Edge cases from the active `spec.md`
4. Define expected pass/fail behavior for each test.
5. Define web UI scenarios for Microsoft Playwright MCP:
   - Public feed flow
   - Story page read flow
   - Continuation submission flow when in scope
   - Reaction, report, share, or moderation UI when in scope
6. Define fixtures and seed data.
7. Keep tests focused on the reviewed feature scope.

## Output

Produce:

```markdown
# QA Test Implementation Plan: {feature or story}

## Source Review
- ...

## Unit Tests To Add
1. ...

## UI Tests To Run With Microsoft Playwright MCP
1. ...

## Test Data And Fixtures
- ...

## Expected Commands
- `bun test ...`

## Acceptance Mapping
- ...

## Guardrails
- Test code only unless harness setup is required.
- Preserve What If MVP constraints.
```
