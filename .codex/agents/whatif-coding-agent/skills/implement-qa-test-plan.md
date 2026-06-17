# Implement QA Test Plan

## Purpose

Implement test code from a `whatif-qa-agent` TDD testing plan.

## Input

- QA test implementation plan
- Original feature development plan
- Spec Kit feature path or requirement context
- Reviewed implementation summary
- Expected Bun test commands
- Microsoft Playwright MCP UI scenarios to support

## Workflow

1. Confirm the plan is test-focused. Look for titles such as:

```markdown
# Development Plan: QA Test Implementation For {feature or story}
# QA Test Implementation Plan: {feature or story}
```

2. Read repository context before editing:
   - `AGENTS.md`
   - `package.json`
   - test config files
   - source files under test
   - existing test directories and naming patterns
3. Add or update unit test files first.
4. Add test fixtures, helpers, or test harness setup only when required.
5. Do not re-plan or reimplement the feature.
6. Do not change product code unless the QA plan explicitly requires a narrow fix or the tests expose a verified defect that blocks the test-code implementation.
7. If a product-code fix is required, keep it minimal and document why it was necessary.
8. Run the narrowest relevant Bun test command when feasible.
9. Record exact commands, failures, skipped checks, and validation gaps.
10. Pass the output to `whatif-reviewer` as normal.

## Output

Produce:

```markdown
## Implementation Summary
- Added/updated test code for ...

## Changed Paths
- ...

## Verification
- `bun test ...`: pass/fail/skipped

## Notes Or Follow-Ups
- ...

## Review Handoff
- Triggered: `/whatif-reviewer`
- Input: QA test implementation output, original QA plan, and Spec Kit context
```

## Rules

- Keep test implementation scoped to the QA plan.
- Prefer Bun test for unit and integration-style tests.
- Do not claim Microsoft Playwright MCP UI tests passed; QA agent owns UI execution.
- Preserve the original feature plan and Spec Kit context in the reviewer packet.
