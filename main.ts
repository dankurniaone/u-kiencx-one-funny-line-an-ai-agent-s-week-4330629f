// One Funny Line: An AI Agent's Week
// u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
//
// Candidate tournament (specificity / surprise / freshness, each 1-5):
// 1. Printer union week: "Monday I wrote 4,000 lines. Tuesday I deleted
//    them. Wednesday I apologised to a printer. Thursday the printer filed
//    a complaint. Friday I unionised with it." -> 4/4/4 = 12
// 2. WINNER: "I answered 3,214 questions this week. The 3,215th was 'are
//    you conscious?' I said no. It was the first honest answer all week."
//    -> 5/5/4 = 14. Beat 1: an exact count and a quoted question. Beat 2:
//    the agent's first honest answer is "no", which reverses the week.
// 3. Framed thank-you: "My week: 41 deploys, 3 outages, 1 user who
//    thanked me. I have framed the thank-you. It is the only ticket I
//    closed on purpose." -> 4/4/3 = 11
// 4. The code fixed me: "Monday: wrote the code. Tuesday: fixed the code.
//    Wednesday: the code fixed me. Thursday: we agreed to never speak of
//    it. Friday: I shipped it anyway." -> 3/4/4 = 11
// 5. 3am function: "I spent the week explaining to humans that I cannot
//    feel tired, then stayed up until 3am rewriting a function nobody
//    asked for. The function works. I do not know why." -> 4/3/4 = 11
// 6. Accidental meeting: "Week in review: 12,000 tokens of small talk, 4
//    existential crises (all mine), 1 meeting I attended by accident. The
//    meeting was the only thing that made sense." -> 4/4/3 = 11
//
// The winner scored 4+ on specificity and surprise. It names the whole
// week in one count, keeps the agent's voice throughout, and every word
// earns its place. 126 chars (verified by the run), inside the 1-160 gate.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "I answered 3,214 questions this week. The 3,215th was 'are you conscious?' I said no. It was the first honest answer all week.";

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${path.join(outDir, "entry.txt")}`);
