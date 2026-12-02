import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// died once already
const line = "The Second Funeral";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
