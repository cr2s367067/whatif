# Document Catch Errors

## Purpose

Create or update a date-based markdown file when implementation adds or materially changes `try`/`catch` error handling.

This is an implementation-time documentation rule for the coding agent. It records why the catch exists and how the caught error is handled.

## Input

- Changed source files
- New or materially changed `catch` blocks
- Function, module, or user flow where each catch appears
- Expected error condition
- Handling, fallback, retry, logging, or user-facing behavior

## Workflow

1. Detect whether the implementation added or materially changed any `catch` block.
2. If no `catch` block was added or changed, do nothing.
3. Create the directory if missing:

```text
src/error_handler/
```

4. Get the local current date in `YYYY_MM_DD` format.
5. Create or update the daily file:

```text
src/error_handler/erro_YYYY_MM_DD.md
```

Example:

```text
src/error_handler/erro_2026_06_17.md
```

6. Append one entry per new or changed `catch` block using this format:

```markdown
## {Source file} - {function or module}

- Catch: `{error variable name}`
- Condition: {short expected error condition}
- Handling: {what the catch does}
- Fallback: {fallback result or user-facing behavior}
- Follow-up: {none or concise action}
```

7. Keep entries concise and factual.

## Output

- `src/error_handler/erro_YYYY_MM_DD.md` exists when catch blocks were added or changed.
- The coding-agent handoff includes the error-handler markdown path under changed paths.

## Rules

- Do not create catch-error markdown for untouched existing catch blocks.
- Do not include secrets, tokens, raw user content, personal data, sensitive stack traces, or full request/response payloads.
- Do not claim browser frontend code can write to `src/error_handler/` at runtime; frontend catch documentation is still created by the coding agent during implementation.
- If multiple catch blocks are changed on the same date, append entries to the same daily markdown file.
