# Mona Mayhem

Build a retro GitHub contribution battle arena with Astro and GitHub Copilot.

[![Astro](https://img.shields.io/badge/Astro-v5-FF5D01?logo=astro&logoColor=white)](https://astro.build/)
[![Node Adapter](https://img.shields.io/badge/Adapter-Node-339933?logo=node.js&logoColor=white)](https://docs.astro.build/en/guides/integrations-guide/node/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![Mona Mayhem Screenshot](https://github.com/user-attachments/assets/5eca79e2-cb9f-4e93-aa0d-23666ebde3b7)

## Why This Project

Mona Mayhem is a workshop starter for building a game-like web app that compares two GitHub users based on contribution activity.

Use it to practice:

- Prompting and planning with GitHub Copilot
- API route design in Astro
- Fast UI iteration with a clear design direction
- Polishing and reviewing with agent workflows

## What You Will Build

- A themed head-to-head contribution comparison page
- Dynamic API routes under `src/pages/api/`
- A server-rendered Astro app ready for local preview and deployment

## Start In 60 Seconds

```bash
npm install
npm run dev
```

Then open the local URL printed by Astro (usually `http://localhost:4321`).

## Workshop Tracks

Choose the track that matches how you like to work:

- VS Code track: editor-first workflow with Chat, Plan Mode, and Agent Mode
- CLI track: terminal-first workflow with `copilot`, `/plan`, and autonomous edit loops

Start here: [workshop/00-overview.md](workshop/00-overview.md)

## Workshop Roadmap

| Part | Topic | Outcome |
| --- | --- | --- |
| [00](workshop/00-overview.md) | Overview | Pick your track and understand goals |
| [01](workshop/01-setup.md) | Setup & Context | Configure tools and project context |
| [02](workshop/02-plan-and-scaffold.md) | Plan & Scaffold | Define API/page architecture |
| [03](workshop/03-agent-mode.md) | Build the Game | Implement core features |
| [04](workshop/04-design-vibes.md) | Design Vibes | Create a strong visual theme |
| [05](workshop/05-polish.md) | Polish | Review quality and tighten UX |
| [06](workshop/06-bonus.md) | Bonus | Extend with custom ideas |

## Prerequisites

- Git
- Node.js
- GitHub Copilot (Pro, Business, or Enterprise)
- VS Code v1.107+ for the editor track
- GitHub Copilot CLI for the terminal track

## Scripts

```bash
npm run dev      # Start local development
npm run build    # Build production output
npm run preview  # Preview production build
npm run lint     # Run lint checks
```

## Tech Stack

- Astro v5
- @astrojs/node adapter (standalone mode)
- TypeScript (strict Astro config)

## Repo Structure

```text
src/pages/                   # App routes
src/pages/api/               # API endpoints
src/pages/api/contributions/ # Dynamic contribution routes
workshop/                    # Step-by-step workshop content
```

## License

MIT
