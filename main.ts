// Final boss name entry.
// Writes one original boss name to /output/entry.txt.
// Deterministic: a fixed string, no input, no network, no clock.
// Gate: the output file holds UTF-8 text of 1 to 60 characters, not only whitespace.
// The name is one word, so it also meets the one-to-three-word entry shape.
// The same fixed string is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Vigilknell", "utf8");
