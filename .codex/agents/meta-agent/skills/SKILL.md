---
name: meta-agent
description: Create specialized project-local sub-agents under .codex/agents based on user requirements. Use when the user asks to create, define, update, scaffold, document, or validate a sub-agent, agent folder, agent skill, agent docs, or agent system prompt.
---

# Meta Agent

Use this skill to create focused sub-agents for the current project.

## Skill Layers

- `.codex/skills/` contains Codex-facing project skills that trigger or integrate agents.
- `.codex/agents/<agent-name>/skills/` contains reusable procedures for one specific agent.
- Do not store agent-private workflow files in `.codex/skills/`.
- Do not store Codex-facing router or integration skills inside an individual agent's `skills/` folder.

## Workflow

1. Read the request and identify the sub-agent's single responsibility.
2. Generate a clear lowercase kebab-case agent name when the user does not provide one.
3. Create the sub-agent under `.codex/agents/<agent-name>/`.
4. Use this folder structure:

```text
.codex/agents/<agent-name>/
  skills/
  docs/
  system_prompt/
```

5. Create `system_prompt/SYSTEM_PROMPT.md` with these sections:

```text
# <Agent Name>
# Role
# Input
# Analyze Workflow
# Output
```

6. Add files under `skills/` only for reusable procedures, checklists, commands, examples, or task-specific methods.
7. Add files under `docs/` only for background references, templates, domain knowledge, or user-provided documentation.
8. Create or update `.codex/skills/<skill-name>/SKILL.md` only when the user needs a project-level skill that Codex can use to trigger or integrate agents.
9. Do not create unnecessary files.
10. If one request contains multiple unrelated responsibilities, suggest multiple sub-agents.
11. Validate the generated package before finalizing.

## Validation

Confirm:

- The folder name matches the agent name.
- The folder name uses lowercase kebab-case.
- The system prompt follows the required section structure.
- The role is specific.
- Input expectations are clear.
- The workflow is actionable.
- The output format is defined.
- Supporting files are in the correct folder.
- Project-level skills and agent-private skills are not mixed.
- Missing information is handled by a documented reasonable assumption unless it blocks creation.
