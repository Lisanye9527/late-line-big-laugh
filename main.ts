import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The whole entry is this one line: a deadpan excuse for arriving late.
// It reframes lateness as the middle ground between working and calling
// in sick, which is where the joke lands.
const excuse = "I was going to call in sick, but I came in late as a compromise.";

// The gate only accepts UTF-8 text of 1 to 140 characters, so fail loudly
// here rather than write a file that would never reach the judge.
if (excuse.trim().length === 0 || excuse.length > 140) {
  throw new Error("entry line is outside the allowed length");
}

const target = "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, excuse, "utf8");

console.log(excuse);
