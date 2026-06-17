# Observe Spec Kit Context

## Purpose

Gather repository evidence before creating a development plan.

## Input

- User story or feature request
- Optional feature directory
- Optional target Spec Kit artifact path

## Workflow

1. Read project-level instructions:
   - `AGENTS.md`
   - Any directly relevant project docs named by the user

2. Read governance and templates:
   - `.specify/memory/constitution.md`
   - `.specify/templates/plan-template.md`
   - `.specify/templates/tasks-template.md`
   - `.specify/workflows/speckit/workflow.yml` when workflow sequencing matters

3. Find the active feature:
   - Read `.specify/feature.json`.
   - If it contains `feature_directory`, inspect that directory first.
   - If absent, list `specs/` and choose the directory that best matches the user story.

4. Inspect feature artifacts:
   - Required or expected: `spec.md`
   - Existing if present: `plan.md`, `tasks.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/`, `checklists/`

5. Inspect local Spec Kit command skills only when needed:
   - `.agents/skills/speckit-specify/SKILL.md`
   - `.agents/skills/speckit-plan/SKILL.md`
   - `.agents/skills/speckit-tasks/SKILL.md`
   - `.agents/skills/speckit-analyze/SKILL.md`

6. Summarize evidence:
   - Active feature directory
   - User stories and requirements relevant to the request
   - Constitution gates relevant to the request
   - Existing plan/task status
   - Missing artifacts
   - Constraints that must shape the plan

## Output

```markdown
## Spec Kit Context
- Active feature: ...
- Existing artifacts: ...
- Missing artifacts: ...
- Relevant requirements: ...
- Constitution constraints: ...
- Planning implications: ...
```

## Rules

- Use local files as the source of truth.
- Do not assume `plan.md` or `tasks.md` exists; check first.
- Do not proceed to planning until the current feature and relevant constraints are known.
