# Validate Plan Quality

## Purpose

Check a development plan before final output.

## Input

- Draft development plan
- Relevant spec excerpts
- Relevant constitution excerpts
- Observed Spec Kit artifacts

## Workflow

Review the draft plan against this checklist:

## Spec Kit Fit

- [ ] Plan starts from a user story or feature requirement.
- [ ] Plan references the active feature/spec context.
- [ ] Plan separates what/why from implementation details where appropriate.
- [ ] Plan can feed into `tasks.md` generation.
- [ ] Plan names next Spec Kit step, such as `/speckit.plan`, `/speckit.tasks`, or `/speckit.analyze`.

## What If Constitution

- [ ] Public story read/start/continue/react/report/share flows remain no-login.
- [ ] Story line submissions are one sentence and no more than 30 words when in scope.
- [ ] Previous/latest sentence context is included when continuation is in scope.
- [ ] Starter help uses exactly 50 predefined seed sentences when in scope.
- [ ] AI continuation suggestions and AI-generated seed sentences remain out of scope.
- [ ] Generated audio/video, native apps, branching paths, leaderboards, badges, private rooms, classroom mode, multi-language chains, profiles, contribution history, complex recommendations, and complex social graph features remain out of scope.
- [ ] Public UGC includes reporting, filtering, spam detection, rate limiting, admin review, and auto-hide when story content is exposed.
- [ ] UX remains playful, mobile-first, and social-game oriented.

## Engineering Quality

- [ ] Technical context matches Bun, TypeScript, web-first UI, Bun API, simple MVP storage, and Bun test unless changed by project evidence.
- [ ] File-level plan identifies likely source and test paths.
- [ ] Implementation phases are incremental and independently verifiable.
- [ ] Verification includes UI and API/server behavior where relevant.
- [ ] QA readiness notes identify unit test focus and Microsoft Playwright MCP UI scenarios where UI behavior is in scope.
- [ ] Acceptance mapping is clear enough for reviewer and QA agent to validate behavior.
- [ ] Risks or unknowns are explicitly stated.

## Output

If the plan passes, include:

```markdown
## Plan Quality Check
- Status: Pass
- Handoff: Trigger `/whatif-coding-agent` with the completed plan; coding-agent routes output to `/whatif-reviewer`; reviewer routes pass results to `/whatif-qa-agent`.
- Notes: ...
```

If the plan needs revision, fix it before finalizing. If a blocking unknown remains, include:

```markdown
## Plan Quality Check
- Status: Blocked
- Blocking question: ...
```

## Rules

- Do not finalize a plan with unresolved constitution violations.
- Do not hide missing artifacts; report them.
- Prefer a smaller MVP-safe plan over a broad plan that risks scope drift.
- Only hand off to `whatif-coding-agent` when status is `Pass`.
- Ensure the plan gives coding-agent enough context to route output to `whatif-reviewer`.
- Include QA-ready acceptance and UI scenario context before handoff.
