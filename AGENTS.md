Project Overview

What if is a web-first social storytelling game where users build stories together one sentence at a time.

The MVP focuses on a simple public story loop:

1. Browse public stories.
2. Open a story page.
3. Read the latest story line.
4. Add one short continuation sentence.
5. React, report, or share the story link.

The goal is to quickly test whether users enjoy continuing stories line by line on the web and return to see what happens next.

MVP constraints:

* Story contributions must be one sentence, no more than 30 words, connected to the previous sentence, and easy for the next person to continue.
* The MVP must not require sign-up or login to start, continue, react, report, read, or share public stories.
* Starter help must use exactly 50 predefined random seed sentences, not AI-generated seeds.
* The MVP must not include AI continuation suggestions, generated audio/video, native mobile apps, branching paths, leaderboards, badges, private rooms, classroom mode, multi-language chains, user profiles, contribution history, complex recommendations, or complex social graph features.
* Public UGC features must include reporting, filtering, spam detection, rate limiting, admin review, and auto-hide for high-risk content.
* The product should feel like a playful social storytelling game for mobile-first creative users, not a serious writing tool.

Tech Stack

Use the following stack for now:

* Runtime: Bun
* Language: TypeScript
* Platform: Web-first
* Frontend: TypeScript-based web UI
* Backend/API: Bun with TypeScript
* Database: Keep implementation simple for MVP
* Testing: Bun test when needed

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
at specs/001-what-if-mvp/plan.md
<!-- SPECKIT END -->
