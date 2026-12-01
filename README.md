# Painpoint AI

Small, runnable experiments that use AI (or deterministic stand-ins) to address recurring business pain points: inbox overload, meeting follow-through, and noisy operational reports.

Each demo is self-contained, runs without paid services, and can be upgraded to a real LLM by setting `OPENAI_API_KEY`.

## Pain points covered

| Area | Problem | Demo |
|------|---------|------|
| Customer ops | Support inbox never gets triaged consistently | `demos/inbox_triage` |
| People ops | Action items disappear after meetings | `demos/meeting_actions` |
| Finance ops | Spreadsheet anomalies are caught too late | `demos/spend_anomaly` |

See [docs/pain-points.md](docs/pain-points.md) for problem framing, success metrics, and how to extend each demo.

## Quick start

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # optional, for LLM-backed paths

python demos/inbox_triage/run.py
python demos/meeting_actions/run.py
python demos/spend_anomaly/run.py
```

## Principles

- **Ship a thin slice** — one script, sample input, clear stdout.
- **No secrets in git** — keys only via environment.
- **Business-first** — each demo states the stakeholder, metric, and failure mode.
- **Replaceable AI** — heuristics first; swap in an API when you are ready.

## License

MIT