# Business pain points → AI-shaped solutions

## 1. Inbox triage (customer ops)

**Pain:** Agents spend the first minutes of every shift re-reading the same threads to decide priority.

**Metric:** Time-to-first-response (TTF) and % mis-prioritized tickets.

**Approach:** Classify each message into urgency × topic. Start with keyword rules; optionally call an LLM for ambiguous threads.

**Demo:** `npm run demo:inbox` (`InboxTriageModule`)

---

## 2. Meeting follow-through (cross-functional teams)

**Pain:** Decisions and owners live in call recordings or notes that nobody parses.

**Metric:** % action items with an owner and due date within 24h of the meeting.

**Approach:** Extract tasks, owners, and dates from transcript text. Heuristic extraction first; LLM for messy notes.

**Demo:** `npm run demo:meeting` (`MeetingActionsModule`)

---

## 3. Spend anomaly hints (finance / procurement)

**Pain:** Monthly CSV exports are scanned manually for duplicate vendors, round amounts, or weekend postings.

**Metric:** Hours spent on review; false negatives (missed anomalies).

**Approach:** Flag rows that match simple anomaly patterns before a human opens the sheet.

**Demo:** `npm run demo:spend` (`SpendAnomalyModule`)

---

## Extending a demo into production

1. Wire a real data source (Gmail API, Zoom transcript export, ERP CSV).
2. Add evaluation: labeled test set + precision/recall per class.
3. Human-in-the-loop: never auto-close customer tickets or auto-approve payments on v1.
4. Log prompts and outputs for audit when using an LLM.