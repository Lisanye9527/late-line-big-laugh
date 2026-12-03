import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse = "I was going to call in sick, but I came in late as a compromise.";
const target = "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, excuse, "utf8");

console.log(excuse);
