import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry =
  "400g mushrooms, 30g butter, 1 tsp soy sauce: slice thick, dry-sear untouched 4 min in a hot pan till mahogany, then butter-soy glaze 30 sec—steakhouse umami.";

if ([...entry].length < 1 || [...entry].length > 160) {
  throw new Error(`entry length out of gate: ${[...entry].length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

const written = readFileSync("/output/entry.txt");
if (!written.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("output file is not byte-identical to the entry");
}

console.log(entry);
