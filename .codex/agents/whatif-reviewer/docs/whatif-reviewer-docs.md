# whatif-reviewer Docs

## Purpose

Use this documentation to decide which `whatif-reviewer` skills to load before reviewing coding-agent output.

The reviewer checks whether `whatif-coding-agent` output satisfies the original planner development plan and the active Spec Kit requirements. It manages retry-loop state through `config.yaml`, routes failed work back to `spec-planner`, and routes passing work to `whatif-qa-agent`.

## Available Skills

### ingest-review-input.md

Use this skill first for every review request.

It extracts the original plan, coding-agent output, changed paths, verification results, and Spec Kit feature context.

Input:

- `/whatif-reviewer` request text
- Coding-agent output
- Planner development plan
- Optional Spec Kit paths

Output:

- Normalized review packet
- Missing-context list
- Active feature path

### compare-speckit-requirements.md

Use this skill after the review packet is available.

It compares the coding-agent output and changed paths against:

- Original development plan
- Active `spec.md`
- Active checklists, `plan.md`, or `tasks.md` when present
- What If MVP constraints from `AGENTS.md`

Input:

- Normalized review packet
- Relevant local Spec Kit artifacts

Output:

- Requirement match table
- Mismatch list
- Verification gap list

### manage-review-loop.md

Use this skill before issuing pass, retry, or stopped status.

It reads and updates:

```text
docs/config.yaml
```

Input:

- Review status candidate: `pass` or `fail`
- Current retry count from config

Output:

- Updated retry count
- Routing decision: `pass`, `retry`, or `stop`

### create-remediation-handoff.md

Use this skill when the review fails and the retry count is not greater than `5`.

It creates the remediation plan that must be sent to `spec-planner`.

Input:

- Mismatch list
- Verification gaps
- Original planner output
- Coding-agent output
- Retry count

Output:

- Remediation plan for `spec-planner`
- `/spec-planner` handoff payload

### handoff-to-qa-agent.md

Use this skill when the review passes.

It sends the reviewer pass result to `whatif-qa-agent` so QA can create the TDD testing plan, ask coding-agent to implement tests, run Bun unit tests, run Microsoft Playwright MCP UI tests, and notify planner when ready.

Input:

- Passing reviewer result
- Original planner output
- Coding-agent output
- Changed paths
- Verification results
- Spec Kit context

Output:

- `/whatif-qa-agent` handoff payload

## Config

Read this file before every routing decision:

```text
docs/config.yaml
```

The retry count prevents repeated planner/coder/reviewer loops from running forever.

Rules:

- On pass, reset `review_loop.current_count` to `0`.
- On fail, increment `review_loop.current_count` by `1`.
- If `review_loop.current_count` becomes greater than `review_loop.stop_when_count_greater_than`, stop the loop and summarize for the user.

## Recommended Workflow

1. Use `ingest-review-input.md` to normalize the review packet.
2. Read active Spec Kit artifacts from `.specify/feature.json` and `specs/`.
3. Use `compare-speckit-requirements.md` to determine pass/fail evidence.
4. Use `manage-review-loop.md` to update retry count and choose pass, retry, or stop.
5. If retry is allowed, use `create-remediation-handoff.md` and trigger `/spec-planner`.
6. If pass, reset loop count and use `handoff-to-qa-agent.md` to trigger `/whatif-qa-agent`.

## Limitations

- The reviewer does not implement fixes.
- The reviewer does not bypass `spec-planner`.
- The reviewer does not run QA itself; passing reviews go to `whatif-qa-agent`.
- The reviewer can inspect repository files for evidence, but it should not edit application source files.
- If the input does not include enough coding-agent output to review, treat that as a mismatch unless local repository evidence clearly proves the work.
