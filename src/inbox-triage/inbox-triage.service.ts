import { Injectable } from "@nestjs/common";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import OpenAI from "openai";

export type InboxMessage = {
  id: string;
  from: string;
  subject: string;
  body: string;
};

export type TriageRow = {
  id: string;
  priority: "P1" | "P2" | "P3" | "P4";
  topic: "incident" | "sales" | "general" | "noise";
  engine: "heuristic" | "llm";
};

const URGENT =
  /\b(down|outage|cannot|blocked|urgent|asap|production|payroll|security)\b/i;
const LOW = /\b(newsletter|digest|unsubscribe|marketing)\b/i;

@Injectable()
export class InboxTriageService {
  loadSampleMessages(): InboxMessage[] {
    const path = join(__dirname, "../../data/sample_messages.json");
    return JSON.parse(readFileSync(path, "utf8")) as InboxMessage[];
  }

  heuristic(msg: InboxMessage): TriageRow {
    const text = `${msg.subject} ${msg.body}`;
    if (URGENT.test(text)) {
      return { id: msg.id, priority: "P1", topic: "incident", engine: "heuristic" };
    }
    if (LOW.test(text)) {
      return { id: msg.id, priority: "P4", topic: "noise", engine: "heuristic" };
    }
    if (/pricing/i.test(text) || text.includes("?")) {
      return { id: msg.id, priority: "P3", topic: "sales", engine: "heuristic" };
    }
    return { id: msg.id, priority: "P2", topic: "general", engine: "heuristic" };
  }

  async classifyWithLlm(msg: InboxMessage): Promise<TriageRow | null> {
    const key = process.env.OPENAI_API_KEY;
    if (!key) return null;
    try {
      const client = new OpenAI({ apiKey: key });
      const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
      const prompt =
        'Classify this support email. Reply JSON only: {"priority":"P1|P2|P3|P4","topic":"incident|sales|general|noise"}\n' +
        `Subject: ${msg.subject}\nBody: ${msg.body}`;
      const resp = await client.chat.completions.create({
        model,
        messages: [{ role: "user", content: prompt }],
        temperature: 0,
      });
      const raw = resp.choices[0]?.message?.content ?? "{}";
      const data = JSON.parse(raw) as { priority?: TriageRow["priority"]; topic?: TriageRow["topic"] };
      return {
        id: msg.id,
        priority: data.priority ?? "P2",
        topic: data.topic ?? "general",
        engine: "llm",
      };
    } catch {
      return null;
    }
  }

  async triage(msg: InboxMessage): Promise<TriageRow> {
    return (await this.classifyWithLlm(msg)) ?? this.heuristic(msg);
  }

  async run(): Promise<void> {
    console.log("Inbox triage — business pain: slow prioritization\n");
    const messages = this.loadSampleMessages();
    for (const msg of messages) {
      const row = await this.triage(msg);
      const subj = msg.subject.length > 50 ? msg.subject.slice(0, 50) : msg.subject;
      console.log(`  ${row.id}: ${row.priority} / ${row.topic} (${row.engine}) — ${subj}`);
    }
  }
}