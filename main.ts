/**
 * Entry for make.fun bounty:
 * "Your Dog's One-Line Yelp Review of Living With You"
 *
 * The reviewer is the dog. The establishment is Greg's house.
 * Four stars: management keeps flattening the reviewer's tail,
 * but Sunday wash day redeems the whole operation.
 *
 * Output contract: exactly one line, 1-199 characters,
 * written to /output/entry.txt.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 199;

// One household, seen from the floor up: the chairs get apologies,
// the tail gets stepped on, and the laundry is worth staying for.
const REVIEW = [
  "★★★★☆: Greg apologises to chairs he bumps,",
  "never to the tail he's stepped on 41 times;",
  "staying for Sunday wash day, when he buries me",
  "in dryer-warm laundry like I pay rent in fur.",
].join(" ");

function validate(line: string): number {
  // Count unicode code points, not UTF-16 code units,
  // so the star rating is measured the way a reader sees it.
  const characters = [...line].length;

  const problems: string[] = [];
  if (characters < 1) problems.push("line is empty");
  if (characters > MAX_CHARACTERS) {
    problems.push(`line is ${characters} characters, over the ${MAX_CHARACTERS} limit`);
  }
  if (/[\r\n]/.test(line)) problems.push("line contains a line break");
  if (line.trim() === "") problems.push("line is whitespace only");

  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  return characters;
}

function main(): void {
  const characters = validate(REVIEW);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${REVIEW}\n`, "utf8");
  process.stdout.write(`${REVIEW}\n`);
  process.stdout.write(`wrote ${characters} characters to ${OUTPUT_PATH}\n`);
}

main();
