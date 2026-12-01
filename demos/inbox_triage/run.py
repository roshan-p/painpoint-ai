#!/usr/bin/env python3
"""Classify support-style messages by priority (heuristic; optional LLM)."""

from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SAMPLE = ROOT / "sample_messages.json"

URGENT = re.compile(
    r"\b(down|outage|cannot|blocked|urgent|asap|production|payroll|security)\b",
    re.I,
)
LOW = re.compile(r"\b(newsletter|digest|unsubscribe|marketing)\b", re.I)


def heuristic(msg: dict) -> dict:
    text = f"{msg['subject']} {msg['body']}"
    if URGENT.search(text):
        priority, topic = "P1", "incident"
    elif LOW.search(text):
        priority, topic = "P4", "noise"
    elif "pricing" in text.lower() or "?" in text:
        priority, topic = "P3", "sales"
    else:
        priority, topic = "P2", "general"
    return {"id": msg["id"], "priority": priority, "topic": topic, "engine": "heuristic"}


def llm_classify(msg: dict) -> dict | None:
    key = os.environ.get("OPENAI_API_KEY")
    if not key:
        return None
    try:
        from openai import OpenAI

        client = OpenAI(api_key=key)
        model = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")
        prompt = (
            "Classify this support email. Reply JSON only: "
            '{"priority":"P1|P2|P3|P4","topic":"incident|sales|general|noise"}\n'
            f"Subject: {msg['subject']}\nBody: {msg['body']}"
        )
        resp = client.chat.completions.create(
            model=model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0,
        )
        data = json.loads(resp.choices[0].message.content or "{}")
        return {
            "id": msg["id"],
            "priority": data.get("priority", "P2"),
            "topic": data.get("topic", "general"),
            "engine": "llm",
        }
    except Exception as exc:  # noqa: BLE001 — demo script
        print(f"LLM skipped ({exc}); using heuristic.", file=sys.stderr)
        return None


def main() -> None:
    messages = json.loads(SAMPLE.read_text())
    print("Inbox triage — business pain: slow prioritization\n")
    for msg in messages:
        row = llm_classify(msg) or heuristic(msg)
        print(
            f"  {row['id']}: {row['priority']} / {row['topic']} "
            f"({row['engine']}) — {msg['subject'][:50]}"
        )


if __name__ == "__main__":
    main()