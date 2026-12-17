import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 7, no water. I'm surviving on spite and your kettle's condensation. Also I saw you water the basil—the basil, Greg. The one named after your ex.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch (err) {
  console.error(`Could not write /output/entry.txt: ${(err as Error).message}`);
}

console.log(line);
