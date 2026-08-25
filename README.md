# DRRR: Disaster Challenge

A polished, browser-based Disaster Risk Reduction and Resilience game for classroom, individual, or team play.

## Complete game

- **Level 1 — Disaster Commander:** 12 linked command incidents, meaningful consequences, four resources, 5-minute timer, and a balanced perfect path. Best decisions consume 58 of 100 resources, leaving 42; the win requirement is 30.
- **Level 2 — Build a Resilient City:** clickable zones, place-specific interventions, ₱100M budget, varied project portfolio, animated disaster test, and a 75-point resilience threshold.
- **Level 3 — Disaster Escape Room:** seven sequential applied challenges, earned evidence clues, final seven-character lock, and a 10-minute timer.
- Persistent progression, scores, unlocked levels, and a device-local leaderboard.
- Accessible focus states, keyboard-ready controls, responsive layouts, timestamp-based timers, hints, scoring, result screens, and graceful storage failure handling.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Direct Cloudflare Workers deployment

No source edits, KV namespaces, environment variables, secrets, or database setup are needed.

### GitHub-connected Workers build

1. Upload the repository contents to the root of a GitHub repository.
2. In Cloudflare, create a Workers project and connect the GitHub repository.
3. Use these exact settings:

```text
Production branch: main
Build command: npm run build
Deploy command: npx wrangler deploy
Root directory: /
```

4. Save and deploy.

The committed `wrangler.toml` already deploys `./dist` with Workers Static Assets and enables SPA navigation fallback.

### Command-line deployment

```bash
npm install
npm run deploy
```

## Structured content

- `src/data/commander.ts`: Commander incidents, choices, metric effects, explanations, and hints.
- `src/data/city.ts`: city zones, intervention placement rules, costs, and resilience values.
- `src/data/escape.ts`: sequential escape challenges, answer sets, clues, hints, and explanations.

Teachers can add records to these files without changing the game UI.

## Scoring

Commander uses decision quality, remaining time, safety, resources, infrastructure, trust, and hint deductions. City uses resilience, budget efficiency, project diversity, and hint deductions. Escape uses completion, remaining time, and hint deductions.

## Classroom use

Enter a team name, project the game, let participants discuss each action, and use consequence panels as short debriefs. Progress is stored on the current browser device.

## License

MIT. Localize emergency procedures against the applicable school and local disaster-management authority before operational use.
