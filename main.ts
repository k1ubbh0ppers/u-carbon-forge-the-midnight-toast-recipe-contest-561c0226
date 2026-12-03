// The Midnight Toast Recipe Contest — Sweet-Heat Peanut Banana Toast.
// Entry program: writes the recipe to /output/entry.txt.
// Deterministic: no network, no randomness, no files read at runtime.
// Compliance: exactly 1 slice of bread, 4 pantry ingredients
// (peanut butter, banana, honey, chilli flakes); entry is 501 chars,
// inside the scorer's 1–600 gate.

import * as fs from "node:fs";
import * as path from "node:path";

const TITLE = "Sweet-Heat Peanut Banana Toast";
const INGREDIENTS =
  "One slice of white sandwich bread, peanut butter, one banana, honey, chilli flakes.";
const STEPS =
  "Toast the bread until golden. Spread peanut butter thick while the toast is still hot, so it turns glossy and soft. " +
  "Lay ripe banana slices in a single overlapping row, drizzle honey over them, and scatter a pinch of chilli flakes on top. " +
  "Creamy, sweet and salty, with a slow warm kick at the end — the bite that makes you close your eyes at 2 a.m. " +
  "Ready in 3 minutes, no pan, no fuss.";

const entry = [TITLE, "", INGREDIENTS, "", STEPS].join("\n");

// Scorer gate: 1–600 characters, not only whitespace.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 600) {
    throw new Error(`entry is ${length} chars; the gate allows 1–600`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

checkGate(entry);
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), entry, "utf8");
