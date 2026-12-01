import { Injectable } from "@nestjs/common";

export type ActionItem = {
  owner: string;
  task: string;
  source: "commitment" | "todo";
};

const SAMPLE_NOTES = `
Q4 planning — 2 Dec
- Alice will send the revised forecast by Friday.
- Bob to review vendor contract with legal before 15 Dec.
- We decided to pause the mobile rollout until QA signs off.
TODO: schedule follow-up with finance on budget variance.
`.trim();

@Injectable()
export class MeetingActionsService {
  extract(notes: string): ActionItem[] {
    const items: ActionItem[] = [];
    const commitment = /\b([A-Z][a-z]+)\s+will\s+(.+?)(?:\.|$)/gm;
    const todo = /TODO:\s*(.+?)(?:\.|$)/gim;
    let m: RegExpExecArray | null;
    while ((m = commitment.exec(notes)) !== null) {
      items.push({ owner: m[1], task: m[2].trim(), source: "commitment" });
    }
    while ((m = todo.exec(notes)) !== null) {
      items.push({ owner: "unassigned", task: m[1].trim(), source: "todo" });
    }
    return items;
  }

  run(): void {
    console.log("Meeting actions — business pain: lost follow-through\n");
    for (const row of this.extract(SAMPLE_NOTES)) {
      console.log(`  [${row.source}] ${row.owner}: ${row.task}`);
    }
  }
}