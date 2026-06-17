# Implement Frontend MVVM

## Purpose

Implement frontend work using TypeScript and MVVM.

## Input

- Frontend requirements from the planner output
- Existing frontend source files
- API contract or backend behavior

## Workflow

1. Inspect existing frontend framework and source layout.
2. If no frontend exists, create the smallest TypeScript web UI that matches the plan and Docker scripts.
3. Organize code with MVVM:
   - `models/`: UI/domain data shapes.
   - `view-models/`: state, derived values, validation state, user actions.
   - `views/` or `components/`: render UI and forward events to view models.
   - `services/`: API clients, browser storage, share helpers.
4. Keep views thin:
   - No hidden business rules in components.
   - No direct persistence logic in views.
   - No repeated validation logic across views.
5. Make UI mobile-first:
   - Fit text and controls on small screens.
   - Keep story actions easy to tap.
   - Keep the experience playful and social, not a formal writing tool.
6. For story contribution UI:
   - Show previous/latest sentence near the editor.
   - Enforce one sentence and 30-word max client-side for fast feedback.
   - Keep server-side validation as the source of truth.

## Output

- Frontend files changed
- Any new scripts or dependencies
- Verification notes

## Rules

- Use TypeScript.
- Avoid adding heavy frontend dependencies unless the plan or existing project requires them.
- Preserve no-login public MVP flows.
- Do not add out-of-scope MVP features.
