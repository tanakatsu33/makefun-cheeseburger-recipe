// make.fun entry: writes a one-line McDonald's-style cheeseburger recipe
// (at most 160 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// The recipe in its three classic steps, joined with "; ".
const BUN = "Toast a sesame bun";
// Thin smashed patty, cheese laid on right after the flip so it melts.
const PATTY_AND_CHEESE =
  "smash a 60g beef patty on a hot griddle 90 seconds, flip, lay on American cheese";
// The signature McDonald's garnish.
const TOPPINGS = "stack with 2 pickles, diced onion, ketchup and mustard.";

const ENTRY = [BUN, PATTY_AND_CHEESE, TOPPINGS].join("; ");

// Spec guards: non-empty, a single line, and at most MAX_CHARS characters
// (counted by code point, not UTF-16 unit).
const chars = [...ENTRY].length;
if (chars === 0) throw new Error("entry is empty");
if (/[\r\n\u0085\u2028\u2029]/.test(ENTRY)) throw new Error("entry contains a line break");
if (chars > MAX_CHARS) throw new Error(`entry too long: ${chars} > ${MAX_CHARS}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
