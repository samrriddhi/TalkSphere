# TalkSphere

Learn French or Spanish through 24 lessons, 24 quizzes and 96 flashcards. Each course has beginner, intermediate and advanced material, with English translations.

## Run locally

Install Node.js 22.12 or newer and start MongoDB Community Server on loopback. For the AI coach, start Ollama and install its model with `ollama pull qwen3:1.7b`. The other activities work without Ollama.

From the repository root run

```sh
npm ci
npm ci --prefix server
npm run local
```

Open [TalkSphere](http://127.0.0.1:5173). The launcher builds the frontend, seeds missing lessons and quizzes, and serves the client and API on loopback. It creates a random session secret in server/.env on first use. The default database is mongodb://127.0.0.1:27017/talksphere. For another database, set MONGO_URI in server/.env before starting. Keep this file private. Use a dedicated local database. Stop the app with Ctrl+C. Starting again preserves accounts and progress.

## Practice

- Try [the restaurant](http://127.0.0.1:5173/restaurant) without an account. Choose French or Spanish. The five tasks have fixed choices and optional English hints.
- Select **3D dining room** and click or tap the floating answers. With a compatible WebXR browser and a connected headset, select **Enter VR**. Point a controller at an answer and press the trigger. Select the top line to hear the waiter. Use the headset's exit session control to return. The loopback URL requires a browser on the computer running the app. A standalone headset cannot reach the PC via its own localhost.
- Register to save progress. Settings switches courses, translation hints, dashboard reminders and opt-in rankings. Marking a card for practice sends it to the back of the queue. Saved words are independent across courses.
- In **AI Coach**, choose a café, station, hotel or free talk. Type or dictate a message and press Send. Expand feedback for a translation and tip. Reset clears the chat. The server sends up to four previous exchanges and the new message to Ollama on 127.0.0.1:11434. Set OLLAMA_MODEL to use another installed model that supports structured responses. Replies and translations can be inaccurate.
- **Pronunciation** has 41 prompts per language, normal and slow playback, word matching and optional 20-second recordings. Recordings stay in the tab. Browser speech recognition may use an external service. Voice and language availability depends on the browser and installed voices. Typed input works without a microphone. Matching assesses transcript words and order, not accent.
- Lessons award 50 XP once. Quiz attempts earn the percentage score in XP, including retakes. A UTC day with a completed lesson or quiz counts toward the streak. The daily goal is 50 XP. The top 50 opted-in usernames, levels and positive XP totals are visible to signed-in users. Activity and XP writes are separate, so interruption can leave totals out of sync.

## Development

Run `npm test` for course alignment, matching, streak and coach API checks. Run `npm run build` to compile. For hot reload, use server/.env.example as a template with a unique secret, seed both collections from server, then run `npm start` there and `npm run dev` at the root. Use http://localhost:5173 for that workflow. Ensure CLIENT_ORIGIN matches the browser origin. Keep the local launcher stopped while using hot reload.
