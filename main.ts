// Indonesia in One Line — make.fun entry
// Writes one original line promoting Indonesia to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt), validates it, then reads it back
// and verifies the bytes on disk match exactly, with no trailing newline.

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Climb Mount Bromo before dawn and watch the fog lift off a sea of ash while a vendor presses sweet kopi into your hands in a chipped glass — Indonesia is the one sunrise worth crossing the world for, and your seat is still empty.";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// --- validate the line before writing anything ---
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280) {
  fail(`line must be 1-280 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
// The judge's first criterion: the line must plainly promote Indonesia.
// Guard against a future edit accidentally dropping the country itself.
if (!/indonesia/i.test(LINE)) {
  fail("line must plainly name Indonesia");
}

// --- resolve the output location ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

// --- write it, exactly, with no trailing newline ---
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE, "utf8");

// --- read it back and verify the bytes ---
const written = fs.readFileSync(outFile);
const expected = Buffer.from(LINE, "utf8");
if (!written.equals(expected)) {
  fail(
    `verification failed: entry.txt is ${written.length} bytes, expected ${expected.length}`,
  );
}
if (written.length === 0 || written[written.length - 1] === 0x0a) {
  fail("entry.txt must be non-empty with no trailing newline");
}

console.log(
  `wrote ${outFile}: ${chars.length} characters, ${written.length} bytes, verified byte-for-byte`,
);
