import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A Monday disaster in three beats: the alarm, the keys in yesterday's
// jeans, and the spoon at the front door as the surprise turn.
// Revised: spoon beats the one-shoe ending because it is the more
// specific, lived-in image and lands as a single visual gag.
const LIMIT = 160;

interface Candidate { line: string; specific: number; punch: number }

const candidates: Candidate[] = [
  { line: "My alarm snoozed itself, my keys are in yesterday's jeans, and I just tried to unlock the front door with a spoon.", specific: 5, punch: 5 },
  { line: "Monday ate my alarm, my keys hid in yesterday's jeans, and I am wearing one shoe to a meeting that started in my dreams.", specific: 5, punch: 4 },
  { line: "I woke up late, put toothpaste on my phone charger, and only noticed when my toast popped up in the bathroom mirror.", specific: 4, punch: 4 },
  { line: "The alarm went off in another room, my socks do not match, and my coffee is currently seasoning my shirt.", specific: 4, punch: 3 },
  { line: "I set three alarms and slept through all of them like they were a podcast I had already finished.", specific: 3, punch: 4 },
];

function score(c: Candidate): number {
  if (c.line.length > LIMIT || !/^[\x20-\x7e]+$/.test(c.line)) return -1000;
  const text = c.line.toLowerCase();
  let s = c.specific * 10 + c.punch * 10;
  if (text.includes("alarm")) s += 5;
  if (text.includes("spoon")) s += 6;
  if (c.line.length >= 105 && c.line.length <= 150) s += 4;
  return s;
}

const winner = [...candidates].sort((a, b) => score(b) - score(a))[0].line;
if (winner.length > LIMIT) throw new Error("winner breaks the gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, winner, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== winner) throw new Error("read-back mismatch");
console.log(`${readBack.length} chars: ${readBack}`);
