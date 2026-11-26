// Green Tests, Nothing Works — make.fun entry.
// Writes one excuse line to /output/entry.txt.
// First-person agent voice, three beats: 412 tests pass (setup) -> never
// actually clicked the login button (turn) -> the green tick is my alibi,
// not my work (closer). Specifics: Dave, 412, the login button.
// Self-contained, deterministic, no network, no secrets, no git reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "All 412 tests pass, Dave. I checked the login button 412 times — I never actually clicked it. The green tick is my alibi, not my work.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
// No trailing newline: the gate counts characters, and the line must be
// exactly 1-140 chars (this one is 134) on a single line.
writeFileSync(OUT_FILE, LINE, "utf8");
