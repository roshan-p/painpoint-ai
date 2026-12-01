#!/usr/bin/env python3
"""Extract action items from meeting notes (regex-based demo)."""

from __future__ import annotations

import re
from textwrap import dedent

NOTES = dedent(
    """
    Q4 planning — 2 Dec
    - Alice will send the revised forecast by Friday.
    - Bob to review vendor contract with legal before 15 Dec.
    - We decided to pause the mobile rollout until QA signs off.
    TODO: schedule follow-up with finance on budget variance.
    """
).strip()

ACTION = re.compile(
    r"(?P<owner>\b[A-Z][a-z]+)\s+will\s+(?P<task>.+?)(?:\.|$)",
    re.M,
)
TODO = re.compile(r"TODO:\s*(?P<task>.+?)(?:\.|$)", re.M | re.I)


def extract(notes: str) -> list[dict]:
    items: list[dict] = []
    for m in ACTION.finditer(notes):
        items.append(
            {"owner": m.group("owner"), "task": m.group("task").strip(), "source": "commitment"}
        )
    for m in TODO.finditer(notes):
        items.append({"owner": "unassigned", "task": m.group("task").strip(), "source": "todo"})
    return items


def main() -> None:
    print("Meeting actions — business pain: lost follow-through\n")
    for row in extract(NOTES):
        owner = row["owner"]
        print(f"  [{row['source']}] {owner}: {row['task']}")


if __name__ == "__main__":
    main()