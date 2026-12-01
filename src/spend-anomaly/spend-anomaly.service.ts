import { Injectable } from "@nestjs/common";

type SpendRow = {
  date: string;
  vendor: string;
  amount: string;
  currency: string;
  employee: string;
};

const SAMPLE_CSV = `date,vendor,amount,currency,employee
2026-11-01,Acme Supplies,49.99,USD,E001
2026-11-01,Acme Supplies,49.99,USD,E001
2026-11-02,RoundPay LLC,1000.00,USD,E002
2026-11-03,Coffee Shop,12.50,USD,E001
2026-11-04,Unknown Vendor,2500.00,USD,E003`;

@Injectable()
export class SpendAnomalyService {
  parseCsv(csv: string): SpendRow[] {
    const lines = csv.trim().split("\n");
    const headers = lines[0].split(",");
    return lines.slice(1).map((line) => {
      const cols = line.split(",");
      const row: Record<string, string> = {};
      headers.forEach((h, i) => {
        row[h] = cols[i] ?? "";
      });
      return row as SpendRow;
    });
  }

  parseDay(iso: string): Date {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  findAnomalies(rows: SpendRow[]): string[] {
    const flags: string[] = [];
    const seen = new Set<string>();
    for (const r of rows) {
      const key = `${r.date}|${r.vendor}|${r.amount}|${r.employee}`;
      if (seen.has(key)) {
        flags.push(`Duplicate line: (${r.date}, ${r.vendor}, ${r.amount}, ${r.employee})`);
      }
      seen.add(key);
      const amt = Number.parseFloat(r.amount);
      if (amt === Math.round(amt) && amt >= 500) {
        flags.push(`Round high amount ${amt} from ${r.vendor} on ${r.date}`);
      }
      if (r.vendor.includes("Unknown")) {
        flags.push(`Unlisted vendor on ${r.date}: ${r.vendor}`);
      }
      const day = this.parseDay(r.date).getDay();
      if (day === 0 || day === 6) {
        flags.push(`Weekend posting ${r.date} — ${r.vendor}`);
      }
    }
    return flags;
  }

  run(): void {
    console.log("Spend anomaly scan — business pain: late manual review\n");
    const hits = this.findAnomalies(this.parseCsv(SAMPLE_CSV));
    if (hits.length === 0) {
      console.log("  No anomalies flagged.");
      return;
    }
    for (const h of hits) console.log(`  ! ${h}`);
  }
}