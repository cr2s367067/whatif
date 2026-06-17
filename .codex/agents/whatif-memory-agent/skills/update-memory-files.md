# Update Memory Files

## Purpose

Update the three What If memory files after a valid `whatif-qa-agent` trigger.

The update keeps active architecture in `# Current` and preserves older important context in `# Previous`.

## Input

Expected input is a QA completion packet from `whatif-qa-agent` containing:

- QA status and trigger statement
- Changed paths
- Implementation summary
- Reviewer summary
- Test results
- Relevant spec, task, or user story context

If the input does not show a `whatif-qa-agent` trigger, stop without editing memory files.

## Workflow

1. Validate trigger.
   - Proceed only when the input is from, or explicitly triggered by, `whatif-qa-agent`.
   - If missing, return blocked status.

2. Read required files.
   - `docs/frontend-memory.md`
   - `docs/backend-memory.md`
   - `docs/dataflow-memory.md`
   - Changed project files needed to understand the latest state
   - Relevant `specs/` files when referenced by the QA packet

3. Normalize memory structure.
   - Each memory file must contain `# Current` and `# Previous`.
   - `# Current` must contain `## Architecture` and `## Relationship`.
   - Repair missing headings before writing content.

4. Decide whether Current is empty.
   - Treat Current as empty when it contains no non-heading content under `# Current`.
   - `## Architecture` and `## Relationship` headings alone do not count as content.

5. Rotate previous Current when needed.
   - If Current is not empty, summarize its Architecture and Relationship content into concise bullets.
   - Move those bullets under `# Previous`.
   - Preserve existing Previous bullets that still explain useful history.
   - Remove duplicates and stale details that no longer help future agents.

6. Write the new Current memory.
   - `frontend-memory.md`: frontend views, layouts, components, states, hooks, and user interactions.
   - `backend-memory.md`: APIs, services, functions, modules, data models, storage, validation, moderation, rate limiting, and tests.
   - `dataflow-memory.md`: frontend actions, requests, responses, transformations, backend updates, persistence, and frontend state updates.
   - Keep each file's new update at or below 300 words.

7. Verify limits.
   - Run `wc -w` on each memory file.
   - Each file must be at or below 2,048 words.
   - If a file is too long, compress `# Previous` first.

## Output

Return:

```markdown
## Memory Update
- Status: Updated or Blocked
- Trigger: whatif-qa-agent or missing
- Files Updated:
  - frontend-memory.md
  - backend-memory.md
  - dataflow-memory.md
- Validation: headings present, each file <= 2,048 words
```

## Rules

- Update all three memory files in every valid run.
- Keep memory factual and concise.
- Do not preserve raw logs, temporary branch noise, or speculative implementation ideas.
- Do not record MVP-excluded features as active architecture.
- Prefer current code and reviewed QA context over older notes when they conflict.
