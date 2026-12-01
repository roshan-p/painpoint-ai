#!/usr/bin/env python3
"""Flag simple anomalies in a spend CSV (no ML required)."""

from __future__ import annotations

import csv
from datetime import datetime
from io import StringIO

CSV = """date,vendor,amount,currency,employee
2026-11-01,Acme Supplies,49.99,USD,E001
2026-11-01,Acme Supplies,49.99,USD,E001
2026-11-02,RoundPay LLC,1000.00,USD,E002
2026-11-03,Coffee Shop,12.50,USD,E001
2026-11-04,Unknown Vendor,2500.00,USD,E003
"""


def parse_day(s: str) -> datetime:
    return datetime.strptime(s, "%Y-%m-%d")


def anomalies(rows: list[dict]) -> list[str]:
    flags: list[str] = []
    seen: set[tuple] = set()
    for r in rows:
        key = (r["date"], r["vendor"], r["amount"], r["employee"])
        if key in seen:
            flags.append(f"Duplicate line: {key}")
        seen.add(key)
        amt = float(r["amount"])
        if amt == round(amt, 0) and amt >= 500:
            flags.append(f"Round high amount {amt} from {r['vendor']} on {r['date']}")
        if "Unknown" in r["vendor"]:
            flags.append(f"Unlisted vendor on {r['date']}: {r['vendor']}")
        if parse_day(r["date"]).weekday() >= 5:
            flags.append(f"Weekend posting {r['date']} — {r['vendor']}")
    return flags


def main() -> None:
    rows = list(csv.DictReader(StringIO(CSV)))
    print("Spend anomaly scan — business pain: late manual review\n")
    hits = anomalies(rows)
    if not hits:
        print("  No anomalies flagged.")
        return
    for h in hits:
        print(f"  ! {h}")


if __name__ == "__main__":
    main()