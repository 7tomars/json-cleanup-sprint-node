// Entry for make.fun "JSON Cleanup Sprint: One Program, Perfect
// Output". Writes entry.txt: the complete Node.js 22 program the
// judge reads (gate: 1-1000 chars). The program reads a JSON
// array of objects from stdin, keeps the first record for each
// id (later duplicates dropped whole, whatever their data),
// sorts survivors by ascending numeric id, and writes exactly
// the resulting JSON array to stdout, every field preserved
// because surviving records are never touched. One pass with a
// single hash lookup per record (seenIds.size before/after
// add), and a relational sort comparator so negatives and
// large safe integers order numerically, never as strings.
// Empty array in, "[]" out. Standard library only, no logging.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = String.raw`// JSON cleanup: first record per id wins, sorted by numeric id.
// Node.js 22, standard library only. Reads a JSON array from
// stdin; writes exactly the cleaned JSON array to stdout.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const seenIds = new Set();
const kept = [];

// One pass, one hash lookup per record: the set grows only for
// a new id, so the first record per id survives untouched (all
// fields preserved) and later duplicates are dropped whole.
for (const record of records) {
  const before = seenIds.size;
  seenIds.add(record.id);
  if (seenIds.size > before) kept.push(record);
}

// Relational comparison, not subtraction or string order, so
// negatives and large safe integers sort by numeric value.
// An empty input array simply yields "[]".
kept.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

process.stdout.write(JSON.stringify(kept) + "\n");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", entry);
