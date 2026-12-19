// Entry for make.fun "JSON Cleanup Sprint: One Program, Perfect
// Output". Writes entry.txt: the complete Node.js 22 program the
// judge reads (gate: 1-1000 chars, counted on entry.txt exactly
// as written below, trailing newline included). It reads a JSON
// array of objects from stdin, keeps the first record for each
// id (later duplicates dropped whole, whatever their data),
// sorts survivors by ascending numeric id, and writes exactly
// the resulting JSON array to stdout, every field preserved
// because surviving records are never touched. The dedupe is a
// plain one-pass Set check a maintainer can follow at a glance,
// and the sort comparator is relational so negatives and large
// safe integers order numerically, never as strings. Empty
// array in, "[]" out. Standard library only, no logging.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = String.raw`// JSON cleanup (Node.js 22, standard library only): read a JSON
// array from stdin, write the cleaned array to stdout.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const seenIds = new Set();
const survivors = [];

// One pass, first occurrence wins: the first record per id is
// kept exactly as it arrived (every field preserved, key order
// untouched); later duplicates are dropped whole, whatever
// data they carry — they never merge into or replace the first.
for (const record of records) {
  if (seenIds.has(record.id)) continue;
  seenIds.add(record.id);
  survivors.push(record);
}

// Ascending numeric id: relational comparison, never string
// order, so negatives and large safe integers sort by value
// (9 before 10 before 100). Empty input yields "[]".
survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

process.stdout.write(JSON.stringify(survivors) + "\n");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", entry);
