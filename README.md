# DRRR: Disaster Challenge

**Think Fast. Prepare Smart. Survive.** A complete browser-based Disaster Risk Reduction and Resilience learning game for individual or team classroom play.

## Overview

Three sequential simulations turn DRRR principles into applied decisions. Progress, unlocked levels, best scores, and level scores persist in browser storage. The core game is fully static and continues working if the optional Worker leaderboard is unavailable.

## Features

- Three distinct, timed game systems: command, build, and escape
- Timestamp-based countdowns that do not gain time during UI lag
- Sequential level unlocking and local recovery after refresh
- Contextual consequences, limited progressive-cost hints, randomized scenarios
- Interactive city zone placement and disaster impact model
- Eight-step escape sequence with evidence-clue final lock
- Responsive dark emergency-command UI, keyboard focus, ARIA labels
- Optional Cloudflare Worker + KV leaderboard with local fallback

## Game Levels

1. **Disaster Commander (5 minutes)** — respond to 12 evolving emergency incidents while preserving safety and resources.
2. **Build a Resilient City (7 minutes)** — place interventions on applicable map zones, manage a ₱100M budget, then run a disaster test. Requires 75 resilience.
3. **Disaster Escape Room (10 minutes)** — solve eight sequential application challenges and assemble the final access code from earned clues.

## Game Mechanics and Scoring

Scoring combines decision quality, safety, resources, infrastructure, public trust, budget efficiency, resilience, remaining time, completion, and deductions for hints. Hint costs progress from 10 to 20 to 30 displayed points; each game also applies a level-specific score deduction. Incorrect choices explain their operational consequence.

## Educational Objectives

Content applies preparedness, mitigation, response, recovery, hazard identification, exposure, vulnerability, capacity, early warning, evacuation, emergency communication, infrastructure protection, first aid, earthquake safety, flood safety, typhoon planning, fire safety, and build-back-better principles.

## Technology Stack

React, TypeScript, Vite, modern CSS, Cloudflare Pages, Cloudflare Workers, Workers KV, and Wrangler.

## Project Structure

```text
drrr-disaster-challenge/
├── src/
│   ├── components/Timer.tsx
│   ├── data/{commander,city,escape}.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   └── types.ts
├── worker/index.ts
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── wrangler.toml
└── README.md
```

## Local Development

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal. The static app works without the Worker.

## Production Build

```bash
npm run build
npm run preview
```

Vite writes the production application to `dist/`.

## Cloudflare Pages Deployment

### Git integration

1. Push this repository to GitHub.
2. In Cloudflare Dashboard, choose **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Build command: `npm run build`.
5. Build output directory: `dist`.
6. Deploy.

### Direct upload with Wrangler

```bash
npm install
npm run pages:deploy
```

## Worker API and KV

Create two KV namespaces and copy their IDs into `wrangler.toml`:

```bash
npx wrangler kv namespace create SCORES
npx wrangler kv namespace create SCORES --preview
```

Set `ALLOWED_ORIGIN` to the final Pages origin for stricter CORS, then deploy:

```bash
npm run worker:deploy
```

The API implements:

- `GET /api/scores` — top ten scores
- `POST /api/scores` — sanitized name, bounded score/level, duplicate replacement by token

To use the Worker from a separate hostname, replace `/api/scores` in `src/App.tsx` with the deployed Worker URL, or configure a Cloudflare route so `/api/*` reaches the Worker.

## Environment Variables

No environment variable is required for the static game. Worker binding `SCORES` is required for cloud leaderboard persistence. `ALLOWED_ORIGIN` is optional but recommended in production.

## Adding New Questions

Level content is stored in `src/data/`. Add records matching the exported interfaces; avoid embedding question logic in UI components. For Commander incidents, include four plausible choices, effects, feedback, a phase, and a non-revealing hint. For Escape Room content, keep sequential clue logic solvable and update the final format prompt when clue formats change.

## Customizing Disasters

- Commander disaster rotation: `src/data/commander.ts`
- Map zones, investments, and disaster tests: `src/data/city.ts`
- Escape challenge variants: `src/data/escape.ts`
- Level durations: `Date.now() + ...` values in `src/App.tsx`

## Classroom Usage

Use presentation mode on a projector, enter a team name, and ask students to justify each command before voting. Debrief the consequence panel and after-action report. For shorter classes, change level durations or split levels across sessions; browser storage preserves progression.

## Reliability and Error Handling

Malformed saves fall back to a safe state. Storage writes are guarded. Worker/network failure automatically switches the leaderboard to local storage. Expired timers disable continuation through the result screen, and the app remains usable without any backend.

## License

MIT. Educational content should be reviewed and localized against the procedures of the applicable school and local disaster-management agencies before operational use.
