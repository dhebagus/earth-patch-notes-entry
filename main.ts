import * as fs from "node:fs";

// Planet Earth v2.0 patch note (122 chars, 123 bytes with trailing newline;
// gate is 1-180 characters on the file).
// Dry changelog voice: one concrete change (deprecating the 24-hour day),
// one specific detail (25-hour day in v2.1), and the turn lands in the
// final clause ("pending approval from physics"). Deterministic: the same
// literal string is written on every run, no clock or network reads.
const TEXT =
  "Deprecated: the 24-hour day. Users reported insufficient time; a 25-hour day ships in v2.1, pending approval from physics.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.rmSync(`${outDir}/entry.txt`, { force: true });
fs.writeFileSync(`${outDir}/entry.txt`, TEXT + "\n", "utf8");
