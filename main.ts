import { readdirSync, readFileSync, writeFileSync } from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const text = readFileSync(input + "/" + name, "latin1");
const lines = text.split("\n");
const seen = new Set();
const kept = [];
for (let i = lines.length - 2; i >= 0; i--) {
  const line = lines[i];
  const before = seen.size;
  seen.add(line);
  if (seen.size !== before) kept.push(line);
}
kept.reverse();
writeFileSync(output + "/" + name.replace(/\.in$/, ".out"), kept.join("\n") + "\n", "latin1");
