# What if — Project Overview

## Project Name

**What if**

## Project Brief

**What if** is a collaborative storytelling app where users build a story together **line by line**.

A user starts with a short beginning sentence, limited to **one sentence and no more than 30 words**. The next user continues the story with the next sentence, and each following user extends the story based on what came before.

The product turns storytelling into a lightweight social game. Instead of asking one person to write a full story alone, **What if** lets many people create a story together, producing unexpected, funny, emotional, dramatic, or chaotic results.

The core experience is simple:

> One person writes a line.  
> The next person continues it.  
> The story grows through everyone’s imagination.

### MVP Boundary

The MVP is web-first and does not require sign-up or login. It uses exactly 50
pre-written seed sentences for starter help and randomly selects one when a user
wants help starting a story. The MVP does not include AI continuation
suggestions, AI-generated seed sentences, generated audio, generated video, or
account-based profiles. It also excludes contribution history, native mobile
apps, branching story paths, leaderboards, badges, private rooms, classroom
mode, multi-language story chains, complex recommendation systems, and complex
social graph features.

### Current Local Implementation

Run commands:

```bash
bun install
bun run dev:backend
bun run dev:frontend
```

Default local URLs:

- Frontend: `http://localhost:9000`
- Backend: `http://localhost:9001`

Implemented MVP surfaces:

- Public feed and stable story detail URLs
- Anonymous story start and continuation
- One-sentence and 30-word validation
- Exactly 50 predefined random seed sentences
- Reactions, reports, high-risk auto-hide, and moderation review
- Local demonstration gate: public UGC release should wait until safety verification is complete

---

## Target Audience

The primary audience for **What if** is mobile-first Gen Z and young Millennials, especially users aged **16–24** who enjoy short-form storytelling, fanfiction, roleplay, interactive fiction, writing prompts, and creative social games.

These users may not think of themselves as professional writers, but they enjoy expressing ideas, reacting to other people’s creativity, and joining simple social challenges. The app should feel easy, playful, and low-pressure.

### Primary Audience

- Gen Z and young Millennials
- Mobile-first creative users
- Fanfiction and roleplay communities
- Writing prompt users
- Interactive fiction readers
- Social game users
- Discord, Reddit, TikTok, and Instagram creative communities

### Secondary Audience

- Writing clubs
- Classrooms
- Language learners
- Fandom communities
- Friend groups
- Creative party-game users
- Online communities looking for simple collaborative activities

### Recommended Early Regions

| Priority | Region | Reason |
|---|---|---|
| 1 | United States, Canada, United Kingdom, Australia | Strong English-speaking creative writing and social app markets |
| 2 | Philippines, Indonesia, India | Mobile-first markets with strong online storytelling and social community behavior |
| 3 | Taiwan, Hong Kong, Singapore | Good early testing regions for bilingual English and Chinese story chains |
| 4 | Brazil, Turkey, Latin America | Strong later-stage markets for social storytelling, fandom, and mobile community products |

### Audience Positioning

**What if** should not be positioned as a serious writing tool at the beginning. It should be positioned as a **social storytelling game**.

Recommended positioning:

> **What if is a social storytelling game where every person adds one short sentence, and nobody knows where the story will go next.**

Shorter version:

> **One sentence. Infinite story paths.**

---

## Core Capability

## 1. Line-by-Line Sentence Storytelling

Users create stories one sentence at a time.

Each contribution must be:

- One sentence only
- No more than 30 words
- Connected to the previous sentence
- Short enough to keep the story fast and easy to continue

This is the main product loop. The app should make it very easy for users to read the latest line and immediately add the next one.

### Example Flow

1. User A starts the story.
2. User B adds the next sentence.
3. User C continues the story.
4. The story keeps growing line by line.
5. Other users can read, react, and continue.

---

## 2. Post-MVP AI Storytelling Extension

This capability is out of scope for the MVP.

Users can use AI when they need help continuing the story.

AI should act as a creative assistant, not the main storyteller. The goal is to help users get unstuck while keeping the story community-driven.

Possible AI assistance features:

- Suggest the next sentence
- Suggest multiple continuation options
- Rewrite a sentence to make it funnier, darker, more emotional, or more dramatic
- Help users continue the story in a specific genre
- Help clean grammar while keeping the user’s idea
- Suggest a plot twist

### AI Design Principle

AI should support user creativity, not replace it.

A good product rule:

> The user should always make the final decision before a sentence is submitted.

---

## 3. Seed Sentence Generation

For the MVP, beginning sentence help uses 50 predefined seed sentences and
randomly selects one. AI-generated beginning sentences are a post-MVP option.

At the beginning of a story, users can either write their own first sentence or
ask the app to randomly select one predefined seed sentence.

Each predefined beginning sentence should be short, interesting, and easy for
the next person to continue.

### Example Predefined Seed Sentences

- “The elevator opened to a floor that did not exist.”
- “She found her own name written in tomorrow’s newspaper.”
- “The dog came home carrying a key no one recognized.”
- “Every clock in the city stopped at exactly 3:17.”
- “He received a voice message from himself ten years in the future.”

### Why This Matters

Many users may want to participate but may not know how to start. Predefined
seed sentences reduce the blank-page problem and make story creation faster
without adding AI to the MVP.

---

## 4. Post-MVP Story Wrap-Up Generation

This capability is out of scope for the MVP.

When a story reaches a natural ending or the creator decides to wrap it up, the app can generate a final story package.

The wrap-up system can turn the completed story chain into:

- A cleaned-up full story
- A short summary
- A title
- A narrated audio version
- A short video version
- A shareable post for social media

This makes the final story easier to share outside the app.

---

## 5. Post-MVP Audio Generation with Gemini

This capability is out of scope for the MVP.

After a story is completed, Gemini can be used to generate an audio version of the story.

Possible audio features:

- Single narrator voice
- Multi-speaker narration
- Character voice separation
- Tone control, such as mysterious, funny, dramatic, or calm
- Audio preview before publishing
- Exportable audio for sharing

### Example Use Case

A completed horror story can be turned into a short narrated audio clip with a suspenseful voice style.

---

## 6. Post-MVP Video Generation with Gemini / Veo

This capability is out of scope for the MVP.

After a story is completed, Gemini / Veo can be used as a wrap-up tool to generate a short video based on the story.

Possible video features:

- Short cinematic story recap
- Visual trailer for the completed story
- Social-media-ready vertical video
- Genre-based video styles, such as horror, fantasy, romance, or sci-fi
- Auto-generated title card
- Auto-generated captions

### Example Use Case

A completed story chain can become a short vertical video that users can share on TikTok, Instagram Reels, YouTube Shorts, or inside the app.

---

## 7. Story Feed

Users can discover stories through a public feed.

Feed types:

- New stories
- Trending stories
- Stories waiting for continuation
- Completed stories
- Stories by genre
- Friend-created stories
- Seeded stories
- Recently wrapped-up audio/video stories

The feed should make it easy for users to find a story and continue it quickly.

---

## 8. Reactions and Voting

Users can react to story lines and completed stories.

Possible reactions:

- Like
- Funny
- Dark
- Unexpected
- Emotional
- Plot twist
- Best line

Voting helps identify the most interesting story chains and encourages users to write better contributions.

---

## 9. Post-MVP User Profile and Contribution History

Profiles are out of scope for the MVP because the MVP does not require sign-up
or login.

Each user should have a profile showing:

- Stories they started
- Stories they continued
- Best lines
- Liked stories
- Completed stories
- Generated audio/video stories
- Badges or achievements

This gives users identity and ownership inside the creative community.

---

## 10. Moderation and Safety

Because the product is based on user-generated content, moderation is required from the beginning.

Basic moderation features:

- Report content
- Block users
- Word filtering
- NSFW filtering
- Spam detection
- Rate limiting
- Admin review dashboard
- Auto-hide high-risk content

If the app later supports younger users, it will need stronger safety, privacy, and classroom controls.

---

# Tech Architecture

## Platform

The first version must optimize for:

- **Web**

The product can be mobile-friendly in the browser, but public story sharing,
public reading, community discovery, and fast browser contribution are the first
product priorities. Native iOS is a post-MVP platform.

---

## Post-MVP iOS App

Recommended iOS stack:

- SwiftUI
- Native iOS authentication if accounts are introduced after MVP
- Push notifications
- In-app story editor
- Story feed
- Story detail page
- Audio/video playback for wrapped-up stories

The iOS app should focus on a smooth creative loop:

1. Open the app
2. Read a short sentence
3. Continue the story
4. React to other stories
5. Share completed stories

---

## Web App

Recommended web stack:

- Next.js or React
- Responsive mobile-first UI
- Public story pages
- Story sharing pages
- SEO-friendly completed story pages
- Admin dashboard for moderation
- No login required for MVP story contribution

The web version can be used for:

- Sharing completed stories
- Reading public stories
- Joining from social links
- Managing moderation
- Running creator/community campaigns

---

## Backend API

Recommended MVP backend stack:

- Bun TypeScript backend API
- REST or GraphQL
- Simple MVP data storage that is easy to run and verify
- Rate limiting and moderation checks for public UGC

Post-MVP infrastructure options:

- PostgreSQL
- Redis
- Object storage for generated media
- Background workers for moderation scans and post-MVP media generation
- Queue system for moderation and post-MVP generation tasks

The backend should manage:

- Anonymous visitors
- Stories
- Story lines
- Reactions
- Reports
- Predefined seed sentences
- Basic moderation dashboard
- Story wrap-up jobs after MVP
- Audio generation jobs after MVP
- Video generation jobs after MVP
- Notifications

---

## Database Model

Core data models:

| Model | Purpose |
|---|---|
| Visitor | Stores anonymous visitor/session identity for MVP rate limits and activity |
| Story | Stores story title, status, creator, genre, and metadata |
| StoryLine | Stores each line-by-line sentence contribution |
| StoryReaction | Stores likes, votes, and reactions |
| StoryTag | Stores genres and prompt tags |
| SeedSentence | Stores the 50 predefined beginning sentence options |
| StoryWrapUp | Post-MVP model for final cleaned-up story, title, and summary |
| MediaAsset | Post-MVP model for generated audio/video asset metadata |
| Report | Stores user reports |
| ModerationAction | Stores moderation review history |
| Notification | Post-MVP model for user notifications |

---

## Post-MVP Gemini Integration

Gemini integration is out of scope for the MVP. The MVP uses predefined seed
sentences and user-written continuations only.

After MVP, Gemini can be explored in three main places:

### 1. Beginning Sentence Generation

Use Gemini to generate short, engaging story seeds.

Input:

- Genre
- Tone
- Optional user prompt
- Maximum 30 words

Output:

- 3–5 possible beginning sentences

### 2. Storytelling Extension

Use Gemini to help users continue the story.

Input:

- Previous sentence
- Recent story context
- Genre
- Tone
- Optional user instruction

Output:

- Suggested next sentence
- Alternative versions
- Optional rewrite

### 3. Story Wrap-Up Tool

Use Gemini as the final wrap-up system after a story is completed.

Input:

- Full story chain
- Genre
- Tone
- Target format

Output:

- Clean full story
- Summary
- Title
- Audio narration script
- Video prompt
- Captions
- Shareable social post

---

## Gemini Audio / Video Pipeline

### Audio Pipeline

1. User completes or wraps up a story.
2. Backend sends the final story text to Gemini TTS.
3. Gemini generates narration audio.
4. Backend stores audio in object storage.
5. App shows the audio player on the story page.

### Video Pipeline

1. User completes or wraps up a story.
2. Backend asks Gemini to create a video prompt from the story.
3. Backend sends the video prompt to Gemini / Veo.
4. Generated video is stored in object storage.
5. App shows the video on the story page.
6. User can share the video externally.

---

## Media Storage

Generated audio and video should be stored outside the main database.

Recommended storage:

- Cloudflare R2
- AWS S3
- Google Cloud Storage
- Supabase Storage

The database should only store metadata, such as:

- Media URL
- Media type
- Duration
- Story ID
- User ID
- Generation status
- Created time

---

## AI Job Queue

Audio and video generation should not block the main user experience.

Use a background job queue for:

- Story wrap-up after MVP
- Audio generation after MVP
- Video generation after MVP
- Moderation scans

Recommended queue tools:

- Redis Queue
- BullMQ
- Cloud Tasks
- Temporal
- Custom Bun worker queue

---

## MVP Scope

The MVP should focus on proving the core storytelling loop.

### MVP Must-Have

1. User can start a story with one sentence without sign-up or login.
2. User can continue another story line by line without sign-up or login.
3. User can browse a public story feed.
4. User can view the full story chain.
5. User can react to stories.
6. User can report inappropriate content.
7. User can share public story pages through web links.
8. User can request a random seed from 50 predefined seed sentences.
9. Admins can review reported content in a basic moderation dashboard.
10. System can filter, rate-limit, detect spam, and auto-hide high-risk content.

### MVP Should-Have

1. Basic genre tags
2. Friend invite link
3. Story completion status

### Later Version

1. Gemini audio generation
2. Gemini / Veo video generation
3. Branching story paths
4. Leaderboards
5. Badges
6. AI-generated cover image
7. Private rooms
8. Classroom mode
9. Multi-language story chains
10. User profiles
11. Contribution history
12. Native iOS app
13. Complex recommendation systems
14. Complex social graph features

---

## Product Strategy

The first version should not overbuild audio, video, or complex AI features.

The most important question to prove first is:

> Do users enjoy continuing stories line by line, and do they come back to see what happened next?

After the core loop works, Gemini audio and video generation can become a strong sharing feature. Completed stories can become short audio clips or vertical videos, which can help the product grow through TikTok, Instagram Reels, YouTube Shorts, and community sharing.

---

## One-Line Pitch

**What if is a social storytelling game where everyone adds one short sentence, and nobody knows where the story will go next.**

---

## Notes on Gemini Capability

- Gemini API supports text-to-speech generation for single-speaker and multi-speaker audio.
- Gemini API supports video generation through Veo models.
- In this product, Gemini is a post-MVP creative generation layer for wrap-up
  scripts, narration audio, and video prompts. It is not part of MVP seed
  generation or continuation.
