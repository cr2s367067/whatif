---
name: meta-agent
description: Project-level command skill for `/meta-agent {sub-agent requirements}`. Use when the user invokes `/meta-agent`, asks the meta-agent to create or update a sub-agent, or provides sub-agent requirements that should be handled by the project-local meta-agent under .codex/agents/meta-agent.
---

# Meta Agent Command

Use this project-level skill when the user writes:

```text
/meta-agent {sub-agent requirements}
```

This skill is the Codex-facing trigger for the project-local meta-agent. It must load the meta-agent system prompt before doing any sub-agent creation work.

## Workflow

1. Treat all text after `/meta-agent` as the sub-agent requirement.
2. Read the meta-agent system prompt first:

```text
.codex/agents/meta-agent/system_prompt/SYSTEM_PROMPT.md
```

3. Apply that system prompt as the active operating instructions.
4. Use the loaded meta-agent instructions to analyze the requirement, break it into sub-requirements, and create or update the sub-agent package.
5. Store generated sub-agents under:

```text
.codex/agents/<agent-name>/
```

6. Store any sub-agent private skills under:

```text
.codex/agents/<agent-name>/skills/
```

7. Store any sub-agent docs under:

```text
.codex/agents/<agent-name>/docs/
```

## Important Distinction

- `.codex/skills/` contains project-level Codex skills, including this `/meta-agent` command skill.
- `.codex/agents/<agent-name>/skills/` contains private reusable procedures for one specific sub-agent.
- Do not create sub-agent private skills under `.codex/skills/`.

## Missing Prompt Handling

If `.codex/agents/meta-agent/system_prompt/SYSTEM_PROMPT.md` is missing, stop and report the missing path. Do not create or update sub-agents without first loading the meta-agent system prompt.
