# Aprende — Spanish Path

A personal, installable (PWA) app for learning Spanish, built to mimic Duolingo's core teaching loop: unit/lesson path, hearts, XP, spaced repetition, streaks, and six exercise types (multiple choice, word bank, matching, type-the-translation, true/false, and listening via browser text-to-speech).

Fully offline-first — all lesson content is bundled at build time (no backend, no API keys), and the service worker precaches the entire app.

## Stack

React + TypeScript + Vite + Tailwind CSS + `vite-plugin-pwa`, with progress persisted to `localStorage` and spaced-repetition records in IndexedDB.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

Pushes to `main` automatically build and deploy to GitHub Pages via `.github/workflows/deploy.yml`.
