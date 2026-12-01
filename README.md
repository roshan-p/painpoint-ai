# Painpoint AI

**NestJS + Node.js** demos that target recurring business pain points. Each module runs from the CLI without paid services; set `OPENAI_API_KEY` to upgrade inbox triage to an LLM.

## Pain points covered

| Area | Problem | Module | Command |
|------|---------|--------|---------|
| Customer ops | Support inbox never gets triaged consistently | `InboxTriageModule` | `npm run demo:inbox` |
| People ops | Action items disappear after meetings | `MeetingActionsModule` | `npm run demo:meeting` |
| Finance ops | Spreadsheet anomalies are caught too late | `SpendAnomalyModule` | `npm run demo:spend` |

See [docs/pain-points.md](docs/pain-points.md) for metrics and how to extend each demo.

## Quick start

```bash
npm install
cp .env.example .env   # optional

npm run demo:inbox
npm run demo:meeting
npm run demo:spend
# or
npm run demo:all
```

Requires **Node 20+**. Demos bootstrap a NestJS application context (no HTTP server) and call the relevant service.

## Layout

```
src/
  app.module.ts
  inbox-triage/      # service + module
  meeting-actions/
  spend-anomaly/
  cli/               # thin entrypoints for npm scripts
data/
  sample_messages.json
```

## Principles

- **Ship a thin slice** — one Nest module per pain point, CLI-first.
- **No secrets in git** — keys only via environment.
- **Business-first** — each demo states the stakeholder and failure mode in stdout.
- **Replaceable AI** — heuristics first; OpenAI when you are ready.

## License

MIT