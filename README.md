# TalkSphere — Frontend

A dark, immersive React/Vite frontend for **TalkSphere — Learn Languages. Enter the Conversation.**

This version is intentionally **frontend-only**. It gives you the complete UI/UX layer now, with local demo state and a clean API boundary ready for the Node/Express/MongoDB backend later.

## Run

Requirements:
- Node.js LTS
- VS Code
- Chrome or Edge

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Demo

Use:

- Email: `demo@talksphere.com`
- Password: `Demo123!`

Authentication is currently simulated in the browser with `localStorage`. It is not production authentication.

## Included frontend routes

- `/` Landing page
- `/login`
- `/register`
- `/app` Dashboard
- `/app/learn`
- `/app/lessons`
- `/app/lessons/:id`
- `/app/vocabulary`
- `/app/flashcards`
- `/app/quizzes`
- `/app/pronunciation`
- `/app/vr`
- `/app/progress`
- `/app/leaderboard`
- `/app/profile`
- `/app/settings`

## Design direction

The UI follows the supplied TalkSphere reference: deep navy/black surfaces, cyan accents, subtle purple glow, thin borders, glass-like cards, compact typography, orbital visuals and a premium SaaS dashboard.

## VR frontend

The restaurant route contains a lightweight canvas-based desktop 3D-style environment, dialogue system, objectives and an `Enter VR` control placeholder at the UI layer. The real WebXR/R3F implementation can be connected in the next phase.

## Backend-ready API boundary

`src/services/api.js` centralizes future REST requests. Set:

```env
VITE_API_URL=http://localhost:5000/api
```

when the backend is added.

## Build

```bash
npm run build
```

The generated `dist/` folder is only a production build. The source files in `src/` remain fully editable in VS Code.
