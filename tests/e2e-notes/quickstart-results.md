# Quickstart Smoke Results

Date: 2026-06-17

Smoke coverage was verified through Bun integration tests and production build:

- Public feed opens without authentication.
- Visitor can start a story with one valid sentence.
- Story detail has stable `/stories/{slug}` URL.
- Visitor can read the full story chain and latest line.
- Visitor can add one valid continuation.
- Multi-sentence and 31+ word submissions are rejected.
- Random seed endpoint returns one seed from exactly 50 active predefined seeds.
- Visitor can react and report without login.
- Report appears in moderation review.
- Moderation hide action removes content from public story detail.

Commands:

```bash
bun test
bun run build
```

Live local server check:

- `curl -I http://localhost:9000/` returned `200 OK`.
- `GET http://localhost:9001/seeds/random` returned one predefined seed.
- `GET http://localhost:9001/stories` returned a feed payload.
- `POST http://localhost:9001/stories` created story slug `the-arcade-door-opened-before-anyone-2e9547`.
- `GET /stories/{slug}` read 1 visible line.
- `POST /stories/{storyId}/lines` continued the story to 2 visible lines.
