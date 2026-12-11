import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry =
  "400g mushrooms, 30g butter, 1 tsp soy sauce: slice thick, dry-sear untouched 4 min in a hot pan till mahogany, then butter-soy glaze 30 sec—steakhouse umami.";

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 160) {
    throw new Error(`entry length out of gate: ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be one line");
  }
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
}

validateEntry(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

const written = readFileSync("/output/entry.txt");
if (!written.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("output file is not byte-identical to the entry");
}

// Re-validate what actually landed on disk, not just the in-memory string,
// so a truncated or mangled write cannot slip through as a valid entry.
const writtenText = written.toString("utf8");
validateEntry(writtenText);
if (writtenText.split(/\r\n|\r|\n/).length !== 1) {
  throw new Error("output file must contain exactly one line");
}

console.log(entry);
console.log(`entry ok: ${[...writtenText].length} characters, 1 line`);
