# Implement Backend Factory Manager

## Purpose

Implement backend/API work using Bun, TypeScript, factories, and managers.

## Input

- Backend requirements from the planner output
- Existing backend source files
- Data model and API contract when present

## Workflow

1. Inspect existing backend framework and source layout.
2. If no backend exists, create the smallest Bun TypeScript backend compatible with the plan and Docker scripts.
3. Organize code with factory and manager patterns:
   - `models/` or `types/`: domain data types.
   - `repositories/`: storage access when persistence is needed.
   - `factories/`: create configured services, repositories, validators, and managers.
   - `managers/`: orchestrate use cases and business rules.
   - `routes/` or `api/`: parse requests and return responses.
   - `validators/`: reusable validation logic.
4. Use domain subfolders for manager-based design:

   ```text
   backend/src/managers/
     story/
       story.manager.ts
       story.types.ts
       story.rules.ts
       story.validation.ts
       story.errors.ts
     moderation/
       moderation.manager.ts
       moderation.types.ts
       moderation.rules.ts
   ```

   Use suffix-style files to group related functions or information into one readable file:

   - `.manager.ts`: public manager API and use-case orchestration.
   - `.types.ts`: manager-specific types and DTOs.
   - `.rules.ts`: domain rules, limits, and decision helpers.
   - `.validation.ts`: validation functions tied to the manager domain.
   - `.errors.ts`: domain-specific errors and error mapping.
   - `.fixtures.ts` or `.seeds.ts`: static data such as predefined seed sentences when needed.

   Create only the suffix files the domain actually needs. Do not split tiny domains into unnecessary files.
5. Keep route handlers thin:
   - Validate input shape.
   - Call a manager.
   - Map result to HTTP response.
6. Keep managers responsible for use cases:
   - Start story
   - Continue story
   - React
   - Report
   - Moderate
   - Seed selection
7. Keep factories responsible for wiring:
   - Dependencies
   - Storage
   - Config
   - Managers and validators

## What If Rules

- Validate story lines server-side as one sentence and no more than 30 words.
- Use exactly 50 predefined seed sentences when seed help is in scope.
- Include reporting, filtering, spam detection, rate limiting, admin review, and auto-hide when public UGC is exposed.
- Keep public visitor actions no-login for MVP.
- Keep storage simple for MVP unless the plan explicitly requires a database.

## Output

- Backend files changed
- Any new scripts or dependencies
- Verification notes

## Rules

- Use Bun runtime and TypeScript.
- Avoid over-abstracting beyond factories/managers that remove real complexity.
- Prefer domain manager subfolders with suffix-style files over one large mixed manager file.
- Group related functions or information into the same suffix file when that improves readability and agent maintainability.
- Do not move MVP safety controls to a later polish-only phase.
