# Create Development Plan

## Purpose

Convert a user story into a practical development plan that follows Spec Kit planning conventions and the What If constitution.

## Input

- User story or feature request
- Evidence summary from `observe-speckit-context.md`
- Relevant `spec.md`
- Relevant constitution sections
- Relevant plan or task template sections

## Workflow

1. Restate the user story in one paragraph.
2. Break the requirement into sub-requirements:
   - User-facing behavior
   - Data/storage needs
   - API/server behavior
   - UI behavior
   - Safety/moderation needs
   - Validation and test needs

3. Map the sub-requirements to existing Spec Kit artifacts:
   - Existing `spec.md` user stories and requirements
   - Existing `plan.md` decisions, if present
   - Existing `tasks.md` tasks, if present

4. Fill a plan-shaped outline:
   - Summary
   - Technical context
   - Constitution check
   - Project/source structure
   - Phase plan
   - File-level work plan
   - Verification plan
   - QA readiness notes
   - Risks and clarifications

5. Keep implementation phases independently testable:
   - Phase 1 should deliver the smallest useful slice.
   - Put safety and validation work before or alongside public UGC work.
   - Keep public MVP flows no-login.

6. If writing `plan.md`:
   - Read existing `plan.md` first if it exists.
   - Use `.specify/templates/plan-template.md` as the structure.
   - Preserve user-authored content where possible.
   - Fill unknowns with clear `NEEDS CLARIFICATION` only when the decision blocks safe planning.

## Output

```markdown
# Development Plan: {name}

## User Story
...

## Sub-Requirements
1. ...

## Existing Project Evidence
- ...

## Technical Context
- Runtime:
- Language:
- Frontend:
- Backend/API:
- Storage:
- Testing:

## Constitution Check
- ...

## Implementation Phases
### Phase 1: ...
### Phase 2: ...

## File-Level Plan
- ...

## Verification Plan
- ...

## QA Readiness Notes
- Acceptance mapping:
- Unit test focus:
- UI scenarios for Microsoft Playwright MCP:

## Risks And Clarifications
- ...

## Next Spec Kit Step
- Trigger `/whatif-coding-agent` with the full completed plan after plan validation passes.
- After coding-agent output is available, confirm `/whatif-reviewer` handoff.
- After reviewer pass, expect `/whatif-qa-agent` to create the TDD testing plan.
```

## Rules

- Do not include implementation code unless requested.
- Use Bun, TypeScript, web-first UI, Bun API, simple MVP storage, and Bun test unless the project context says otherwise.
- Do not plan out-of-scope MVP features.
- Make the plan specific enough that `/speckit.tasks` or a developer can turn it into actionable tasks.
- Make the plan specific enough that `whatif-coding-agent` can implement it without re-planning.
- Make the plan specific enough that `whatif-reviewer` can compare coding-agent output against the original requirement.
- Make the plan specific enough that `whatif-qa-agent` can map requirements to unit tests and Microsoft Playwright MCP UI scenarios.
