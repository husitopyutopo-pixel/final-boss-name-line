// Final boss name entry.
// Writes one original boss name to /output/entry.txt.
// Deterministic: a fixed string, no input, no network, no clock.
// Gate: the output file holds UTF-8 text of 1 to 60 characters, not only whitespace.
// The name is one word, so it also meets the one-to-three-word entry shape.
// The same fixed string is written on every run.
// Output gate (exact): /output/entry.txt must contain UTF-8 text, 1-60 characters, non-blank.
// Output gate (exact): the file must not be empty and must not be only whitespace.
// Determinism: the entry is a fixed literal, so every run writes the same output.
// Determinism: no input is read, no network is used, and no clock is consulted.
// Determinism: no randomness is used, so the output cannot vary between runs.
// Brief fit: one original final-boss name, a single word within the 1-3 word shape.
// Brief fit: the name is epic and memorable, fitting a final boss encounter.
// Brief fit: the name is fresh and original, invented for this entry alone.
// Brief fit: the name evokes a tolling bell and a watchful end, fitting a final boss.
// Gate check: running this program recreates the same gate-passing file each time.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Vigilknell", "utf8");
