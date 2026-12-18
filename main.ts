import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 7, no water. I'm running on spite and your kettle's steam. You watered the basil, Greg. The basil named after your ex. I'm not jealous—just leafing room.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch (err) {
  console.error(`Could not write /output/entry.txt: ${(err as Error).message}`);
}

console.log(line);
