# spec-planner Docs

## Purpose

Use this documentation to decide which `spec-planner` skills to load before creating a development plan.

The agent plans work for the What If project using local Spec Kit artifacts and GitHub Spec Kit conventions. Spec Kit is a Spec-Driven Development toolkit where specs drive implementation through structured phases: Spec, Plan, Tasks, and Implement. The current upstream docs describe quality gates such as clarify, checklist, and analyze around that core flow. After a valid plan is handed to `whatif-coding-agent`, the coding agent routes output to `whatif-reviewer`, reviewer routes passing work to `whatif-qa-agent`, and QA may send test implementation plans back through coding-agent.

When `whatif-qa-agent` sends a QA completion notification, treat it as workflow status, not a new feature request. If QA reports that all active plan, task, or user story work is complete and the app is open for human evaluation, record that status and wait for the user's human feedback.

## Available Skills

### observe-speckit-context.md

Use this skill first for every planning request.

It explains how to inspect the local repository before planning:

- Project instructions
- Constitution
- Active feature pointer
- Existing specs
- Plan and task templates
- Installed `.agents/skills/speckit-*` workflows
- Existing task artifacts under `specs/`

Input:

- User story or feature request
- Optional feature directory

Output:

- Evidence summary
- Active feature directory
- Present and missing Spec Kit artifacts
- Planning constraints

### create-dev-plan.md

Use this skill after context observation.

It explains how to convert a user story into a Spec Kit-aligned development plan.

Input:

- User story
- Evidence summary from `observe-speckit-context.md`
- Relevant spec, constitution, template, and task context

Output:

- Development plan in Markdown
- Optional `plan.md` content when the user asks to write a file
- QA readiness notes for downstream TDD and Microsoft Playwright MCP UI testing

### validate-plan-quality.md

Use this skill before finalizing every plan.

It checks the plan against:

- What If constitution
- Spec Kit planning expectations
- MVP exclusions
- Safety requirements
- Testability
- Local stack constraints

Input:

- Draft development plan
- Relevant constitution/spec evidence

Output:

- Pass/fail checklist
- Required fixes
- Residual risks or clarifications

### handoff-to-coding-agent.md

Use this skill after the plan passes validation.

It explains how to trigger `whatif-coding-agent` automatically by loading the project-level `/whatif-coding-agent` skill, applying the coding-agent system prompt, and passing the full completed development plan as input. The coding agent then routes its output to `/whatif-reviewer`.

Input:

- Completed development plan Markdown
- Plan quality check result

Output:

- Coding-agent handoff action
- Reviewer handoff expectation after coding output is available
- Any reason handoff was skipped

## Recommended Workflow

1. Use `observe-speckit-context.md` to gather local evidence.
2. Use `create-dev-plan.md` to draft the plan.
3. Use `validate-plan-quality.md` to revise and finalize the plan.
4. Use `handoff-to-coding-agent.md` to trigger `/whatif-coding-agent` with the completed plan when validation passes.
5. After coding-agent output is available, confirm the output includes a `/whatif-reviewer` handoff. Use reviewer fallback only if reviewable coding output lacks that handoff.
6. After reviewer pass, expect reviewer to trigger `/whatif-qa-agent`.
7. When QA sends completion, treat it as a status update.

For QA completion notifications:

1. Confirm the notification states unit tests and required UI tests passed.
2. If human evaluation is ready, record the app URL.
3. Report that the current task is QA-complete.
4. Wait for the user's human evaluation feedback or the next task/user story.

## Local Spec Kit Context

Important local paths:

- `AGENTS.md`
- `.specify/memory/constitution.md`
- `.specify/feature.json`
- `.specify/templates/spec-template.md`
- `.specify/templates/plan-template.md`
- `.specify/templates/tasks-template.md`
- `.specify/workflows/speckit/workflow.yml`
- `.agents/skills/speckit-specify/SKILL.md`
- `.agents/skills/speckit-plan/SKILL.md`
- `.agents/skills/speckit-tasks/SKILL.md`
- `.agents/skills/speckit-analyze/SKILL.md`
- `specs/`

The current active feature pointer is stored in `.specify/feature.json`. At creation time, it points to `specs/001-what-if-mvp`.

## Spec Kit Reference

Use these upstream references when local files are insufficient:

- GitHub repository: https://github.com/github/spec-kit
- Documentation: https://github.github.com/spec-kit/
- Quick Start: https://github.github.com/spec-kit/quickstart.html

As of the referenced docs, Spec Kit's default development flow is:

```text
constitution -> specify -> clarify -> checklist -> plan -> tasks -> analyze -> implement
```

For lean experimentation, the reduced path is:

```text
specify -> plan -> tasks -> implement
```

Use local files as the source of truth when they differ from upstream docs.

## Limitations

- This agent creates plans and then hands valid plans to `whatif-coding-agent`; it does not implement code itself.
- This agent expects `whatif-coding-agent` to pass its output to `whatif-reviewer`, and reviewer to pass successful work to `whatif-qa-agent`.
- This agent treats QA completion notifications as status updates and does not create new implementation plans from them.
- This agent may recommend running Spec Kit commands, but should not run destructive or broad workflow steps unless explicitly asked.
- This agent should not invent missing plans, tasks, or specs. It should identify missing artifacts and propose the next step.
