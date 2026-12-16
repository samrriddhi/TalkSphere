# TalkSphere

A language-learning platform combining structured lessons, quizzes, vocabulary review and an experimental immersive restaurant scenario.

## Learning loop
React and Vite frontend, Express API and MongoDB. Choose French or Spanish and follow three lessons and quizzes per course. Review missed answers after submission. Switch courses in Settings. Each course has 12 flashcards with independent saved progress. Missed cards return at the end of the queue.

Try /restaurant without an account. Choose Paris or Madrid, turn translations off for a challenge and complete five tasks. Practice the same replies in Pronunciation with speech recognition or typed input. Speech recognition depends on browser support and may use a remote service. Word matching measures transcript similarity, not accent.

## Local setup
Install Node.js 22 or newer and MongoDB Community Server. Start MongoDB locally.

In the repository root, run:
```sh
npm ci
```
Copy .env.example to .env. In a second terminal:
```sh
cd server
npm ci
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

## Verification
Run node --test learning.test.js and npm run build from the root. For a browser smoke test, follow the demonstration above, opt in under Settings, verify the leaderboard reflects your XP and opt out again. Try /restaurant at phone width in focus mode.

## Scoring and scope
Lessons award 50 XP once. Quiz attempts earn their percentage in XP, including retakes. The 50 XP daily goal resets at midnight UTC. Consecutive days with lesson completions or quiz submissions count toward a streak through today or yesterday. Rankings show up to 50 opted-in usernames with positive XP and their levels to signed-in users. Activity and XP are separate database writes. The restaurant is a scripted browser exercise with no headset requirement. Reminders appear on the dashboard only.
