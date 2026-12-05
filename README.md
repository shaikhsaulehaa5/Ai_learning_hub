# AI Learning Hub

A beginner-friendly website built around the promise: **Understand AI, one clear step at a time.** It includes topic lessons, an API-backed lesson list, and an optional Groq-powered AI tutor.

## Run locally

1. Install Node.js 18 or newer.
2. In this folder, run `npm start`.
3. Open `http://localhost:3000` in your browser.

The lessons and website work without an AI key. To enable the tutor, copy `.env.example` to `.env`, replace the example value with your Groq API key, then restart the server. Keep `.env` private; it is excluded from Git. You can change the model with `GROQ_MODEL` in `.env`.

## API routes

- `GET /api/health` — confirms the server is running.
- `GET /api/lessons` — returns the lesson catalogue as JSON.
- `POST /api/ask` — sends a beginner’s question to the configured Groq model. Send JSON such as `{ "question": "What is machine learning?" }`.

The AI key stays on the server and is never sent to the browser. Learners can sign in with Supabase and save quiz scores, completed lessons, and the Spam Filter task result to their account.
