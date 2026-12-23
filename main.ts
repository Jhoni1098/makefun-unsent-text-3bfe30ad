// One Sentence: The Text Message You Wish You Had Sent
// The whole entry is the message itself, so this program does one thing:
// write that single sentence to entry.txt in the output directory.
// Draft thinking: a vague "I miss you" loses, because anyone could write
// it. The line needs a moment only this sender lived, told the way a
// person actually types it late in the day, lowercase and unpolished.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: opening with "hey," makes it read as a text being typed to
// someone, not a caption about a feeling. "ran into" and "just sat in my
// car crying before i could drive home" slow the ending down so the hug
// and the crying sit next to each other, which is where the ache is.
const message =
  "hey, i ran into your mom at the grocery store today and she hugged me like nothing happened, so i just sat in my car crying before i could drive home.";

// Gate check before writing: UTF-8 text, 1 to 240 characters, not only
// white space, and exactly one sentence. Sentence-ending punctuation is
// counted so a stray second full stop can never slip a second sentence
// past the judge, and newlines are refused for the same reason.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry must be 1-240 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

validate(message);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message, "utf8");
