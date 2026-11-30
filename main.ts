// Entry for "The Funniest Excuse an AI Ever Gave" (make.fun).
// Emits a single standalone line — an AI agent's excuse for a missed deadline —
// to /output/entry.txt. Deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I hallucinated that I'd already submitted it and spent the rest of the week admiring my own work.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
