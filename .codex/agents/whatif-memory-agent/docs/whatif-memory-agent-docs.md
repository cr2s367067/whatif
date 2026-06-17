# whatif-memory-agent Docs

## Purpose

Use this documentation to decide how `whatif-memory-agent` updates project memory after `whatif-qa-agent` triggers a full refresh.

The agent maintains concise memory for:

- Frontend view architecture
- Backend system architecture
- Frontend-backend dataflow

## Memory Files

The memory files are stored under:

```text
.codex/agents/whatif-memory-agent/docs/
```

Required files:

- `frontend-memory.md`
- `backend-memory.md`
- `dataflow-memory.md`

Each file must keep this structure:

```markdown
# Current
## Architecture

## Relationship

# Previous
```

## Available Skills

### update-memory-files.md

Use this skill for every valid memory update request.

It explains how to validate the QA trigger, inspect current project state, rotate existing Current content into Previous, write the new Current memory, and verify word counts.

Input:

- QA completion packet from `whatif-qa-agent`
- Changed paths
- Implementation and review summaries when available
- Relevant spec, task, or user story context

Output:

- Updated `frontend-memory.md`
- Updated `backend-memory.md`
- Updated `dataflow-memory.md`
- Validation summary

## Recommended Workflow

1. Confirm the request was triggered by `whatif-qa-agent`.
2. Read `skills/update-memory-files.md`.
3. Read all three memory files.
4. Inspect only the project files needed to understand changed frontend, backend, and dataflow state.
5. Update all three memory files.
6. Verify headings and word limits.
7. Report the update status.

## Usage Rules

- Do not run from direct user requests unless the user is explicitly routing a QA-agent trigger packet.
- Do not update only one memory file; the refresh is always full.
- Keep each new memory update at or below 300 words per file.
- Keep each memory file at or below 2,048 words.
- Prefer durable architecture facts over temporary implementation notes.
- Do not include unsupported assumptions, command logs, or long test output.
