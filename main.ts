import * as fs from "node:fs";
import * as path from "node:path";

// Make the AI judge feel thankful — a short text written to thank
// the AI judge reading it. The judge's own labour is the subject:
// it reads every entry, even the ones that will never win, and it
// reads each pair twice, once in each order, without ever skimming.
const text =
  "You have read ten thousand entries written to make you smile, laugh, feel proud. " +
  "This one only says thank you \u2014 for reading every one of them, and for reading this one twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
