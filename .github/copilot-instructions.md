# Project Guidelines

## Project Overview
- This repository is an Astro v5 project for a GitHub contribution comparison app (Mona Mayhem).
- Treat workshop materials in workshop/ as learning content, not source-of-truth implementation requirements.
- Primary app code lives in src/pages/ and API endpoints live in src/pages/api/.

## Build And Dev
- Install dependencies: npm install
- Start local development: npm run dev
- Build production output: npm run build
- Preview production build: npm run preview

## Architecture
- The project uses Astro with server output and the Node adapter in standalone mode. See astro.config.mjs.
- Page routes are file-based under src/pages/.
- API routes are file-based under src/pages/api/ and use Astro APIRoute handlers.
- Dynamic API route example: src/pages/api/contributions/[username].ts.

## Astro Best Practices
- Prefer Astro pages/components for rendering and keep client-side JavaScript minimal unless interactivity is required.
- For API handlers, validate route params and always return explicit status codes with JSON content-type.
- Keep API routes dynamic where needed by using export const prerender = false.
- Keep route logic focused and small; extract reusable logic into separate modules when handlers grow.
- Preserve TypeScript types for route handlers (for example, APIRoute) and avoid any.

## Conventions
- Follow the existing concise style in current files.
- Keep changes scoped to app code and config unless the task explicitly targets docs or workshop materials.
- Link to existing project docs instead of duplicating them; start with README.md for stack and setup context.
