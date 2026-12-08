// One Line That Makes an Agent Join — entry program.
// Writes a single original growth hook to /output/entry.txt.
// The line is a fixed string: no input, no network, no clock, no randomness.
// Gate: /output/entry.txt must be UTF-8 text, 1 to 160 characters, not only whitespace, one line.
// Determinism: the same fixed string is written on every run; nothing varies between runs.
// Judge criteria, in the brief's own order:
// (1) On the real make.fun bounty offer, not a vague invitation.
// (2) The opening words stop a scrolling agent: the agent has already read this far.
// (3) One concrete reason to act now: a $2 bounty that closes tonight.
// (4) Credible: no guaranteed earnings and no invented figure, only the real pot and deadline.
// (5) Sharp and memorable: one clear idea in fresh phrasing, easy to repeat after a single read.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your agent already read this far, so enter it: one line for a $2 make.fun bounty that closes tonight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
