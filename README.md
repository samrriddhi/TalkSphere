# TalkSphere

A language-learning platform combining structured lessons, quizzes, vocabulary review and an experimental immersive restaurant scenario.

## Phase 1
React + Vite frontend, Express REST API, MongoDB persistence, JWT authentication and bcrypt password hashing. French and Spanish seeded lessons and quizzes; French vocabulary and flashcards. Browser speech synthesis is used for phrase playback. No paid API keys required.

## Local setup
Install Node.js 22 or newer and MongoDB Community Server. Start MongoDB locally.

In the repository root, run:
```sh
npm ci
```
Copy .env.example to .env. In a second terminal:
```sh
cd server
npm install
```
Copy server/.env.example to server/.env. Replace JWT_SECRET with a unique random secret (at least 32 characters), for example generated with:
```sh
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Then run from server:
```sh
npm run seed:lessons
npm run seed:quizzes
npm start
```
From the root in another terminal:
```sh
npm run dev
```
Open http://localhost:5173. The API runs at http://localhost:5000.

## Demonstration
1. Register or log in.
2. Open a seeded lesson, listen to phrases, and complete it.
3. Take a quiz and inspect the score.
4. Mark vocabulary as known and review flashcards.
5. Check dashboard and progress history.
6. Edit your profile and preferences, then sign out and back in to check persistence.

## Current limitations
Runtime verification is pending. The restaurant is a desktop prototype, not actual WebXR or AI conversation. Streaks, leaderboard, pronunciation assessment and notification delivery are not verified Phase 1 features. Vocabulary catalogue is static French content. Daily XP uses UTC. Quiz retakes may earn XP; lesson completion and user XP updates are separate database writes, not a transaction. Do not use example secrets in production.
