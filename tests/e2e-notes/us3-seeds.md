# US3 Predefined Seeds Evidence

- Starter help is implemented through `GET /seeds/random`.
- Fixture data lives in `data/seeds/predefined-seeds.json`.
- The active seed guard requires exactly 50 predefined active seeds before starter help works.
- The feed/start flow lets visitors accept, edit, or replace a seed before story creation.

Verification:

- `backend/tests/integration/seed.contract.test.ts`
- `frontend/tests/unit/seed-start.viewmodel.test.ts`
- `backend/tests/unit/foundational.test.ts`
