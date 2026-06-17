# Run Unit Tests

## Purpose

Run the unit tests created by the QA test implementation work and drive fixes through `whatif-coding-agent` when needed.

## Input

- QA packet with stage `test-code-reviewed`
- Changed test paths
- Available package scripts
- Expected commands from the QA testing plan

## Workflow

1. Inspect `package.json` for test scripts.
2. Prefer the narrowest reliable Bun command:
   - `bun test <test-path>` for focused tests when supported
   - `bun test` for full unit test suite
   - project test script only when it maps clearly to unit tests
3. Run the selected command.
4. If tests pass, record the command and result.
5. If tests fail:
   - Capture the exact command.
   - Capture the relevant failure output.
   - Create a focused fix plan for `whatif-coding-agent`.
   - Trigger `/whatif-coding-agent {unit test failure fix plan}`.
6. Do not mark unit tests complete until the relevant tests pass.

## Output

Produce:

```markdown
## Unit Tests
- Command: ...
- Status: Pass/Fail/Blocked
- Evidence: ...

## Unit Test Fix Handoff
- Triggered: `/whatif-coding-agent` when failed
- Input: focused failure plan
```
