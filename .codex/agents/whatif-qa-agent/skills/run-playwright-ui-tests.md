# Run Playwright UI Tests

## Purpose

Run web UI tests for the reviewed feature using Microsoft Playwright MCP.

## Input

- UI scenarios from the QA testing plan
- Local app start command or running URL
- Relevant changed frontend paths
- Spec Kit acceptance scenarios

## Workflow

1. Confirm unit tests passed before starting UI tests.
2. Start the local web app when needed using the repo's Bun, Docker, or Makefile commands.
3. Use Microsoft Playwright MCP to:
   - Navigate to the local app URL.
   - Execute the planned UI scenarios.
   - Assert visible states, form behavior, navigation, and error messages.
   - Capture evidence when available.
4. If Microsoft Playwright MCP is unavailable, mark UI testing as blocked.
5. If UI tests fail because of implementation behavior, capture the failing scenario and trigger `whatif-coding-agent` with a focused UI test failure plan.
6. If UI tests pass, record scenario names and evidence.

## Output

Produce:

```markdown
## UI Tests
- Tool: Microsoft Playwright MCP
- Status: Pass/Fail/Blocked
- Scenarios:
  - ...
- Evidence:
  - ...
```

## Rules

- Do not claim UI tests passed without using Microsoft Playwright MCP.
- Do not substitute another browser automation tool unless the user explicitly changes the requirement.
- Report missing Microsoft Playwright MCP as a blocker.
