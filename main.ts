import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Deadpan late excuse: specific absurd detail (parrot mimicking the alarm)
// delivered as if it were a perfectly reasonable negotiation.
const setup = "Sorry I'm late — my neighbour's parrot learned my alarm sound,";
const twist = "so I spent twenty minutes negotiating with the wrong bird";
const punch = "about whether it was really 7 a.m.";
const entry = `${setup} ${twist} ${punch}`;

// Structural checks: one line, names the lateness, the parrot and the alarm,
// and stays short enough to land in two seconds.
function requireAll(text: string, words: string[]): void {
  for (const word of words)
    if (!text.includes(word)) throw new Error(`gate: missing ${word}`);
}
if (entry.includes("\n")) throw new Error("gate: entry must be one line");
requireAll(entry, ["late", "parrot", "alarm", "7 a.m."]);
if (entry.split(/\s+/).length > 30) throw new Error("gate: too wordy");
if (entry.length < 1 || entry.length > 200)
  throw new Error(`gate: ${entry.length} chars outside 1-200`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`wrote ${entry.length} chars to ${out}`);
